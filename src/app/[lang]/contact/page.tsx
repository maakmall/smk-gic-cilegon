import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";
import { getDictionary, hasLocale } from "@/i18n/config";
import { site } from "@/content/site";
import { Container, PageHero } from "@/components/ui";
import { WhatsappForm } from "@/components/wa-form";
import { socialIcon } from "@/components/brand-icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "contact") : {};
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const c = t.contact;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "contact")} />
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-7 text-white" data-reveal>
              <h2 className="flex items-center gap-2 font-bold text-gold-300">
                <MapPin className="size-5" /> {c.addressTitle}
              </h2>
              <address className="mt-3 not-italic leading-relaxed text-navy-100">
                <strong className="text-white">{site.name}</strong>
                <br />
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.line3}
                <br />
                <span className="text-sm text-navy-300">({site.address.landmark})</span>
              </address>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-gold-300 hover:text-gold-200">
                {t.common.openMaps} <ExternalLink className="size-3.5" />
              </a>
            </div>
            <div className="rounded-3xl border border-navy-100 p-7" data-reveal>
              <h2 className="flex items-center gap-2 font-bold text-navy-900">
                <Clock className="size-5 text-navy-500" /> {c.hoursTitle}
              </h2>
              <p className="mt-2 text-navy-700">{c.hoursBody}</p>
            </div>
            <div className="rounded-3xl border border-navy-100 p-7" data-reveal>
              <h2 className="flex items-center gap-2 font-bold text-navy-900">
                <Phone className="size-5 text-navy-500" /> {c.phoneTitle}
              </h2>
              <ul className="mt-3 divide-y divide-navy-100">
                {site.contacts.map((p) => (
                  <li key={p.wa} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <span className="font-semibold text-navy-800">{p.name}</span>
                    <a href={`https://wa.me/${p.wa}`} target="_blank" rel="noopener noreferrer" className="font-medium text-navy-600 hover:text-navy-900">
                      {p.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-navy-100 p-7" data-reveal>
              <h2 className="font-bold text-navy-900">{c.socialTitle}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {site.socials.map((s) => {
                  const Icon = socialIcon[s.id];
                  return (
                    <li key={s.id}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-navy-50 px-4 py-3 text-sm font-semibold text-navy-800 transition hover:bg-gold-100">
                        <Icon className="size-4" /> {s.handle}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl bg-white p-7 shadow-xl shadow-navy-900/5 ring-1 ring-navy-100 sm:p-9" data-reveal>
              <h2 className="text-2xl font-extrabold text-navy-900">{c.formTitle}</h2>
              <p className="mt-2 text-navy-600">{c.formLead}</p>
              <div className="mt-6">
                <WhatsappForm
                  labels={c.form}
                  contacts={site.contacts}
                  programs={[
                    { value: t.programs.items.tki.name, label: `${t.programs.items.tki.short} · ${t.programs.items.tki.name}` },
                    { value: t.programs.items.rpl.name, label: `${t.programs.items.rpl.short} · ${t.programs.items.rpl.name}` },
                  ]}
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl ring-1 ring-navy-100" data-reveal>
              <iframe
                title={`Google Maps · ${site.name}`}
                src={site.mapsEmbed}
                className="h-80 w-full sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
