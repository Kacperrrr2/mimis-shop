import { Router } from "express";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { z } from "zod";
import { User } from "../models/User.js";
import { env } from "../config/env.js";
import { requireAuth } from "../middleware/auth.js";
import { signAccess, signRefresh, verifyRefresh } from "../utils/auth.js";
const router = Router();
const credentials = z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(2).optional() });
function cookieOptions(maxAge: number) { return { httpOnly: true, secure: env.NODE_ENV === "production", sameSite: "lax" as const, domain: env.COOKIE_DOMAIN || undefined, maxAge }; }
async function setSession(res: any, user: any) {
  const payload = { sub: String(user._id), role: user.role as "customer" | "admin" };
  const access = signAccess(payload); const refresh = signRefresh(payload);
  user.refreshTokenHash = crypto.createHash("sha256").update(refresh).digest("hex"); await user.save();
  res.cookie("access_token", access, cookieOptions(15 * 60 * 1000));
  res.cookie("refresh_token", refresh, cookieOptions(30 * 24 * 60 * 60 * 1000));
}
router.post("/register", async (req, res, next) => { try {
  const data = credentials.extend({ name: z.string().min(2) }).parse(req.body);
  if (await User.exists({ email: data.email })) return res.status(409).json({ message: "Email already registered" });
  const user = await User.create({ email: data.email, name: data.name, passwordHash: await bcrypt.hash(data.password, 12) });
  await setSession(res, user); res.status(201).json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
} catch (e) { next(e); }});
router.post("/login", async (req, res, next) => { try {
  const data = credentials.parse(req.body); const user = await User.findOne({ email: data.email });
  if (!user?.passwordHash || !(await bcrypt.compare(data.password, user.passwordHash))) return res.status(401).json({ message: "Invalid credentials" });
  await setSession(res, user); res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
} catch (e) { next(e); }});
router.post("/refresh", async (req, res) => {
  const token = req.cookies?.refresh_token; if (!token) return res.status(401).json({ message: "No refresh token" });
  try { const payload = verifyRefresh(token); const user = await User.findById(payload.sub); if (!user?.refreshTokenHash) throw new Error();
    const digest = crypto.createHash("sha256").update(token).digest("hex"); if (digest !== user.refreshTokenHash) throw new Error();
    res.cookie("access_token", signAccess({ sub: String(user._id), role: user.role as any }), cookieOptions(15 * 60 * 1000)); return res.json({ ok: true });
  } catch { return res.status(401).json({ message: "Invalid refresh token" }); }
});
router.post("/logout", requireAuth, async (req, res) => { await User.findByIdAndUpdate(req.auth!.sub, { $unset: { refreshTokenHash: 1 } }); res.clearCookie("access_token"); res.clearCookie("refresh_token"); res.status(204).end(); });
router.get("/me", requireAuth, async (req, res) => { const user = await User.findById(req.auth!.sub).select("name email avatar role addresses"); res.json({ user }); });
router.get("/oauth/:provider", (req, res) => res.status(501).json({ message: `${req.params.provider} OAuth requires provider credentials. Add an OAuth adapter here.` }));
export default router;
