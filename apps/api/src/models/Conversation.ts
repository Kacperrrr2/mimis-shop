import { Schema, model } from "mongoose";

const messageSchema = new Schema({
  body: { type: String, required: true, maxlength: 5000 },
  sender: { type: String, enum: ["customer", "admin"], required: true },
  createdAt: { type: Date, default: Date.now },
}, { _id: true });

const conversationSchema = new Schema({
  userId: { type: String, required: true, index: true },
  subject: { type: String, default: "Support" },
  category: { type: String, enum: ["pre-sale", "shipping", "delivery", "payment", "return", "refund", "general"], default: "general" },
  orderId: { type: Schema.Types.ObjectId, ref: "Order", default: null },
  status: { type: String, enum: ["open", "closed"], default: "open" },
  messages: [messageSchema],
}, { timestamps: true });

export const Conversation = model("Conversation", conversationSchema);
