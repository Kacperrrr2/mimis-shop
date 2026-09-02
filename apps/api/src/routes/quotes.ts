import { Router } from "express";
import { z } from "zod";
import { BulkQuote } from "../models/BulkQuote.js";
const router = Router();
const schema = z.object({ companyName: z.string().optional(), nip: z.string().optional(), contactPerson: z.string().min(2), email: z.string().email(), phone: z.string().optional(), product: z.string().min(2), quantity: z.coerce.number().min(10), deadline: z.string().optional(), message: z.string().max(3000).optional(), fileUrl: z.string().url().optional() });
router.post("/", async (req, res) => { const data = schema.parse(req.body); const quote = await BulkQuote.create(data); res.status(201).json({ quote }); });
export default router;
