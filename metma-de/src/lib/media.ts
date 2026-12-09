const R2_HOST = "media.metma-bg.com";

function optimizeR2Url(url: string, width: number) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== R2_HOST) return null;
    if (parsed.pathname.startsWith("/cdn-cgi/image/")) return url;
    const ext = parsed.pathname.split(".").pop()?.toLowerCase() ?? "";
    if (["svg", "mp4", "webm", "mov", "m4v", "pdf"].includes(ext)) return url;
    const path = parsed.pathname.replace(/^\//, "");
    return `${parsed.origin}/cdn-cgi/image/width=${width},quality=85,format=auto,fit=scale-down/${path}`;
  } catch {
    return null;
  }
}

/** Delivery URL on media.metma-bg.com: auto format + quality + max width. */
export function optimizeMediaUrl(
  url: string,
  opts?: { width?: number },
): string {
  if (!url) return url;
  return optimizeR2Url(url, opts?.width ?? 1200) ?? url;
}

/** Product videos are served as the file stored in R2. */
export function optimizeVideoUrl(url: string): string {
  return url;
}
