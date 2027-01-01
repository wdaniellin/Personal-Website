import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/Personal-Website",
  assetPrefix: "/Personal-Website/",
};

export default nextConfig;
