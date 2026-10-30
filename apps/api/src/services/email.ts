import { Resend } from "resend";
import { env } from "../config/env.js";

const resend = new Resend(env.RESEND_API_KEY);

function escapeHtml(value: string | number): string {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]!);
}

async function sendEmail(
  payload: Parameters<typeof resend.emails.send>[0],
  idempotencyKey: string,
): Promise<string> {
  const result = await resend.emails.send(payload, { idempotencyKey });
  if (result.error) throw new Error(`Resend ${result.error.name}: ${result.error.message}`);
  if (!result.data?.id) throw new Error("Resend did not return an email ID");
  return result.data.id;
}

export type OrderEmailData = {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  items: { name: string; quantity: number; unitPrice: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: {
    firstName: string;
    lastName: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
};

// ── Customer confirmation email ────────────────────────────────────────────
export async function sendOrderConfirmation(order: OrderEmailData, idempotencyKey: string) {
  const itemRows = order.items
    .map(
      (i) =>
        `<tr>
          <td style="padding:8px 0;border-bottom:1px solid #f0ebe5">${escapeHtml(i.name)} × ${i.quantity}</td>
          <td style="padding:8px 0;border-bottom:1px solid #f0ebe5;text-align:right">${(i.unitPrice * i.quantity).toFixed(2)} PLN</td>
        </tr>`
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <body style="font-family:Georgia,serif;background:#faf8f5;margin:0;padding:0">
      <div style="max-width:560px;margin:40px auto;background:#fff;padding:40px;border:1px solid #e8e0d8">
        <h1 style="font-size:28px;margin:0 0 8px">Order confirmed ✓</h1>
        <p style="color:#8a7968;margin:0 0 24px">Thank you, ${escapeHtml(order.customerName)}! We've received your order.</p>

        <p style="margin:0 0 4px;font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:#8a7968">Order number</p>
        <p style="font-family:monospace;font-size:16px;font-weight:bold;margin:0 0 24px">${escapeHtml(order.orderNumber)}</p>

        <table style="width:100%;border-collapse:collapse;font-size:14px">
          ${itemRows}
          <tr>
            <td style="padding:8px 0;color:#8a7968">Subtotal</td>
            <td style="padding:8px 0;text-align:right;color:#8a7968">${order.subtotal.toFixed(2)} PLN</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#8a7968">Shipping</td>
            <td style="padding:8px 0;text-align:right;color:#8a7968">${order.shipping === 0 ? "Free" : `${order.shipping.toFixed(2)} PLN`}</td>
          </tr>
          <tr>
            <td style="padding:12px 0 0;font-weight:bold;font-size:16px">Total</td>
            <td style="padding:12px 0 0;text-align:right;font-weight:bold;font-size:16px">${order.total.toFixed(2)} PLN</td>
          </tr>
        </table>

        <div style="margin:32px 0 0;padding:16px;background:#faf8f5;font-size:14px">
          <p style="margin:0 0 4px;font-weight:bold">Shipping to</p>
          <p style="margin:0;color:#8a7968">
            ${escapeHtml(order.shippingAddress.firstName)} ${escapeHtml(order.shippingAddress.lastName)}<br>
            ${escapeHtml(order.shippingAddress.street)}<br>
            ${escapeHtml(order.shippingAddress.postalCode)} ${escapeHtml(order.shippingAddress.city)}<br>
            ${escapeHtml(order.shippingAddress.country)}
          </p>
        </div>

        <p style="margin:32px 0 0;font-size:13px;color:#8a7968">
          We'll send you an update when your order is shipped.
          If you have any questions, reply to this email.
        </p>

        <p style="margin:24px 0 0;font-size:13px;color:#8a7968">— MIMI Print Studio</p>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    from: env.RESEND_FROM,
    to: order.customerEmail,
    subject: `Order confirmed — ${order.orderNumber}`,
    html,
  }, idempotencyKey);
}

// ── Shop owner notification ────────────────────────────────────────────────
export async function sendOwnerNotification(order: OrderEmailData, idempotencyKey: string) {
  const itemList = order.items
    .map((i) => `${escapeHtml(i.name)} × ${i.quantity} — ${(i.unitPrice * i.quantity).toFixed(2)} PLN`)
    .join("\n");

  const html = `
    <!DOCTYPE html>
    <html>
    <body style="font-family:Arial,sans-serif;background:#f5f5f5;margin:0;padding:0">
      <div style="max-width:560px;margin:40px auto;background:#fff;padding:32px;border:1px solid #ddd">
        <h2 style="margin:0 0 16px">🛍️ New order — ${escapeHtml(order.orderNumber)}</h2>

        <p><strong>Customer:</strong> ${escapeHtml(order.customerName)} (${escapeHtml(order.customerEmail)})</p>
        <p><strong>Total:</strong> ${order.total.toFixed(2)} PLN</p>

        <p><strong>Items:</strong></p>
        <pre style="background:#f5f5f5;padding:12px;font-size:13px">${itemList}</pre>

        <p><strong>Ship to:</strong><br>
        ${escapeHtml(order.shippingAddress.firstName)} ${escapeHtml(order.shippingAddress.lastName)}<br>
        ${escapeHtml(order.shippingAddress.street)}<br>
        ${escapeHtml(order.shippingAddress.postalCode)} ${escapeHtml(order.shippingAddress.city)}
        </p>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    from: env.RESEND_FROM,
    to: env.SHOP_OWNER_EMAIL,
    subject: `New order ${order.orderNumber} — ${order.total.toFixed(2)} PLN`,
    html,
  }, idempotencyKey);
}
