import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { IconArrow } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, contactPageJsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Контакти",
  description: `Контакти на ${siteConfig.legalName}: ${siteConfig.addressLines.join(", ")}. Телефон ${siteConfig.mobile}. Запитвания за механизми и наличности.`,
  path: "/kontakti",
  keywords: ["контакти МЕТМА", "Пазарджик", "запитване механизми", siteConfig.mobile],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Начало", path: "/" },
            { name: "Контакти", path: "/kontakti" },
          ]),
          contactPageJsonLd(),
        ]}
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-20">
          <p className="eyebrow">Пазарджик</p>
          <h1 className="display mt-2 text-[clamp(2.6rem,12vw,5.2rem)] sm:mt-3">Контакти</h1>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-muted sm:text-lg sm:leading-8">
            Наличности, серийни механизми и поръчки по заявка. Пишете през формата или се обадете директно.
          </p>
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <aside className="lg:sticky lg:top-28">
            <a
              href={siteConfig.mobileHref}
              className="display block text-[clamp(1.7rem,8vw,3.2rem)] leading-none tracking-tight transition hover:text-brand"
            >
              {siteConfig.mobile}
            </a>
            <p className="mt-3 text-sm text-muted">Мобилен · най-бърз канал</p>

            <div className="mt-10 space-y-0 border-t border-line">
              <Info label="Адрес">
                <p>{siteConfig.addressLines[0]}</p>
                <p>{siteConfig.addressLines[1]}</p>
                <a
                  href={siteConfig.mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-deep"
                >
                  Отвори в карта
                  <IconArrow className="h-3.5 w-3.5" />
                </a>
              </Info>
              <Info label="Телефон">
                <a className="block transition hover:text-brand" href={siteConfig.phoneHref}>
                  {siteConfig.phone}
                </a>
                <a className="mt-1 block transition hover:text-brand" href={siteConfig.mobileHref}>
                  {siteConfig.mobile}
                </a>
              </Info>
              <Info label="Имейл">
                <a className="transition hover:text-brand" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </Info>
              <Info label="Факс">
                <p>{siteConfig.fax}</p>
              </Info>
            </div>
          </aside>

          <div className="border border-line bg-paper px-4 py-6 sm:px-8 sm:py-9">
            <Suspense
              fallback={
                <div className="space-y-4" aria-hidden>
                  <div className="h-4 w-24 bg-mist" />
                  <div className="h-8 w-56 bg-mist" />
                  <div className="h-12 w-full bg-mist" />
                  <div className="h-12 w-full bg-mist" />
                  <div className="h-32 w-full bg-mist" />
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}

function Info({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-line py-5">
      <p className="eyebrow">{label}</p>
      <div className="mt-2 text-base leading-7 sm:text-lg">{children}</div>
    </div>
  );
}
