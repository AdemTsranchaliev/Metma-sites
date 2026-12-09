const R2_PRODUCTS = "https://media.metma-bg.com/mehanizmi/products";

/** Product photos live on Cloudflare R2. Local /images/products paths map to that host. */
export function productImageUrl(src: string) {
  if (/^https?:\/\//i.test(src)) return src;
  const file = src.split("/").pop();
  if (file && src.includes("/images/products/")) {
    return `${R2_PRODUCTS}/${file}`;
  }
  return src;
}
