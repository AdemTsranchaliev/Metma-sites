import { optimizeMediaUrl } from "./src/lib/media";

/** Cloudflare Image Resizing for static export (multiple widths via srcSet). */
export default function cloudflareLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  return optimizeMediaUrl(src, {
    width,
    quality: (quality ?? 85) <= 75 ? "eco" : "good",
  });
}
