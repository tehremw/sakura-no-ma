import type { NextConfig } from "next";
import { ALLOWED_IMAGE_HOSTS } from "./lib/imageHosts";

const nextConfig: NextConfig = {
  images: {
    // Same hosts as before; the list now lives in lib/imageHosts.ts so the admin
    // form can validate against it too.
    remotePatterns: ALLOWED_IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
};

export default nextConfig;
