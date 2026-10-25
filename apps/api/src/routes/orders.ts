import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { stripeService } from "../services/payments.js";
import { canRetryPayment, checkoutRetryIdempotencyKey, checkoutSessionIsPaid } from "../services/checkout-retry.js";
import { queueOrderEmails } from "../services/email-delivery.js";

const router = Router();

// ── POST /api/v1/orders ────────────────────────────────────────────────────
const createOrderSchema = z.object({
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

    // Fetch all products in one query
    const productIds = [...new Set(data.items.map((i) => i.productId))];
    const products = await Product.find({ _id: { $in: productIds }, active: true }).lean();

    if (products.length !== productIds.length) {
      return res.status(400).json({ message: "One or more products not found or unavailable" });
    }

    for (const item of data.items) {
      const product = products.find((p) => String(p._id) === item.productId)!;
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

    const order = await Order.create({
      orderNumber,
      userId: req.auth!.userId,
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

    // Create Stripe Checkout Session
    const session = await stripeService.createCheckoutSession({
      orderId: String(order._id),
      orderNumber: order.orderNumber!,
      items: orderItems.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      })),
      shipping,
      customerEmail: data.customer.email,
      returnUrl: `${process.env.WEB_ORIGIN}/order/${order._id}`,
    });

    // Save Stripe session ID as payment reference
    await Order.findByIdAndUpdate(order._id, { paymentReference: session.id });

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
    }, { $set: { checkoutLockUntil: new Date(now.getTime() + 2 * 60_000) }, $inc: { checkoutAttempt: 1 } }, { new: true }).lean();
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
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.auth!.userId,
    }).lean();

    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ order });
  } catch (e) {
    next(e);
  }
});

export default router;
