import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { uploadDesign } from "../services/cloudinary.js";

const router = Router();

// All admin routes require auth + admin role
router.use(requireAuth, requireAdmin);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// ── ORDERS ─────────────────────────────────────────────────────────────────

// GET /api/v1/admin/orders
router.get("/orders", async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = 20;
    const filter: any = {};

    if (req.query.paymentStatus) filter.paymentStatus = req.query.paymentStatus;
    if (req.query.orderStatus) filter.orderStatus = req.query.orderStatus;

    const [items, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Order.countDocuments(filter),
    ]);

    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (e) {
    next(e);
  }
});

// PATCH /api/v1/admin/orders/:id
const updateOrderSchema = z.object({
  orderStatus: z.enum(["new", "processing", "shipped", "delivered", "cancelled"]).optional(),
  paymentStatus: z.enum(["pending", "paid", "failed", "refunded", "expired", "cancelled"]).optional(),
});

router.patch("/orders/:id", async (req, res, next) => {
  try {
    const data = updateOrderSchema.parse(req.body);
    const order = await Order.findByIdAndUpdate(req.params.id, data, { new: true }).lean();
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ order });
  } catch (e) {
    next(e);
  }
});

// ── PRODUCTS ───────────────────────────────────────────────────────────────

// GET /api/v1/admin/products
router.get("/products", async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = 20;
    const [items, total] = await Promise.all([
      Product.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Product.countDocuments(),
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (e) {
    next(e);
  }
});

// POST /api/v1/admin/products (with optional image upload)
const productSchema = z.object({
  name: z.string().trim().min(1),
  slug: z.string().trim().min(1),
  category: z.string().trim().min(1),
  description: z.string().optional(),
  basePrice: z.coerce.number().positive(),
  sku: z.string().optional(),
  stock: z.coerce.number().default(0),
  active: z.coerce.boolean().default(true),
  options: z.preprocess((value) => {
    if (typeof value !== "string") return value;
    try { return JSON.parse(value || "[]"); } catch { return value; }
  }, z.array(z.object({ name: z.string().trim().min(1), values: z.array(z.string().trim().min(1)).min(1) })).default([])),
  styles: z.preprocess((value) => {
    if (typeof value !== "string") return value;
    try { return JSON.parse(value || "[]"); } catch { return value; }
  }, z.array(z.object({ name: z.string().trim().min(1), image: z.string().optional() })).default([])),
});

router.post("/products", upload.any(), async (req, res, next) => {
  try {
    const data = productSchema.parse(req.body);
    const files = (req.files ?? []) as Express.Multer.File[];
    const uploadedStyleFiles = new Map(files.filter((file) => file.fieldname.startsWith("styleImage_")).map((file) => [Number(file.fieldname.slice("styleImage_".length)), file]));

    let images: string[] = [];
    const imageFile = files.find((file) => file.fieldname === "image");
    if (imageFile) {
      const { url } = await uploadDesign(imageFile.buffer, imageFile.mimetype, imageFile.originalname);
      images = [url];
    }

    const styles = await Promise.all(data.styles.map(async (style, index) => {
      const file = uploadedStyleFiles.get(index);
      if (!file) throw new Error(`Upload an image for style “${style.name}”`);
      const { url } = await uploadDesign(file.buffer, file.mimetype, file.originalname);
      return { name: style.name, image: url };
    }));
    const product = await Product.create({ ...data, styles, images });
    res.status(201).json({ product });
  } catch (e) {
    next(e);
  }
});

// PATCH /api/v1/admin/products/:id (with optional image upload)
router.patch("/products/:id", upload.any(), async (req, res, next) => {
  try {
    const data = productSchema.partial().parse(req.body);
    const files = (req.files ?? []) as Express.Multer.File[];
    const uploadedStyleFiles = new Map(files.filter((file) => file.fieldname.startsWith("styleImage_")).map((file) => [Number(file.fieldname.slice("styleImage_".length)), file]));

    const update: any = { ...data };
    const imageFile = files.find((file) => file.fieldname === "image");
    if (imageFile) {
      const { url } = await uploadDesign(imageFile.buffer, imageFile.mimetype, imageFile.originalname);
      update.$push = { images: url };
      // Uploads are appended; the storefront uses the last image as the cover.
    }

    if (data.styles) {
      update.styles = await Promise.all(data.styles.map(async (style, index) => {
        const file = uploadedStyleFiles.get(index);
        if (file) {
          const { url } = await uploadDesign(file.buffer, file.mimetype, file.originalname);
          return { name: style.name, image: url };
        }
        if (style.image) return { name: style.name, image: style.image };
        throw new Error(`Upload an image for style “${style.name}”`);
      }));
    }

    const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true }).lean();
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ product });
  } catch (e) {
    next(e);
  }
});

// DELETE /api/v1/admin/products/:id
router.delete("/products/:id", async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (e) {
    next(e);
  }
});

export default router;
