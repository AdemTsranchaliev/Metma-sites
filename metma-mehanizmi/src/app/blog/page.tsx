import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { IconArrow } from "@/components/icons";
import { posts } from "@/data/blog";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Блог",
  description: "Кратки бележки за механизмите, рамките и дървените дисплеи на МЕТМА.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="bg-[#12100e] text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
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
        <header className="grid items-end gap-6 border-b border-white/12 pb-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow text-white/45">Материали</p>
            <h1 className="display mt-3 text-[clamp(3rem,6vw,5.4rem)]">Блог</h1>
          </div>
          <p className="max-w-md text-lg leading-8 text-white/60 lg:justify-self-end lg:pb-1">
            Кратки бележки за механизми, рамки и дървени дисплеи.
          </p>
        </header>

        <div className="mt-12 grid gap-3 sm:mt-14 sm:gap-4 md:grid-cols-3">
          {posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group relative isolate overflow-hidden bg-[#1c1917] ${
                index === 0
                  ? "min-h-[22rem] sm:min-h-[26rem] md:col-span-2 md:row-span-2 md:min-h-full"
                  : "min-h-[18rem] sm:min-h-[20rem]"
              }`}
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority={index === 0}
                sizes={index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                className="object-cover transition duration-700 group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0f0d0c] via-[#0f0d0c]/50 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col p-5 sm:p-7">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/50">
                  {post.categoryLabel} · {post.dateLabel}
                </span>
                <span
                  className={`mt-3 font-semibold leading-tight ${
                    index === 0 ? "text-[clamp(1.6rem,3.2vw,2.5rem)]" : "text-xl"
                  }`}
                >
                  {post.title}
                </span>
                <span className="mt-2 line-clamp-2 max-w-md text-sm leading-6 text-white/65">
                  {post.excerpt}
                </span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-brand">
                  Прочети
                  <IconArrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
