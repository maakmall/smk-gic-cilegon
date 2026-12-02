// Facts about the school, gathered from public sources (Dec 2026):
// - Instagram @smkgiccilegon and X @smkagic (official school accounts)
// - Kemendikdasmen "Sekolah Kita" (NPSN 70054693)
// - Google Maps listing "SMK GIC (Global Insan Cendekia)"
// - BNN Kota Cilegon (@infobnn_kota_cilegon) post, 29 Aug 2026
// Update this file when the school confirms new data.

export const site = {
  shortName: "SMK GIC",
  name: "SMK Al-Khairiyah Global Insan Cendekia",
  city: "Cilegon, Banten",
  tagline: "SMK GIC BISA",
  npsn: "70054693",
  status: "Swasta",
  address: {
    line1: "Jl. Sunan Kudus, Link. Kalentemu Timur",
    line2: "Kel. Samangraya, Kec. Citangkil",
    line3: "Kota Cilegon, Banten 42443",
    landmark: "Belakang SDN Samangraya II",
  },
  geo: { lat: -6.0335821, lng: 106.0035638 },
  mapsUrl:
    "https://www.google.com/maps/place/SMK+GIC+(Global+Insan+Cendekia)/@-6.0335821,106.0035638,17z",
  mapsEmbed:
    "https://www.google.com/maps?q=-6.0335821,106.0035638&z=16&output=embed",
  hours: "07.30",
  contacts: [
    { name: "Isroni, S.S.", phone: "0859-4659-4789", wa: "6285946594789" },
    { name: "Cholilullah, S.Pd.", phone: "0877-7221-2991", wa: "6287772212991" },
    { name: "Taufik Hidayat, S.H.", phone: "0896-2262-2357", wa: "6289622622357" },
    { name: "Endang", phone: "0895-6210-66665", wa: "62895621066665" },
  ],
  socials: [
    { id: "instagram", label: "Instagram", handle: "@smkgiccilegon", url: "https://www.instagram.com/smkgiccilegon/" },
    { id: "x", label: "X", handle: "@smkagic", url: "https://x.com/smkagic" },
    { id: "facebook", label: "Facebook", handle: "Smkgic Cilegon", url: "https://www.facebook.com/profile.php?id=61560916426190" },
    { id: "youtube", label: "YouTube", handle: "@SMKAGIC", url: "https://www.youtube.com/@SMKAGIC" },
    { id: "tiktok", label: "TikTok", handle: "@smkagic", url: "https://www.tiktok.com/@smkagic" },
  ],
} as const;

export const programs = [
  { id: "tki", code: "TKI", image: "/images/poster-ppdb-2025.webp" },
  { id: "rpl", code: "RPL", image: "/images/banner-siswa.webp" },
] as const;
