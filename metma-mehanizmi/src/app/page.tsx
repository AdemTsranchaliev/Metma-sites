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
  getProduct,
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
  const hero = getProduct("mehanizam-za-povdigane-na-matrak-45-za-amortisor");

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

      <section className="relative isolate min-h-[calc(100svh-4.25rem)] overflow-hidden bg-[#eceae6]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(255,255,255,0.9), transparent 70%), linear-gradient(135deg, #f4f2ee 0%, #e8e5df 48%, #ddd9d2 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-18deg, transparent 0 11px, rgba(36,34,32,0.045) 11px 12px)",
          }}
        />

        {hero ? (
          <div className="home-hero-media absolute inset-y-0 right-0 w-full lg:w-[58%]">
            <div className="absolute inset-y-[12%] right-[4%] hidden w-[78%] rounded-sm bg-[#d8d4cd]/80 lg:block" />
            <Image
              src={hero.images[1] ?? hero.images[0]}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-contain object-center p-6 sm:p-10 lg:object-right lg:p-8 xl:p-12"
            />
          </div>
        ) : null}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#eceae6] via-[#eceae6]/90 to-[#eceae6]/40 lg:bg-gradient-to-r lg:from-[#eceae6] lg:via-[#eceae6]/95 lg:to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-6xl flex-col justify-end px-5 pb-14 pt-16 sm:px-8 sm:pb-16 lg:justify-center lg:pb-20">
          <div className="home-hero-copy max-w-xl">
            <p className="display text-[clamp(3.4rem,11vw,7rem)] text-brand">МЕТМА</p>
            <h1 className="mt-3 max-w-[14ch] text-[clamp(1.65rem,3.6vw,2.65rem)] font-semibold leading-[1.1] tracking-tight text-ink">
              Механизми за мека мебел
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-[#4f4b46] sm:text-lg sm:leading-8">
              Серийно производство в Пазарджик. На склад и по заявка.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/kontakti" className="btn gap-2">
                Запитване
                <IconArrow className="h-4 w-4" />
              </Link>
              <Link href="/produkti" className="btn-quiet">
                Каталог
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-foam">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)]">Каталог</h2>
              <p className="mt-3 max-w-md text-muted">
                Шест групи — механизми, рамки, детайли и дисплеи.
              </p>
            </div>
            <Link href="/produkti" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
              {products.length} продукта
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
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
                          category.id === "displays" ? "object-cover" : "object-contain p-6 sm:p-8"
                        }`}
                      />
                    ) : null}
                  </span>
                  <span className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="text-base font-medium group-hover:text-brand">{category.name}</span>
                    <span className="shrink-0 text-sm tabular-nums text-muted">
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
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)]">Как се поръчва</h2>
            <p className="mt-3 max-w-md text-muted">Три стъпки от запитването до доставката.</p>
            <ol className="mt-10 space-y-8">
              {steps.map((step) => (
                <li key={step.n} className="grid grid-cols-[auto_1fr] gap-5">
                  <span className="display text-3xl text-brand">{step.n}</span>
                  <span>
                    <span className="block text-lg font-medium">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/kontakti" className="btn mt-10 gap-2">
              Изпрати запитване
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="home-lift mx-auto w-full max-w-md lg:max-w-none">
            <MechanismLift />
          </div>
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="border-b border-line bg-foam">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)]">От каталога</h2>
              <Link href="/produkti" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
                Всички
                <IconArrow className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)]">Блог</h2>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
              Всички
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group flex items-center gap-5 py-5">
                  <span className="relative h-20 w-28 shrink-0 overflow-hidden bg-mist sm:h-24 sm:w-36">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="144px"
                      className={post.cover ? "object-cover" : "object-contain p-2"}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-medium group-hover:text-brand">{post.title}</span>
                    <span className="mt-1 block text-sm text-muted">{post.excerpt}</span>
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
