import { EmailDelivery } from "../models/EmailDelivery.js";
import { Order } from "../models/Order.js";
import { sendOrderConfirmation, sendOwnerNotification } from "./email.js";
import { emailDeliveryKey, emailRetryDelay } from "./email-retry.js";

export async function queueOrderEmails(orderId: string) {
  await Promise.all((["customer", "owner"] as const).map((kind) => EmailDelivery.updateOne(
    { key: emailDeliveryKey(orderId, kind) },
    { $setOnInsert: { key: emailDeliveryKey(orderId, kind), orderId, kind, status: "pending", attempts: 0, nextAttemptAt: new Date() } },
    { upsert: true },
  )));
  await deliverPendingEmails();
}

export async function deliverPendingEmails() {
  const now = new Date();
  const stale = new Date(now.getTime() - 5 * 60_000);
  for (let i = 0; i < 20; i += 1) {
    const delivery = await EmailDelivery.findOneAndUpdate({
      $or: [
        { status: "pending", nextAttemptAt: { $lte: now } },
        { status: "sending", lockedAt: { $lte: stale } },
      ],
    }, { $set: { status: "sending", lockedAt: now }, $inc: { attempts: 1 } }, { new: true });
    if (!delivery) break;
    try {
      const order = await Order.findById(delivery.orderId).lean();
      if (!order) throw new Error("Order not found for queued email");
      const customer = (order.customer ?? {}) as { name?: string; email?: string };
      const shippingAddress = (order.shippingAddress ?? {}) as Record<string, string>;
      const data = {
        orderNumber: order.orderNumber ?? String(order._id),
        customerName: customer.name ?? "Customer",
        customerEmail: customer.email ?? "",
        items: (order.items ?? []) as { name: string; quantity: number; unitPrice: number }[],
        subtotal: order.subtotal ?? 0,
        shipping: order.shipping ?? 0,
        total: order.total ?? 0,
        shippingAddress: {
          firstName: shippingAddress.firstName ?? "", lastName: shippingAddress.lastName ?? "",
          street: shippingAddress.street ?? "", city: shippingAddress.city ?? "",
          postalCode: shippingAddress.postalCode ?? "", country: shippingAddress.country ?? "",
        },
      };
      let providerId: string;
      if (delivery.kind === "customer") {
        if (!data.customerEmail) throw new Error("Customer email is missing");
        providerId = await sendOrderConfirmation(data, delivery.key);
      } else {
        providerId = await sendOwnerNotification(data, delivery.key);
      }
      await EmailDelivery.updateOne({ _id: delivery._id }, {
        $set: { status: "sent", providerId },
        $unset: { lockedAt: 1, lastError: 1 },
      });
    } catch (error) {
      const attempts = delivery.attempts;
      const delayMs = emailRetryDelay(attempts);
      await EmailDelivery.updateOne({ _id: delivery._id }, { $set: {
        status: "pending", nextAttemptAt: new Date(Date.now() + delayMs),
        lastError: error instanceof Error ? error.message.slice(0, 1000) : String(error),
      }, $unset: { lockedAt: 1 } });
      console.error(`Order email ${delivery.key} failed; retry scheduled`, error);
    }
  }
}
