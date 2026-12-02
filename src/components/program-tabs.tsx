"use client";

import { useEffect, useRef, useState } from "react";

// Progressive enhancement: without JS all panels are shown stacked.
// With JS, panels become tabs (and follow the URL hash: #tki / #rpl).
export function ProgramTabs({
  tabs,
  children,
}: {
  tabs: { id: string; label: string; short: string }[];
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      setActive(tabs.some((t) => t.id === h) ? h : tabs[0].id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  useEffect(() => {
    if (!active || !ref.current) return;
    ref.current.querySelectorAll<HTMLElement>("[data-tab-panel]").forEach((el) => {
      el.hidden = el.dataset.tabPanel !== active;
    });
  }, [active]);

  return (
    <div ref={ref}>
      <div role="tablist" className="mb-10 inline-flex flex-wrap gap-2 rounded-full bg-navy-50 p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={active === t.id}
            onClick={() => {
              setActive(t.id);
              history.replaceState(null, "", `#${t.id}`);
            }}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
              active === t.id ? "bg-navy-800 text-white shadow" : "text-navy-600 hover:text-navy-900"
            }`}
          >
            <span className="mr-1.5 text-gold-500">{t.short}</span>
            {t.label}
          </button>
        ))}
      </div>
      <div className="space-y-16">{children}</div>
    </div>
  );
}
