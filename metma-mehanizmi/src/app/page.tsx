import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { IconArrow } from "@/components/icons";
import { ProductCard } from "@/components/ProductCard";
import { posts } from "@/data/blog";
import {
  type CategoryId,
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
  keywords: siteConfig.keywords,
});

const steps = [
  { n: "01", title: "Запитване", text: "Телефон, имейл или формата." },
  { n: "02", title: "Наличност", text: "Потвърждава се за серийните модели." },
  { n: "03", title: "Поръчка", text: "От склада или по заявка." },
];

const categoryMood: Partial<Record<CategoryId, string>> = {
  mechanisms: "/images/home-cat-mechanisms.jpg",
  frame: "/images/home-cat-frame.jpg",
};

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

      <section className="relative isolate min-h-[min(86svh,42rem)] overflow-hidden bg-[#12100e] sm:min-h-[calc(100svh-4.25rem)]">
        <div className="home-hero-media absolute inset-0">
          <Image
            src="/images/home-hero-lift.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_42%] sm:object-[68%_40%]"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,10,9,0.5) 0%, rgba(12,10,9,0.18) 34%, rgba(12,10,9,0.5) 68%, rgba(12,10,9,0.92) 100%), linear-gradient(105deg, rgba(12,10,9,0.82) 0%, rgba(12,10,9,0.42) 40%, rgba(12,10,9,0.1) 70%, rgba(12,10,9,0.3) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex min-h-[min(86svh,42rem)] max-w-6xl flex-col justify-end px-4 pb-10 pt-20 sm:min-h-[calc(100svh-4.25rem)] sm:px-8 sm:pb-20 lg:justify-center lg:pb-24">
          <div className="home-hero-copy max-w-2xl text-white">
            <p className="eyebrow text-white/55">Пазарджик · серийно</p>
            <p className="display mt-3 text-[clamp(3.2rem,15vw,8.2rem)] text-brand drop-shadow-[0_8px_40px_rgba(225,6,0,0.28)] sm:mt-4">
              МЕТМА
            </p>
            <h1 className="mt-3 max-w-[13ch] text-[clamp(1.55rem,6vw,3rem)] font-semibold leading-[1.08] tracking-tight text-white sm:mt-4">
              Механизми за мека мебел
            </h1>
            <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-white/72 sm:mt-6 sm:text-lg sm:leading-8">
              Производство, склад и поръчки по заявка — от механизми до дървени дисплеи.
            </p>
            <div className="mt-7 flex w-full flex-col gap-2.5 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <Link href="/kontakti" className="btn min-h-12 w-full justify-center gap-2 sm:min-w-[10.5rem] sm:w-auto">
                Запитване
                <IconArrow className="h-4 w-4" />
              </Link>
              <Link
                href="/produkti"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-white/30 bg-white/8 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/65 hover:bg-white/14 sm:w-auto"
              >
                Каталог
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-12 sm:gap-10 sm:px-8 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="home-reveal order-2 lg:order-1">
            <p className="eyebrow">Производство</p>
            <h2 className="mt-3 max-w-xl text-[clamp(1.7rem,4vw,2.6rem)] font-semibold leading-[1.12] tracking-tight text-ink">
              Склад и серийно производство — готови за поръчка.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted sm:text-base sm:leading-7">
              Метални механизми, рамки и детайли за мека мебел. Директно от Пазарджик.
            </p>
            <Link
              href="/produkti"
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand transition hover:text-brand-deep"
            >
              Виж каталога
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="home-reveal relative order-1 aspect-[16/10] overflow-hidden bg-[#1a1816] lg:order-2 lg:aspect-[5/4]" style={{ animationDelay: "80ms" }}>
            <Image
              src="/images/home-strip-warehouse.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-foam">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-5">
            <div className="home-reveal max-w-xl">
              <p className="eyebrow">Каталог</p>
              <h2 className="display mt-2 text-[clamp(2.1rem,8vw,4rem)] sm:mt-3">Шест групи</h2>
              <p className="mt-3 text-sm text-muted sm:text-base">
                Механизми, рамки, детайли и дисплеи — с реални продуктови снимки.
              </p>
            </div>
            <Link
              href="/produkti"
              className="home-reveal inline-flex items-center gap-1.5 text-sm hover:text-brand"
              style={{ animationDelay: "60ms" }}
            >
              {products.length} продукта
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 md:grid-cols-12">
            {categories.map((category, index) => {
              const mood = categoryMood[category.id];
              const sample = productsByCategory(category.id)[0];
              const src = mood ?? sample?.images[0];
              const cover = Boolean(mood) || category.id === "displays" || index < 3;
              const tileClass =
                index === 0
                  ? "col-span-2 aspect-[5/4] md:col-span-7 md:row-span-2 md:aspect-auto md:min-h-[28rem]"
                  : index === 1 || index === 2
                    ? "aspect-[5/4] md:col-span-5 md:aspect-[16/11]"
                    : "aspect-[5/4] md:col-span-4";
              return (
                <Link
                  key={category.id}
                  href={`/produkti/kategoria/${category.id}`}
                  className={`home-catalog-item group relative block overflow-hidden bg-[#1c1917] ${tileClass}`}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  {src ? (
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes={
                        index === 0
                          ? "(min-width: 768px) 58vw, 100vw"
                          : "(min-width: 768px) 40vw, 50vw"
                      }
                      className={`transition duration-700 group-hover:scale-[1.05] ${
                        cover ? "object-cover" : "object-contain p-5 sm:p-7"
                      }`}
                    />
                  ) : null}
                  <span className="absolute inset-0 bg-gradient-to-t from-[#12100e]/82 via-[#12100e]/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:gap-3 sm:p-5">
                    <span className="text-sm font-medium leading-snug text-white sm:text-lg">
                      {category.name}
                    </span>
                    <span className="shrink-0 text-[0.7rem] tabular-nums text-white/70 sm:text-sm">
                      {productCountLabel(productsByCategory(category.id).length)}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-b border-line bg-[#161412] text-white">
        <div className="mx-auto grid max-w-6xl items-stretch gap-0 lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-center px-4 py-12 sm:px-8 sm:py-20 lg:order-1 lg:pr-12">
            <p className="eyebrow text-white/45">Поръчка</p>
            <h2 className="display mt-2 text-[clamp(2.1rem,8vw,4rem)] sm:mt-3">Как се поръчва</h2>
            <p className="mt-3 max-w-md text-sm text-white/60 sm:text-base">
              Три ясни стъпки от запитването до доставката.
            </p>
            <ol className="mt-10 space-y-0">
              {steps.map((step, index) => (
                <li
                  key={step.n}
                  className="home-reveal grid grid-cols-[3.5rem_1fr] gap-4 border-t border-white/12 py-5 sm:grid-cols-[4.5rem_1fr] sm:gap-6"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <span className="display text-3xl text-brand sm:text-4xl">{step.n}</span>
                  <span>
                    <span className="block text-lg font-medium">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-white/55">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/kontakti" className="btn mt-8 min-h-12 w-full justify-center gap-2 sm:mt-10 sm:w-auto">
              Изпрати запитване
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="home-lift relative order-1 min-h-[14rem] overflow-hidden sm:min-h-[24rem] lg:order-2 lg:min-h-full">
            <Image
              src="/images/home-order-bench.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[55%_55%] transition duration-[1.2s] hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161412]/55 via-transparent to-transparent lg:bg-gradient-to-l" />
          </div>
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="border-b border-line bg-foam">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Избрано</p>
                <h2 className="display mt-2 text-[clamp(2.1rem,8vw,4rem)] sm:mt-3">От каталога</h2>
              </div>
              <Link href="/produkti" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
                Всички
                <IconArrow className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
              {featured.map((product, index) => (
                <div key={product.slug} className="home-reveal" style={{ animationDelay: `${index * 70}ms` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Материали</p>
              <h2 className="display mt-2 text-[clamp(2.1rem,8vw,4rem)] sm:mt-3">Блог</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
              Всички
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          {posts[0] ? (
            <Link
              href={`/blog/${posts[0].slug}`}
              className="home-reveal group mt-10 grid overflow-hidden border border-line bg-foam sm:mt-14 lg:grid-cols-2"
            >
              <span className="relative block aspect-[16/11] overflow-hidden bg-[#1a1816] lg:aspect-auto lg:min-h-[26rem]">
                <Image
                  src={posts[0].image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex flex-col justify-center px-4 py-7 sm:px-10 sm:py-12">
                <span className="eyebrow">
                  {posts[0].categoryLabel} · {posts[0].dateLabel}
                </span>
                <span className="mt-3 block text-[clamp(1.45rem,6.5vw,2.4rem)] font-semibold leading-[1.1] tracking-tight group-hover:text-brand sm:mt-4">
                  {posts[0].title}
                </span>
                <span className="mt-3 max-w-md text-[0.95rem] leading-7 text-muted sm:mt-4 sm:text-base">{posts[0].excerpt}</span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand sm:mt-8">
                  Прочети
                  <IconArrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          ) : null}

          {posts.length > 1 ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {posts.slice(1).map((post, index) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="home-reveal group grid overflow-hidden border border-line bg-foam sm:grid-cols-[0.95fr_1.05fr]"
                  style={{ animationDelay: `${(index + 1) * 80}ms` }}
                >
                  <span className="relative block aspect-[16/11] overflow-hidden bg-mist sm:aspect-auto sm:min-h-[11.5rem]">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 25vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="flex flex-col justify-center px-4 py-4 sm:px-6 sm:py-5">
                    <span className="eyebrow">{post.categoryLabel}</span>
                    <span className="mt-2 block text-base font-semibold leading-snug group-hover:text-brand sm:text-xl">
                      {post.title}
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{post.excerpt}</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
