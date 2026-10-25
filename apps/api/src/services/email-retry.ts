export function emailDeliveryKey(orderId: string, kind: "customer" | "owner") {
  return `${orderId}:${kind}`;
}

export function emailRetryDelay(attempts: number) {
  return Math.min(60 * 60_000, 30_000 * 2 ** Math.min(Math.max(attempts - 1, 0), 7));
}
