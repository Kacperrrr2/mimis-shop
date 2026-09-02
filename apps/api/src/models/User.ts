import { Schema, model } from "mongoose";
const addressSchema = new Schema({
  label: String, firstName: String, lastName: String, company: String, street: String,
  buildingNumber: String, apartmentNumber: String, postalCode: String, city: String,
  country: { type: String, default: "Poland" }, phone: String
}, { _id: true });
const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  name: { type: String, required: true },
  passwordHash: { type: String },
  avatar: String,
  authProvider: { type: String, enum: ["email", "google", "facebook"], default: "email" },
  role: { type: String, enum: ["customer", "admin"], default: "customer" },
  addresses: [addressSchema],
  refreshTokenHash: String
}, { timestamps: true });
export const User = model("User", userSchema);
