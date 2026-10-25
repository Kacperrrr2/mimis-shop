import "dotenv/config";
import { app } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { deliverPendingEmails } from "./services/email-delivery.js";

async function start() {
  try {
    await connectDb();
    const retryEmails = () => deliverPendingEmails().catch((err) => console.error("Email delivery retry failed:", err));
    retryEmails();
    setInterval(retryEmails, 30_000).unref();
    console.log("✓ Connected to MongoDB");

    app.listen(env.PORT, "0.0.0.0", () =>
      console.log(`✓ MIMI API listening on http://0.0.0.0:${env.PORT}`)
    );
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
