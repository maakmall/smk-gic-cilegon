import { getDictionary, type Locale } from "@/i18n/config";
import { site } from "@/content/site";
import { SITE_URL, absUrl, type PageKey } from "./seo";

const ORG_ID = `${SITE_URL}/#school`;

export function schoolSchema(lang: Locale) {
  const t = getDictionary(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HighSchool", "EducationalOrganization"],
        "@id": ORG_ID,
        name: site.name,
        alternateName: ["SMK GIC", "SMK GIC Cilegon", "SMK AGIC", "SMK Global Insan Cendekia"],
        description: t.seo.home.description,
        url: `${SITE_URL}/${lang}/`,
        logo: `${SITE_URL}/images/logo.png`,
        image: `${SITE_URL}/images/siswa-bersama.webp`,
        slogan: site.tagline,
        identifier: { "@type": "PropertyValue", propertyID: "NPSN", value: site.npsn },
        telephone: "+62-859-4659-4789",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.address.line1}, ${site.address.line2}`,
          addressLocality: "Kota Cilegon",
          addressRegion: "Banten",
          postalCode: "42443",
          addressCountry: "ID",
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        hasMap: site.mapsUrl,
        areaServed: "Kota Cilegon, Banten",
        sameAs: site.socials.map((s) => s.url),
        contactPoint: site.contacts.map((c) => ({
          "@type": "ContactPoint",
          contactType: lang === "id" ? "Pendaftaran siswa baru" : "Admissions",
          name: c.name,
          telephone: `+${c.wa}`,
          availableLanguage: ["Indonesian"],
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.programs.title,
          itemListElement: (["tki", "rpl"] as const).map((k) => ({
            "@type": "EducationalOccupationalProgram",
            name: t.programs.items[k].name,
            description: t.programs.items[k].body,
            url: `${absUrl(lang, "programs")}#${k}`,
            provider: { "@id": ORG_ID },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website-${lang}`,
        url: `${SITE_URL}/${lang}/`,
        name: "SMK GIC Cilegon",
        inLanguage: lang === "id" ? "id-ID" : "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function breadcrumbSchema(lang: Locale, key: PageKey) {
  const t = getDictionary(lang);
  const items = [{ name: t.nav.home, item: absUrl(lang, "home") }];
  if (key !== "home") items.push({ name: t.nav[key], item: absUrl(lang, key) });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, ...it })),
  };
}

export function faqSchema(lang: Locale) {
  const t = getDictionary(lang);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang === "id" ? "id-ID" : "en",
    mainEntity: t.admissions.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function newsSchema(lang: Locale) {
  const t = getDictionary(lang);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: t.news.items.map((n, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "NewsArticle",
        headline: n.title,
        description: n.body,
        datePublished: n.date,
        image: `${SITE_URL}${n.image}`,
        url: `${absUrl(lang, "news")}#${n.id}`,
        inLanguage: lang === "id" ? "id-ID" : "en",
        publisher: { "@id": ORG_ID },
        isBasedOn: n.sourceUrl,
      },
    })),
  };
}
