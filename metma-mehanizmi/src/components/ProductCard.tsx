import Image from "next/image";
import Link from "next/link";
import { getCategory, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);

  return (
    <article className="group">
      <Link href={`/produkti/${product.slug}`} className="block">
        <div className="relative aspect-[5/4] overflow-hidden bg-mist">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={`transition duration-700 group-hover:scale-[1.04] ${
              product.category === "displays" ? "object-cover" : "object-contain p-2.5 sm:p-6"
            }`}
          />
        </div>
        <div className="pt-2.5 sm:pt-3.5">
          <p className="eyebrow text-[0.62rem] sm:text-[0.7rem]">{category?.name}</p>
          <h3 className="mt-1 text-sm font-medium leading-snug group-hover:text-brand sm:mt-1.5 sm:text-base">
            {product.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
