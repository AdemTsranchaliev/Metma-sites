import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
// Own domain metma.net — no path prefix unless NEXT_PUBLIC_BASE_PATH is set.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

const remotePatterns = [
  {
    protocol: "https" as const,
    hostname: "media.metma-bg.com",
  },
];

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./imageLoader.ts",
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    remotePatterns,
  },
  ...(isGithubPages
    ? {
        output: "export" as const,
        trailingSlash: true,
        ...(basePath
          ? {
              basePath,
              assetPrefix: basePath,
              env: { NEXT_PUBLIC_BASE_PATH: basePath },
            }
          : {}),
      }
    : {}),
};

export default nextConfig;
