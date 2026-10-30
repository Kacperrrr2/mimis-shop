import { Schema, model } from "mongoose";

const emailDeliverySchema = new Schema({
  key: { type: String, required: true, unique: true },
  orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true },
  kind: { type: String, enum: ["customer", "owner"], required: true },
  status: { type: String, enum: ["pending", "sending", "sent"], default: "pending", index: true },
  attempts: { type: Number, default: 0 },
  providerId: String,
  nextAttemptAt: { type: Date, default: Date.now, index: true },
  lockedAt: Date,
  lastError: String,
}, { timestamps: true });

export const EmailDelivery = model("EmailDelivery", emailDeliverySchema);
