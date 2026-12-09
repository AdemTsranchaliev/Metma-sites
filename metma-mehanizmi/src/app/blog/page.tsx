import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { IconArrow } from "@/components/icons";
import { PageHead } from "@/components/PageHead";
import { posts } from "@/data/blog";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Блог",
  description:
    "Бележки за механизми за мека мебел, рамкови системи и дървени дисплеи от МЕТМА ООД.",
  path: "/blog",
  keywords: ["блог МЕТМА", "механизми", "рамкови механизми", "дървени дисплеи"],
});

export default function BlogPage() {
  const [lead, ...rest] = posts;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-20">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Начало", path: "/" },
            { name: "Блог", path: "/blog" },
          ]),
          itemListJsonLd(
            "Блог",
            posts.map((post) => ({
              name: post.title,
              path: `/blog/${post.slug}`,
            })),
          ),
        ]}
      />
      <PageHead
        eyebrow="Материали"
        title="Блог"
        lede="Кратки бележки за механизми, рамки и дървени дисплеи."
      />

      {lead ? (
        <Link
          href={`/blog/${lead.slug}`}
          className="group mt-8 grid overflow-hidden border border-line bg-foam sm:mt-12 lg:grid-cols-2"
        >
          <div className="relative aspect-[16/11] overflow-hidden bg-[#1a1816] lg:aspect-auto lg:min-h-[28rem]">
            <Image
              src={lead.image}
              alt={lead.title}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-7 sm:px-10 sm:py-12">
            <p className="eyebrow">
              {lead.categoryLabel} · {lead.dateLabel}
            </p>
            <h2 className="mt-3 text-[clamp(1.45rem,6.5vw,2.6rem)] font-semibold leading-[1.1] tracking-tight group-hover:text-brand sm:mt-4">
              {lead.title}
            </h2>
            <p className="mt-3 max-w-md text-[0.95rem] leading-7 text-muted sm:mt-4 sm:text-lg">{lead.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand sm:mt-8">
              Прочети
              <IconArrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      ) : null}

      {rest.length > 0 ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid overflow-hidden border border-line bg-foam sm:grid-cols-[0.95fr_1.05fr]"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-mist sm:aspect-auto sm:min-h-[12rem]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center px-4 py-4 sm:px-6 sm:py-5">
                <p className="eyebrow">{post.categoryLabel}</p>
                <h2 className="mt-2 text-base font-semibold leading-snug group-hover:text-brand sm:text-xl">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
