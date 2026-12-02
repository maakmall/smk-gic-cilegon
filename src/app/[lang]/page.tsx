import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import {
  GraduationCap,
  Factory,
  HeartHandshake,
  ShieldCheck,
  FlaskConical,
  Code2,
  ArrowRight,
  Sparkles,
  MapPin,
} from "lucide-react";
import { getDictionary, hasLocale, href } from "@/i18n/config";
import { site } from "@/content/site";
import { Container, Eyebrow, SectionHeading, ButtonLink } from "@/components/ui";
import { Counter } from "@/components/counter";
import { NewsCard } from "@/components/news-card";
import { WhatsappIcon } from "@/components/brand-icons";

const whyIcons = [GraduationCap, Factory, HeartHandshake, ShieldCheck];

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "home") : {};
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.programs.items;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "home")} />
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="absolute -left-40 top-20 size-[28rem] rounded-full bg-navy-500/40 blur-3xl" aria-hidden />
        <div className="absolute -right-20 -top-40 size-[30rem] rounded-full bg-gold-400/20 blur-3xl" aria-hidden />
        <Container className="relative grid items-center gap-12 pb-28 pt-14 lg:grid-cols-12 lg:pb-36 lg:pt-20">
          <div className="lg:col-span-6" data-reveal>
            <Link
              href={href(lang, "admissions")}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-gold-200 ring-1 ring-white/15 transition hover:bg-white/15 sm:text-sm"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-bold uppercase text-navy-950">
                <Sparkles className="size-3" /> PPDB
              </span>
              {t.home.heroBadge}
            </Link>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-navy-200">{t.home.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t.home.title.split(",")[0]},{" "}
              <span className="bg-gradient-to-r from-gold-300 to-gold-400 bg-clip-text text-transparent">
                {t.home.title.split(",").slice(1).join(",").trim()}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">{t.home.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={href(lang, "admissions")}>{t.home.primary}</ButtonLink>
              <ButtonLink href={href(lang, "programs")} variant="secondary">
                {t.home.secondary}
              </ButtonLink>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-navy-300">
              <MapPin className="size-4 text-gold-400" aria-hidden />
              {site.address.line2}, Kota Cilegon
            </p>
          </div>

          <div className="relative lg:col-span-6" data-reveal style={{ ["--reveal-delay" as string]: "150ms" }}>
            <div className="relative mx-auto max-w-xl">
              <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-gradient-to-br from-gold-400 via-gold-300 to-brand-red opacity-90" aria-hidden />
              <div className="relative overflow-hidden rounded-[1.75rem] ring-4 ring-navy-900">
                <Image
                  src="/images/siswa-bersama.webp"
                  alt={t.about.galleryCaption}
                  width={940}
                  height={335}
                  priority
                  className="aspect-[4/3] w-full object-cover object-center sm:aspect-[16/10]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent" aria-hidden />
                <p className="absolute bottom-4 left-5 right-5 text-sm font-semibold text-white/95">
                  {t.about.galleryCaption}
                </p>
              </div>
              <div className="animate-float-slow absolute -left-4 -top-6 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-navy-900 shadow-2xl sm:-left-10">
                <Image src="/images/logo-sm.png" alt="" width={40} height={48} className="h-12 w-auto" />
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-navy-400">NPSN</p>
                  <p className="text-base font-extrabold">{site.npsn}</p>
                </div>
              </div>
              <div className="animate-float-slow absolute -bottom-8 -right-2 rounded-2xl bg-navy-950 p-4 text-white shadow-2xl ring-1 ring-white/10 [animation-delay:1.5s] sm:-right-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">{site.tagline}</p>
                <div className="mt-2 flex gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
                    <FlaskConical className="size-3.5 text-gold-300" /> TKI
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
                    <Code2 className="size-3.5 text-gold-300" /> RPL
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* STATS */}
      <Container className="relative z-10 -mt-16 lg:-mt-20">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-navy-900/15 ring-1 ring-navy-100 lg:grid-cols-4" data-reveal>
          {t.home.stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-6 sm:p-8 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""} border-navy-100`}
            >
              <dt className="text-sm font-medium leading-snug text-navy-500">{s.label}</dt>
              <dd className="mt-2 text-4xl font-extrabold tracking-tight text-navy-800 sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* ABOUT */}
      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative" data-reveal>
            <div className="bg-dots absolute -left-6 -top-6 h-40 w-40 rounded-3xl" aria-hidden />
            <div className="relative grid grid-cols-5 gap-4">
              <div className="col-span-3 overflow-hidden rounded-3xl shadow-xl">
                <Image src="/images/poster-hut-ri-80.webp" alt={t.news.items[2].title} width={819} height={1024} className="h-full w-full object-cover" sizes="(min-width: 1024px) 30vw, 60vw" />
              </div>
              <div className="col-span-2 flex flex-col gap-4">
                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <Image src="/images/mou-bnn.webp" alt={t.news.items[0].title} width={361} height={640} className="aspect-[3/4] h-full w-full object-cover object-top" sizes="20vw" />
                </div>
                <div className="flex flex-1 flex-col justify-center rounded-3xl bg-gold-400 p-5 text-navy-950">
                  <p className="text-3xl font-extrabold">2</p>
                  <p className="text-sm font-semibold leading-snug">{t.home.stats[0].label}</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow={t.home.aboutEyebrow} title={t.home.aboutTitle} />
            <p className="mt-5 text-lg leading-relaxed text-navy-600" data-reveal>
              {t.home.aboutBody}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal>
              {t.about.values.map((v) => (
                <li key={v.title} className="rounded-2xl bg-navy-50 p-4">
                  <p className="font-bold text-navy-800">{v.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-navy-600">{v.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8" data-reveal>
              <ButtonLink href={href(lang, "about")} variant="ghost">
                {t.common.learnMore}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* PROGRAMS */}
      <section className="relative overflow-hidden bg-navy-50 py-20 sm:py-28">
        <div className="bg-dots absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative">
          <SectionHeading eyebrow={t.home.programsEyebrow} title={t.home.programsTitle} center />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {([
              { key: "tki", Icon: FlaskConical, grad: "from-navy-800 via-navy-700 to-navy-600" },
              { key: "rpl", Icon: Code2, grad: "from-navy-950 via-navy-900 to-navy-700" },
            ] as const).map(({ key, Icon, grad }, i) => (
              <Link
                key={key}
                href={`${href(lang, "programs")}#${key}`}
                className={`group relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${grad} p-8 text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl sm:p-10`}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
              >
                <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
                <Icon className="absolute -bottom-6 -right-6 size-48 text-white/5 transition group-hover:rotate-6 group-hover:text-white/10" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-gold-400 text-navy-950">
                      <Icon className="size-7" />
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-widest">{p[key].short}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-extrabold sm:text-3xl">{p[key].name}</h3>
                  <p className="mt-2 font-medium text-gold-200">{p[key].tagline}</p>
                  <p className="mt-4 max-w-lg leading-relaxed text-navy-100">{p[key].body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p[key].competencies.slice(0, 4).map((c) => (
                      <li key={c} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium ring-1 ring-white/10">
                        {c}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-gold-300">
                    {t.common.learnMore} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={t.home.whyEyebrow} title={t.home.whyTitle} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.why.map((w, i) => {
              const Icon = whyIcons[i];
              return (
                <div
                  key={w.title}
                  className="group relative rounded-3xl border border-navy-100 bg-white p-7 transition hover:border-gold-400 hover:shadow-xl hover:shadow-gold-500/10"
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy-800 text-gold-300 transition group-hover:bg-gold-400 group-hover:text-navy-950">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{w.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* NEWS */}
      <section className="bg-navy-50/60 py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={t.home.newsEyebrow} title={t.home.newsTitle} />
            <Link href={href(lang, "news")} className="inline-flex items-center gap-2 font-bold text-navy-700 hover:text-navy-900" data-reveal>
              {t.common.viewAll} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.news.items.slice(0, 3).map((item, i) => (
              <NewsCard key={item.id} item={item} lang={lang} sourceLabel={t.common.source} delay={i * 100} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-gold-400 px-6 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-16" data-reveal>
            <div className="absolute -right-10 -top-10 size-64 rounded-full bg-gold-300" aria-hidden />
            <div className="absolute -bottom-20 right-40 size-56 rounded-full bg-brand-red/15" aria-hidden />
            <div className="relative max-w-xl">
              <Eyebrow>PPDB</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">{t.home.ctaTitle}</h2>
              <p className="mt-4 text-lg text-navy-800">{t.home.ctaBody}</p>
            </div>
            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col xl:flex-row">
              <a
                href={`https://wa.me/${site.contacts[0].wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-navy-800"
              >
                <WhatsappIcon className="size-4" /> {t.common.whatsapp}
              </a>
              <Link
                href={href(lang, "admissions")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-navy-900 transition hover:bg-navy-50"
              >
                {t.home.primary} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
