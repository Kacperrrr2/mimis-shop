export function canRetryPayment(paymentStatus: string) {
  return ["pending", "failed", "expired"].includes(paymentStatus);
}

export function checkoutRetryIdempotencyKey(orderId: string, attempt: number) {
  return `order:${orderId}:checkout:${attempt}`;
}

export function checkoutSessionIsPaid(status: string | null, paymentStatus: string | null) {
  return status === "complete" && paymentStatus === "paid";
}

export function isCurrentCheckoutFailure(paymentStatus: string, paymentReference: string | null | undefined, eventSessionId: string) {
  return paymentStatus === "pending" && paymentReference === eventSessionId;
}
