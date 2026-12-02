import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { BellRing, Award, FileText, Plus, Phone, CalendarRange } from "lucide-react";
import { getDictionary, hasLocale } from "@/i18n/config";
import { site } from "@/content/site";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { WhatsappIcon } from "@/components/brand-icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/admissions">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "admissions") : {};
}

export default async function AdmissionsPage({ params }: PageProps<"/[lang]/admissions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const a = t.admissions;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "admissions")} />
      <JsonLd data={faqSchema(lang)} />
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="flex gap-5 rounded-3xl border-2 border-dashed border-gold-400 bg-gold-50 p-7" data-reveal>
            <BellRing className="size-8 shrink-0 text-gold-600" aria-hidden />
            <div>
              <h2 className="text-lg font-bold text-navy-900">{a.noticeTitle}</h2>
              <p className="mt-2 leading-relaxed text-navy-700">{a.noticeBody}</p>
            </div>
          </div>
          <div className="flex gap-5 rounded-3xl bg-navy-900 p-7 text-white" data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
            <Award className="size-8 shrink-0 text-gold-400" aria-hidden />
            <div>
              <h2 className="text-lg font-bold">{a.scholarshipTitle}</h2>
              <p className="mt-2 leading-relaxed text-navy-200">{a.scholarshipBody}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-24">
        <Container>
          <SectionHeading eyebrow={a.eyebrow} title={a.stepsTitle} />
          <ol className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-7 hidden h-0.5 bg-gradient-to-r from-navy-200 via-gold-300 to-navy-200 lg:block" aria-hidden />
            {a.steps.map((s, i) => (
              <li key={s.title} className="relative" data-reveal style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}>
                <span className="relative z-10 inline-flex size-14 items-center justify-center rounded-2xl bg-navy-800 text-xl font-extrabold text-gold-300 ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-navy-500">{a.stepsNote}</p>
        </Container>
      </section>

      <section className="bg-navy-50 py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl bg-white p-7 ring-1 ring-navy-100" data-reveal>
              <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900">
                <FileText className="size-5 text-navy-500" /> {a.docsTitle}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {a.docs.map((d) => (
                  <li key={d} className="flex gap-3 rounded-2xl bg-navy-50 p-4 text-sm font-medium text-navy-800">
                    <span className="mt-1 size-2 shrink-0 rounded-full bg-gold-500" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-navy-500">{a.docsNote}</p>
            </div>

            <div className="rounded-3xl bg-white p-7 ring-1 ring-navy-100" data-reveal>
              <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900">
                <CalendarRange className="size-5 text-navy-500" /> {a.previousTitle}
              </h2>
              <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-navy-100">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-navy-100">
                    {a.previous.map((r) => (
                      <tr key={r.phase}>
                        <th scope="row" className="bg-navy-50 px-4 py-3 font-bold text-navy-800">{r.phase}</th>
                        <td className="px-4 py-3 text-navy-700">{r.period}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div data-reveal>
              <h2 className="text-xl font-bold text-navy-900">{a.faqTitle}</h2>
              <div className="mt-5 space-y-3">
                {a.faq.map((f) => (
                  <details key={f.q} className="group rounded-2xl bg-white ring-1 ring-navy-100 open:ring-navy-300">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-navy-900">
                      {f.q}
                      <Plus className="size-5 shrink-0 text-navy-400 transition group-open:rotate-45" aria-hidden />
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-navy-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-7 text-white" data-reveal>
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <Phone className="size-5 text-gold-400" /> {a.contactTitle}
              </h2>
              <ul className="mt-5 space-y-3">
                {site.contacts.map((c) => (
                  <li key={c.wa}>
                    <a
                      href={`https://wa.me/${c.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/10"
                    >
                      <span>
                        <span className="block font-semibold">{c.name}</span>
                        <span className="block text-sm text-navy-300">{c.phone}</span>
                      </span>
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#25D366]">
                        <WhatsappIcon className="size-5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="overflow-hidden rounded-3xl shadow-xl" data-reveal>
              <Image src="/images/poster-ppdb-2025.webp" alt="Poster PPDB SMK GIC 2025/2026" width={640} height={640} className="w-full" sizes="(min-width: 1024px) 35vw, 100vw" />
              <figcaption className="bg-white px-5 py-3 text-xs text-navy-500">{a.previousTitle}</figcaption>
            </figure>
          </aside>
        </Container>
      </section>
    </>
  );
}
