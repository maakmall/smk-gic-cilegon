"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";

export type GalleryItem = { src: string; alt: string; caption?: string };

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>li]:mb-4">
        {items.map((item, i) => (
          <li key={item.src} className="break-inside-avoid" data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-navy-50 ring-1 ring-navy-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold-400"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={600}
                className="h-auto w-full transition duration-500 group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              />
              <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-navy-950/60 via-transparent p-3 opacity-0 transition group-hover:opacity-100">
                <Expand className="size-5 text-white" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
        >
          <figure className="relative max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.src}
              alt={current.alt}
              width={1200}
              height={1200}
              className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            {current.caption && (
              <figcaption className="mt-3 text-center text-sm text-navy-100">{current.caption}</figcaption>
            )}
          </figure>
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X className="size-5" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous" className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronLeft className="size-6" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next" className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronRight className="size-6" />
          </button>
        </div>
      )}
    </>
  );
}
