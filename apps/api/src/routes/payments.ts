import { Router } from "express";
import { paymentProvider } from "../services/payments.js";
const router = Router();
router.post("/create", async (req, res, next) => { try { const result = await paymentProvider.createPayment(req.body); res.json(result); } catch (e) { next(e); } });
router.post("/webhook", async (req, res, next) => { try { const result = await paymentProvider.verifyWebhook(req.body, req.header("x-signature")); res.json(result); } catch (e) { next(e); } });
export default router;
