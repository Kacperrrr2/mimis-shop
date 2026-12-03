import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env.js";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];
const MAX_FILE_SIZE_MB = 10;

function detectedMimeType(buffer: Buffer): string | undefined {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "image/jpeg";
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buffer.length >= 6 && ["GIF87a", "GIF89a"].includes(buffer.toString("ascii", 0, 6))) return "image/gif";
  if (buffer.length >= 12 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  if (buffer.length >= 5 && buffer.toString("ascii", 0, 5) === "%PDF-") return "application/pdf";
  return undefined;
}

export async function uploadDesign(
  fileBuffer: Buffer,
  mimetype: string,
  _originalName: string
): Promise<{ url: string; publicId: string }> {
  // Validate mime type
  if (!ALLOWED_MIME_TYPES.includes(mimetype)) {
    throw new Error(`File type not allowed. Accepted: JPG, PNG, WEBP, GIF, PDF`);
  }

  // Do not trust the client-provided Content-Type; require the file signature to match it.
  if (detectedMimeType(fileBuffer) !== mimetype) {
    throw new Error("File content does not match its declared type");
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
