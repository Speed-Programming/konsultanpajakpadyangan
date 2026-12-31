-- ============================================================
-- PTC — Skema SQLite (RENCANA fase dinamis, belum dipakai)
-- ------------------------------------------------------------
-- Dibuat 1:1 mengikuti struktur Store di assets/js/data.js
-- supaya migrasi dari dummy localStorage ke API Bun + SQLite
-- tinggal "seed" data yang sama. Lihat docs/ROADMAP.md.
--
-- Cara pakai nanti (Bun):
--   const db = new Database("server/ptc.db");
--   db.exec(readFileSync("server/schema.sql", "utf8"));
-- ============================================================

PRAGMA foreign_keys = ON;

-- Artikel / blog
CREATE TABLE IF NOT EXISTS articles (
  id          TEXT PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  category    TEXT NOT NULL DEFAULT 'Edukasi',
  date        TEXT NOT NULL,               -- YYYY-MM-DD
  status      TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  excerpt     TEXT NOT NULL DEFAULT '',
  body        TEXT NOT NULL DEFAULT '[]',  -- JSON array paragraf (sama seperti dummy)
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_articles_status_date ON articles(status, date DESC);

-- Layanan
CREATE TABLE IF NOT EXISTS services (
  id          TEXT PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  icon        TEXT NOT NULL DEFAULT 'brief',
  short_desc  TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Pengaturan situs (key-value, fleksibel)
CREATE TABLE IF NOT EXISTS site_settings (
  key    TEXT PRIMARY KEY,   -- name, tagline, heroTitle, heroSub, wa, email, address, hours
  value  TEXT NOT NULL DEFAULT ''
);

-- Pesan dari form kontak
CREATE TABLE IF NOT EXISTS messages (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL DEFAULT '',
  topic      TEXT NOT NULL DEFAULT 'Konsultasi umum',
  message    TEXT NOT NULL DEFAULT '',
  is_read    INTEGER NOT NULL DEFAULT 0 CHECK (is_read IN (0,1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_messages_unread ON messages(is_read, created_at DESC);

-- Pengguna CMS (produksi: password WAJIB hash, mis. bcrypt/argon2 — jangan plaintext)
CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,
  username      TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name  TEXT NOT NULL DEFAULT '',
  role          TEXT NOT NULL DEFAULT 'admin',
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
