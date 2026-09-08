import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const files = [
  { file: "../../../apps/web/src/assets/hero-img.webp",           public_id: "mimi-shop/site/hero-img" },
  { file: "../../../apps/web/src/assets/hero-img1.png",           public_id: "mimi-shop/site/hero-img1" },
  { file: "../../../apps/web/src/assets/in-loving-memories.png",  public_id: "mimi-shop/site/in-loving-memories" },
  { file: "../../../apps/web/src/assets/special-occasion.png",    public_id: "mimi-shop/site/special-occasion" },
  { file: "../../../apps/web/src/assets/others.png",              public_id: "mimi-shop/site/others" },
  { file: "../../../apps/web/src/assets/business-card.png",       public_id: "mimi-shop/site/business-card" },
];

console.log("Uploading images to Cloudinary...\n");

for (const { file, public_id } of files) {
  const fullPath = path.resolve(__dirname, file);
  try {
    const result = await cloudinary.uploader.upload(fullPath, {
      public_id,
      overwrite: true,
      resource_type: "image",
    });
    console.log(`✓ ${path.basename(file)}`);
    console.log(`  ${result.secure_url}\n`);
  } catch (err: any) {
    console.error(`✗ ${path.basename(file)}: ${err.message ?? JSON.stringify(err)}\n`);
  }
}

console.log("Done!");
