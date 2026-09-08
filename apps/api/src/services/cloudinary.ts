import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env.js";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];
const MAX_FILE_SIZE_MB = 10;

export async function uploadDesign(
  fileBuffer: Buffer,
  mimetype: string,
  originalName: string
): Promise<{ url: string; publicId: string }> {
  // Validate mime type
  if (!ALLOWED_MIME_TYPES.includes(mimetype)) {
    throw new Error(`File type not allowed. Accepted: JPG, PNG, WEBP, GIF, PDF`);
  }

  // Validate file size
  const sizeMb = fileBuffer.byteLength / (1024 * 1024);
  if (sizeMb > MAX_FILE_SIZE_MB) {
    throw new Error(`File too large. Maximum size is ${MAX_FILE_SIZE_MB}MB`);
  }

  // Upload to Cloudinary
  const result = await new Promise<{ secure_url: string; public_id: string }>(
    (resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "mimi-shop/designs",
          resource_type: "auto",
          use_filename: true,
          unique_filename: true,
          // Restrict transformations for security
          allowed_formats: ["jpg", "jpeg", "png", "webp", "gif", "pdf"],
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result as any);
        }
      );
      uploadStream.end(fileBuffer);
    }
  );

  return { url: result.secure_url, publicId: result.public_id };
}
