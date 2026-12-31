# Server (Fase Berikutnya — Belum Aktif)

Folder ini **tidak dipakai** oleh GitHub Pages saat ini. Website yang terbit
hanya file statis di root repo (`*.html`, `assets/`, `admin/`).

## Rencana teknologi (paling sederhana, tanpa framework berat)

| Kebutuhan | Pilihan |
|---|---|
| Runtime | **Bun** (`Bun.serve`) — satu binary, jalan juga di Node untuk development statis |
| Database | **SQLite** via `bun:sqlite` bawaan Bun — satu file, tanpa server database terpisah |
| Framework | **Tanpa framework** dulu — handler `Bun.serve` + routing manual secukupnya. Tambah framework hanya jika kompleksitas benar-benar menuntut. |
| Auth CMS | Session cookie httpOnly + password hash (bcrypt/argon2). Login dummy sekarang **bukan** keamanan. |
| Hosting produksi | VPS kecil / container dengan Bun, TLS lewat reverse proxy (mis. Caddy). GitHub Pages tetap untuk versi statis/demo. |

## Kontrak masa depan

Frontend sudah dipisahkan lewat adapter **`PTC.Store`** di `assets/js/data.js`:

- Sekarang: `Store` membaca/menulis `localStorage`.
- Nanti: isi `Store` diganti `fetch()` ke API (`GET/POST /api/articles`, dll).
  Halaman publik & CMS **tidak perlu ditulis ulang** — hanya adapter yang berubah.

Skema database dirancang 1:1 dengan bentuk data dummy: `schema.sql`.
Data seed awal bisa diambil dari Export JSON di CMS demo.

## Endpoint yang direncanakan

```
GET    /api/articles?status=published
GET    /api/articles/:slug
POST   /api/admin/articles        (auth)
PUT    /api/admin/articles/:id    (auth)
DELETE /api/admin/articles/:id    (auth)
GET    /api/services
POST   /api/admin/services        (auth)  (+ PUT/DELETE)
GET    /api/site
POST   /api/messages              (form kontak publik, +rate-limit sederhana)
GET    /api/admin/messages        (auth)
POST   /api/admin/login | logout
```

Detail tahapan: [`../docs/ROADMAP.md`](../docs/ROADMAP.md).
