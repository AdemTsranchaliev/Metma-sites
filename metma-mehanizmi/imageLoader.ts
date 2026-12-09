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
    width: Math.min(width, 1920),
    quality: quality ?? 85,
  });
}
