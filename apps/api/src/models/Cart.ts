import { Schema, model } from "mongoose";
const schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", unique: true, index: true },
  items: [{ productId: { type: Schema.Types.ObjectId, ref: "Product" }, quantity: Number, customization: Schema.Types.Mixed }]
}, { timestamps: true });
export const Cart = model("Cart", schema);
