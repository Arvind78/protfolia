import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    qualities: [75, 95],
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
