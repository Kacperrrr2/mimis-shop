import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { User } from "../models/User.js";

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

export default router;
