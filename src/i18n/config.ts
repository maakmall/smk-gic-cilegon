import id from "./dictionaries/id";
import en from "./dictionaries/en";

export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

const dictionaries = { id, en };

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getDictionary = (locale: Locale) => dictionaries[locale];

export const routes = [
  { key: "home", path: "" },
  { key: "about", path: "about" },
  { key: "programs", path: "programs" },
  { key: "admissions", path: "admissions" },
  { key: "news", path: "news" },
  { key: "contact", path: "contact" },
] as const;

export const href = (locale: Locale, path = "") =>
  `/${locale}/${path ? `${path}/` : ""}`;

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
