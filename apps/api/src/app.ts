import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { ZodError } from "zod";
import { env } from "./config/env.js";
import { clerkMiddleware } from "./middleware/auth.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import quoteRoutes from "./routes/quotes.js";
import paymentRoutes from "./routes/payments.js";
import adminRoutes from "./routes/admin.js";
import uploadRoutes from "./routes/uploads.js";
import healthRoutes from "./routes/health.js";
import contactRoutes from "./routes/contact.js";

export const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(compression());
app.use(cors({ origin: env.WEB_ORIGIN, credentials: true }));
app.use(cookieParser());
// Stripe requires the exact request bytes to verify webhook signatures.
app.use("/api/v1/payments/webhook", express.raw({ type: "application/json", limit: "1mb" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

// Clerk — verifies the session token on every request
app.use(clerkMiddleware({ secretKey: env.CLERK_SECRET_KEY, publishableKey: env.CLERK_PUBLISHABLE_KEY }));

app.use("/api", rateLimit({ windowMs: 60_000, limit: 180, standardHeaders: true, legacyHeaders: false }));

app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/bulk-quotes", quoteRoutes);
app.use("/api/v1/contact", contactRoutes);
app.use("/api/v1/payments", paymentRoutes);
app.use("/api/v1/uploads", uploadRoutes);
app.use("/api/v1/admin", adminRoutes);

app.use((_req, res) => res.status(404).json({ message: "Not found" }));

app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);
  if (err instanceof ZodError) {
    const details = err.issues.map((issue) => `${issue.path.join(".") || "request"}: ${issue.message}`).join("; ");
    return res.status(400).json({ message: `Validation failed: ${details}`, issues: err.issues });
  }
  res.status(500).json({
    message: env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});
