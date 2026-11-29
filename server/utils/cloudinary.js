
import "dotenv/config";
import cloudinary from "./utils/cloudinary.js";

console.log("Cloudinary credentials present:", {
  cloudName: !!process.env.CLOUDINARY_CLOUD_NAME,
  apiKey: !!process.env.CLOUDINARY_API_KEY,
  apiSecret: !!process.env.CLOUDINARY_API_SECRET,
});

try {
  const result = await cloudinary.api.ping();
  console.log("Cloudinary connection successful:", result);
} catch (error) {
  console.error("Cloudinary connection failed:", {
    message: error.message,
    http_code: error.http_code,
    name: error.name,
  });
}
