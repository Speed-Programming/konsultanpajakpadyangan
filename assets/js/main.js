/* PTC — logika bersama: header, render homepage, form kontak */
(function () {
  "use strict";
  var PTC = window.PTC;
  if (!PTC) return;

  var ICONS = {
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M5 21h14M12 6l-6 0M12 6l6 0M6 6l-2.5 6a3.5 3.5 0 007 0L8 6M18 6l-2.5 6a3.5 3.5 0 007 0L20 6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg>',
    grad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4L2 9l10 5 10-5-10-5zM6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v5"/></svg>',
    brief: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    article: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h16M4 10h16M4 15h10"/></svg>'
  };
  window.PTC_ICONS = ICONS;

  /* ---------- Header ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
    toggle.addEventListener("click", function () { nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false"); });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }
  var page = document.body.dataset.page || "";
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    if (a.dataset.nav === page) a.classList.add("active");
  });

  /* ---------- Reveal on scroll ---------- */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function watchReveals(scope) {
    (scope || document).querySelectorAll(".reveal").forEach(function (el) {
      if (io) { el.classList.add("reveal-init"); io.observe(el); } else { el.classList.add("visible"); }
    });
  }
  watchReveals(document);

  /* ---------- Render dinamis dari Store (homepage) ---------- */
  function renderServices() {
    var host = document.getElementById("services-grid");
    if (!host) return;
    var services = PTC.Store.getServices();
    host.innerHTML = services.map(function (s, i) {
      return '<article class="service-card reveal">' +
        '<span class="service-index">' + ("0" + (i + 1)).slice(-2) + '</span>' + (s.image ? '<img class="service-img' + (/\.jpe?g$/i.test(s.image) ? ' photo' : '') + '" src="' + PTC.esc(s.image) + '" alt="' + PTC.esc(s.title) + '" loading="lazy">' : '<div class="service-icon">' + (ICONS[s.icon] || ICONS.brief) + '</div>') +
        '<h3><a href="layanan.html#' + PTC.esc(s.slug) + '">' + PTC.esc(s.title) + '</a></h3>' +
        '<p>' + PTC.esc(s.short) + '</p>' +
        '<a class="card-link" href="layanan.html#' + PTC.esc(s.slug) + '">Selengkapnya ' + ICONS.arrow + '</a>' +
        '</article>';
    }).join("");
    watchReveals(host);
  }

  function renderLatest() {
    var host = document.getElementById("latest-grid");
    if (!host) return;
    var published = PTC.Store.getArticles().filter(function (a) { return a.status === "published"; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 3);
    host.innerHTML = published.map(function (a) {
      return '<article class="article-card reveal">' +
        '<a class="article-cover" href="artikel-detail.html?slug=' + encodeURIComponent(a.slug) + '">' + (a.image ? '<img class="' + (/\.png$/i.test(a.image) ? 'contain' : '') + '" src="' + PTC.esc(a.image) + '" alt="" loading="lazy">' : ICONS.article) + '<span class="cat">' + PTC.esc(a.category) + '</span></a>' +
        '<div class="article-body"><time>' + PTC.formatDate(a.date) + '</time>' +
        '<h3><a href="artikel-detail.html?slug=' + encodeURIComponent(a.slug) + '">' + PTC.esc(a.title) + '</a></h3><p>' + PTC.esc(a.excerpt) + '</p>' +
        '<a class="card-link" href="artikel-detail.html?slug=' + encodeURIComponent(a.slug) + '">Baca Selengkapnya</a></div>' +
        '</article>';
    }).join("");
    watchReveals(host);
  }

  function applySite() {
    var site = PTC.Store.getSite();
    var heroTitle = document.getElementById("hero-title");
    var heroSub = document.getElementById("hero-sub");
    if (heroTitle) heroTitle.innerHTML = site.heroTitle;
    if (heroSub) heroSub.textContent = site.heroSub;
    document.querySelectorAll("[data-wa-link]").forEach(function (a) {
      a.href = "https://wa.me/" + site.wa + "?text=" + encodeURIComponent("Halo PTC, saya ingin konsultasi perpajakan.");
    });
    document.querySelectorAll("[data-site-name]").forEach(function (el) { el.textContent = site.name; });
  }

  /* ---------- Form kontak → simpan ke Store (dummy CMS inbox) ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var msg = {
        id: PTC.uid("msg"), name: String(data.get("name") || ""), email: String(data.get("email") || ""),
        topic: String(data.get("topic") || "Konsultasi umum"), message: String(data.get("message") || ""),
        date: new Date().toISOString(), read: false
      };
      PTC.Store.addMessage(msg);
      form.reset();
      var note = document.getElementById("form-note");
      if (note) {
        var siteWa = "";
        try { siteWa = PTC.Store.getSite().wa || ""; } catch (e) {}
        note.textContent = "";
        note.appendChild(document.createTextNode("Terima kasih, " + msg.name + "! Pesan Anda tersimpan (demo). Tim kami akan menghubungi Anda. Untuk respons cepat, "));
        if (siteWa) {
          var waA = document.createElement("a");
          waA.href = "https://wa.me/" + siteWa + "?text=" + encodeURIComponent("Halo PTC, saya " + msg.name + ". " + msg.topic + ": " + msg.message);
          waA.target = "_blank"; waA.rel = "noopener"; waA.textContent = "kirim pesan ini via WhatsApp";
          waA.style.fontWeight = "700"; waA.style.textDecoration = "underline"; waA.style.textUnderlineOffset = "3px";
          note.appendChild(waA);
          note.appendChild(document.createTextNode("."));
        } else { note.appendChild(document.createTextNode("hubungi via WhatsApp.")); }
        note.hidden = false;
      }
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  renderServices();
  renderLatest();
  applySite();
})();
