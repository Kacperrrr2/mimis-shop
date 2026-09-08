import { connectDb } from "./config/db.js";
import { Product } from "./models/Product.js";
import mongoose from "mongoose";

await connectDb();
await Product.deleteMany({});

await Product.insertMany([
  {
    name: "Square Photo Magnet",
    slug: "square-photo-magnet",
    category: "magnets",
    description: "Personalized square photo magnet — perfect for gifts, events and memories. Printed on high-quality gloss or matte material with a strong magnet backing.",
    basePrice: 3.49,
    sku: "MAG-SQ",
    stock: 1000,
    images: ["https://placehold.co/800x800/f5f0eb/a0856c?text=Square+Magnet"],
    customizationOptions: {
      upload: true,
      text: true,
      notes: true,
      sizes: ["5×5 cm", "7×7 cm"],
      variants: ["matte", "gloss"],
    },
    bulkPricing: [
      { min: 10, max: 49, unitPrice: 3.19 },
      { min: 50, max: 99, unitPrice: 2.99 },
      { min: 100, max: 499, unitPrice: 2.69 },
      { min: 500, unitPrice: 2.39 },
    ],
  },
  {
    name: "Round Photo Magnet",
    slug: "round-photo-magnet",
    category: "magnets",
    description: "Round personalized magnet with your own photo or design. Great for fridge decoration, wedding favours and promotional giveaways.",
    basePrice: 3.49,
    sku: "MAG-RD",
    stock: 1000,
    images: ["https://placehold.co/800x800/f5f0eb/a0856c?text=Round+Magnet"],
    customizationOptions: {
      upload: true,
      text: true,
      notes: true,
      sizes: ["Ø 5 cm", "Ø 7 cm"],
      variants: ["matte", "gloss"],
    },
    bulkPricing: [
      { min: 10, max: 49, unitPrice: 3.19 },
      { min: 50, max: 99, unitPrice: 2.99 },
      { min: 100, max: 499, unitPrice: 2.69 },
      { min: 500, unitPrice: 2.39 },
    ],
  },
  {
    name: "Cotton Tote Bag",
    slug: "cotton-tote-bag",
    category: "tote-bags",
    description: "Natural cotton tote bag with your custom print, logo or illustration. Sturdy long handles and a spacious main compartment.",
    basePrice: 19.90,
    sku: "BAG-COT",
    stock: 200,
    images: ["https://placehold.co/800x800/f5f0eb/a0856c?text=Tote+Bag"],
    customizationOptions: {
      upload: true,
      text: true,
      notes: true,
      variants: ["natural", "black"],
    },
  },
  {
    name: "Mould & Paint Plaster Kit",
    slug: "mould-paint-plaster-kit",
    category: "creative-kits",
    description: "A playful plaster figure kit with paints and a brush — great creative activity for children. Choose your favourite shape.",
    basePrice: 24.90,
    sku: "KIT-PLASTER",
    stock: 150,
    images: ["https://placehold.co/800x800/f5f0eb/a0856c?text=Plaster+Kit"],
    customizationOptions: {
      notes: true,
      variants: ["bear", "dinosaur", "unicorn"],
    },
  },
  {
    name: "Business Card Magnet",
    slug: "business-card-magnet",
    category: "business",
    description: "Custom business magnet with your logo, phone number and contact details. A memorable alternative to paper business cards.",
    basePrice: 2.90,
    sku: "MAG-B2B",
    stock: 5000,
    images: ["https://placehold.co/800x800/f5f0eb/a0856c?text=Business+Magnet"],
    minimumOrderQuantity: 50,
    customizationOptions: {
      upload: true,
      text: true,
      notes: true,
      sizes: ["5×9 cm", "7×10 cm"],
    },
    bulkPricing: [
      { min: 50, max: 99, unitPrice: 2.90 },
      { min: 100, max: 249, unitPrice: 2.60 },
      { min: 250, max: 499, unitPrice: 2.30 },
      { min: 500, unitPrice: 1.99 },
    ],
  },
]);

console.log("✓ Seeded 5 products");
await mongoose.disconnect();
