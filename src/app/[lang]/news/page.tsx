import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, newsSchema } from "@/lib/schema";
import { getDictionary, hasLocale } from "@/i18n/config";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { NewsCard } from "@/components/news-card";
import { Gallery } from "@/components/gallery";

export async function generateMetadata({ params }: PageProps<"/[lang]/news">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "news") : {};
}

export default async function NewsPage({ params }: PageProps<"/[lang]/news">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const n = t.news;

  const gallery = [
    { src: "/images/siswa-bersama.webp", alt: t.about.galleryCaption, caption: t.about.galleryCaption },
    { src: "/images/mou-bnn.webp", alt: n.items[0].title, caption: n.items[0].title },
    { src: "/images/poster-hut-ri-80.webp", alt: n.items[2].title, caption: n.items[2].title },
    { src: "/images/poster-back-to-school.webp", alt: n.items[3].title, caption: n.items[3].title },
    { src: "/images/poster-maulid-1447.webp", alt: n.items[1].title, caption: n.items[1].title },
    { src: "/images/poster-ppdb-2025.webp", alt: n.items[5].title, caption: n.items[5].title },
    { src: "/images/poster-dirgahayu.webp", alt: n.items[2].title, caption: n.items[2].title },
    { src: "/images/poster-idul-fitri-1446.webp", alt: n.items[4].title, caption: n.items[4].title },
    { src: "/images/poster-isra-miraj.webp", alt: "Isra Mi'raj 1446 H", caption: "Isra Mi'raj 1446 H" },
    { src: "/images/banner-ppdb.webp", alt: "Banner PPDB SMK AGIC", caption: "Banner PPDB SMK AGIC" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "news")} />
      <JsonLd data={newsSchema(lang)} />
      <PageHero eyebrow={n.eyebrow} title={n.title} lead={n.lead} />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {n.items.map((item, i) => (
              <NewsCard key={item.id} item={item} lang={lang} sourceLabel={t.common.source} delay={(i % 3) * 100} />
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-navy-50 py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow={n.eyebrow} title={n.galleryTitle} lead={n.galleryLead} />
          <div className="mt-10">
            <Gallery items={gallery} />
          </div>
        </Container>
      </section>
    </>
  );
}
