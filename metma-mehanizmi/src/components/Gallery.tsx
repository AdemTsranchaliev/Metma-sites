"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export function Gallery({
  images,
  alt,
  cover = false,
}: {
  images: string[];
  alt: string;
  cover?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  const hasMany = images.length > 1;

  const go = useCallback(
    (next: number) => {
      if (!hasMany) return;
      setIndex((next + images.length) % images.length);
    },
    [hasMany, images.length],
  );

  useEffect(() => {
    if (!hasMany) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, hasMany, index]);

  return (
    <div>
      <div className="relative aspect-[5/4] overflow-hidden border border-line bg-mist sm:aspect-[4/3]">
        <Image
          src={current}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={
            cover
              ? "object-cover"
              : "object-contain p-3 sm:p-8"
          }
        />
        {hasMany ? (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Предишна снимка"
              className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-line bg-foam/90 text-lg text-ink backdrop-blur-sm transition hover:border-ink sm:left-3 sm:h-10 sm:w-10"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Следваща снимка"
              className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-line bg-foam/90 text-lg text-ink backdrop-blur-sm transition hover:border-ink sm:right-3 sm:h-10 sm:w-10"
            >
              ›
            </button>
            <p className="absolute bottom-2 right-2 border border-line bg-foam/90 px-2 py-1 text-[0.7rem] tabular-nums text-muted backdrop-blur-sm sm:bottom-3 sm:right-3 sm:px-2.5 sm:text-xs">
              {index + 1} / {images.length}
            </p>
          </>
        ) : null}
      </div>

      {hasMany ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, imageIndex) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(imageIndex)}
              aria-label={`Снимка ${imageIndex + 1}`}
              aria-current={imageIndex === index ? "true" : undefined}
              className={`relative h-16 w-16 shrink-0 overflow-hidden border bg-mist transition sm:h-20 sm:w-20 ${
                imageIndex === index
                  ? "border-brand"
                  : "border-line hover:border-ink/40"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="80px"
                className={cover ? "object-cover" : "object-contain p-1.5"}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
