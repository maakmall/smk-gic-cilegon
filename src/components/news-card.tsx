import Image from "next/image";
import { CalendarDays, ExternalLink } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import { formatDate, type Locale } from "@/i18n/config";

type Item = Dictionary["news"]["items"][number];

export function NewsCard({ item, lang, sourceLabel, delay = 0 }: { item: Item; lang: Locale; sourceLabel: string; delay?: number }) {
  return (
    <article
      id={item.id}
      className="group flex scroll-mt-28 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-navy-100 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10"
      data-reveal
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-50">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy-700 shadow-sm">
          {item.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-xs font-semibold text-navy-400">
          <CalendarDays className="size-3.5" aria-hidden />
          <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-navy-900">{item.title}</h3>
        <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-navy-600">{item.body}</p>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-navy-500 hover:text-navy-800"
        >
          {sourceLabel}: {item.source} <ExternalLink className="size-3" aria-hidden />
        </a>
      </div>
    </article>
  );
}
