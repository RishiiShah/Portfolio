import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.1.221"],
};

export default nextConfig;
