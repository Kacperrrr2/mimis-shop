import { Schema, model } from "mongoose";

const addressSchema = new Schema(
  {
    label: String,
    firstName: String,
    lastName: String,
    company: String,
    street: String,
    buildingNumber: String,
    apartmentNumber: String,
    postalCode: String,
    city: String,
    country: { type: String, default: "Poland" },
    phone: String,
  },
  { _id: true }
);

const userSchema = new Schema(
  {
    // Clerk user ID — the primary identifier linking Clerk to MongoDB
    clerkId: { type: String, required: true, unique: true, index: true },
    email: { type: String, sparse: true, lowercase: true },
    name: { type: String },
    avatar: String,
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    addresses: [addressSchema],
  },
  { timestamps: true }
);

export const User = model("User", userSchema);
