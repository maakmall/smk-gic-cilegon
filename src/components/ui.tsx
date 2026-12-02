import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${
        light ? "text-gold-300" : "text-navy-500"
      }`}
    >
      <span className={`h-0.5 w-6 rounded-full ${light ? "bg-gold-400" : "bg-brand-red"}`} aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`} data-reveal>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {lead && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-navy-200" : "text-navy-600"}`}>{lead}</p>}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
}) {
  const styles = {
    primary: "bg-gold-400 text-navy-950 hover:bg-gold-300 shadow-lg shadow-gold-500/20",
    secondary: "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20 backdrop-blur",
    ghost: "bg-navy-800 text-white hover:bg-navy-700",
  }[variant];
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${styles}`;
  const inner = (
    <>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div
        className="absolute -right-24 -top-24 size-96 rounded-full bg-gold-400/20 blur-3xl"
        aria-hidden
      />
      <div className="absolute -bottom-32 left-1/3 size-80 rounded-full bg-brand-red/20 blur-3xl" aria-hidden />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl" data-reveal>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-navy-200">{lead}</p>
        </div>
      </Container>
    </section>
  );
}
