import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents & partialPrefetching sengaja tidak diaktifkan:
  // semua halaman bergantung pada token user (cookie), jadi selalu dirender per request.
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
