import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { CheckCircle2, Quote } from "lucide-react";
import { getDictionary, hasLocale, href } from "@/i18n/config";
import { site } from "@/content/site";
import { Container, PageHero, SectionHeading, ButtonLink } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "about") : {};
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const a = t.about;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "about")} />
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} />

      <section className="py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={site.shortName} title={a.storyTitle} />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-navy-700" data-reveal>
              {a.story.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <figure className="mt-10 rounded-3xl bg-navy-900 p-8 text-white" data-reveal>
              <Quote className="size-8 text-gold-400" aria-hidden />
              <blockquote className="mt-3 text-xl font-semibold leading-relaxed">
                “{lang === "id" ? "Meneladani akhlak mulia Rasulullah untuk kehidupan yang lebih berkah." : "Following the noble character of the Prophet for a more blessed life."}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-navy-300">{site.shortName} Cilegon · {site.tagline}</figcaption>
            </figure>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-navy-100 bg-white p-7 shadow-xl shadow-navy-900/5" data-reveal>
              <div className="flex items-center gap-4">
                <Image src="/images/logo.png" alt="Logo SMK GIC" width={314} height={377} className="h-20 w-auto" />
                <div>
                  <h2 className="text-xl font-extrabold text-navy-900">{a.factsTitle}</h2>
                  <p className="text-sm text-navy-500">{site.name}</p>
                </div>
              </div>
              <dl className="mt-6 divide-y divide-navy-100">
                {a.facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-6 py-3 text-sm">
                    <dt className="text-navy-500">{f.label}</dt>
                    <dd className="text-right font-semibold text-navy-900">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-navy-400">{a.factsNote}</p>
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-navy-50 py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow={a.eyebrow} title={a.valuesTitle} center />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <div key={v.title} className="rounded-3xl bg-white p-7 ring-1 ring-navy-100" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <CheckCircle2 className="size-8 text-gold-500" aria-hidden />
                <h3 className="mt-4 text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow={site.tagline} title={a.galleryTitle} />
          <figure className="mt-10 overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/20" data-reveal>
            <Image src="/images/siswa-bersama.webp" alt={a.galleryCaption} width={940} height={335} className="w-full" sizes="100vw" />
            <figcaption className="bg-navy-900 px-6 py-4 text-sm text-navy-100">{a.galleryCaption}</figcaption>
          </figure>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal>
            <ButtonLink href={href(lang, "programs")} variant="ghost">{t.nav.programs}</ButtonLink>
            <ButtonLink href={href(lang, "admissions")}>{t.nav.cta}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
