import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
// Custom domain (metma-usa.com) serves from the site root — no /metma-usa prefix.
const basePath = isGithubPages
  ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "")
  : "";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./imageLoader.ts",
    remotePatterns: [{ protocol: "https", hostname: "media.metma-bg.com" }],
  },
  ...(isGithubPages
    ? {
        output: "export" as const,
        ...(basePath ? { basePath, assetPrefix: basePath } : {}),
        trailingSlash: true,
        env: {
          NEXT_PUBLIC_BASE_PATH: basePath,
        },
      }
    : {}),
};

export default nextConfig;
