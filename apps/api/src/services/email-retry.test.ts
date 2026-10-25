import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emailDeliveryKey, emailRetryDelay } from "./email-retry.js";

describe("retryable order email delivery", () => {
  it("uses a stable per-order and recipient key to deduplicate queued mail", () => {
    assert.equal(emailDeliveryKey("order-123", "customer"), "order-123:customer");
    assert.equal(emailDeliveryKey("order-123", "owner"), "order-123:owner");
    assert.notEqual(emailDeliveryKey("order-123", "customer"), emailDeliveryKey("order-123", "owner"));
  });

  it("backs off after failures and caps retries at one hour", () => {
    assert.equal(emailRetryDelay(1), 30_000);
    assert.equal(emailRetryDelay(2), 60_000);
    assert.equal(emailRetryDelay(8), 60 * 60_000);
    assert.equal(emailRetryDelay(20), 60 * 60_000);
  });
});
