import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middleware/auth.js";
import { uploadDesign } from "../services/cloudinary.js";

const router = Router();

// Store file in memory (we stream it to Cloudinary, never write to disk)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB hard limit
});

// POST /api/v1/uploads/design
// Authenticated — customer uploads their design file
router.post(
  "/design",
  requireAuth,
  upload.single("file"),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file provided" });
      }

      const { url, publicId } = await uploadDesign(
        req.file.buffer,
        req.file.mimetype,
        req.file.originalname
      );

      res.json({ url, publicId });
    } catch (e: any) {
      // Return validation errors as 400, not 500
      if (
        e.message?.includes("not allowed") ||
        e.message?.includes("too large")
      ) {
        return res.status(400).json({ message: e.message });
      }
      next(e);
    }
  }
);

export default router;
