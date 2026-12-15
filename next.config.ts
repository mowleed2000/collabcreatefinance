import type { NextConfig } from "next";
import { basePathFromEnv } from "./src/lib/base-path";

const basePath = basePathFromEnv();

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath,
};

export default nextConfig;
