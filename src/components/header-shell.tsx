"use client";

import { useEffect, useState } from "react";

export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-navy-100 bg-white/90 shadow-[0_8px_30px_-12px_rgba(20,36,83,0.25)] backdrop-blur-md"
          : "border-transparent bg-white"
      }`}
    >
      <div className="h-1 bg-gradient-to-r from-navy-700 via-gold-400 to-brand-red" aria-hidden />
      {children}
    </header>
  );
}
