import { Router } from "express";
import { stripeService } from "../services/payments.js";
import { Order } from "../models/Order.js";
import { StripeEvent } from "../models/StripeEvent.js";
import { queueOrderEmails } from "../services/email-delivery.js";
import { isCurrentCheckoutFailure } from "../services/checkout-retry.js";

const router = Router();
const LEASE_MS = 5 * 60_000;

router.post("/webhook", async (req, res, next) => {
  const signature = req.headers["stripe-signature"] as string;
  if (!signature) return res.status(400).json({ message: "Missing stripe-signature header" });

  let event;
  try {
    event = stripeService.constructWebhookEvent(req.body as Buffer, signature);
  } catch (err) {
    console.error("Webhook signature verification failed:", err instanceof Error ? err.message : err);
    return res.status(400).json({ message: "Webhook signature verification failed" });
  }

  let claim: any;
  try {
    const now = new Date();
    try {
      claim = await StripeEvent.create({ eventId: event.id, status: "processing", lockedAt: now });
    } catch (error: any) {
      if (error?.code !== 11000) throw error;
      const stale = new Date(now.getTime() - LEASE_MS);
      claim = await StripeEvent.findOneAndUpdate(
        { eventId: event.id, status: "processing", lockedAt: { $lte: stale } },
        { $set: { lockedAt: now } }, { new: true },
      );
      if (!claim) return res.json({ received: true, duplicate: true });
    }

    const supported = ["checkout.session.completed", "checkout.session.async_payment_succeeded", "checkout.session.async_payment_failed", "checkout.session.expired"];
    if (supported.includes(event.type)) {
      const session = event.data.object as import("stripe").default.Checkout.Session;
      const orderId = session.metadata?.orderId;
      if (orderId) {
        if ((event.type === "checkout.session.completed" && session.payment_status === "paid") || event.type === "checkout.session.async_payment_succeeded") {
          const order = await Order.findOneAndUpdate(
            { _id: orderId, paymentStatus: { $nin: ["paid", "refunded", "cancelled"] } },
            { $set: { paymentStatus: "paid" } },
            { new: true },
          ).lean();
          await Order.updateOne({ _id: orderId, orderStatus: "new" }, { $set: { orderStatus: "processing" } });
          // A paid order may have advanced to shipping or delivery; never reset its fulfillment state.
          if (!order) {
            const current = await Order.findById(orderId).lean();
            if (current && current.paymentStatus === "paid") await queueOrderEmails(orderId);
          } else {
            await queueOrderEmails(orderId);
          }
        } else if (event.type === "checkout.session.async_payment_failed") {
          const order = await Order.findOne({ _id: orderId }).select("paymentStatus paymentReference").lean();
          if (order && isCurrentCheckoutFailure(order.paymentStatus, order.paymentReference, session.id)) {
            await Order.updateOne({ _id: orderId, paymentStatus: "pending", paymentReference: session.id }, { $set: { paymentStatus: "failed" } });
          }
        } else if (event.type === "checkout.session.expired") {
          const order = await Order.findOne({ _id: orderId }).select("paymentStatus paymentReference").lean();
          if (order && isCurrentCheckoutFailure(order.paymentStatus, order.paymentReference, session.id)) {
            await Order.updateOne({ _id: orderId, paymentStatus: "pending", paymentReference: session.id }, { $set: { paymentStatus: "expired" } });
          }
        }
      }
    }
    await StripeEvent.updateOne({ _id: claim._id, status: "processing", lockedAt: now }, { $set: { status: "processed", processedAt: new Date() }, $unset: { lockedAt: 1 } });
    return res.json({ received: true });
  } catch (error) {
    // Remove only the uncommitted claim so Stripe's retry can safely replay the event.
    if (claim) await StripeEvent.deleteOne({ _id: claim._id, status: "processing", lockedAt: claim.lockedAt }).catch(() => undefined);
    return next(error);
  }
});

export default router;
