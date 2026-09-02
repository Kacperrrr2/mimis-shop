import type { NextFunction, Request, Response } from "express";
import { verifyAccess } from "../utils/auth.js";

declare global { namespace Express { interface Request { auth?: { sub: string; role: "customer" | "admin" } } } }
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.access_token;
  if (!token) return res.status(401).json({ message: "Authentication required" });
  try { req.auth = verifyAccess(token); next(); }
  catch { return res.status(401).json({ message: "Invalid or expired session" }); }
}
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role !== "admin") return res.status(403).json({ message: "Admin only" });
  next();
}
