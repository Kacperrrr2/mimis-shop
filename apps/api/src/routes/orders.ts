import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { Order } from "../models/Order.js";
const router = Router();
router.get("/me", requireAuth, async (req, res) => { const page = Math.max(1, Number(req.query.page || 1)); const items = await Order.find({ userId: req.auth!.sub }).sort({ createdAt: -1 }).skip((page-1)*10).limit(10).lean(); res.json({ items, page }); });
export default router;
