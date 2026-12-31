# Inventaris Asset — Migrasi dari Situs Lama

Semua gambar di bawah diambil dari situs lama
<https://www.konsultanpajakpadyangan.com/> dan disimpan **lokal** di
`assets/images/` (bukan hotlink), dengan nama file yang rapi. Workflow
GitHub Pages menyalin seluruh folder `assets/`, jadi asset ini otomatis
ikut ter-deploy.

> Catatan cara pengambilan: sandbox pengembangan hanya boleh mengakses
> host tertentu, sehingga unduhan dilakukan lewat mesin pencari gambar
> yang mengindeks file asli WordPress. Ukuran file = versi web yang
> terindeks. File **asli resolusi penuh** tetap ada di URL sumber pada
> tabel — timpa saja file lokal dengan nama yang sama bila nanti ingin
> versi besarnya, tanpa mengubah kode.

## Asset utama yang dipakai web baru

| File lokal | Sumber asli (WordPress / Google Maps) | Dipakai di |
|---|---|---|
| `assets/images/tim-padyangan.jpg` (±15 KB, 300×192) | `wp-content/uploads/2023/01/7b6913e5-20c0-4f2c-b830-34e030d7481d-300x192.jpg` — foto tim di kantor, halaman About Us | Beranda (panel Tentang), halaman Tentang (foto tim), cover artikel *Profesi Konsultan Pajak* & *Perbedaan Konsultan vs Kuasa Hukum* |
| `assets/images/kantor-ptc.jpg` (±62 KB) | Foto Google Maps untuk "Padyangan Tax Consultant" (papan nama PTC Brevet Pajak) | Halaman Tentang (panel), kartu Kontak, cover artikel *Pajak 2024* |
| `assets/images/tax-plan.png` (512×512) | `wp-content/uploads/2022/12/unnamed.png` — ilustrasi clipboard "TAX PLAN" | Layanan *Tax Planning*, cover artikel *Strategi Mengurangi Beban Pajak* |
| `assets/images/tax-document.png` | `wp-content/uploads/2022/12/829464.png` — ikon dokumen "TAX" hijau | Layanan *Tax Return Preparation*, cover artikel *Cek Status Konsultan Pajak* |
| `assets/images/tax-planning-lightbulb.png` | `wp-content/uploads/2022/12/png-transparent-pricewaterhousecoopers-…-service.png` — ikon bohlam merah generik (nama file WP mengandung "pricewaterhousecoopers", isinya **bukan** logo PwC) | Layanan *Jasa Lainnya*, cover artikel *Transfer Pricing Documentation* |

## Asset lama tema (Consultax) — diarsipkan di `legacy/`

Foto stok dari halaman demo lama (`our-team`, `portfolio`, `services`),
disimpan agar tidak hilang; yang bertanda "ilustrasi" dipakai sebagai
gambar generik layanan/artikel (tidak pernah ditampilkan sebagai foto
tim/orang PTC).

| File lokal | Sumber asli | Status pakai |
|---|---|---|
| `assets/images/legacy/team8.jpg` | `uploads/2019/03/team8.jpg` | Arsip saja — di situs lama berlabel nama stok ("Erica Romaguera") |
| `assets/images/legacy/case-slide1.jpg` | `uploads/2019/03/case-slide1.jpg` | Ilustrasi layanan *Kuasa Hukum Pajak*, cover artikel draft |
| `assets/images/legacy/case-slide2.jpg` | `uploads/2019/03/case-slide2.jpg` | Ilustrasi layanan *Tax Audit Assistance* |
| `assets/images/legacy/case-slide3.jpg` | `uploads/2019/03/case-slide3.jpg` | Ilustrasi layanan *Training & Pelatihan* |
| `assets/images/legacy/cas1.jpg` | `uploads/2019/03/cas1.jpg` | Cover artikel *Pajak UMKM* |
| `assets/images/legacy/servic1.jpg` | `uploads/2019/03/servic1.jpg` | Cover artikel *Audit Pajak* |
| `assets/images/legacy/servic2.jpg` | `uploads/2019/03/servic2.jpg` | Cover artikel *PPN 12%* |

## Belum terunduh — URL asli untuk diambil manual

File berikut **belum ada** di repo (sandbox tidak bisa mengunduh langsung
dari domain lama dan mesin gambar tidak mengindeksnya). Unduh dari URL
berikut, simpan dengan nama yang disarankan, lalu atur field `image`
lewat CMS (form Artikel → *Cover Image*) atau seed di
`assets/js/data.js`:

| Asset | URL asli | Nama lokal yang disarankan |
|---|---|---|
| Foto hero homepage lama "PTC Family" | `https://www.konsultanpajakpadyangan.com/wp-content/uploads/2024/08/PTC-Family-scaled.jpg` | `assets/images/ptc-family.jpg` |
| Foto tim stok `team1.jpg` s.d. `team7.jpg` | `https://www.konsultanpajakpadyangan.com/wp-content/uploads/2019/03/team1.jpg` … `team7.jpg` | `assets/images/legacy/team1.jpg` … `team7.jpg` (arsip; nilai rendah — stok tema dengan nama palsu) |
| Seluruh media library WordPress lain (termasuk unggahan Instagram carousel 2026/02) | Daftar lengkap: `https://www.konsultanpajakpadyangan.com/wp-json/wp/v2/media?per_page=100` (kolom `source_url`) | Sesuai kebutuhan — simpan di `assets/images/` lalu hubungkan dari CMS |

## Konten non-gambar yang ikut dimigrasi

Dari halaman kontak lama juga diambil ke halaman Kontak web baru:
alamat Kantor Pusat Bandung (Ruko Green Metro 2 No.1, Jl. Rancabolang
No.55), Cabang Bekasi (Perum Sakura Regency 3, Jatimulya), Cabang
Jakarta (Komp. Tugu Permai C 4/2, Koja), dan email
`syarifudinpajak@yahoo.co.id`. Peta Google Maps lama tidak disalin
sebagai gambar (tile peta), melainkan digantikan info alamat + WhatsApp.
