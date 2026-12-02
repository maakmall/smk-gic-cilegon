import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { SITE_URL, pagePath, type PageKey } from "@/lib/seo";

export const dynamic = "force-static";

const pages: { key: PageKey; priority: number; freq: "weekly" | "monthly" }[] = [
  { key: "home", priority: 1, freq: "weekly" },
  { key: "admissions", priority: 0.9, freq: "weekly" },
  { key: "programs", priority: 0.8, freq: "monthly" },
  { key: "about", priority: 0.7, freq: "monthly" },
  { key: "news", priority: 0.7, freq: "weekly" },
  { key: "contact", priority: 0.6, freq: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap(({ key, priority, freq }) =>
    locales.map((lang) => ({
      url: `${SITE_URL}/${lang}/${pagePath(key)}`,
      lastModified,
      changeFrequency: freq,
      priority: lang === "id" ? priority : Math.round(priority * 90) / 100,
      alternates: {
        languages: {
          "id-ID": `${SITE_URL}/id/${pagePath(key)}`,
          en: `${SITE_URL}/en/${pagePath(key)}`,
          "x-default": `${SITE_URL}/id/${pagePath(key)}`,
        },
      },
    })),
  );
}
