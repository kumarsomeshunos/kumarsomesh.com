import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Addresses from the previous site that have a page like them here.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/books/:slug", destination: "/now/books", permanent: true },
    ];
  },
  images: {
    // Thumbnails of videos that have no folder in data yet, book covers, and games.
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "assets.hardcover.app" },
      {
        protocol: "https",
        hostname: "shared.akamai.steamstatic.com",
        pathname: "/store_item_assets/**",
      },
    ],
    // No image is wider than 1280, so larger copies would only add weight.
    imageSizes: [128, 256, 384, 512],
    deviceSizes: [640, 828, 1080, 1280],
  },
};

export default nextConfig;
