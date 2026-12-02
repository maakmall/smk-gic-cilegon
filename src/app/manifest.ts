import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SMK GIC Cilegon – SMK Al-Khairiyah Global Insan Cendekia",
    short_name: "SMK GIC",
    start_url: "/id/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#142453",
    lang: "id",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
