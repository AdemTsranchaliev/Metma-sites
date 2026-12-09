import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { IconArrow } from "@/components/icons";
import { MechanismLift } from "@/components/MechanismLift";
import { ProductCard } from "@/components/ProductCard";
import { posts } from "@/data/blog";
import {
  categories,
  featuredProducts,
  products,
  productCountLabel,
  productsByCategory,
} from "@/data/products";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  description: siteConfig.defaultDescription,
  path: "/",
});

const steps = [
  { n: "01", title: "Запитване", text: "Телефон, имейл или формата." },
  { n: "02", title: "Наличност", text: "Потвърждава се за серийните модели." },
  { n: "03", title: "Поръчка", text: "От склада или по заявка." },
];

export default function Home() {
  const featured = featuredProducts().slice(0, 4);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: siteConfig.defaultTitle,
          description: siteConfig.defaultDescription,
          url: siteConfig.url,
        }}
      />

      <section className="relative isolate min-h-[min(92svh,52rem)] overflow-hidden bg-[#1a1816] sm:min-h-[calc(100svh-4.25rem)]">
        <div className="home-hero-media absolute inset-0">
          <Image
            src="/images/hero-workshop.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_45%] sm:object-[70%_42%]"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,12,11,0.48) 0%, rgba(14,12,11,0.18) 30%, rgba(14,12,11,0.42) 62%, rgba(14,12,11,0.9) 100%), linear-gradient(90deg, rgba(14,12,11,0.82) 0%, rgba(14,12,11,0.5) 38%, rgba(14,12,11,0.16) 68%, rgba(14,12,11,0.28) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex min-h-[min(92svh,52rem)] max-w-6xl flex-col justify-end px-5 pb-12 pt-20 sm:min-h-[calc(100svh-4.25rem)] sm:px-8 sm:pb-16 lg:justify-center lg:pb-20 lg:pt-16">
          <div className="home-hero-copy max-w-xl text-white">
            <p className="display text-[clamp(3.1rem,14vw,7rem)] text-brand drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
              МЕТМА
            </p>
            <h1 className="mt-3 max-w-[15ch] text-[clamp(1.55rem,5.4vw,2.65rem)] font-semibold leading-[1.12] tracking-tight text-white">
              Механизми за мека мебел
            </h1>
            <p className="mt-4 max-w-md text-[0.98rem] leading-7 text-white/78 sm:mt-5 sm:text-lg sm:leading-8">
              Серийно производство в Пазарджик. На склад и по заявка.
            </p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link href="/kontakti" className="btn min-h-12 w-full justify-center gap-2 sm:w-auto">
                Запитване
                <IconArrow className="h-4 w-4" />
              </Link>
              <Link
                href="/produkti"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:border-white/70 hover:bg-white/16 sm:w-auto"
              >
                Каталог
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-foam">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display text-[clamp(2rem,4vw,3.4rem)]">Каталог</h2>
              <p className="mt-2 max-w-md text-sm text-muted sm:mt-3 sm:text-base">
                Шест групи — механизми, рамки, детайли и дисплеи.
              </p>
            </div>
            <Link href="/produkti" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
              {products.length} продукта
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-10 sm:gap-x-4 sm:gap-y-10 md:grid-cols-3">
            {categories.map((category, index) => {
              const sample = productsByCategory(category.id)[0];
              return (
                <Link
                  key={category.id}
                  href={`/produkti/kategoria/${category.id}`}
                  className="home-catalog-item group block"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <span className="relative block aspect-[5/4] overflow-hidden bg-mist">
                    {sample ? (
                      <Image
                        src={sample.images[0]}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 33vw, 50vw"
                        className={`transition duration-700 group-hover:scale-[1.04] ${
                          category.id === "displays" ? "object-cover" : "object-contain p-4 sm:p-8"
                        }`}
                      />
                    ) : null}
                  </span>
                  <span className="mt-2.5 flex items-baseline justify-between gap-2 sm:mt-3 sm:gap-3">
                    <span className="text-sm font-medium leading-snug group-hover:text-brand sm:text-base">
                      {category.name}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-muted sm:text-sm">
                      {productCountLabel(productsByCategory(category.id).length)}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:gap-10 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.4rem)]">Как се поръчва</h2>
            <p className="mt-2 max-w-md text-sm text-muted sm:mt-3 sm:text-base">
              Три стъпки от запитването до доставката.
            </p>
            <ol className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
              {steps.map((step) => (
                <li key={step.n} className="grid grid-cols-[auto_1fr] gap-4 sm:gap-5">
                  <span className="display text-2xl text-brand sm:text-3xl">{step.n}</span>
                  <span>
                    <span className="block text-base font-medium sm:text-lg">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/kontakti" className="btn mt-8 min-h-12 w-full justify-center gap-2 sm:mt-10 sm:w-auto">
              Изпрати запитване
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="home-lift mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <MechanismLift />
          </div>
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="border-b border-line bg-foam">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[clamp(2rem,4vw,3.4rem)]">От каталога</h2>
              <Link href="/produkti" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
                Всички
                <IconArrow className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(2rem,4vw,3.4rem)]">Блог</h2>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
              Всички
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line sm:mt-10">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group flex items-center gap-4 py-4 sm:gap-5 sm:py-5">
                  <span className="relative h-16 w-20 shrink-0 overflow-hidden bg-mist sm:h-24 sm:w-36">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="144px"
                      className={post.cover ? "object-cover" : "object-contain p-2"}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium group-hover:text-brand sm:text-lg">
                      {post.title}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm text-muted">{post.excerpt}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
