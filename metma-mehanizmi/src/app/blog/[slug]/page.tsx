import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrow } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { getPost, posts } from "@/data/blog";
import { getProduct } from "@/data/products";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return pageMetadata({
      title: "Блог",
      description: "Бележки от каталога на МЕТМА.",
      path: "/blog",
      noIndex: true,
    });
  }
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.date,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = post.products
    .map((item) => getProduct(item))
    .filter((item) => item !== undefined);
  const more = posts.filter((item) => item.slug !== post.slug);

  return (
    <article>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Начало", path: "/" },
            { name: "Блог", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleJsonLd({
            title: post.title,
            description: post.excerpt,
            path: `/blog/${post.slug}`,
            image: post.image,
            datePublished: post.date,
            body: [post.excerpt, ...post.paragraphs].join("\n\n"),
          }),
        ]}
      />

      <header className="relative isolate min-h-[min(58svh,26rem)] overflow-hidden bg-[#12100e] sm:min-h-[26rem]">
        <div className="absolute inset-0">
          <Image
            src={post.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100e] via-[#12100e]/55 to-[#12100e]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#12100e]/75 via-[#12100e]/25 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[min(58svh,26rem)] max-w-6xl flex-col justify-end px-4 pb-10 pt-20 sm:min-h-[26rem] sm:px-8 sm:pb-16">
          <Link href="/blog" className="text-sm text-white/55 transition hover:text-white">
            ← Блог
          </Link>
          <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/50 sm:mt-6">
            {post.categoryLabel} · {post.dateLabel}
          </p>
          <h1 className="mt-2 max-w-3xl text-[clamp(1.7rem,7vw,3.6rem)] font-semibold leading-[1.05] tracking-tight text-white sm:mt-3">
            {post.title}
          </h1>
          <p className="mt-3 max-w-2xl text-[0.95rem] leading-7 text-white/70 sm:mt-4 sm:text-lg sm:leading-8">
            {post.excerpt}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,42rem)_1fr] lg:gap-16">
          <div className="space-y-5 text-[0.95rem] leading-7 text-ink/90 sm:space-y-6 sm:text-lg sm:leading-9">
            {post.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 56)}>{paragraph}</p>
            ))}
            <p className="pt-2">
              <Link
                href={post.categoryHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-deep"
              >
                Към {post.categoryLabel.toLowerCase()}
                <IconArrow className="h-4 w-4" />
              </Link>
            </p>
          </div>

          <aside className="lg:pt-1">
            <div className="border border-line bg-foam p-5 sm:p-7 lg:sticky lg:top-24">
              <p className="eyebrow">Запитване</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Наличност, размер и подходящ модел — уточняваме при обаждане или през формата.
              </p>
              <Link href="/kontakti" className="btn mt-5 min-h-11 w-full justify-center gap-2 sm:mt-6">
                Свържи се
                <IconArrow className="h-4 w-4" />
              </Link>
              <Link
                href="/produkti"
                className="mt-3 inline-flex min-h-11 w-full items-center justify-center border border-line text-sm transition hover:border-ink"
              >
                Каталог
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-12 border-t border-line pt-10 sm:mt-20 sm:pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[clamp(1.8rem,7vw,3.2rem)]">От каталога</h2>
              <Link href={post.categoryHref} className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
                Всички в групата
                <IconArrow className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-8 sm:grid-cols-3 sm:gap-5">
              {related.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        ) : null}

        {more.length > 0 ? (
          <section className="mt-12 border-t border-line pt-8 sm:mt-16 sm:pt-10">
            <h2 className="text-sm font-medium text-muted">Още от блога</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {more.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group grid overflow-hidden border border-line bg-foam sm:grid-cols-[0.9fr_1.1fr]"
                >
                  <span className="relative block aspect-[16/11] bg-mist sm:aspect-auto sm:min-h-[8.5rem]">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="200px"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="flex flex-col justify-center px-4 py-4 sm:px-5">
                    <span className="eyebrow">{item.categoryLabel}</span>
                    <span className="mt-2 text-sm font-semibold leading-snug group-hover:text-brand sm:text-base">
                      {item.title}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
