import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "tausif-lms-yt.t3.storage.dev",
        protocol: "https",
        port: "",
      },
    ],
  },
};

export default nextConfig;
