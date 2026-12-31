/* Server statis nol-dependensi untuk Node.js & Bun.
   Jalan:  node tools/serve.mjs        (atau: bun tools/serve.mjs)
           PORT=5173 node tools/serve.mjs
   Bind 0.0.0.0 supaya bisa dibuka lewat preview/sandbox.
   Produksi GitHub Pages tidak memakai file ini. */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL("..", import.meta.url)));
const port = Number(process.env.PORT || 5173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

const server = createServer(async (req, res) => {
  try {
    let urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (urlPath.endsWith("/")) urlPath += "index.html";
    const filePath = join(root, normalize(urlPath).replace(/^(\.\.[\/\\])+/, ""));
    if (!filePath.startsWith(root)) { res.writeHead(403); return res.end("Forbidden"); }
    const body = await readFile(filePath);
    res.writeHead(200, { "Content-Type": TYPES[extname(filePath)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>404 — tidak ditemukan</h1><p><a href='/'>Ke beranda</a></p>");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`PTC statis berjalan di http://0.0.0.0:${port}/  (CMS: http://0.0.0.0:${port}/admin/)`);
});
