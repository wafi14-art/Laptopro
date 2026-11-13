import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components dimatikan agar halaman dinamis (searchParams) sederhana;
  // node:sqlite dipakai di sisi server saja.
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
