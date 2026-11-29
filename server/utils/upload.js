import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  debug: true,
});

try {
  console.log("Starting direct upload...");

  const result = await cloudinary.uploader.upload("./test-image.jpg", {
    use_filename: true,
    folder: "blog-posts",
    resource_type: "image",
    timeout: 120000,
  });

  console.log("UPLOAD SUCCESSFUL:", result.secure_url);
} catch (error) {
  console.log("COMPLETE ERROR:");
  console.dir(error.error, { depth: 10 });

  console.log("ERROR MESSAGE:", error.error?.message);
  console.log("HTTP CODE:", error.error?.http_code);
  console.log("ERROR NAME:", error.error?.name);
}
