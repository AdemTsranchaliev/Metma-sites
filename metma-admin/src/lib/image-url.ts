import { r2DeliveryUrl } from "./r2-url";

/**
 * Square thumbnail. Rewrites a delivery URL so list views do not
 * download the full asset.
 */
export function thumbUrl(url: string | null | undefined, width = 96) {
  if (!url) return "";
  return r2DeliveryUrl(url, {
    width,
    height: width,
    fit: "cover",
    quality: 75,
  });
}
