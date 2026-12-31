/* PTC — halaman daftar artikel & detail artikel */
(function () {
  "use strict";
  var PTC = window.PTC;
  if (!PTC) return;
  var ICONS = window.PTC_ICONS || {};

  /* ---------- Daftar artikel ---------- */
  var listHost = document.getElementById("articles-grid");
  if (listHost) {
    var search = document.getElementById("search-input");
    var catSelect = document.getElementById("category-select");
    var all = PTC.Store.getArticles().filter(function (a) { return a.status === "published"; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); });

    var cats = Array.from(new Set(all.map(function (a) { return a.category; })));
    if (catSelect) {
      cats.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c; opt.textContent = c;
        catSelect.appendChild(opt);
      });
    }

    function render() {
      var q = (search && search.value || "").toLowerCase();
      var cat = catSelect ? catSelect.value : "";
      var filtered = all.filter(function (a) {
        var okQ = !q || (a.title + " " + a.excerpt + " " + a.category).toLowerCase().includes(q);
        var okC = !cat || a.category === cat;
        return okQ && okC;
      });
      if (!filtered.length) {
        listHost.innerHTML = '<div class="empty-state"><strong>Tidak ada artikel ditemukan.</strong><br>Coba kata kunci atau kategori lain.</div>';
        return;
      }
      listHost.innerHTML = filtered.map(function (a) {
        return '<article class="article-card">' +
          '<a class="article-cover" href="artikel-detail.html?slug=' + encodeURIComponent(a.slug) + '">' + (a.image ? '<img class="' + (/\.png$/i.test(a.image) ? 'contain' : '') + '" src="' + PTC.esc(a.image) + '" alt="" loading="lazy">' : (ICONS.article || "")) + '<span class="cat">' + PTC.esc(a.category) + '</span></a>' +
          '<div class="article-body"><time>' + PTC.formatDate(a.date) + '</time>' +
          '<h3><a href="artikel-detail.html?slug=' + encodeURIComponent(a.slug) + '">' + PTC.esc(a.title) + '</a></h3><p>' + PTC.esc(a.excerpt) + '</p>' +
          '<a class="card-link" href="artikel-detail.html?slug=' + encodeURIComponent(a.slug) + '">Baca Selengkapnya</a></div>' +
          '</article>';
      }).join("");
    }
    if (search) search.addEventListener("input", render);
    if (catSelect) catSelect.addEventListener("change", render);
    render();
  }

  /* ---------- Detail artikel ---------- */
  var detailHost = document.getElementById("article-detail");
  if (detailHost) {
    var slug = new URLSearchParams(location.search).get("slug") || "";
    var article = PTC.Store.getArticles().find(function (a) { return a.slug === slug; });
    if (!article || article.status !== "published") {
      detailHost.innerHTML = '<div class="empty-state"><strong>Artikel tidak ditemukan.</strong><br><a href="artikel.html">← Kembali ke daftar artikel</a></div>';
    } else {
      document.title = article.title + " — PTC";
      var readMins = Math.max(1, Math.ceil(article.body.join(" ").split(/\s+/).length / 180));
      var related = PTC.Store.getArticles().filter(function (a) {
        return a.slug !== article.slug && a.status === "published" && a.category === article.category;
      }).slice(0, 2);
      detailHost.innerHTML =
        '<span class="tag">' + PTC.esc(article.category) + '</span>' +
        '<h1>' + PTC.esc(article.title) + '</h1>' +
        '<div class="meta"><span>' + PTC.formatDate(article.date) + '</span><span>·</span><span>Tim PTC</span><span>·</span><span>' + readMins + ' menit baca</span></div>' +
        (/\.jpe?g$/i.test(article.image || "") ? '<img class="article-hero-img" src="' + PTC.esc(article.image) + '" alt="' + PTC.esc(article.title) + '">' : "") +
        '<div class="article-content">' +
          article.body.map(function (p) { return "<p>" + PTC.esc(p) + "</p>"; }).join("") +
        '</div>' +
        '<p style="margin-top:2rem"><a class="btn btn-navy btn-sm" href="kontak.html">Diskusikan dengan Konsultan</a></p>' +
        (related.length ? '<h2 style="margin:2.4rem 0 1rem;font-size:1.4rem">Artikel Terkait</h2><div class="grid-2">' +
          related.map(function (r) {
            return '<article class="article-card"><div class="article-body"><time>' + PTC.formatDate(r.date) + '</time>' +
              '<h3><a href="artikel-detail.html?slug=' + encodeURIComponent(r.slug) + '">' + PTC.esc(r.title) + '</a></h3><p>' + PTC.esc(r.excerpt) + '</p>' +
              '<a class="card-link" href="artikel-detail.html?slug=' + encodeURIComponent(r.slug) + '">Baca Selengkapnya</a></div></article>';
          }).join("") + '</div>' : "");
    }
  }

  /* ---------- Halaman layanan: render detail dari Store ---------- */
  var svcHost = document.getElementById("services-detail");
  if (svcHost) {
    var services = PTC.Store.getServices();
    svcHost.innerHTML = services.map(function (s, i) {
      return '<article class="service-card" id="' + PTC.esc(s.slug) + '">' +
        '<span class="service-index">' + ("0" + (i + 1)).slice(-2) + '</span>' + (s.image ? '<img class="service-img' + (/\.jpe?g$/i.test(s.image) ? ' photo' : '') + '" src="' + PTC.esc(s.image) + '" alt="' + PTC.esc(s.title) + '" loading="lazy">' : '<div class="service-icon">' + (ICONS[s.icon] || ICONS.brief || "") + '</div>') +
        '<h3>' + PTC.esc(s.title) + '</h3><p>' + PTC.esc(s.desc) + '</p>' +
        '<p style="margin-top:.6rem">' + PTC.esc(s.short) + '</p>' +
        '<a class="card-link" href="kontak.html">Konsultasikan Kebutuhan Ini</a></article>';
    }).join("");
  }
})();
