import type { Metadata } from "next";
import { getDictionary, locales, type Locale } from "@/i18n/config";
import { site } from "@/content/site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://smk-gic-cilegon.vercel.app").replace(/\/$/, "");

export type PageKey = "home" | "about" | "programs" | "admissions" | "news" | "contact";

export const pagePath = (key: PageKey) => (key === "home" ? "" : `${key}/`);
export const absUrl = (lang: Locale, key: PageKey) => `${SITE_URL}/${lang}/${pagePath(key)}`;

/** Full per-page metadata: title, description, canonical, hreflang, Open Graph, Twitter. */
export function pageMetadata(lang: Locale, key: PageKey): Metadata {
  const t = getDictionary(lang);
  const { title, description } = t.seo[key];
  const url = `/${lang}/${pagePath(key)}`;
  const ogImage = { url: `/og/og-${lang}.jpg`, width: 1200, height: 630, alt: `${site.shortName} Cilegon – ${site.name}` };

  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    keywords: [...t.seo.keywords],
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l === "id" ? "id-ID" : "en", `/${l}/${pagePath(key)}`])),
        "x-default": `/id/${pagePath(key)}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "SMK GIC Cilegon",
      title,
      description,
      locale: lang === "id" ? "id_ID" : "en_US",
      alternateLocale: lang === "id" ? ["en_US"] : ["id_ID"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      site: "@smkagic",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
