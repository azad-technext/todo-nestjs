import type { NextConfig } from "next";
import path from "node:path";

const nextConfig = {
  turbopack: {
    root: path.resolve(__dirname, "..", ".."),
  },
} satisfies NextConfig;

export default nextConfig;
