// Hosts we allow for dish images. Used by next.config.ts (next/image remotePatterns)
// AND by the admin form validation, so an admin cannot save an image URL that
// next/image would refuse to load.
export const ALLOWED_IMAGE_HOSTS: string[] = [
  "res.cloudinary.com",
  "d3nrav7vo3lya8.cloudfront.net",
  "cdn.fontrip.com",
  "rimage.gnst.jp",
  "cdn.shopify.com",
  "prcdn.freetls.fastly.net",
  "images.pexels.com",
];

// true only for https URLs on an allowed host
export function isAllowedImageUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}
