import { Schema, model } from "mongoose";
const orderItem = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: "Product" }, name: String, sku: String, quantity: Number,
  unitPrice: Number, customization: Schema.Types.Mixed
}, { _id: false });
const orderSchema = new Schema({
  orderNumber: { type: String, unique: true, index: true },
  userId: { type: String, index: true }, // Clerk user ID (e.g. user_xxx)
  checkoutRequestId: String,
  customer: Schema.Types.Mixed, items: [orderItem], shippingAddress: Schema.Types.Mixed, billingAddress: Schema.Types.Mixed,
  subtotal: Number, shipping: Number, discount: Number, tax: Number, total: Number, currency: { type: String, default: "PLN" },
  paymentStatus: { type: String, default: "pending", index: true }, paymentReference: String,
  checkoutAttempt: { type: Number, default: 0 }, checkoutLockUntil: Date,
  orderStatus: { type: String, default: "new", index: true }, customerNotes: String,
  cancelledAt: Date, cancellationReason: String,
  refundStatus: { type: String, enum: ["processing", "succeeded", "failed"] }, refundReference: String,
  refundAttempt: { type: Number, default: 0 }, refundIdempotencyKey: String, refundLockUntil: Date,
}, { timestamps: true });
orderSchema.index(
  { userId: 1, checkoutRequestId: 1 },
  { unique: true, partialFilterExpression: { checkoutRequestId: { $type: "string" } } },
);
export const Order = model("Order", orderSchema);
