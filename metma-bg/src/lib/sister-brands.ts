import { localePath, type Locale } from "@/lib/i18n";

const VESACHE_ORIGIN = (process.env.NEXT_PUBLIC_VESACHE_URL ?? "https://vesache-bg.com").replace(/\/$/, "");

const onVesache = new Set(["vesache", "pet", "ino"]);

/** Product listing on vesache-bg.com. Null when the brand stays on METMA. */
export function vesacheProductsHref(brandId: string): string | null {
  if (!onVesache.has(brandId)) return null;
  return `${VESACHE_ORIGIN}/produkti?firma=${brandId}`;
}

/** Where a brand click should go: Vesache, Pet and Ino leave this site. */
export function brandProductsHref(brandId: string, locale: Locale): string {
  return vesacheProductsHref(brandId) ?? `${localePath(locale, "/produkti")}?marka=${brandId}`;
}

/** Brand page on this site, or the Vesache product listing for the other three brands. */
export function brandDestinationHref(brandId: string, locale: Locale): string {
  return vesacheProductsHref(brandId) ?? localePath(locale, `/marki/${brandId}`);
}
