import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // यह स्टैटिक HTML फाइलें बनाएगा
  images: {
    unoptimized: true, // Static export के लिए यह 'true' होना ज़रूरी है
    qualities:,
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
