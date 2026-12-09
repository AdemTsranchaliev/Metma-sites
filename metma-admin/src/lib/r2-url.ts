/** Public delivery host for the R2 bucket. Transformations run on this zone. */
export const R2_PUBLIC_HOST = "media.metma-bg.com";

const SKIP_EXT = new Set([
  "svg",
  "mp4",
  "webm",
  "mov",
  "m4v",
  "pdf",
]);

export function isR2PublicUrl(url: string) {
  try {
    return new URL(url).hostname === R2_PUBLIC_HOST;
  } catch {
    return false;
  }
}

/**
 * Cloudflare Images transform for a file already on media.metma-bg.com.
 * Videos and SVG stay as the original file.
 */
export function r2DeliveryUrl(
  url: string,
  opts?: {
    width?: number;
    height?: number;
    fit?: "scale-down" | "cover";
    quality?: number;
  },
) {
  if (!url || !isR2PublicUrl(url)) return url;

  const parsed = new URL(url);
  let objectPath = parsed.pathname;
  if (objectPath.startsWith("/cdn-cgi/image/")) {
    const rest = objectPath.slice("/cdn-cgi/image/".length);
    const slash = rest.indexOf("/");
    objectPath = slash === -1 ? "/" : rest.slice(slash);
  }

  const ext = objectPath.split(".").pop()?.toLowerCase() ?? "";
  if (SKIP_EXT.has(ext)) {
    return `${parsed.origin}${objectPath}`;
  }

  const width = opts?.width ?? 1600;
  const quality = opts?.quality ?? 85;
  const fit = opts?.fit ?? "scale-down";
  const params = [
    `width=${width}`,
    `quality=${quality}`,
    "format=auto",
    `fit=${fit}`,
  ];
  if (opts?.height) params.push(`height=${opts.height}`);
  const path = objectPath.replace(/^\//, "");
  return `${parsed.origin}/cdn-cgi/image/${params.join(",")}/${path}`;
}
