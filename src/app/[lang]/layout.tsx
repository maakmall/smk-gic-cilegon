import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/plus-jakarta-sans";
import "../globals.css";
import { getDictionary, hasLocale, locales } from "@/i18n/config";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(process.env.SITE_URL ?? "https://smk-gic-cilegon.vercel.app"),
    title: { default: t.meta.title, template: `%s | SMK GIC Cilegon` },
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}/`,
      languages: { id: "/id/", en: "/en/" },
    },
    openGraph: {
      type: "website",
      siteName: "SMK GIC Cilegon",
      locale: lang === "id" ? "id_ID" : "en_US",
      images: [{ url: "/images/siswa-bersama.webp" }],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#142453",
};

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang}>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gold-400 focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <Header lang={lang} t={t.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} t={t} />
        <Reveal />
      </body>
    </html>
  );
}
