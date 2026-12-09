import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { IconArrow } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/data/faq";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { aboutParagraphs, siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "За нас",
  description:
    "МЕТМА ООД в Пазарджик — серийно производство на механизми за мека мебел, склад и поръчки по заявка.",
  path: "/za-nas",
  keywords: [
    "МЕТМА ООД",
    "производство механизми",
    "мека мебел Пазарджик",
    "серийно производство",
  ],
});

const pillars = [
  {
    n: "01",
    title: "Серийно производство",
    text: "Поддържаме постоянни наличности от утвърдени модели, за да реагираме бързо на запитвания от производители на мека мебел.",
  },
  {
    n: "02",
    title: "Специализирани машини",
    text: "Производствената база е оборудвана със специфични машини и приспособления за механизми, рамки и детайли.",
  },
  {
    n: "03",
    title: "Фокус върху мека мебел",
    text: "Приоритетът ни е повдигане на матрак, рамкови системи и свързани компоненти за дивани, фотьойли и кухненски ъгли.",
  },
  {
    n: "04",
    title: "Поръчки по заявка",
    text: "Освен серийните позиции изпълняваме и индивидуални заявки, когато проектът изисква различна дължина, конфигурация или количество.",
  },
];

const story = [
  ...aboutParagraphs,
  "Работим директно с производители и търговци, които търсят ясна комуникация за наличност, срокове и подходящ механизъм за конкретния модел мебел. Каталогът обхваща повдигащи системи, рамкови механизми, детайли, пружини и отделна линия дървени дисплеи.",
  "Целта е една: стабилен партньор в Пазарджик — от първото запитване до повтарящи се доставки от склада или по поръчка.",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Начало", path: "/" },
            { name: "За нас", path: "/za-nas" },
          ]),
          faqJsonLd(faqs),
        ]}
      />

      <section className="relative isolate min-h-[min(62svh,28rem)] overflow-hidden bg-[#12100e] sm:min-h-[28rem]">
        <div className="absolute inset-0">
          <Image
            src="/images/home-order-bench.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[55%_50%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#12100e]/92 via-[#12100e]/72 to-[#12100e]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100e]/85 via-transparent to-[#12100e]/35" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[min(62svh,28rem)] max-w-6xl flex-col justify-end px-4 pb-10 pt-20 sm:min-h-[28rem] sm:px-8 sm:pb-16">
          <p className="eyebrow text-white/50">
            {siteConfig.legalName} · Пазарджик
          </p>
          <h1 className="display mt-3 max-w-[12ch] text-[clamp(2.6rem,12vw,5.5rem)] text-white sm:mt-4">
            За нас
          </h1>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-white/72 sm:mt-5 sm:text-lg sm:leading-8">
            Произвеждаме механизми, модули и детайли за меката мебел — серийно, със склад и с възможност за поръчки по заявка.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:gap-10 sm:px-8 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:items-start">
          <div>
            <p className="eyebrow">История</p>
            <h2 className="display mt-2 text-[clamp(1.9rem,8vw,3.6rem)] sm:mt-3">
              Производство с ясен фокус
            </h2>
          </div>
          <div className="space-y-5 text-[0.95rem] leading-7 text-ink/90 sm:text-lg sm:leading-8">
            {story.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-muted first:text-ink">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-foam">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Подход</p>
              <h2 className="display mt-2 text-[clamp(1.9rem,8vw,3.6rem)] sm:mt-3">Как работим</h2>
            </div>
            <Link href="/produkti" className="inline-flex items-center gap-1.5 text-sm hover:text-brand">
              Към каталога
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <ol className="mt-8 grid gap-0 border-t border-line sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((point) => (
              <li
                key={point.n}
                className="border-b border-line py-6 pr-3 sm:border-r sm:py-7 sm:odd:pr-6 sm:even:pl-6 lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <p className="display text-2xl text-brand">{point.n}</p>
                <h3 className="mt-3 text-base font-semibold leading-snug sm:text-lg">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 py-12 sm:gap-8 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[16/11] overflow-hidden bg-[#1a1816] lg:aspect-[5/4]">
            <Image
              src="/images/home-hero-lift.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[62%_45%]"
            />
          </div>
          <div>
            <p className="eyebrow">Производство</p>
            <h2 className="mt-2 text-[clamp(1.55rem,6.5vw,2.5rem)] font-semibold leading-[1.12] tracking-tight sm:mt-3">
              От цеха до склада
            </h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-muted sm:text-lg sm:leading-8">
              Механизмите се произвеждат и подготвят в Пазарджик. За серийните модели поддържаме наличности, а за специфични проекти уточняваме параметрите още при запитването — дължина, тип повдигане, амортисьор или рамкова конфигурация.
            </p>
            <p className="mt-4 text-[0.95rem] leading-7 text-muted sm:text-lg sm:leading-8">
              Така клиентът получава ясен отговор: какво е на склад, какво се прави по заявка и как продължава поръчката.
            </p>
            <Link href="/kontakti" className="btn mt-7 min-h-12 w-full justify-center gap-2 sm:mt-8 sm:w-auto">
              Изпрати запитване
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-foam">
        <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 py-12 sm:gap-8 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Партньорство</p>
            <h2 className="mt-2 text-[clamp(1.55rem,6.5vw,2.5rem)] font-semibold leading-[1.12] tracking-tight sm:mt-3">
              За производители на мебели
            </h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-muted sm:text-lg sm:leading-8">
              Работим с фирми, които сглобяват мека мебел и имат нужда от надеждни механизми без излишна сложност в комуникацията. Каталогът е структуриран по групи — механизми, рамки, детайли, дисплеи — за да се стига бързо до правилната позиция.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href="/produkti" className="btn min-h-12 w-full justify-center gap-2 sm:w-auto">
                Каталог
                <IconArrow className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.mobileHref}
                className="inline-flex min-h-12 w-full items-center justify-center border border-line px-5 text-sm font-medium transition hover:border-ink sm:w-auto"
              >
                {siteConfig.mobile}
              </a>
            </div>
          </div>
          <div className="relative order-1 aspect-[16/11] overflow-hidden bg-[#1a1816] lg:order-2 lg:aspect-[5/4]">
            <Image
              src="/images/home-strip-warehouse.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="vaprosi" className="scroll-mt-24 bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Подкрепа</p>
              <h2 className="display mt-2 text-[clamp(1.9rem,8vw,3.6rem)] sm:mt-3">Въпроси</h2>
            </div>
            <Link
              href="/kontakti"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-deep"
            >
              Запитване
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 max-w-3xl">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
