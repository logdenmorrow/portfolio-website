import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["169.254.83.107", "127.0.0.1", "localhost"],
  output: "standalone",
};

export default nextConfig;
