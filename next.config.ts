import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for $0 Cloudflare Workers/Pages + R2 pre-optimized images
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
