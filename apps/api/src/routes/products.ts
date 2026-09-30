import { Router } from "express";
import { z } from "zod";
import { Product } from "../models/Product.js";
const router = Router();
router.get("/", async (req, res) => {
  const query = z.object({ category: z.string().max(100).optional(), page: z.coerce.number().int().min(1).max(100_000).default(1), limit: z.coerce.number().int().min(1).max(50).default(12), q: z.string().max(100).optional() }).parse(req.query);
  const filter: any = { active: true }; if (query.category) filter.category = query.category; if (query.q) filter.name = { $regex: query.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  const [items, total] = await Promise.all([Product.find(filter).skip((query.page - 1) * query.limit).limit(query.limit).lean(), Product.countDocuments(filter)]);
  res.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300"); res.json({ items, total, page: query.page, pages: Math.ceil(total / query.limit) });
});
router.get("/:slug", async (req, res) => { const product = await Product.findOne({ slug: req.params.slug, active: true }).lean(); if (!product) return res.status(404).json({ message: "Product not found" }); res.set("Cache-Control", "public, max-age=120"); res.json({ product }); });
export default router;
