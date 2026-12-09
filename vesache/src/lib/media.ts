const R2_HOST = "media.metma-bg.com";

function optimizeR2Url(url: string, width: number, quality: number) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== R2_HOST) return null;
    if (parsed.pathname.startsWith("/cdn-cgi/image/")) return url;
    const ext = parsed.pathname.split(".").pop()?.toLowerCase() ?? "";
    if (["svg", "mp4", "webm", "mov", "m4v", "pdf"].includes(ext)) return url;
    const path = parsed.pathname.replace(/^\//, "");
    return `${parsed.origin}/cdn-cgi/image/width=${width},quality=${quality},format=auto,fit=scale-down/${path}`;
  } catch {
    return null;
  }
}

/** Delivery URL sized for the slot it fills. */
export function optimizeMediaUrl(url: string, opts?: { width?: number; quality?: "good" | "eco" }): string {
  if (!url) return url;
  const width = opts?.width ?? 640;
  return optimizeR2Url(url, width, opts?.quality === "eco" ? 70 : 85) ?? url;
}
