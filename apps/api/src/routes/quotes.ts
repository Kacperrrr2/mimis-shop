import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { BulkQuote } from "../models/BulkQuote.js";
const router = Router();
const submissionLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many quote requests. Please try again later." },
});
const schema = z.object({ companyName: z.string().optional(), nip: z.string().optional(), contactPerson: z.string().min(2), email: z.string().email(), phone: z.string().optional(), product: z.string().min(2), quantity: z.coerce.number().min(10), deadline: z.string().optional(), message: z.string().max(3000).optional(), fileUrl: z.string().url().optional() });
router.post("/", submissionLimit, async (req, res, next) => {
  try {
    const data = schema.parse(req.body);
    const quote = await BulkQuote.create(data);
    res.status(201).json({ quote });
  }
  catch (e) { next(e); }
});
export default router;
