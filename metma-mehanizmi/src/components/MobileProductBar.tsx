"use client";

import Link from "next/link";
import { IconArrow, IconPhone } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export function MobileProductBar({ productTitle }: { productTitle: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur-xl lg:hidden supports-[padding:max(0px)]:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-6xl gap-2">
        <Link
          href={`/kontakti?produkt=${encodeURIComponent(productTitle)}`}
          className="btn min-h-11 flex-1 justify-center gap-2 text-sm"
        >
          Запитване
          <IconArrow className="h-4 w-4" />
        </Link>
        <a
          href={siteConfig.mobileHref}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line px-3 text-sm font-medium"
          aria-label="Обади се"
        >
          <IconPhone className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
