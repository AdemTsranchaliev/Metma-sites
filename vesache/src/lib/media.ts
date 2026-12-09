const R2_HOST = "media.metma-bg.com";
const SITE_PREFIX = `https://${R2_HOST}/sites/vesache`;

const SKIP_EXT = new Set(["svg", "mp4", "webm", "mov", "m4v", "pdf"]);

/** Turn a local /images/... path into the Cloudflare public URL. */
export function siteAssetUrl(path: string) {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_PREFIX}${normalized}`;
}

function optimizeR2Url(url: string, width: number, quality: number) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== R2_HOST) return null;
    if (parsed.pathname.startsWith("/cdn-cgi/image/")) return url;
    const ext = parsed.pathname.split(".").pop()?.toLowerCase() ?? "";
    if (SKIP_EXT.has(ext)) return url;
    const path = parsed.pathname.replace(/^\//, "");
    return `${parsed.origin}/cdn-cgi/image/width=${width},quality=${quality},format=auto,fit=scale-down/${path}`;
  } catch {
    return null;
  }
}

/** Delivery URL sized for the slot it fills. Accepts local or absolute URLs. */
export function optimizeMediaUrl(
  url: string,
  opts?: { width?: number; quality?: "good" | "eco" },
): string {
  if (!url) return url;
  const absolute = siteAssetUrl(url);
  const width = opts?.width ?? 640;
  const quality = opts?.quality === "eco" ? 70 : 85;
  return optimizeR2Url(absolute, width, quality) ?? absolute;
}

/** Multiple widths for responsive `<img srcSet>`. */
export function mediaSrcSet(
  url: string,
  widths: number[] = [320, 640, 960, 1280],
  quality: "good" | "eco" = "good",
) {
  if (!url) return "";
  return widths
    .map((width) => `${optimizeMediaUrl(url, { width, quality })} ${width}w`)
    .join(", ");
}
