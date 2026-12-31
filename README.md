# PTC — Konsultan Pajak Padyangan

Website statis **PTC (Konsultan Pajak & Kuasa Hukum Pajak, Bandung)** —
refactor desain dari [konsultanpajakpadyangan.com](https://www.konsultanpajakpadyangan.com/)
sesuai filosofinya: konsultan berpengalaman **20+ tahun**, layanan
**comprehensive**, dan perencanaan pajak yang **efektif & efisien sesuai
ketentuan yang berlaku**.

> Fase sekarang: **statis penuh untuk GitHub Pages** + **prototype CMS dummy**
> (tanpa server). Fase berikutnya: backend **Bun + SQLite** — rancangan dan
> skemanya sudah disiapkan di `server/` & `docs/ROADMAP.md`.

## Halaman

| Halaman | File |
|---|---|
| Beranda | `index.html` |
| Layanan | `layanan.html` |
| Tentang | `tentang.html` |
| Artikel (daftar + pencarian + filter) | `artikel.html` |
| Detail artikel | `artikel-detail.html?slug=…` |
| Kontak (form → inbox CMS) | `kontak.html` |
| CMS demo | `admin/index.html` |

Desain: ledger editorial berbasis referensi firma profesional nyata
(Mishcon de Reya, Tax Foundation, PajakKu/KlikPajak) — sistem & sumbernya di
[`docs/DESIGN.md`](docs/DESIGN.md).

## Menjalankan lokal

Tanpa dependensi — cukup Node ≥18 (atau Bun):

```bash
npm run dev          # server statis di http://localhost:5173
# atau: bun tools/serve.mjs
# atau: python3 -m http.server 5173
```

- Website: http://localhost:5173/
- **CMS demo: http://localhost:5173/admin/** — login dengan username &
  password apa saja (mode demo).

## CMS demo — cara kerja

Data dummy dikelola lewat satu adapter **`PTC.Store`** (`assets/js/data.js`)
yang disimpan di `localStorage`:

- **Artikel** — tambah/edit/hapus, status draft/published.
- **Layanan** — 6 layanan inti, bisa diubah dari CMS.
- **Pesan Masuk** — pesan dari form Kontak muncul di sini.
- **Pengaturan** — judul hero, nomor WhatsApp, email, dll.
- **Export/Import JSON** — cadangan data browser.

Edit di CMS langsung tampil di website **di browser yang sama**. Ini
prototype untuk review desain & alur — bukan CMS produksi (data tidak
tersinkron antar perangkat, login bukan keamanan nyata).

## Deploy ke GitHub Pages

Sudah siap lewat GitHub Actions (`.github/workflows/pages.yml`):

1. Push ke branch `main`.
2. Di repo GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Workflow membuat folder `_site` berisi hanya file publik
   (`*.html`, `assets/`, `admin/`) lalu deploy. Folder `server/`, `docs/`,
   dan `tools/` **tidak ikut terbit**.

Tanpa Actions pun bisa: Settings → Pages → Deploy from branch → `main` / root
(file `.nojekyll` sudah ada). Cara Actions disarankan agar artifact bersih.

## Struktur

```
index.html  layanan.html  tentang.html  artikel.html  artikel-detail.html  kontak.html  404.html
assets/css/style.css        ← design system situs publik
assets/css/admin.css        ← design system CMS
assets/js/data.js           ← Store (adapter dummy) + seed artikel/layanan/situs
assets/js/main.js           ← header, render homepage, form kontak
assets/js/artikel.js        ← daftar/detail artikel, halaman layanan
assets/js/cms.js            ← logika CMS demo
admin/index.html            ← halaman CMS
tools/serve.mjs             ← server statis lokal (Node/Bun, nol dependensi)
server/schema.sql           ← skema SQLite fase backend (belum aktif)
server/README.md            ← rencana API Bun + SQLite
docs/ROADMAP.md             ← filosofi desain & tahapan pengembangan
docs/DESIGN.md              ← referensi & sistem desain (ledger editorial)
.github/workflows/pages.yml ← deploy GitHub Pages
```

## Asset visual

Foto tim, foto kantor, dan ilustrasi dari situs lama disimpan lokal di
`assets/images/` (file arsip tema lama ada di `assets/images/legacy/`).
Inventaris lengkap — file lokal, URL sumber asli, pemakaian, dan daftar
yang belum terunduh — ada di [`docs/ASSETS.md`](docs/ASSETS.md). Field
`image` pada artikel/layanan mengatur cover; di CMS demo bisa diubah
lewat form Artikel → *Cover Image*.

## Fase berikutnya (ringkas)

Bun + SQLite tanpa framework, auth sungguhan, form kontak tersimpan di
server — tanpa menulis ulang tampilan, karena UI sudah membaca data lewat
`PTC.Store`. Detail: [`docs/ROADMAP.md`](docs/ROADMAP.md) dan
[`server/README.md`](server/README.md).

## Catatan konten

Judul artikel & teks layanan diambil/diadaptasi dari situs asli, dan
artikelnya adalah **dummy edukatif** untuk prototype. Lengkapi sebelum
produksi: foto tim/founder asli (slot founder di `tentang.html` ditandai
jelas), alamat kantor detail, dan verifikasi nomor WhatsApp/email resmi.
Kontak saat ini memakai nomor WhatsApp publik dari situs asli.
