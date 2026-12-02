import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    
    qualities: [75, 95],
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
