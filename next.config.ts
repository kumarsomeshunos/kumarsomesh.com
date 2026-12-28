import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Thumbnails of videos that have no folder in data yet.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
    // No image is wider than 1280, so larger copies would only add weight.
    imageSizes: [128, 256, 384, 512],
    deviceSizes: [640, 828, 1080, 1280],
  },
};

export default nextConfig;
