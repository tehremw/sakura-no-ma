// POST /api/upload (ADMIN) -> signed Cloudinary upload parameters.
// The browser uploads the file straight to Cloudinary; our API secret never leaves the server.
// Without Cloudinary keys this answers 503 and the admin form simply hides the upload button.
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { handle, jsonError } from "@/lib/api";
import { requireActor } from "@/lib/authz";

export const POST = handle(async () => {
  await requireActor("ADMIN");
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
  if (!cloud || !key || !secret) return jsonError(503, "Image upload is not configured.");
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "sakura-no-ma";
  // Cloudinary signature = sha1("folder=...&timestamp=..." + api_secret), params in alphabetical order
  const signature = createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
  return NextResponse.json({ cloudName: cloud, apiKey: key, timestamp, folder, signature });
});
