import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { stripeService } from "../services/payments.js";
import { canRetryPayment, checkoutRetryIdempotencyKey, checkoutSessionIsPaid } from "../services/checkout-retry.js";
import { queueOrderEmails } from "../services/email-delivery.js";
import { env } from "../config/env.js";

const router = Router();
const CANCELLATION_WINDOW_MS = 24 * 60 * 60 * 1000;

function isCustomerDesignUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const url = new URL(value);
    const path = decodeURIComponent(url.pathname).split("/").filter(Boolean);
    return url.protocol === "https:"
      && url.hostname === `${env.CLOUDINARY_CLOUD_NAME}.res.cloudinary.com`
      && !url.username && !url.password && !url.port && !url.search && !url.hash
      && (path[0] === "image" || path[0] === "raw") && path[1] === "upload"
      && path.includes("mimi-shop") && path.includes("designs");
  } catch {
    return false;
  }
}

// ── POST /api/v1/orders ────────────────────────────────────────────────────
const createOrderSchema = z.object({
  checkoutRequestId: z.string().uuid(),
  items: z.array(
    z.object({
      productId: z.string().min(1),
      quantity: z.number().int().min(1),
      customization: z.record(z.unknown()).optional(),
    })
  ).min(1),
  shippingAddress: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    street: z.string().min(1),
    city: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().default("Poland"),
    phone: z.string().optional(),
  }),
  customer: z.object({
    email: z.string().email(),
    name: z.string().min(1),
  }),
  customerNotes: z.string().optional(),
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = createOrderSchema.parse(req.body);
    const userId = req.auth!.userId;

    // Reuse an order created by an earlier request whose response was lost.
    const existingOrder = await Order.findOne({ userId, checkoutRequestId: data.checkoutRequestId }).lean();
    if (existingOrder) {
      if (existingOrder.paymentStatus === "paid") {
        await queueOrderEmails(String(existingOrder._id));
        return res.json({
          orderId: existingOrder._id,
          orderNumber: existingOrder.orderNumber,
          checkoutUrl: `${process.env.WEB_ORIGIN}/order/${existingOrder._id}?status=success`,
        });
      }
      if (!canRetryPayment(existingOrder.paymentStatus)) {
        return res.status(409).json({ message: "This order cannot be paid again", orderId: existingOrder._id });
      }
      if (existingOrder.paymentReference) {
        const session = await stripeService.retrieveCheckoutSession(existingOrder.paymentReference);
        if (session.status === "open" && session.url) {
          return res.json({ orderId: existingOrder._id, orderNumber: existingOrder.orderNumber, checkoutUrl: session.url });
        }
        if (checkoutSessionIsPaid(session.status, session.payment_status) && session.metadata?.orderId === String(existingOrder._id)) {
          await Order.updateOne({ _id: existingOrder._id, paymentStatus: { $nin: ["paid", "refunded"] }, paymentReference: session.id }, {
            $set: { paymentStatus: "paid", orderStatus: "processing" },
          });
          await queueOrderEmails(String(existingOrder._id));
          return res.json({ orderId: existingOrder._id, orderNumber: existingOrder.orderNumber, checkoutUrl: `${process.env.WEB_ORIGIN}/order/${existingOrder._id}?status=success` });
        }
        // Give the browser the order ID so it can resume checkout if this session expired.
        return res.status(409).json({ message: "This checkout session is no longer open. Submit again to resume payment.", orderId: existingOrder._id });
      }
      // No Stripe reference means session creation failed or the response was lost.
      // The retry endpoint reuses attempt 0's Stripe idempotency key in this case.
      return res.status(409).json({ message: "Checkout is being recovered. Submit again to resume payment.", orderId: existingOrder._id });
    }

    // Fetch all products in one query
    const productIds = [...new Set(data.items.map((i) => i.productId))];
    const products = await Product.find({ _id: { $in: productIds }, active: true }).lean();

    if (products.length !== productIds.length) {
      return res.status(400).json({ message: "One or more products not found or unavailable" });
    }

    for (const item of data.items) {
      const product = products.find((p) => String(p._id) === item.productId)!;
      const designUrl = item.customization?.designUrl;
      if (designUrl !== undefined && (!product.customizationOptions?.upload || !isCustomerDesignUrl(designUrl))) {
        return res.status(400).json({ message: "Invalid design upload for this product" });
      }
      for (const option of product.options ?? []) {
        const selected = item.customization?.[option.name];
        if (selected === undefined || !option.values.includes(String(selected))) {
          return res.status(400).json({ message: `Invalid value for ${option.name}` });
        }
      }
    }

    // Build order items with current prices
    const orderItems = data.items.map((item) => {
      const product = products.find((p) => String(p._id) === item.productId)!;
      return {
        productId: product._id,
        name: product.name,
        sku: product.sku,
        quantity: item.quantity,
        unitPrice: product.basePrice,
        customization: item.customization ?? {},
      };
    });

    const subtotal = orderItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const shipping = subtotal >= 150 ? 0 : 12.99; // free shipping over 150 PLN
    const total = subtotal + shipping;

    // Generate unique order number
    const orderNumber = `MM-${Date.now()}-${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`;

    let order: any;
    try {
      order = await Order.create({
        orderNumber,
        userId,
        checkoutRequestId: data.checkoutRequestId,
        customer: data.customer,
        items: orderItems,
        shippingAddress: data.shippingAddress,
        subtotal: Math.round(subtotal * 100) / 100,
        shipping: Math.round(shipping * 100) / 100,
        total: Math.round(total * 100) / 100,
        currency: "PLN",
        paymentStatus: "pending",
        orderStatus: "new",
        customerNotes: data.customerNotes,
      });
    } catch (error: any) {
      // Concurrent submissions with the same key can race to insert. The unique
      // index makes one win; the other request continues with that same order.
      if (error?.code !== 11000) throw error;
      order = await Order.findOne({ userId, checkoutRequestId: data.checkoutRequestId }).lean();
      if (!order) throw error;
      return res.status(409).json({ message: "Checkout is being recovered. Submit again to resume payment.", orderId: order._id });
    }

    // Create Stripe Checkout Session
    let session;
    try {
      session = await stripeService.createCheckoutSession({
        orderId: String(order._id),
        orderNumber: order.orderNumber!,
        items: orderItems.map((i) => ({ name: i.name, quantity: i.quantity, unitPrice: i.unitPrice })),
        shipping,
        customerEmail: data.customer.email,
        returnUrl: `${process.env.WEB_ORIGIN}/order/${order._id}`,
      }, checkoutRetryIdempotencyKey(String(order._id), order.checkoutAttempt ?? 0));

      await Order.updateOne({ _id: order._id, checkoutRequestId: data.checkoutRequestId }, { $set: { paymentReference: session.id } });
    } catch (error) {
      // Keep the order and return its ID. The client can resume it, while a
      // repeated POST with the same request ID recovers the same Stripe session.
      console.error(`Could not create Checkout Session for order ${order._id}:`, error);
      return res.status(502).json({ message: "We could not start payment. Submit again to retry this order.", orderId: order._id });
    }

    res.status(201).json({
      orderId: order._id,
      orderNumber: order.orderNumber,
      checkoutUrl: session.url,
    });
  } catch (e) {
    next(e);
  }
});

// Resume payment on an existing unpaid order instead of creating another order.
router.post("/:id/checkout", requireAuth, async (req, res, next) => {
  try {
    const userId = req.auth!.userId;
    const existing = await Order.findOne({ _id: req.params.id, userId }).lean();
    if (!existing) return res.status(404).json({ message: "Order not found" });
    if (existing.paymentStatus === "paid") {
      await queueOrderEmails(String(existing._id));
      return res.json({ checkoutUrl: `${process.env.WEB_ORIGIN}/order/${existing._id}?status=success`, alreadyPaid: true });
    }
    if (!canRetryPayment(existing.paymentStatus)) {
      return res.status(409).json({ message: "This order cannot be paid again" });
    }

    if (existing.paymentStatus === "pending" && existing.paymentReference) {
      const session = await stripeService.retrieveCheckoutSession(existing.paymentReference);
      if (session.status === "open" && session.url) return res.json({ checkoutUrl: session.url });
      if (checkoutSessionIsPaid(session.status, session.payment_status) && session.metadata?.orderId === String(existing._id)) {
        await Order.updateOne(
          { _id: existing._id, userId, paymentStatus: { $nin: ["paid", "refunded"] }, paymentReference: session.id },
          { $set: { paymentStatus: "paid" } },
        );
        const current = await Order.findOne({ _id: existing._id, userId }).lean();
        if (current?.paymentStatus !== "paid") {
          return res.status(409).json({ message: "Payment is still being confirmed. Refresh the order shortly." });
        }
        await Order.updateOne({ _id: existing._id, orderStatus: "new" }, { $set: { orderStatus: "processing" } });
        await queueOrderEmails(String(existing._id));
        return res.json({ checkoutUrl: `${process.env.WEB_ORIGIN}/order/${existing._id}?status=success`, alreadyPaid: true });
      }
      if (session.status === "complete") {
        return res.status(409).json({ message: "Payment is still being confirmed. Refresh the order shortly." });
      }
    }

    const now = new Date();
    const order = await Order.findOneAndUpdate({
      _id: req.params.id,
      userId,
      paymentStatus: { $in: ["pending", "failed", "expired"] },
      $or: [{ checkoutLockUntil: { $exists: false } }, { checkoutLockUntil: null }, { checkoutLockUntil: { $lt: now } }],
    }, { $set: { checkoutLockUntil: new Date(now.getTime() + 2 * 60_000) }, $inc: { checkoutAttempt: existing.paymentReference ? 1 : 0 } }, { new: true }).lean();
    if (!order) return res.status(409).json({ message: "Payment retry is already being prepared. Please try again shortly." });

    try {
      const session = await stripeService.createCheckoutSession({
        orderId: String(order._id),
        orderNumber: order.orderNumber!,
        items: (order.items ?? []).map((item: any) => ({ name: item.name, quantity: item.quantity, unitPrice: item.unitPrice })),
        shipping: order.shipping ?? 0,
        customerEmail: (order.customer as any)?.email ?? "",
        returnUrl: `${process.env.WEB_ORIGIN}/order/${order._id}`,
      }, checkoutRetryIdempotencyKey(String(order._id), order.checkoutAttempt));
      await Order.updateOne({ _id: order._id }, {
        $set: { paymentReference: session.id, paymentStatus: "pending" },
        $unset: { checkoutLockUntil: 1 },
      });
      return res.json({ checkoutUrl: session.url });
    } catch (error) {
      await Order.updateOne({ _id: order._id }, { $unset: { checkoutLockUntil: 1 } });
      throw error;
    }
  } catch (e) {
    next(e);
  }
});

router.post("/:id/cancel", requireAuth, async (req, res, next) => {
  try {
    const userId = req.auth!.userId;
    let order = await Order.findOne({ _id: req.params.id, userId }).lean();
    if (!order) return res.status(404).json({ message: "Order not found" });

    const withinWindow = () => Date.now() - new Date(order!.createdAt).getTime() <= CANCELLATION_WINDOW_MS;
    const refundRecovery = order.orderStatus === "cancelled" && order.cancellationReason === "requested_by_customer"
      && order.paymentStatus === "paid" && ["processing", "failed"].includes(order.refundStatus ?? "");
    if (!withinWindow() && !refundRecovery) {
      return res.status(409).json({ message: "The 24-hour cancellation window has ended. Please contact us for help." });
    }
    if (["shipped", "delivered"].includes(order.orderStatus)) {
      return res.status(409).json({ message: "This order has already shipped and cannot be cancelled here." });
    }
    if (order.paymentStatus === "refunded" || (order.orderStatus === "cancelled" && order.paymentStatus === "cancelled")) {
      return res.json({ cancelled: true, refunded: order.paymentStatus === "refunded", refundStatus: order.refundStatus ?? null });
    }

    // Reconcile a pending order with Stripe before deciding whether a refund is due.
    if (order.paymentStatus === "pending" && order.paymentReference) {
      let session = await stripeService.retrieveCheckoutSession(order.paymentReference);
      if (session.status === "open") {
        try {
          session = await stripeService.expireCheckoutSession(session.id);
        } catch {
          session = await stripeService.retrieveCheckoutSession(session.id);
        }
      }
      if (checkoutSessionIsPaid(session.status, session.payment_status) && session.metadata?.orderId === String(order._id)) {
        await Order.updateOne(
          { _id: order._id, userId, paymentStatus: "pending", paymentReference: session.id },
          { $set: { paymentStatus: "paid" } },
        );
        const reconciledOrder = await Order.findOne({ _id: order._id, userId }).lean();
        if (!reconciledOrder) return res.status(404).json({ message: "Order not found" });
        order = reconciledOrder;
      } else if (session.status === "complete") {
        return res.status(409).json({ message: "Payment is still processing. Please try cancelling again shortly." });
      }
    }

    if (order.paymentStatus !== "paid") {
      const cancelled = await Order.updateOne({
        _id: order._id,
        userId,
        createdAt: { $gte: new Date(Date.now() - CANCELLATION_WINDOW_MS) },
        paymentStatus: { $in: ["pending", "failed", "expired", "cancelled"] },
        orderStatus: { $nin: ["shipped", "delivered"] },
      }, { $set: { paymentStatus: "cancelled", orderStatus: "cancelled", cancelledAt: order.cancelledAt ?? new Date(), cancellationReason: "requested_by_customer" } });
      if (!cancelled.matchedCount) return res.status(409).json({ message: "This order can no longer be cancelled here." });
      return res.json({ cancelled: true, refunded: false, refundStatus: null });
    }

    if (!order.paymentReference) return res.status(409).json({ message: "We could not find the payment for this order. Please contact us." });
    const session = await stripeService.retrieveCheckoutSession(order.paymentReference);
    if (!checkoutSessionIsPaid(session.status, session.payment_status) || session.metadata?.orderId !== String(order._id)) {
      return res.status(409).json({ message: "Stripe has not confirmed payment for this order yet." });
    }
    const paymentIntent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
    if (!paymentIntent) return res.status(409).json({ message: "We could not find the payment for this order. Please contact us." });

    const now = new Date();
    const claimed = await Order.findOneAndUpdate({
      _id: order._id,
      userId,
      createdAt: refundRecovery ? order.createdAt : { $gte: new Date(now.getTime() - CANCELLATION_WINDOW_MS) },
      paymentStatus: "paid",
      orderStatus: { $nin: ["shipped", "delivered"] },
      refundStatus: { $ne: "succeeded" },
      $or: [{ refundLockUntil: { $exists: false } }, { refundLockUntil: null }, { refundLockUntil: { $lt: now } }],
    }, {
      $set: { orderStatus: "cancelled", cancelledAt: order.cancelledAt ?? now, cancellationReason: "requested_by_customer", refundLockUntil: new Date(now.getTime() + 2 * 60_000) },
    }, { new: true }).lean();

    if (!claimed) {
      const current = await Order.findOne({ _id: order._id, userId }).lean();
      if (current?.refundStatus === "succeeded" || current?.paymentStatus === "refunded") {
        return res.json({ cancelled: true, refunded: true, refundStatus: "succeeded" });
      }
      return res.status(409).json({ message: "Cancellation or refund is already being processed. Refresh this order shortly." });
    }

    const retryingRefund = claimed.refundStatus === "processing" && Boolean(claimed.refundIdempotencyKey);
    const attempt = retryingRefund ? claimed.refundAttempt ?? 1 : (claimed.refundAttempt ?? 0) + 1;
    const idempotencyKey = retryingRefund ? claimed.refundIdempotencyKey! : `order:${claimed._id}:refund:${attempt}`;
    await Order.updateOne({ _id: claimed._id }, {
      $set: {
        orderStatus: "cancelled",
        refundStatus: "processing",
        refundAttempt: attempt,
        refundIdempotencyKey: idempotencyKey,
      },
    });

    try {
      const refund = await stripeService.createOrderRefund(paymentIntent, String(claimed._id), attempt);
      const refundStatus = refund.status === "succeeded" ? "succeeded" : ["failed", "canceled"].includes(refund.status ?? "") ? "failed" : "processing";
      await Order.updateOne({ _id: claimed._id }, {
        $set: {
          refundReference: refund.id,
          refundStatus,
          ...(refundStatus === "succeeded" ? { paymentStatus: "refunded" } : {}),
        },
        $unset: { refundLockUntil: 1, ...(refundStatus === "failed" ? { refundIdempotencyKey: 1 } : {}) },
      });
      return res.json({ cancelled: true, refunded: refundStatus === "succeeded", refundStatus });
    } catch (error) {
      // Keep the same idempotency key so a client retry can recover the Stripe result without duplicating a refund.
      await Order.updateOne({ _id: claimed._id }, { $unset: { refundLockUntil: 1 } });
      throw error;
    }
  } catch (e) {
    next(e);
  }
});

// ── GET /api/v1/orders/me ──────────────────────────────────────────────────
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page || 1));
    const items = await Order.find({ userId: req.auth!.userId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * 10)
      .limit(10)
      .lean();
    res.json({ items, page });
  } catch (e) {
    next(e);
  }
});

// ── GET /api/v1/orders/:id ─────────────────────────────────────────────────
router.get("/:id", requireAuth, async (req, res, next) => {
  try {
    let order = await Order.findOne({
      _id: req.params.id,
      userId: req.auth!.userId,
    }).lean();

    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.refundStatus === "processing" && order.refundReference) {
      try {
        const refund = await stripeService.retrieveOrderRefund(order.refundReference);
        const refundStatus = refund.status === "succeeded" ? "succeeded" : ["failed", "canceled"].includes(refund.status ?? "") ? "failed" : "processing";
        await Order.updateOne({ _id: order._id, refundReference: refund.id }, {
          $set: {
            refundStatus,
            ...(refundStatus === "succeeded" ? { paymentStatus: "refunded" } : {}),
          },
          $unset: { ...(refundStatus === "failed" ? { refundIdempotencyKey: 1 } : {}) },
        });
        order = await Order.findById(order._id).lean();
      } catch (error) {
        console.error("Could not refresh Stripe refund status:", error);
      }
    }
    res.set("Cache-Control", "no-store").json({ order });
  } catch (e) {
    next(e);
  }
});

export default router;
