import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { IconArrow } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { MobileProductBar } from "@/components/MobileProductBar";
import { ProductCard } from "@/components/ProductCard";
import {
  getCategory,
  getProduct,
  productDescription,
  productKeywords,
  productMetaDescription,
  products,
  productsByCategory,
} from "@/data/products";
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return pageMetadata({
      title: "Продукт",
      description: "Продукт от каталога на МЕТМА.",
      path: "/produkti",
      noIndex: true,
    });
  }
  return pageMetadata({
    title: product.title,
    description: productMetaDescription(product),
    path: `/produkti/${product.slug}`,
    image: product.images[0],
    keywords: productKeywords(product),
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = productsByCategory(product.category)
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);
  const cover = product.category === "displays";

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Начало", path: "/" },
            { name: "Продукти", path: "/produkti" },
            ...(category
              ? [{ name: category.name, path: `/produkti/kategoria/${category.id}` }]
              : []),
            { name: product.title, path: `/produkti/${product.slug}` },
          ]),
          productJsonLd({
            name: product.title,
            description: productDescription(product),
            path: `/produkti/${product.slug}`,
            images: product.images,
            category: category?.name,
            sku: product.slug,
          }),
        ]}
      />

      <div className="border-b border-line bg-paper pb-20 lg:pb-0">
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-8 sm:pt-10">
          <nav aria-label="Пътека" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            <Link href="/produkti" className="transition hover:text-ink">
              Продукти
            </Link>
            {category ? (
              <>
                <span aria-hidden>/</span>
                <Link
                  href={`/produkti/kategoria/${category.id}`}
                  className="transition hover:text-ink"
                >
                  {category.name}
                </Link>
              </>
            ) : null}
          </nav>
        </div>

        <div className="mx-auto grid max-w-6xl items-start gap-7 px-4 py-6 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-16">
          <Gallery images={product.images} alt={product.title} cover={cover} />

          <div className="lg:sticky lg:top-28">
            {category ? (
              <Link
                href={`/produkti/kategoria/${category.id}`}
                className="eyebrow text-brand transition hover:text-brand-deep"
              >
                {category.name}
              </Link>
            ) : null}

            <h1 className="display mt-2 text-[clamp(1.75rem,7vw,3.4rem)] leading-[0.95] sm:mt-3">
              {product.title}
            </h1>

            <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-muted sm:mt-5 sm:text-base">
              {productDescription(product)}
            </p>

            <dl className="mt-6 grid gap-0 border-y border-line sm:mt-8">
              <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line py-3 text-sm sm:grid-cols-[8.5rem_1fr] sm:py-3.5">
                <dt className="text-muted">Производство</dt>
                <dd>Серийно · Пазарджик</dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line py-3 text-sm sm:grid-cols-[8.5rem_1fr] sm:py-3.5">
                <dt className="text-muted">Наличност</dt>
                <dd>При запитване</dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 text-sm sm:grid-cols-[8.5rem_1fr] sm:py-3.5">
                <dt className="text-muted">Снимки</dt>
                <dd>{product.images.length}</dd>
              </div>
            </dl>

            <div className="mt-7 hidden flex-col gap-3 sm:mt-8 sm:flex sm:flex-row sm:flex-wrap">
              <Link
                href={`/kontakti?produkt=${encodeURIComponent(product.title)}`}
                className="btn min-h-12 w-full justify-center gap-2 sm:w-auto"
              >
                Запитване за този продукт
                <IconArrow className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.mobileHref}
                className="inline-flex min-h-12 w-full items-center justify-center border border-line px-5 text-sm font-medium transition hover:border-ink sm:w-auto"
              >
                {siteConfig.mobile}
              </a>
            </div>

            <p className="mt-5 hidden text-sm leading-6 text-muted sm:block">
              Опишете количество и желан срок — връщаме се с наличност и следваща стъпка.
            </p>
          </div>
        </div>
      </div>

      <MobileProductBar productTitle={product.title} />

      <section className="border-b border-line bg-foam">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">За продукта</p>
            <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold tracking-tight">
              Как се поръчва
            </h2>
            <ol className="mt-6 space-y-5">
              {[
                {
                  n: "01",
                  title: "Запитване",
                  text: "Изпратете формата или се обадете с името на модела и нужното количество.",
                },
                {
                  n: "02",
                  title: "Потвърждение",
                  text: "Уточняваме наличност от склада или срок за производство по заявка.",
                },
                {
                  n: "03",
                  title: "Доставка / вземане",
                  text: "Продължаваме с поръчката според договореното количество и срок.",
                },
              ].map((step) => (
                <li key={step.n} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="display text-2xl text-brand">{step.n}</span>
                  <span>
                    <span className="block font-medium">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="border border-line bg-paper p-6 sm:p-8">
            <p className="eyebrow">Полезно</p>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-muted">
              <li>Серийните модели често са на склад — потвърждава се при обаждане.</li>
              <li>При рамки дължината понякога е част от името на модела.</li>
              <li>За индивидуални проекти уточняваме параметрите още при запитването.</li>
            </ul>
            {category ? (
              <Link
                href={`/produkti/kategoria/${category.id}`}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-deep"
              >
                Всички в {category.name.toLowerCase()}
                <IconArrow className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-paper pb-8 lg:pb-0">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Каталог</p>
                <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Още от групата</h2>
              </div>
              {category ? (
                <Link
                  href={`/produkti/kategoria/${category.id}`}
                  className="inline-flex items-center gap-1.5 text-sm hover:text-brand"
                >
                  Виж всички
                  <IconArrow className="h-4 w-4" />
                </Link>
              ) : null}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
