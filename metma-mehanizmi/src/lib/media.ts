const R2_HOST = "media.metma-bg.com";
const SITE_PREFIX = `https://${R2_HOST}/sites/meh`;
/** Product photos were seeded earlier under this folder. */
const PRODUCT_PREFIX = `https://${R2_HOST}/mehanizmi/products`;
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

const SKIP_EXT = new Set(["svg", "mp4", "webm", "mov", "m4v", "pdf"]);

/** Strip GitHub Pages basePath that Next may prepend to local image srcs. */
function stripBasePath(src: string) {
  if (!BASE_PATH) return src;
  if (src === BASE_PATH) return "/";
  if (src.startsWith(`${BASE_PATH}/`)) return src.slice(BASE_PATH.length);
  return src;
}

/** Product photos live on Cloudflare R2. Local /images/products paths map to that host. */
export function productImageUrl(src: string): string {
  if (!src) return src;
  if (/^https?:\/\//i.test(src)) return src;
  const cleaned = stripBasePath(src);
  const file = cleaned.split("/").pop();
  if (file && cleaned.includes("/images/products/")) {
    return `${PRODUCT_PREFIX}/${file}`;
  }
  const normalized = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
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
    if (parsed.pathname.startsWith("/cdn-cgi/image/")) {
      // Rebuild from the object path so a wrong width can be replaced.
      const rest = parsed.pathname.slice("/cdn-cgi/image/".length);
      const slash = rest.indexOf("/");
      const objectPath = slash === -1 ? "/" : rest.slice(slash);
      const ext = objectPath.split(".").pop()?.toLowerCase() ?? "";
      if (SKIP_EXT.has(ext)) return `${parsed.origin}${objectPath}`;
      const path = objectPath.replace(/^\//, "");
      return `${parsed.origin}/cdn-cgi/image/width=${width},quality=${quality},format=auto,fit=scale-down/${path}`;
    }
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
  const width = Math.min(Math.max(opts?.width ?? 960, 32), 1920);
  const absolute = siteAssetUrl(url);
  return optimizeR2Url(absolute, width, opts?.quality ?? 85) ?? absolute;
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
