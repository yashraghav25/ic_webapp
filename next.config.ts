import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent bundling of these packages to avoid build issues (UV_HANDLE_CLOSING)
  // and ensure they run correctly in the serverless environment.
  serverExternalPackages: [
    "@neondatabase/serverless",
    "@prisma/adapter-neon",
    "ws",
  ],
};

export default nextConfig;
