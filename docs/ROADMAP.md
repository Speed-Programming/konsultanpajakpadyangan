# Roadmap — PTC Konsultan Pajak Padyangan

## Filosofi desain (dari konten situs asli)

Situs lama menyampaikan tiga hal: **pengalaman tinggi**, layanan
**comprehensive**, dan perencanaan pajak yang **efektif & efisien sesuai
ketentuan yang berlaku**. Desain refactor menerjemahkannya menjadi:

- **Ledger editorial ("buku besar")** — kertas datar, tinta nyaris
  hitam, hairline rules, angka mono tabular, satu aksen merah meterai
  yang dipakai hemat; tipografi Archivo + IBM Plex Mono + Newsreader.
  Arah ini berbasis referensi firma profesional nyata (Mishcon de Reya,
  Tax Foundation, PajakKu/KlikPajak) — detail & sumbernya di
  [`DESIGN.md`](DESIGN.md). Arah lama "navy + emas" diganti karena
  terasa generik.
- **Banyak ruang napas, kartu rapi, angka kepercayaan (20+ tahun, 3 founder)** —
  ketelitian dan keteraturan, nilai yang dijual perusahaan ini.
- **WhatsApp menonjol tapi sopan** — mengikuti kebiasaan situs asli
  (hotline WA), tanpa pop-up mengganggu.
- **Bahasa Indonesia yang jelas** dengan istilah layanan asli
  (Tax Audit Assistance, Kuasa Hukum Pajak, transfer pricing PMK 213/2016).

## Fase 0 — ✅ Statis + CMS dummy (sekarang)

- Website statis: Beranda, Layanan, Tentang, Artikel, Detail Artikel, Kontak.
- **GitHub Pages** via GitHub Actions (`.github/workflows/pages.yml`) —
  artifact hanya file publik, tanpa build step, tanpa framework.
- **CMS prototype** di `admin/` — login dummy, dashboard, CRUD artikel &
  layanan, inbox pesan, pengaturan situs, export/import JSON.
- Data dummy lewat adapter `PTC.Store` (`assets/js/data.js`) →
  `localStorage`. Edit di CMS langsung tampil di website (browser sama).
- Server lokal nol-dependensi: `npm run dev` (`tools/serve.mjs`, Node/Bun).

> ⚠️ Batasan fase ini (sadar & disengaja): data hanya di browser pengunjung
> yang mengedit, tidak tersinkron antar-perangkat, dan login CMS bukan
> keamanan nyata. Ini prototype untuk review alur & desain.

## Fase 1 — Backend Bun + SQLite (CMS sungguhan)

Paling sederhana yang masuk akal — **tanpa framework**:
Bun.serve + `bun:sqlite` + satu file database.

1. Implementasi `server/` mengikuti `schema.sql` (tabel 1:1 dengan dummy).
2. Seed database dari Export JSON CMS demo (10 artikel, 6 layanan).
3. Ganti isi `PTC.Store` dengan `fetch()` ke `/api/*` — UI tidak berubah.
4. Auth sungguhan: password hash + session cookie httpOnly; proteksi route admin.
5. Form kontak → `POST /api/messages` (+validasi server, anti-spam dasar).
6. Upload gambar artikel (opsional, fase 1b) — simpan di `uploads/` + sajikan statis.

## Fase 2 — Produksi

- Satu proses Bun di VPS/container kecil; Caddy/Nginx sebagai reverse proxy + TLS.
- Folder statis yang sama disajikan Bun (atau tetap GitHub Pages untuk frontend
  dengan API di subdomain — pilih yang operasionalnya paling murah dirawat).
- Backup terjadwal file SQLite (`ptc.db`) — cukup copy file.
- Tambah: sitemap.xml otomatis dari artikel published, meta Open Graph per artikel,
  analitik privacy-friendly (opsional), halaman artikel dengan slug bersih
  (`/artikel/:slug`) bila perlu SEO lebih agresif.

## Keputusan yang sengaja ditunda

- **Framework frontend/backend**: tidak dipakai sekarang. Vanilla HTML/CSS/JS
  cukup untuk situs konten ini dan paling mudah dirawat/di-deploy ke Pages.
  Jika nanti butuh interaktivitas berat (portal klien, dashboard realtime),
  evaluasi ulang — adapter `Store` adalah titik gantinya.
- **SSG (Astro/11ty dll)**: belum perlu; halaman dirender dari data yang sama.
  Bila SEO per-artikel jadi prioritas, Astro adalah kandidat jalur termudah
  karena tetap menghasilkan statis untuk Pages.
