import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/id";
import { href, routes, type Locale } from "@/i18n/config";
import { NavLink } from "./nav-link";
import { LangSwitch } from "./lang-switch";
import { MobileMenu } from "./mobile-menu";
import { HeaderShell } from "./header-shell";

export function Header({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const links = routes.map((r) => ({ href: href(lang, r.path), label: t[r.key] }));

  return (
    <HeaderShell>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href={href(lang)} className="flex items-center gap-3" aria-label="SMK GIC Cilegon">
          <Image src="/images/logo-sm.png" alt="" width={40} height={48} className="h-10 w-auto lg:h-12" priority />
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-navy-800 lg:text-lg">SMK GIC</span>
            <span className="block text-[11px] font-medium text-navy-500 lg:text-xs">Global Insan Cendekia · Cilegon</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <NavLink href={l.href} exact={l.href === href(lang)}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} label={t.language} />
          <Link
            href={href(lang, "admissions")}
            className="hidden rounded-full bg-gold-400 px-5 py-2.5 text-sm font-bold text-navy-900 shadow-sm transition hover:bg-gold-300 hover:shadow-md sm:inline-flex"
          >
            {t.cta}
          </Link>
          <MobileMenu links={links} cta={{ href: href(lang, "admissions"), label: t.cta }} labels={{ menu: t.menu, close: t.close }} homeHref={href(lang)} />
        </div>
      </div>
    </HeaderShell>
  );
}
