import { describe, it } from "node:test";
import assert from "node:assert/strict";
import Stripe from "stripe";

const secret = "whsec_test_secret";
const stripe = new Stripe("sk_test_placeholder", { apiVersion: "2026-08-26.dahlia" });
const payload = Buffer.from(JSON.stringify({
  id: "evt_test_signed",
  object: "event",
  api_version: "2026-08-26.dahlia",
  created: 1_800_000_000,
  data: { object: { id: "cs_test_123", object: "checkout.session", payment_status: "paid", metadata: { orderId: "order-123" } } },
  livemode: false,
  pending_webhooks: 1,
  request: { id: null, idempotency_key: null },
  type: "checkout.session.completed",
}));

describe("Stripe webhook signature verification", () => {
  it("accepts a correctly signed raw event", () => {
    const signature = stripe.webhooks.generateTestHeaderString({ payload: payload.toString("utf8"), secret, timestamp: Math.floor(Date.now() / 1000) });
    assert.equal(stripe.webhooks.constructEvent(payload, signature, secret).id, "evt_test_signed");
  });

  it("rejects an invalid signature", () => {
    assert.throws(() => stripe.webhooks.constructEvent(payload, "t=1,v1=invalid", secret));
  });
});
