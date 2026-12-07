import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/Dev",

  assetPrefix: "/Dev/",

  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
