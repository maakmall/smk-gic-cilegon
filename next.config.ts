import type { NextConfig } from "next";

// Fully static site: every page is pre-rendered at build time into /out.
// Cache Components / Partial Prefetching are not supported with static export.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
