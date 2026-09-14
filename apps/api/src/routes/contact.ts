import { Router } from "express";
import { z } from "zod";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { Conversation } from "../models/Conversation.js";
import { Order } from "../models/Order.js";
import { User } from "../models/User.js";

const router = Router();
const messageSchema = z.object({ body: z.string().trim().min(1).max(5000), category: z.enum(["pre-sale", "shipping", "delivery", "payment", "return", "refund", "general"]).default("general"), orderId: z.string().optional() });

router.use(requireAuth);

router.get("/admin", requireAdmin, async (_req, res, next) => {
  try {
    const conversations = await Conversation.find().populate("orderId", "orderNumber createdAt").sort({ updatedAt: -1 }).lean();
    const userIds = [...new Set(conversations.map((conversation) => conversation.userId))];
    const users = await User.find({ clerkId: { $in: userIds } }).select("clerkId name email").lean();
    const userMap = new Map(users.map((user) => [user.clerkId, { name: user.name, email: user.email }]));
    res.json({ conversations: conversations.map((conversation) => ({ ...conversation, customer: userMap.get(conversation.userId) ?? { email: conversation.userId } })) });
  } catch (e) { next(e); }
});

router.post("/admin/:id/messages", requireAdmin, async (req, res, next) => {
  try {
    const data = messageSchema.pick({ body: true }).parse(req.body);
    const conversation = await Conversation.findByIdAndUpdate(req.params.id, { $push: { messages: { body: data.body, sender: "admin" } } }, { new: true }).lean();
    if (!conversation) return res.status(404).json({ message: "Conversation not found" });
    res.json({ conversation });
  } catch (e) { next(e); }
});

router.get("/", async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ userId: req.auth!.userId }).populate("orderId", "orderNumber createdAt").sort({ updatedAt: -1 }).lean();
    res.json({ conversations });
  } catch (e) { next(e); }
});

router.get("/orders", async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.auth!.userId }).select("_id orderNumber createdAt").sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (e) { next(e); }
});

router.post("/", async (req, res, next) => {
  try {
    const data = messageSchema.parse(req.body);
    if (data.orderId) {
      const order = await Order.findOne({ _id: data.orderId, userId: req.auth!.userId }).select("_id");
      if (!order) return res.status(400).json({ message: "Order not found" });
    }
    const conversation = await Conversation.create({
      userId: req.auth!.userId,
      subject: data.category,
      category: data.category,
      orderId: data.orderId || null,
      messages: [{ body: data.body, sender: "customer" }],
    });
    res.status(201).json({ conversation });
  } catch (e) { next(e); }
});

router.post("/:id/messages", async (req, res, next) => {
  try {
    const data = messageSchema.pick({ body: true }).parse(req.body);
    const conversation = await Conversation.findOneAndUpdate(
      { _id: req.params.id, userId: req.auth!.userId, status: "open" },
      { $push: { messages: { body: data.body, sender: "customer" } } },
      { new: true }
    ).lean();
    if (!conversation) return res.status(404).json({ message: "Conversation not found" });
    res.json({ conversation });
  } catch (e) { next(e); }
});

export default router;
