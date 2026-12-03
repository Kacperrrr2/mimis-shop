import type { NextFunction, Request, Response } from "express";
import { clerkMiddleware, getAuth } from "@clerk/express";
import { User } from "../models/User.js";

// Extend Express Request with auth info
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: { userId: string; role: "customer" | "admin" };
    }
  }
}

// Global Clerk middleware — attaches session state to every request
export { clerkMiddleware };

// Route-level guard — rejects unauthenticated requests and loads role from MongoDB
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const auth = getAuth(req);
  if (!auth.userId) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    // Load role from MongoDB (Clerk doesn't store our custom roles)
    const user = await User.findOne({ clerkId: auth.userId }).select("role").lean();
    req.auth = {
      userId: auth.userId,
      role: (user?.role as "customer" | "admin") ?? "customer",
    };
    next();
  } catch (e) {
    next(e);
  }
}

// Route-level guard — rejects non-admin requests (must come after requireAuth)
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role !== "admin") {
    return res.status(403).json({ message: "Admin only" });
  }
  next();
}
