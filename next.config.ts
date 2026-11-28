import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "d3nrav7vo3lya8.cloudfront.net" },
      { protocol: "https", hostname: "cdn.fontrip.com" },
      { protocol: "https", hostname: "rimage.gnst.jp" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "prcdn.freetls.fastly.net" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
