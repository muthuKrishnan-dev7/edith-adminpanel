import { compressImage } from "../hooks/compressImage";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

export async function uploadImage(file, folder = "products") {
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error("Cloudinary env variables missing");
  }

  const optimized = await compressImage(file);

  const body = new FormData();
  body.append("file", optimized);
  body.append("upload_preset", UPLOAD_PRESET);
  body.append("folder", folder);

  const response = await fetch(UPLOAD_URL, { method: "POST", body });

  if (!response.ok) {
    const err = await response.json().catch(() => null);
    throw new Error(err?.error?.message || "Cloudinary upload failed");
  }

  const data = await response.json();

  return {
    url: data.secure_url,
    publicId: data.public_id,
  };
}
