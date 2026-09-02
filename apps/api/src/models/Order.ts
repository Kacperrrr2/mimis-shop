import { Schema, model } from "mongoose";
const orderItem = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: "Product" }, name: String, sku: String, quantity: Number,
  unitPrice: Number, customization: Schema.Types.Mixed
}, { _id: false });
const orderSchema = new Schema({
  orderNumber: { type: String, unique: true, index: true }, userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
  customer: Schema.Types.Mixed, items: [orderItem], shippingAddress: Schema.Types.Mixed, billingAddress: Schema.Types.Mixed,
  subtotal: Number, shipping: Number, discount: Number, tax: Number, total: Number, currency: { type: String, default: "PLN" },
  paymentStatus: { type: String, default: "pending", index: true }, paymentReference: String,
  orderStatus: { type: String, default: "new", index: true }, customerNotes: String
}, { timestamps: true });
export const Order = model("Order", orderSchema);
