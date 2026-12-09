"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconArrow } from "@/components/icons";
import { Wordmark } from "@/components/Wordmark";
import { nav, siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-xl supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-4 sm:h-[4.25rem] sm:px-8">
        <Wordmark priority />
        <nav className="ml-12 hidden items-center gap-8 lg:flex" aria-label="Основно">
          {nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.95rem] transition ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span className={active ? "border-b-2 border-brand pb-0.5" : ""}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto hidden items-center gap-6 lg:flex">
          <a
            href={siteConfig.mobileHref}
            className="text-sm tabular-nums text-muted transition hover:text-ink"
          >
            {siteConfig.mobile}
          </a>
          <Link href="/kontakti" className="btn">
            Запитване
          </Link>
        </div>
        <button
          type="button"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Затвори менюто" : "Отвори менюто"}</span>
          <span className="flex w-5 flex-col gap-1.5">
            <span className={`h-px bg-ink transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px bg-ink transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-paper px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 lg:hidden"
          aria-label="Мобилно"
        >
          <ul className="flex flex-col">
            {nav.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`display block py-3 text-[2.35rem] leading-none ${
                      active ? "text-brand" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-3 border-t border-line pt-6">
            <Link href="/kontakti" className="btn min-h-12 w-full justify-center gap-2">
              Запитване
              <IconArrow className="h-4 w-4" />
            </Link>
            <a
              href={siteConfig.mobileHref}
              className="inline-flex min-h-12 items-center justify-center border border-line text-sm font-medium tabular-nums"
            >
              {siteConfig.mobile}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
