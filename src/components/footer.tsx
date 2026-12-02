import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import { href, routes, type Locale } from "@/i18n/config";
import { site } from "@/content/site";
import { socialIcon } from "./brand-icons";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <Image src="/images/logo-sm.png" alt="" width={48} height={58} className="h-14 w-auto" />
            <div>
              <p className="text-lg font-extrabold text-white">SMK GIC Cilegon</p>
              <p className="text-sm text-navy-300">{site.name}</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-navy-200">{t.footer.about}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.id];
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} ${s.handle}`}
                  className="inline-flex size-10 items-center justify-center rounded-full bg-white/5 text-navy-100 ring-1 ring-white/10 transition hover:bg-gold-400 hover:text-navy-950"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gold-300">{t.footer.explore}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm lg:grid-cols-1">
            {routes.map((r) => (
              <li key={r.key}>
                <Link href={href(lang, r.path)} className="text-navy-200 transition hover:text-white">
                  {t.nav[r.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gold-300">{t.footer.contact}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" />
              <span>
                {site.address.line1}, {site.address.line2}, {site.address.line3}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold-400" />
              <a href={`https://wa.me/${site.contacts[0].wa}`} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                {site.contacts[0].phone} ({site.contacts[0].name})
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold-400" />
              <span>{t.contact.hoursBody}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-navy-300 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
