import type { CSSProperties } from "react";
import { mediaSrcSet, optimizeMediaUrl } from "@/lib/media";

type Props = {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  width?: number;
  height?: number;
  sizes?: string;
  widths?: number[];
  loading?: "eager" | "lazy";
};

/** Plain img with Cloudflare src + srcSet in several widths. */
export function MediaImg({
  src,
  alt,
  className,
  style,
  width,
  height,
  sizes = "100vw",
  widths = [320, 640, 960, 1280, 1600],
  loading = "lazy",
}: Props) {
  const fallbackWidth = widths.includes(960) ? 960 : widths[Math.floor(widths.length / 2)]!;
  return (
    <img
      src={optimizeMediaUrl(src, { width: fallbackWidth })}
      srcSet={mediaSrcSet(src, widths)}
      sizes={sizes}
      alt={alt}
      className={className}
      style={style}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
    />
  );
}
