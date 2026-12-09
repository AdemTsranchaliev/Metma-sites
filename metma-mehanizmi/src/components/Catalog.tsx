import type { ReactNode } from "react";
import Link from "next/link";
import {
  categories,
  products,
  productsByCategory,
  type CategoryId,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function Catalog({ active = "all" }: { active?: CategoryId | "all" }) {
  const visible = active === "all" ? products : productsByCategory(active);

  return (
    <div>
      <nav
        className="-mx-4 flex gap-4 overflow-x-auto border-b border-line px-4 [scrollbar-width:none] sm:mx-0 sm:gap-6 sm:px-0 [&::-webkit-scrollbar]:hidden"
        aria-label="Категории"
      >
        <FilterLink href="/produkti" active={active === "all"}>
          Всички · {products.length}
        </FilterLink>
        {categories.map((category) => (
          <FilterLink
            key={category.id}
            href={`/produkti/kategoria/${category.id}`}
            active={active === category.id}
          >
            {category.name} · {productsByCategory(category.id).length}
          </FilterLink>
        ))}
      </nav>
      <p className="mt-5 text-sm text-muted sm:mt-6">
        {visible.length} {visible.length === 1 ? "продукт" : "продукта"}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-6 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`shrink-0 border-b-2 px-0.5 py-3 text-sm transition ${
        active ? "border-brand text-ink" : "border-transparent text-muted hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}
