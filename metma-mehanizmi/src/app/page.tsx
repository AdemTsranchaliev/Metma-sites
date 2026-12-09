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
  const [leadPost, ...otherPosts] = posts;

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

      <section className="relative isolate min-h-[min(94svh,54rem)] overflow-hidden bg-[#12100e] sm:min-h-[calc(100svh-4.25rem)]">
        <div className="home-hero-media absolute inset-0">
          <Image
            src="/images/home-hero-lift.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[58%_48%] sm:object-[64%_42%]"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 72% 42%, transparent 0%, rgba(12,10,9,0.35) 55%, rgba(12,10,9,0.78) 100%), linear-gradient(180deg, rgba(12,10,9,0.55) 0%, rgba(12,10,9,0.18) 34%, rgba(12,10,9,0.55) 68%, rgba(12,10,9,0.94) 100%), linear-gradient(105deg, rgba(12,10,9,0.9) 0%, rgba(12,10,9,0.55) 36%, rgba(12,10,9,0.12) 62%, rgba(12,10,9,0.4) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-18deg, transparent 0 14px, rgba(255,255,255,0.045) 14px 15px)",
          }}
        />

        <div className="relative z-10 mx-auto flex min-h-[min(94svh,54rem)] max-w-6xl flex-col justify-end px-5 pb-14 pt-24 sm:min-h-[calc(100svh-4.25rem)] sm:px-8 sm:pb-20 lg:justify-center lg:pb-24">
          <div className="home-hero-copy max-w-2xl text-white">
            <p className="eyebrow text-white/55">Пазарджик · серийно</p>
            <p className="display mt-4 text-[clamp(3.6rem,16vw,8.2rem)] text-brand drop-shadow-[0_8px_40px_rgba(225,6,0,0.28)]">
              МЕТМА
            </p>
            <h1 className="mt-4 max-w-[13ch] text-[clamp(1.7rem,5.8vw,3rem)] font-semibold leading-[1.05] tracking-tight text-white">
              Механизми за мека мебел
            </h1>
            <p className="mt-5 max-w-md text-[1rem] leading-7 text-white/72 sm:mt-6 sm:text-lg sm:leading-8">
              Производство, склад и поръчки по заявка — от механизми до дървени дисплеи.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap">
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

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/home-strip-warehouse.jpg"
            alt=""
            fill
            sizes="100vw"
            className="home-parallax-media object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0d0c]/88 via-[#0f0d0c]/62 to-[#0f0d0c]/45" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="home-reveal">
            <p className="eyebrow text-white/50">Производство</p>
            <p className="mt-4 max-w-xl text-[clamp(1.7rem,4vw,2.8rem)] font-semibold leading-[1.12] tracking-tight text-white">
              Склад и серийно производство — готови за поръчка.
            </p>
          </div>
          <div className="home-reveal flex flex-col gap-4 sm:items-start lg:items-end lg:text-right" style={{ animationDelay: "80ms" }}>
            <p className="max-w-sm text-sm leading-6 text-white/65">
              Метални механизми, рамки и детайли за мека мебел. Директно от Пазарджик.
            </p>
            <Link
              href="/produkti"
              className="inline-flex min-h-11 items-center gap-2 border-b border-brand pb-1 text-sm text-white transition hover:text-brand"
            >
              Виж каталога
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-foam">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="home-reveal max-w-xl">
              <p className="eyebrow">Каталог</p>
              <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">Шест групи</h2>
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
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <span className="text-base font-medium text-white sm:text-lg">{category.name}</span>
                    <span className="shrink-0 text-xs tabular-nums text-white/70 sm:text-sm">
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
          <div className="flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-20 lg:pr-12">
            <p className="eyebrow text-white/45">Поръчка</p>
            <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">Как се поръчва</h2>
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
          <div className="home-lift relative min-h-[18rem] overflow-hidden sm:min-h-[24rem] lg:min-h-full">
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
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Избрано</p>
                <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">От каталога</h2>
              </div>
              <Link href="/produkti" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
                Всички
                <IconArrow className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-4">
              {featured.map((product, index) => (
                <div key={product.slug} className="home-reveal" style={{ animationDelay: `${index * 70}ms` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Материали</p>
              <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">Блог</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
              Всички
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          {leadPost ? (
            <Link
              href={`/blog/${leadPost.slug}`}
              className="home-reveal group mt-10 grid overflow-hidden bg-mist sm:mt-12 lg:grid-cols-[1.35fr_1fr]"
            >
              <span className="relative block aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]">
                <Image
                  src={leadPost.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className={`transition duration-700 group-hover:scale-[1.03] ${
                    leadPost.cover ? "object-cover" : "object-contain p-8"
                  }`}
                />
              </span>
              <span className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10">
                <span className="eyebrow">{leadPost.dateLabel}</span>
                <span className="mt-3 block text-[clamp(1.45rem,3vw,2.1rem)] font-semibold leading-tight group-hover:text-brand">
                  {leadPost.title}
                </span>
                <span className="mt-3 block text-sm leading-6 text-muted sm:text-base">{leadPost.excerpt}</span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-brand">
                  Прочети
                  <IconArrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          ) : null}

          {otherPosts.length > 0 ? (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {otherPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group flex items-center gap-4 py-5 sm:gap-6 sm:py-6">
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
                    <IconArrow className="hidden h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
    </>
  );
}
