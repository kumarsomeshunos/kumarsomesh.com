import type { NextConfig } from "next";

// Everything a page may load. Cloudflare runs the contact form's bot check and,
// on the live site, adds its own visitor counter. Next.js and the theme script
// need inline scripts, and development needs eval.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com${
    process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""
  }`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://cloudflareinsights.com",
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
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
