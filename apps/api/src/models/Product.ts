import { Schema, model } from "mongoose";
const bulkTier = new Schema({ min: Number, max: Number, unitPrice: Number }, { _id: false });
const productOption = new Schema({ name: { type: String, required: true }, values: { type: [String], required: true } }, { _id: false });
const productStyle = new Schema({ name: { type: String, required: true }, image: { type: String, required: true } }, { _id: false });
const productSchema = new Schema({
  name: { type: String, required: true }, slug: { type: String, required: true, unique: true, index: true },
  description: String, category: { type: String, required: true, index: true }, images: [String],
  basePrice: { type: Number, required: true }, salePrice: Number, sku: { type: String, index: true },
  stock: { type: Number, default: 0 }, active: { type: Boolean, default: true, index: true },
  minimumOrderQuantity: { type: Number, default: 1 }, bulkPricing: [bulkTier],
  options: { type: [productOption], default: [] },
  styles: { type: [productStyle], default: [] },
  customizationOptions: { upload: Boolean, text: Boolean, notes: Boolean, sizes: [String], variants: [String] }
}, { timestamps: true });
export const Product = model("Product", productSchema);
