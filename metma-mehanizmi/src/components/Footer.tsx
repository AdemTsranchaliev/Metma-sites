import Link from "next/link";
import { IconArrow } from "@/components/icons";
import { Wordmark } from "@/components/Wordmark";
import { categories } from "@/data/products";
import { nav, siteConfig } from "@/lib/site";

export function Footer() {
  const firmLinks = nav.filter((item) => item.href !== "/");

  return (
    <footer className="mt-0 bg-[#12100e] text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-9 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-12">
          <div>
            <p className="display text-[clamp(1.65rem,7vw,2.8rem)] leading-none">Готови за запитване</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/55">
              Наличности, серийни модели и поръчки по заявка от Пазарджик.
            </p>
          </div>
          <Link href="/kontakti" className="btn min-h-12 w-full justify-center gap-2 sm:w-auto">
            Свържи се
            <IconArrow className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-10 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-12">
        <div className="col-span-2 lg:col-span-1">
          <div className="brightness-0 invert">
            <Wordmark />
          </div>
          <p className="mt-5 max-w-[18rem] text-sm leading-6 text-white/55">
            Серийно производство на механизми за мека мебел. На склад и по заявка.
          </p>
          <a
            href={siteConfig.mobileHref}
            className="mt-6 inline-flex text-lg font-medium tabular-nums tracking-tight text-white transition hover:text-brand"
          >
            {siteConfig.mobile}
          </a>
        </div>

        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/40">Каталог</p>
          <ul className="mt-4 space-y-2.5">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/produkti/kategoria/${category.id}`}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/40">Фирма</p>
          <ul className="mt-4 space-y-2.5">
            {firmLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/70 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/40">Контакт</p>
          <div className="mt-4 space-y-2 text-sm leading-6 text-white/70">
            <p>{siteConfig.addressLines[0]}</p>
            <p>{siteConfig.addressLines[1]}</p>
            <a className="mt-3 block transition hover:text-white" href={siteConfig.phoneHref}>
              {siteConfig.phone}
            </a>
            <a className="block transition hover:text-white" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.mapHref}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand transition hover:text-white"
            >
              Отвори в карта
              <IconArrow className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>
          <p>Пазарджик · България</p>
        </div>
      </div>
    </footer>
  );
}
