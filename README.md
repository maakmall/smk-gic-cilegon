# SMK GIC Cilegon — Website

Website profil dan landing page **SMK Al-Khairiyah Global Insan Cendekia (SMK GIC)**, Kota Cilegon, Banten.

- **Next.js (App Router)**, Server Components terlebih dulu; hanya bagian interaktif kecil yang menjadi Client Component (menu mobile, pengalih bahasa, tab jurusan, galeri lightbox, formulir WhatsApp, animasi).
- **Full statis**: `output: "export"` menghasilkan HTML statis di folder `out/` untuk setiap halaman dan bahasa.
- **Dwibahasa**: Indonesia (`/id/`) dan Inggris (`/en/`). `/` mengarah ke `/id/`.
- **Tailwind CSS v4** dengan palet dari logo sekolah (navy, kuning emas, merah).

## Halaman

| Rute | Isi |
| --- | --- |
| `/[lang]/` | Beranda: hero, statistik, profil singkat, jurusan, alasan memilih, kegiatan terbaru, CTA |
| `/[lang]/about/` | Profil, nilai sekolah, data sekolah (NPSN) |
| `/[lang]/programs/` | Jurusan TKI dan RPL (tab interaktif) |
| `/[lang]/admissions/` | PPDB: alur, dokumen, jadwal arsip, narahubung, FAQ |
| `/[lang]/news/` | Kegiatan + galeri lightbox |
| `/[lang]/contact/` | Alamat, peta, kontak, formulir pesan via WhatsApp |

## Mengubah konten

- Data sekolah (alamat, kontak, media sosial): `src/content/site.ts`
- Teks per bahasa: `src/i18n/dictionaries/id.ts` dan `en.ts`
- Gambar: `public/images/`

Konten disusun dari akun resmi sekolah (Instagram @smkgiccilegon, X @smkagic), data Kemendikdasmen (Sekolah Kita, NPSN 70054693), dan unggahan BNN Kota Cilegon. Rincian materi jurusan mengikuti struktur kurikulum SMK nasional dan sebaiknya dikonfirmasi ke sekolah.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000/id/
npm run build    # hasil statis di ./out
```
