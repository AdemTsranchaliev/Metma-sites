const R2_HOST = "media.metma-bg.com";
const SITE_PREFIX = `https://${R2_HOST}/sites/meh`;
/** Product photos were seeded earlier under this folder. */
const PRODUCT_PREFIX = `https://${R2_HOST}/mehanizmi/products`;

const SKIP_EXT = new Set(["svg", "mp4", "webm", "mov", "m4v", "pdf"]);

/** Product photos live on Cloudflare R2. Local /images/products paths map to that host. */
export function productImageUrl(src: string): string {
  if (!src) return src;
  if (/^https?:\/\//i.test(src)) return src;
  const file = src.split("/").pop();
  if (file && src.includes("/images/products/")) {
    return `${PRODUCT_PREFIX}/${file}`;
  }
  const normalized = src.startsWith("/") ? src : `/${src}`;
  return `${SITE_PREFIX}${normalized}`;
}

/** Turn a local /images/... path into the Cloudflare public URL. */
export function siteAssetUrl(path: string): string {
  return productImageUrl(path);
}

function optimizeR2Url(url: string, width: number, quality = 85) {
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
  opts?: { width?: number; quality?: number },
): string {
  if (!url) return url;
  const absolute = siteAssetUrl(url);
  return optimizeR2Url(absolute, opts?.width ?? 960, opts?.quality ?? 85) ?? absolute;
}

/** Multiple widths for responsive `<img srcSet>`. */
export function mediaSrcSet(
  url: string,
  widths: number[] = [320, 640, 960, 1280, 1600],
  quality = 85,
) {
  if (!url) return "";
  return widths
    .map((width) => `${optimizeMediaUrl(url, { width, quality })} ${width}w`)
    .join(", ");
}
