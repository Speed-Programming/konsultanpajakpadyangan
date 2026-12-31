/* ============================================================
   PTC — Data layer (dummy seed + adapter)
   ------------------------------------------------------------
   FASE STATIS (sekarang): data disimpan di localStorage.
   Homepage & CMS membaca lewat `Store` yang sama, jadi edit
   di CMS langsung tampil di website. Tanpa server.

   FASE DINAMIS (nanti): ganti isi `Store` dengan fetch ke
   API Bun + SQLite — UI tidak perlu diubah. Lihat
   docs/ROADMAP.md & server/schema.sql.

   Kunci localStorage:
     ptc_articles | ptc_services | ptc_site | ptc_messages
   ============================================================ */
(function (global) {
  "use strict";

  /* ---------- Seed: Artikel (dummy, judul dari situs asli) ---------- */
  var SEED_ARTICLES = [
    { id: "a1", image: "assets/images/tim-padyangan.jpg", slug: "profesi-konsultan-pajak", title: "Profesi Konsultan Pajak",
      category: "Karier", date: "2023-09-28", status: "published",
      excerpt: "Mengenal peran, kualifikasi, dan tanggung jawab profesi konsultan pajak dalam membantu wajib pajak memenuhi kewajiban perpajakannya.",
      body: ["Konsultan pajak adalah profesi yang memberikan jasa konsultasi perpajakan kepada wajib pajak dalam rangka memenuhi kewajiban perpajakan sesuai ketentuan yang berlaku. Profesi ini diatur dan diawasi oleh Direktorat Jenderal Pajak melalui ujian sertifikasi konsultan pajak (USKP).",
             "Seorang konsultan pajak yang kompeten tidak hanya menguasai aturan, tetapi juga memahami kondisi bisnis klien. Di PTC, setiap pendampingan dimulai dari pemetaan kewajiban, lalu disusun strategi yang efektif dan efisien tanpa melanggar peraturan.",
             "Jika Anda sedang mencari konsultan pajak, pastikan konsultan tersebut terdaftar dan memiliki izin praktik yang sah. Cek status konsultan pajak Anda secara berkala untuk memastikan legalitas pendampingan."] },
    { id: "a2", image: "assets/images/kantor-ptc.jpg", slug: "pajak-2024", title: "Pajak 2024: Yang Perlu Diketahui Wajib Pajak",
      category: "Update", date: "2023-09-28", status: "published",
      excerpt: "Ringkasan perubahan dan penegasan ketentuan perpajakan yang perlu disiapkan wajib pajak orang pribadi maupun badan di tahun pajak berjalan.",
      body: ["Tahun pajak selalu membawa penyesuaian ketentuan. Wajib pajak yang cermat akan menyiapkan pembukuan dan dokumen pendukung sejak awal tahun, bukan menjelang batas pelaporan.",
             "Perencanaan pajak (tax planning) yang baik memastikan kewajiban dipenuhi secara efektif dan efisien sesuai peraturan perundang-undangan yang berlaku — bukan sekadar membayar, tetapi merencanakan.",
             "Hubungi kami untuk pendampingan penyusunan SPT tahunan dan review kewajiban perpajakan perusahaan Anda."] },
    { id: "a3", image: "assets/images/legacy/servic2.jpg", slug: "ppn-naik-12-persen", title: "Pajak Pertambahan Nilai (PPN) Naik Menjadi 12%: Dampaknya",
      category: "PPN", date: "2023-09-28", status: "published",
      excerpt: "Bahaya inilah dampak yang terjadi jika PPN naik menjadi 12%. Rencana kenaikan tarif PPN dan dampaknya bagi konsumen serta pelaku usaha.",
      body: ["Pajak Pertambahan Nilai (PPN) adalah pemungutan pajak terhadap setiap transaksi jual beli produk/jasa. Rencana kenaikan tarif PPN menjadi 12% akan memengaruhi harga jual, daya beli, dan margin usaha.",
             "Bagi Pengusaha Kena Pajak (PKP), kenaikan tarif berarti penyesuaian faktur pajak, sistem pembukuan, dan strategi harga. Persiapan sejak dini jauh lebih murah daripada koreksi di belakang.",
             "Kami membantu PKP menyiapkan transisi tarif: review faktur, penyesuaian pembukuan, dan pendampingan pelaporan masa pajak."] },
    { id: "a4", image: "assets/images/legacy/servic1.jpg", slug: "audit-pajak", title: "Audit Pajak: Cara Menghadapinya dengan Tenang",
      category: "Audit", date: "2023-09-28", status: "published",
      excerpt: "Pemeriksaan pajak bukan vonis. Dengan pembukuan yang rapi dan pendampingan yang tepat, wajib pajak dapat melewati audit dengan percaya diri.",
      body: ["Audit atau pemeriksaan pajak adalah kewenangan DJP untuk menguji kepatuhan wajib pajak. Kunci menghadapinya adalah pembukuan yang tertib dan bukti pendukung yang lengkap.",
             "Pendampingan audit (tax audit assistance) meliputi pendampingan saat pemeriksaan, konseling, keberatan, hingga banding di pengadilan pajak bila diperlukan.",
             "Jangan menghadapi pemeriksaan sendirian. Kuasa hukum pajak yang berpengalaman akan menjaga hak-hak Anda di setiap tahap."] },
    { id: "a5", image: "assets/images/tax-plan.png", slug: "strategi-mengurangi-beban-pajak", title: "Strategi Efektif Mengurangi Beban Pajak: Tips dari Konsultan Pajak Profesional",
      category: "Strategi", date: "2023-09-28", status: "published",
      excerpt: "Dalam dunia bisnis, efisiensi pajak adalah kunci untuk menjaga profitabilitas dan kesehatan finansial perusahaan.",
      body: ["Efisiensi pajak bukan berarti menghindari pajak, melainkan merencanakan kewajiban secara legal dan terstruktur. Setiap rupiah pajak yang direncanakan dengan benar adalah rupiah yang kembali ke kas perusahaan.",
             "Langkah awalnya: pastikan pembukuan terpisah dan terdokumentasi, manfaatkan insentif yang tersedia, dan review struktur transaksi afiliasi secara berkala.",
             "Tax planning yang efektif harus selalu berpijak pada ketentuan yang berlaku. Diskusikan strategi Anda dengan konsultan pajak sebelum menjalankannya."] },
    { id: "a6", image: "assets/images/legacy/cas1.jpg", slug: "pajak-umkm", title: "Pajak UMKM: Panduan Singkat untuk Pelaku Usaha Kecil",
      category: "UMKM", date: "2023-09-28", status: "published",
      excerpt: "Skema pajak final untuk UMKM, kewajiban pembukuan sederhana, dan cara mengurus NPWP hingga pelaporan SPT tanpa ribet.",
      body: ["UMKM memiliki skema pajak yang lebih sederhana, namun tetap wajib tertib administrasi. NPWP, pembukuan sederhana, dan pelaporan SPT tepat waktu adalah fondasi kepatuhan.",
             "Banyak pelaku usaha melewatkan insentif dan kemudahan yang tersedia karena kurangnya informasi. Padahal, perencanaan yang tepat dapat menghemat beban secara signifikan.",
             "Kami mendampingi UMKM dari pendaftaran NPWP hingga pelaporan tahunan dengan biaya yang transparan."] },
    { id: "a7", image: "assets/images/tim-padyangan.jpg", slug: "perbedaan-konsultan-dan-kuasa-hukum-pajak", title: "Perbedaan Konsultan Pajak dengan Kuasa Hukum Pajak",
      category: "Edukasi", date: "2022-12-21", status: "published",
      excerpt: "Konsultan pajak memberi konsultasi dan pendampingan kepatuhan; kuasa hukum pajak mewakili wajib pajak dalam sengketa. Keduanya saling melengkapi.",
      body: ["Konsultan pajak adalah orang yang memberikan jasa konsultasi perpajakan kepada wajib pajak dalam rangka memenuhi kewajiban perpajakannya. Kuasa hukum pajak adalah orang yang dapat mendampingi atau mewakili para pihak yang bersengketa.",
             "Ketika wajib pajak mengalami sengketa saat pemeriksaan, keberatan, atau mencari keadilan di pengadilan pajak, kuasa hukum pajak dibutuhkan untuk memperjuangkan hak wajib pajak.",
             "PTC menghadirkan keduanya dalam satu tim: konsultasi yang komprehensif dan kuasa hukum yang berpengalaman lebih dari 20 tahun."] },
    { id: "a8", image: "assets/images/tax-document.png", slug: "cek-status-konsultan-pajak", title: "Cek Status Konsultan Pajak Anda",
      category: "Edukasi", date: "2022-12-09", status: "published",
      excerpt: "Batas akhir penyampaian SPT akan berakhir. Cara memastikan konsultan pajak terdaftar di Direktorat Jenderal Pajak.",
      body: ["Batas akhir penyampaian Surat Pemberitahuan Tahunan (SPT) 2022 berakhir pada 31 Maret 2023 untuk orang pribadi. Pastikan konsultan pajak yang Anda gunakan terdaftar secara resmi.",
             "Cara memastikan: periksa izin praktik konsultan pajak melalui kanal resmi DJP, dan pastikan ada perjanjian kerja yang jelas sebelum menyerahkan data perpajakan Anda.",
             "Kepercayaan adalah fondasi hubungan konsultan–klien. Verifikasi legalitas sebelum mempercayakan kewajiban pajak Anda."] },
    { id: "a9", image: "assets/images/tax-planning-lightbulb.png", slug: "transfer-pricing-documentation", title: "Transfer Pricing Documentation (PMK 213/PMK.03/2016)",
      category: "Transfer Pricing", date: "2022-12-10", status: "published",
      excerpt: "Wajib pajak yang bertransaksi dengan pihak berelasi wajib membuat dokumentasi transfer pricing sesuai PMK 213/PMK.03/2016.",
      body: ["Wajib pajak yang melakukan transaksi dengan pihak-pihak yang melakukan hubungan istimewa (afiliasi) wajib membuat Transfer Pricing Documentation sebagaimana diatur dalam PMK 213/PMK.03/2016.",
             "Dokumentasi yang tidak memadai dapat menjadi pintu pemeriksaan dan koreksi fiskus. Menyusun TP Doc sejak awal jauh lebih efisien daripada menyusunnya saat diminta.",
             "Tim kami menyusun dokumentasi transfer pricing yang komprehensif, dari analisis fungsi hingga penentuan kewajaran harga."] },
    { id: "a10", image: "assets/images/legacy/case-slide1.jpg", slug: "dokumen-peraturan", title: "Dokumen Peraturan: Perpustakaan Digital Perpajakan",
      category: "Referensi", date: "2022-12-10", status: "draft",
      excerpt: "Peraturan pajak adalah perpustakaan digital yang menyediakan ketentuan peraturan perundang-undangan yang berkaitan dengan perpajakan.",
      body: ["Peraturan pajak adalah perpustakaan digital yang menyediakan ketentuan peraturan perundang-undangan yang berkaitan dengan perpajakan.",
             "Artikel ini masih dalam penyiapan. Pantau halaman artikel untuk pembaruan berikutnya."] }
  ];

  /* ---------- Seed: Layanan ---------- */
  var SEED_SERVICES = [
    { id: "s1", image: "assets/images/legacy/case-slide2.jpg", slug: "tax-audit-assistance", title: "Tax Audit Assistance", icon: "shield",
      short: "Mendampingi klien ketika dilakukan pemeriksaan pajak, konseling, keberatan dan banding pajak.",
      desc: "Pendampingan penuh saat pemeriksaan pajak: persiapan dokumen, pendampingan di setiap sesi, konseling, keberatan, hingga banding di pengadilan pajak." },
    { id: "s2", image: "assets/images/tax-plan.png", slug: "tax-planning", title: "Tax Planning", icon: "chart",
      short: "Perencanaan kewajiban perpajakan yang efektif dan efisien (tax planning) sesuai dengan ketentuan perundang-undangan.",
      desc: "Kewajiban perpajakan dapat direncanakan secara efektif dan efisien sesuai ketentuan yang berlaku — bukan sekadar membayar, tetapi merencanakan." },
    { id: "s3", image: "assets/images/legacy/case-slide1.jpg", slug: "kuasa-hukum-pajak", title: "Kuasa Hukum Pajak", icon: "scale",
      short: "Kuasa hukum pajak dibutuhkan ketika terdapat sengketa (dispute) saat pemeriksaan pajak, keberatan pajak dan mencari keadilan di pengadilan pajak.",
      desc: "Mewakili wajib pajak dalam sengketa pemeriksaan, keberatan, dan persidangan di pengadilan pajak dengan pengalaman litigasi lebih dari 20 tahun." },
    { id: "s4", image: "assets/images/tax-document.png", slug: "tax-return-preparation", title: "Tax Return Preparation", icon: "doc",
      short: "Pendampingan dalam mempersiapkan pengajuan restitusi pajak, yang terdiri dari kelengkapan dokumen, pembukuan dan bukti pendukung serta lainnya.",
      desc: "Penyusunan SPT masa & tahunan serta pengajuan restitusi: kelengkapan dokumen, pembukuan, dan bukti pendukung yang tertib." },
    { id: "s5", image: "assets/images/legacy/case-slide3.jpg", slug: "training-pelatihan-pajak", title: "Training & Pelatihan Pajak", icon: "grad",
      short: "Pemberian pelatihan di bidang perpajakan, Workshop, Seminar dan In Company Training dan pelatihan pajak.",
      desc: "Workshop, seminar, dan in-company training perpajakan untuk tim keuangan dan manajemen perusahaan Anda." },
    { id: "s6", image: "assets/images/tax-planning-lightbulb.png", slug: "jasa-lainnya", title: "Jasa Lainnya", icon: "brief",
      short: "Masih banyak pelayanan yang dapat kami berikan untuk kebutuhan perpajakan, pendampingan, audit KAP dan lainnya.",
      desc: "Pendampingan, audit KAP, transfer pricing documentation, dan kebutuhan perpajakan lainnya. Hubungi kami untuk kebutuhan spesifik Anda." }
  ];

  /* ---------- Seed: Pengaturan situs ---------- */
  var SEED_SITE = {
    name: "PTC — Konsultan Pajak Padyangan",
    tagline: "Konsultan Pajak & Kuasa Hukum Pajak",
    heroTitle: "Solusi perpajakan yang <em>tepat</em>, dari konsultan berpengalaman 20+ tahun.",
    heroSub: "Melayani dan memberikan konsultasi, serta memberi solusi perpajakan oleh konsultan yang telah memiliki pengalaman tinggi — secara comprehensive untuk wajib pajak dan pebisnis.",
    wa: "6285295887711",
    email: "info@konsultanpajakpadyangan.com",
    address: "Ruko Green Metro 2 No.1, Jl. Rancabolang No.55, Bandung, Jawa Barat",
    hours: "Senin–Jumat, 08.00–17.00 WIB"
  };

  /* ---------- Store (adapter) ---------- */
  var KEYS = { articles: "ptc_articles", services: "ptc_services", site: "ptc_site", messages: "ptc_messages" };

  function read(key, fallback) {
    try {
      var raw = global.localStorage.getItem(KEYS[key]);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* abaikan */ }
    return JSON.parse(JSON.stringify(fallback));
  }
  function write(key, value) {
    try { global.localStorage.setItem(KEYS[key], JSON.stringify(value)); } catch (e) { /* abaikan */ }
  }

  var Store = {
    getArticles: function () { return read("articles", SEED_ARTICLES); },
    setArticles: function (v) { write("articles", v); },
    getServices: function () { return read("services", SEED_SERVICES); },
    setServices: function (v) { write("services", v); },
    getSite: function () { return read("site", SEED_SITE); },
    setSite: function (v) { write("site", v); },
    getMessages: function () { return read("messages", []); },
    setMessages: function (v) { write("messages", v); },
    addMessage: function (msg) {
      var list = Store.getMessages();
      list.unshift(msg);
      Store.setMessages(list);
      return list;
    },
    resetAll: function () {
      Object.keys(KEYS).forEach(function (k) { try { global.localStorage.removeItem(KEYS[k]); } catch (e) {} });
    },
    exportAll: function () {
      return { articles: Store.getArticles(), services: Store.getServices(), site: Store.getSite(), messages: Store.getMessages() };
    },
    importAll: function (data) {
      if (data.articles) Store.setArticles(data.articles);
      if (data.services) Store.setServices(data.services);
      if (data.site) Store.setSite(data.site);
      if (data.messages) Store.setMessages(data.messages);
    },
    seeds: { articles: SEED_ARTICLES, services: SEED_SERVICES, site: SEED_SITE }
  };

  /* ---------- Helpers ---------- */
  function slugify(text) {
    return String(text || "").toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }
  function formatDate(iso) {
    try {
      return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return iso; }
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function uid(prefix) {
    return (prefix || "id") + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  global.PTC = { Store: Store, slugify: slugify, formatDate: formatDate, esc: esc, uid: uid };
})(window);
