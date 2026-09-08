/**
 * Promote a user to admin by their Clerk user ID.
 *
 * Usage:
 *   npx tsx src/promote-admin.ts <clerkUserId>
 *
 * Example:
 *   npx tsx src/promote-admin.ts user_3Iy38rgafDrnO9Dc2QyBwCmnBwF
 *
 * Find your Clerk user ID in the Clerk dashboard → Users → click your user.
 */
import "dotenv/config";
import mongoose from "mongoose";
import { connectDb } from "./config/db.js";
import { User } from "./models/User.js";

const clerkId = process.argv[2];

if (!clerkId) {
  console.error("Usage: npx tsx src/promote-admin.ts <clerkUserId>");
  console.error("Find your Clerk user ID in the Clerk dashboard → Users");
  process.exit(1);
}

await connectDb();

// Find or create the user document
let user = await User.findOne({ clerkId });

if (!user) {
  user = await User.create({ clerkId, role: "admin" });
  console.log(`✓ Created new user and set role to admin`);
} else {
  await User.findByIdAndUpdate(user._id, { role: "admin" });
  console.log(`✓ Updated existing user role to admin`);
}

console.log(`  Clerk ID: ${clerkId}`);
console.log(`  Role: admin`);

await mongoose.disconnect();
