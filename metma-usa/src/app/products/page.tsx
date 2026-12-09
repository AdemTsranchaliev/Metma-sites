import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProductCatalog } from "@/components/ProductCatalog";
import { getCategories, getProducts } from "@/lib/catalog";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Easter Egg Kits",
  description:
    "Easter egg coloring kits, children's sets, a retail display and egg decoration from METMA USA LTD. in Park Ridge, Illinois.",
  path: "/products",
});

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const counts = Object.fromEntries(categories.map((category) => [category.slug, products.filter((product) => product.category === category.slug).length]));

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Easter Egg Kits", path: "/products" },
          ]),
          itemListJsonLd(
            "Easter egg kits",
            products.map((item) => ({ name: item.name, path: `/products/${item.slug}` })),
          ),
        ]}
      />
      <div className="hero-wash">
        <div className="container-usa py-8 sm:py-10">
          <p className="inline-flex rounded-full bg-[var(--usa-gold)] px-3 py-1 text-[0.7rem] font-bold tracking-[0.18em] text-[var(--usa-navy)] uppercase">
            Catalog
          </p>
          <h1 className="font-display mt-4 text-5xl text-[var(--usa-navy)]">Easter egg kits</h1>
          <p className="mt-4 max-w-xl text-[var(--usa-mute)]">
            Classic kits, children kits, a retail display and egg decoration from METMA USA.
          </p>
          <div className="mt-6">
            <ProductCatalog products={products} categories={categories} counts={counts} />
          </div>
        </div>
      </div>
    </main>
  );
}
