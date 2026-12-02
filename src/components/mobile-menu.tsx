"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { NavLink } from "./nav-link";

export function MobileMenu({
  links,
  cta,
  labels,
  homeHref,
}: {
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
  labels: { menu: string; close: string };
  homeHref: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex size-10 items-center justify-center rounded-full bg-navy-800 text-white"
        aria-label={labels.menu}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <Menu className="size-5" />
      </button>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] transition ${open ? "visible" : "invisible"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[min(22rem,100%)] flex-col bg-navy-900 text-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-gold-300">{labels.menu}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-10 items-center justify-center rounded-full bg-white/10"
              aria-label={labels.close}
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-3">
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <NavLink
                    href={l.href}
                    exact={l.href === homeHref}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold text-white/90 hover:bg-white/10 aria-[current=page]:bg-white/10 aria-[current=page]:text-gold-300"
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="p-5">
            <Link
              href={cta.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-gold-400 px-5 py-3.5 font-bold text-navy-900"
            >
              {cta.label} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
