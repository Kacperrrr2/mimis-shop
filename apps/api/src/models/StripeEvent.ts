import { Schema, model } from "mongoose";

const stripeEventSchema = new Schema({
  eventId: { type: String, required: true, unique: true },
  status: { type: String, enum: ["processing", "processed"], default: "processing", index: true },
  lockedAt: { type: Date, default: Date.now },
  processedAt: Date,
}, { timestamps: true });

export const StripeEvent = model("StripeEvent", stripeEventSchema);
