import { Router } from "express";
import express from "express";
import { stripeService } from "../services/payments.js";
import { Order } from "../models/Order.js";
import { sendOrderConfirmation, sendOwnerNotification } from "../services/email.js";

const router = Router();

// ── POST /api/v1/payments/webhook ──────────────────────────────────────────
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const signature = req.headers["stripe-signature"] as string;

    if (!signature) {
      return res.status(400).json({ message: "Missing stripe-signature header" });
    }

    let event;
    try {
      event = stripeService.constructWebhookEvent(req.body as Buffer, signature);
    } catch (err: any) {
      console.error("Webhook signature verification failed:", err.message);
      return res.status(400).json({ message: `Webhook error: ${err.message}` });
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          const order = await Order.findByIdAndUpdate(
            orderId,
            { paymentStatus: "paid", orderStatus: "processing" },
            { new: true }
          ).lean();

          console.log(`✓ Order ${orderId} marked as paid`);

          // Send emails — don't block the webhook response
          if (order) {
            const emailData = {
              orderNumber: order.orderNumber ?? orderId,
              customerName: (order.customer as any)?.name ?? "Customer",
              customerEmail: (order.customer as any)?.email ?? session.customer_email ?? "",
              items: (order.items ?? []) as any[],
              subtotal: order.subtotal ?? 0,
              shipping: order.shipping ?? 0,
              total: order.total ?? 0,
              shippingAddress: (order.shippingAddress as any) ?? {},
            };

            Promise.all([
              sendOrderConfirmation(emailData),
              sendOwnerNotification(emailData),
            ]).catch((err) => console.error("Email send failed:", err));
          }
        }
        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;
        if (orderId) {
          await Order.findByIdAndUpdate(orderId, { paymentStatus: "expired" });
        }
        break;
      }

      default:
        break;
    }

    res.json({ received: true });
  }
);

export default router;
