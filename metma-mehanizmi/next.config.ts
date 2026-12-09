import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
// Nested under the BG custom domain at /mehanizmi
const basePath = isGithubPages
  ? (process.env.NEXT_PUBLIC_BASE_PATH || "/mehanizmi").replace(/\/$/, "") ||
    "/mehanizmi"
  : "";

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
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
        env: {
          NEXT_PUBLIC_BASE_PATH: basePath,
        },
      }
    : {}),
};

export default nextConfig;
