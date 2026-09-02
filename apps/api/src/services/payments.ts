export type CreatePaymentInput = { orderId: string; amount: number; currency: string; returnUrl: string };
export interface PaymentProvider { createPayment(input: CreatePaymentInput): Promise<{ paymentReference: string; redirectUrl?: string }>; verifyWebhook(payload: unknown, signature?: string): Promise<{ paymentReference: string; status: "paid" | "failed" }> }
export class PlaceholderPaymentProvider implements PaymentProvider {
  async createPayment() { throw new Error("Payment provider not configured. Connect a BLIK/card/Apple Pay capable provider."); }
  async verifyWebhook() { throw new Error("Payment provider not configured."); }
}
export const paymentProvider: PaymentProvider = new PlaceholderPaymentProvider();
