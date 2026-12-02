"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";

export function LangSwitch({ lang, label }: { lang: "id" | "en"; label: string }) {
  const pathname = usePathname() ?? `/${lang}/`;
  const swap = (target: string) => pathname.replace(/^\/(id|en)(?=\/|$)/, `/${target}`);

  return (
    <div className="flex items-center rounded-full border border-navy-100 bg-white p-0.5 text-xs font-bold" role="group" aria-label={label}>
      <Languages className="ml-2 mr-1 hidden size-3.5 text-navy-400 sm:block" aria-hidden />
      {(["id", "en"] as const).map((l) => (
        <Link
          key={l}
          href={swap(l)}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-2.5 py-1.5 uppercase transition ${
            l === lang ? "bg-navy-800 text-white" : "text-navy-500 hover:text-navy-800"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
