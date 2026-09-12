import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { Cart } from "../models/Cart.js";

const router = Router();

// Returns the current user's profile from MongoDB.
// Creates a user document on first login if one doesn't exist yet.
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const clerkId = req.auth!.userId;

    let user = await User.findOne({ clerkId }).select(
      "name email avatar role addresses"
    );

    // First time this user hits the API — create their profile
    if (!user) {
      user = await User.create({ clerkId });
      await user.populate("addresses");
    }

    res.json({ user });
  } catch (e) {
    next(e);
  }
});

// Permanently remove the signed-in user's profile and saved cart.
// Orders are retained as transaction records and are no longer linked to a profile.
router.delete("/me", requireAuth, async (req, res, next) => {
  try {
    const clerkId = req.auth!.userId;
    const user = await User.findOne({ clerkId }).select("_id").lean();
    if (user) await Cart.deleteOne({ userId: user._id });
    await User.deleteOne({ clerkId });
    res.status(204).end();
  } catch (e) {
    next(e);
  }
});

export default router;
