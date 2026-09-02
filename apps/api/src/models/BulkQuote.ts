import { Schema, model } from "mongoose";
const schema = new Schema({
  companyName: String, nip: String, contactPerson: { type: String, required: true }, email: { type: String, required: true },
  phone: String, product: { type: String, required: true }, quantity: { type: Number, required: true }, deadline: String,
  message: String, fileUrl: String, status: { type: String, enum: ["new", "reviewing", "quoted", "accepted", "closed"], default: "new" }
}, { timestamps: true });
export const BulkQuote = model("BulkQuote", schema);
