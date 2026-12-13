import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 85],
    deviceSizes: [384, 640, 828, 1080, 1280, 1600, 1920],
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
