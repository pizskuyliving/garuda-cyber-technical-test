import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents tidak diaktifkan: semua halaman bergantung pada sesi user.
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
