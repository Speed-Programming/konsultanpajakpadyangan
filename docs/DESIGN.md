# Sistem Desain — "Buku Besar" (Ledger Editorial)

Desain ulang ini menggantikan gaya lama (navy + emas, gradasi, kartu
rounded melayang) yang terasa generik. Arahnya diambil dari pola yang
terbukti dipakai firma profesional nyata — bukan dari tebakan.

## Revisi pola pikir: nol radius, tanpa kotak kartu

Putaran desain sebelumnya masih memakai logika "kartu" (kotak
berborder + radius kecil) — itu yang terasa generik. Revisi ini
menghapusnya: tidak ada satu pun sudut membulat di situs maupun CMS.
Layanan, langkah proses, dan artikel bukan lagi kartu, melainkan
**kolom editorial terbuka** yang dipisah garis atas (2px tinta) dan
whitespace; tombol adalah label mono uppercase sekotak formulir;
band putih antar-seksi dihapus agar halaman mengalir sebagai satu
kertas ledger dengan aturan seksi bernomor.

## Referensi yang dipakai (sumber asli, bisa dibuka)

| Referensi | Yang diambil |
|---|---|
| **Mishcon de Reya** — <https://www.mishcon.com/> | Firma hukum yang *news-led*: blok practice-area editorial dengan fotografi, seksi "Latest" berisi artikel dengan tanggal & label. Diadopsi: artikel ditampilkan editorial (cover foto, tanggal mono, judul tegas), layanan sebagai blok bernomor. |
| **Tax Foundation** — <https://taxfoundation.org/> (situs barunya diringkas di <https://taxfoundation.org/blog/introducing-new-website/>) | Organisasi pajak yang memimpin lewat data & riset: navigasi utama ramping, pustaka konten yang bisa difilter, hierarki tipografi jelas. Diadopsi: artikel bisa dicari/difilter kategori, angka & tenggat ditampilkan sebagai data (tabel), bukan dekorasi. |
| **UENI — 30 Best Law Firm Website Examples** — <https://ueni.com/blog/law-firm-websites/> | Prinsip firma hukum yang terbukti: hero membawa foto asli (orang/kantor sungguhan, bukan stok "jabat tangan"), palet restrained (navy/charcoal/burgundy/hijau + satu aksen), tipografi serius. Diadopsi: foto tim & kantor asli PTC di hero/Tentang/Kontak; stok tema lama hanya arsip ilustrasi, tidak pernah jadi "foto tim". |
| **Hangline — How to Design a Law Firm Website That Builds Trust** — <https://www.thehangline.com/how-to-design-a-law-firm-website-that-builds-trust-and-gets-clients/> | Palet 2–3 warna + satu aksen; maks. dua keluarga font (+mono untuk data); foto kantor asli; halaman layanan per area. Diadopsi: token warna terbatas, Archivo + IBM Plex Mono + Newsreader (kutipan saja). |
| **Legal Web Agency — Modern Law Firm Website Design** — <https://legalwebagency.com/modern-law-firm-website-design/> | Dua pola modern yang relevan: *editorial* (seperti majalah) dan *bold typographic* (tipografi besar, palet 2–3 warna, whitespace besar, motion halus seperlunya). Diadopsi: whitespace, hierarki tipe besar, fade halus saja (tanpa parallax/animasi dekoratif). |
| **PajakKu** — <https://pajakku.com/> & **Mekari KlikPajak** — <https://klikpajak.id/> | Konteks lokal Indonesia: PJAP resmi DJP dengan layanan end-to-end (PPN, PPh, SPT, TP Docs, pelatihan). Dipakai sebagai tolok ukur kelengkapan layanan & bahasa produk pajak Indonesia, bukan untuk meniru aplikasi SaaS-nya. |
| **Bikinwebsite.** — Fitur Website Konsultan Pajak — <https://bikinwebsite.co/fitur-website-konsultan-pajak/> | Bukti kepercayaan khas konsultan pajak: tampilkan izin praktik/sertifikasi, layanan per segmen (OP/UMKM/Badan), tenggat SPT yang jelas (OP 31 Maret, Badan akhir April), dan kerahasiaan dokumen. Diadopsi: strip tenggat SPT di beranda; bentuk layanan tetap per-kebutuhan WP. |

## Token yang diterapkan (`assets/css/style.css`)

- **Warna:** kertas ledger `--paper:#FAF8F2`, tinta `--ink:#181B1F`,
  muted hangat `#59564C`, hairline `#DDD6C6`, navy datar `#1D2B3A`
  hanya untuk CTA/footer/panel kutipan, dan satu aksen
  **merah meterai** `--accent:#A62B1F` (hemat: nomor indeks, aturan
  atas seksi, hover, fokus). Emas & semua gradasi dihapus.
- **Tipografi:** Archivo (judul & isi, 700–800 untuk judul), IBM Plex
  Mono (label, tanggal, angka, tenggat — nuansa dokumen/buku besar),
  Newsreader italic hanya untuk aksen kata di hero & kutipan.
- **Bentuk:** radius **0 di semua elemen**, tanpa bayangan
  melayang, tanpa pill, tanpa emoji/simbol dekoratif. Tombol kotak
  tegas; hover hanya ganti warna.
- **Komposisi:** hero kertas dengan tipografi besar + foto kantor
  asli + statistik sebagai baris tabel (bukan kartu kaca); seksi
  bernomor `(01)…(04)` dengan garis atas tinta; layanan & artikel
  editorial dengan indeks mono; strip tenggat SPT (31 Maret / 30
  April / SPT Masa).

## Yang sengaja dibuang (penyebab kesan "AI slop")

Gradasi navy-emas & glow lingkaran hero, kartu rounded besar dengan
shadow + efek terangkat, pill button kuning, ikon generik dalam kotak
pastel, teks superlatif kosong, emoji pada tombol/badge, foto stok
yang menyamar sebagai tim, dan animasi dekoratif.

## Aksesibilitas & performa

Kontras teks isi ≥ 4.5:1 di atas kertas, outline fokus merah yang
jelas, `prefers-reduced-motion` mematikan animasi, semua gambar lokal
(≤ ±100 KB/file) dari `assets/images/` — lihat `docs/ASSETS.md`.
