import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canRetryPayment, checkoutRetryIdempotencyKey, checkoutSessionIsPaid, isCurrentCheckoutFailure } from "./checkout-retry.js";

describe("checkout retry safety", () => {
  it("only permits retry for unpaid or unsuccessful orders", () => {
    assert.equal(canRetryPayment("pending"), true);
    assert.equal(canRetryPayment("failed"), true);
    assert.equal(canRetryPayment("expired"), true);
    assert.equal(canRetryPayment("paid"), false);
    assert.equal(canRetryPayment("refunded"), false);
  });

  it("uses a different Stripe idempotency key for each order retry attempt", () => {
    assert.equal(checkoutRetryIdempotencyKey("order-1", 1), "order:order-1:checkout:1");
    assert.notEqual(checkoutRetryIdempotencyKey("order-1", 1), checkoutRetryIdempotencyKey("order-1", 2));
  });

  it("only reconciles sessions that Stripe marks complete and paid", () => {
    assert.equal(checkoutSessionIsPaid("complete", "paid"), true);
    assert.equal(checkoutSessionIsPaid("complete", "unpaid"), false);
    assert.equal(checkoutSessionIsPaid("open", "paid"), false);
  });

  it("ignores delayed failure or expiry events from an older Checkout session", () => {
    assert.equal(isCurrentCheckoutFailure("pending", "cs_new", "cs_old"), false);
    assert.equal(isCurrentCheckoutFailure("pending", "cs_new", "cs_new"), true);
    assert.equal(isCurrentCheckoutFailure("paid", "cs_new", "cs_new"), false);
  });
});
