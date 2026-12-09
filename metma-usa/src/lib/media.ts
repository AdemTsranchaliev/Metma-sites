const R2_HOST = "media.metma-bg.com";

/** Resize images stored on the R2 media host. Other URLs pass through. */
export function optimizeMediaUrl(url: string, opts?: { width?: number }): string {
  if (!url) return url;
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== R2_HOST) return url;
    if (parsed.pathname.startsWith("/cdn-cgi/image/")) return url;
    const ext = parsed.pathname.split(".").pop()?.toLowerCase() ?? "";
    if (["svg", "mp4", "webm", "mov", "m4v", "pdf"].includes(ext)) return url;
    const width = opts?.width ?? 1200;
    const path = parsed.pathname.replace(/^\//, "");
    return `${parsed.origin}/cdn-cgi/image/width=${width},quality=85,format=auto,fit=scale-down/${path}`;
  } catch {
    return url;
  }
}
