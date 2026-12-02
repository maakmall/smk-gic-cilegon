import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { FlaskConical, Code2, Check, Briefcase, Info } from "lucide-react";
import { getDictionary, hasLocale, href } from "@/i18n/config";
import { Container, PageHero, ButtonLink } from "@/components/ui";
import { ProgramTabs } from "@/components/program-tabs";

export async function generateMetadata({ params }: PageProps<"/[lang]/programs">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "programs") : {};
}

export default async function ProgramsPage({ params }: PageProps<"/[lang]/programs">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const pr = t.programs;
  const list = [
    { key: "tki" as const, Icon: FlaskConical, item: pr.items.tki },
    { key: "rpl" as const, Icon: Code2, item: pr.items.rpl },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "programs")} />
      <PageHero eyebrow={pr.eyebrow} title={pr.title} lead={pr.lead} />
      <section className="py-16 sm:py-24">
        <Container>
          <ProgramTabs
            tabs={list.map(({ key, item }) => ({ id: key, label: item.name, short: item.short }))}
          >
            {list.map(({ key, Icon, item }) => (
              <article key={key} id={key} className="grid scroll-mt-28 gap-10 lg:grid-cols-12" data-tab-panel={key}>
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white sm:p-10">
                    <div className="bg-grid absolute inset-0" aria-hidden />
                    <Icon className="absolute -right-8 -top-8 size-56 text-white/5" aria-hidden />
                    <div className="relative">
                      <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-gold-400 text-navy-950">
                        <Icon className="size-8" />
                      </span>
                      <p className="mt-6 text-sm font-bold tracking-widest text-gold-300">{item.short}</p>
                      <h2 className="mt-1 text-3xl font-extrabold">{item.name}</h2>
                      <p className="mt-3 font-medium text-gold-100">{item.tagline}</p>
                      <p className="mt-5 leading-relaxed text-navy-100">{item.body}</p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-3xl border border-navy-100 p-7">
                    <h3 className="flex items-center gap-2 font-bold text-navy-900">
                      <Check className="size-5 text-gold-500" /> {pr.competenciesTitle}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {item.competencies.map((c) => (
                        <li key={c} className="flex gap-3 text-sm text-navy-700">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-3xl bg-navy-50 p-7">
                    <h3 className="flex items-center gap-2 font-bold text-navy-900">
                      <Briefcase className="size-5 text-navy-500" /> {pr.careersTitle}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {item.careers.map((c) => (
                        <li key={c} className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy-800 ring-1 ring-navy-100">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:col-span-2">
                    <ButtonLink href={href(lang, "admissions")}>{t.nav.cta}</ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </ProgramTabs>
          <p className="mt-12 flex items-start gap-2 text-sm text-navy-500">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden /> {pr.note}
          </p>
        </Container>
      </section>
    </>
  );
}
