import Stripe from "stripe";
import { env } from "../config/env.js";

// ── Stripe client ──────────────────────────────────────────────────────────
export const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  apiVersion: "2026-08-26.dahlia",
});

// ── Checkout session input ─────────────────────────────────────────────────
export type CheckoutSessionInput = {
  orderId: string;
  orderNumber: string;
  items: { name: string; quantity: number; unitPrice: number }[];
  shipping: number;
  customerEmail: string;
  returnUrl: string;
};

// ── Create a Stripe Checkout Session ──────────────────────────────────────
export async function createCheckoutSession(input: CheckoutSessionInput, idempotencyKey?: string) {
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = input.items.map((item) => ({
    price_data: {
      currency: "pln",
      product_data: { name: item.name },
      unit_amount: Math.round(item.unitPrice * 100), // Stripe uses grosz (cents)
    },
    quantity: item.quantity,
  }));

  // Add shipping as a line item if applicable
  if (input.shipping > 0) {
    lineItems.push({
      price_data: {
        currency: "pln",
        product_data: { name: "Shipping" },
        unit_amount: Math.round(input.shipping * 100),
      },
      quantity: 1,
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    customer_email: input.customerEmail,
    metadata: { orderId: input.orderId, orderNumber: input.orderNumber },
    success_url: `${input.returnUrl}?status=success`,
    cancel_url: `${input.returnUrl}?status=cancelled`,
    payment_method_types: ["card", "blik", "p24"],
  }, idempotencyKey ? { idempotencyKey } : undefined);

  return session;
}

export async function retrieveCheckoutSession(sessionId: string) {
  return stripe.checkout.sessions.retrieve(sessionId);
}

export async function expireCheckoutSession(sessionId: string) {
  return stripe.checkout.sessions.expire(sessionId);
}

export async function createOrderRefund(paymentIntentId: string, orderId: string, attempt: number) {
  return stripe.refunds.create({
    payment_intent: paymentIntentId,
    reason: "requested_by_customer",
    metadata: { orderId },
  }, { idempotencyKey: `order:${orderId}:refund:${attempt}` });
}

export async function retrieveOrderRefund(refundId: string) {
  return stripe.refunds.retrieve(refundId);
}

// ── Verify Stripe webhook signature ───────────────────────────────────────
export function constructWebhookEvent(payload: Buffer, signature: string) {
  return stripe.webhooks.constructEvent(payload, signature, env.STRIPE_WEBHOOK_SECRET);
}

// ── Legacy payment abstraction (kept for compatibility) ────────────────────
export type CreatePaymentInput = {
  orderId: string;
  amount: number;
  currency: string;
  returnUrl: string;
};

export const stripeService = { createCheckoutSession, retrieveCheckoutSession, expireCheckoutSession, createOrderRefund, retrieveOrderRefund, constructWebhookEvent };
