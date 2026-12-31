/* PTC CMS — prototype dummy (localStorage via Store di data.js)
   Fitur: login dummy, dashboard, CRUD artikel & layanan,
   inbox pesan, pengaturan situs, export/import JSON.
   NANTI: ganti Store dengan fetch API Bun + SQLite
   (lihat docs/ROADMAP.md). UI & alur tetap sama. */
(function () {
  "use strict";
  var PTC = window.PTC;
  if (!PTC) return;
  var Store = PTC.Store;

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.from(document.querySelectorAll(s)); };

  function toast(text) {
    var t = $("#toast");
    t.textContent = text;
    t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------- Login dummy ---------- */
  var loginWrap = $("#login-wrap");
  var appWrap = $("#app-wrap");
  var SESSION_KEY = "ptc_cms_session";

  function isLoggedIn() {
    try { return localStorage.getItem(SESSION_KEY) === "1"; } catch (e) { return false; }
  }
  function showApp() {
    loginWrap.classList.add("hidden");
    appWrap.classList.remove("hidden");
    renderAll();
  }
  var loginForm = $("#login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var user = $("#login-user").value.trim();
      var pass = $("#login-pass").value.trim();
      if (!user || !pass) { toast("Isi username dan password dulu (demo: apa saja)."); return; }
      try { localStorage.setItem(SESSION_KEY, "1"); } catch (e) {}
      showApp();
      toast("Selamat datang, " + user + " (mode demo).");
    });
  }
  var logoutBtn = $("#logout-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", function () {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    location.reload();
  });
  if (isLoggedIn()) showApp();

  /* ---------- Navigasi antar halaman (hash) ---------- */
  var PAGES = ["dashboard", "artikel", "layanan", "pesan", "pengaturan"];
  function currentPage() {
    var h = (location.hash || "#dashboard").replace("#", "");
    return PAGES.includes(h) ? h : "dashboard";
  }
  function showPage(page) {
    PAGES.forEach(function (p) {
      var el = $("#page-" + p);
      if (el) el.classList.toggle("hidden", p !== page);
    });
    $$(".side-link").forEach(function (a) {
      a.classList.toggle("active", a.dataset.page === page);
    });
    var titles = { dashboard: "Dashboard", artikel: "Artikel", layanan: "Layanan", pesan: "Pesan Masuk", pengaturan: "Pengaturan Situs" };
    $("#page-title").textContent = titles[page] || "Dashboard";
  }
  $$(".side-link[data-page]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); location.hash = a.dataset.page; });
  });
  $$(".modal-back").forEach(function (b) {
    b.addEventListener("click", function (e) { if (e.target === b) b.classList.remove("open"); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $$(".modal-back.open").forEach(function (b) { b.classList.remove("open"); });
  });
  window.addEventListener("hashchange", function () { showPage(currentPage()); });

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    var articles = Store.getArticles();
    var published = articles.filter(function (a) { return a.status === "published"; }).length;
    var messages = Store.getMessages();
    var unread = messages.filter(function (m) { return !m.read; }).length;
    $("#stat-articles").textContent = articles.length;
    $("#stat-published").textContent = published;
    $("#stat-services").textContent = Store.getServices().length;
    $("#stat-messages").textContent = unread + " baru / " + messages.length + " total";

    /* Bar chart dummy: artikel per kategori */
    var byCat = {};
    articles.forEach(function (a) { byCat[a.category] = (byCat[a.category] || 0) + 1; });
    var entries = Object.entries(byCat).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 7);
    var max = Math.max(1, Math.max.apply(null, entries.map(function (e) { return e[1]; })));
    $("#chart").innerHTML = entries.map(function (e) {
      return '<div class="bar" style="height:' + Math.round((e[1] / max) * 100) + '%" title="' + PTC.esc(e[0]) + ': ' + e[1] + '"><span>' + PTC.esc(e[0].slice(0, 8)) + '</span></div>';
    }).join("");

    var recent = articles.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 5);
    $("#recent-list").innerHTML = recent.map(function (a) {
      return "<li style='padding:.45rem 0;border-bottom:1px solid #F0EDE2'><strong>" + PTC.esc(a.title) + "</strong> — " + PTC.formatDate(a.date) +
        ' <span class="pill ' + (a.status === "published" ? "pill-pub" : "pill-draft") + '">' + a.status + "</span></li>";
    }).join("") || "<li>Belum ada artikel.</li>";
  }

  /* ---------- Artikel CRUD ---------- */
  var editingArticleId = null;
  function renderArticles() {
    var q = ($("#article-search").value || "").toLowerCase();
    var list = Store.getArticles().filter(function (a) {
      return !q || (a.title + " " + a.category).toLowerCase().includes(q);
    }).sort(function (a, b) { return b.date.localeCompare(a.date); });
    var tbody = $("#articles-tbody");
    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted)">Belum ada artikel. Klik “+ Artikel Baru”.</td></tr>';
      return;
    }
    tbody.innerHTML = list.map(function (a) {
      return "<tr><td><strong>" + PTC.esc(a.title) + "</strong><br><small style='color:var(--muted)'>" + PTC.esc(a.slug) + "</small></td>" +
        "<td>" + PTC.esc(a.category) + "</td><td>" + PTC.formatDate(a.date) + "</td>" +
        '<td><span class="pill ' + (a.status === "published" ? "pill-pub" : "pill-draft") + '">' + a.status + "</span></td>" +
        '<td><div class="row-actions">' +
          '<button class="btn btn-ghost btn-sm" data-act="edit" data-id="' + a.id + '">Edit</button>' +
          (a.status === "published" ? '<a class="btn btn-ghost btn-sm" target="_blank" href="../artikel-detail.html?slug=' + encodeURIComponent(a.slug) + '">Lihat</a>' : "") +
          '<button class="btn btn-danger btn-sm" data-act="del" data-id="' + a.id + '">Hapus</button>' +
        "</div></td></tr>";
    }).join("");
    tbody.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.id;
        if (btn.dataset.act === "edit") openArticleModal(id);
        if (btn.dataset.act === "del") {
          if (confirm("Hapus artikel ini?")) {
            Store.setArticles(Store.getArticles().filter(function (a) { return a.id !== id; }));
            renderArticles(); renderDashboard(); toast("Artikel dihapus.");
          }
        }
      });
    });
  }
  function openArticleModal(id) {
    editingArticleId = id || null;
    var a = id ? Store.getArticles().find(function (x) { return x.id === id; }) : null;
    $("#article-modal-title").textContent = a ? "Edit Artikel" : "Artikel Baru";
    $("#f-title").value = a ? a.title : "";
    $("#f-category").value = a ? a.category : "Edukasi";
    $("#f-date").value = a ? a.date : new Date().toISOString().slice(0, 10);
    $("#f-status").value = a ? a.status : "draft";
    $("#f-excerpt").value = a ? a.excerpt : "";
    $("#f-image").value = a && a.image ? a.image : "";
    $("#f-body").value = a ? a.body.join("\n\n") : "";
    $("#article-modal").classList.add("open");
  }
  function closeArticleModal() { $("#article-modal").classList.remove("open"); }
  $("#btn-new-article").addEventListener("click", function () { openArticleModal(null); });
  $("#article-search").addEventListener("input", renderArticles);
  $("#btn-cancel-article").addEventListener("click", closeArticleModal);
  $("#article-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var title = $("#f-title").value.trim();
    if (!title) { toast("Judul wajib diisi."); return; }
    var body = $("#f-body").value.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    var data = {
      title: title, category: $("#f-category").value.trim() || "Edukasi",
      date: $("#f-date").value || new Date().toISOString().slice(0, 10),
      status: $("#f-status").value, excerpt: $("#f-excerpt").value.trim(), image: $("#f-image").value.trim(),
      body: body.length ? body : [$("#f-body").value.trim() || "(belum ada isi)"]
    };
    var list = Store.getArticles();
    if (editingArticleId) {
      list = list.map(function (a) { return a.id === editingArticleId ? Object.assign({}, a, data) : a; });
      toast("Artikel diperbarui.");
    } else {
      list.unshift(Object.assign({ id: PTC.uid("a"), slug: PTC.slugify(title) }, data));
      toast("Artikel dibuat.");
    }
    Store.setArticles(list);
    closeArticleModal(); renderArticles(); renderDashboard();
  });

  /* ---------- Layanan CRUD ---------- */
  var editingServiceId = null;
  function renderServices() {
    var list = Store.getServices();
    var host = $("#services-list");
    host.innerHTML = list.map(function (s) {
      return '<div class="msg-item"><div class="head"><strong>' + PTC.esc(s.title) + '</strong><span>' + PTC.esc(s.icon) + " · " + PTC.esc(s.slug) + "</span></div>" +
        "<p style='margin:.5rem 0;color:var(--muted)'>" + PTC.esc(s.short) + "</p>" +
        '<div class="row-actions"><button class="btn btn-ghost btn-sm" data-act="edit" data-id="' + s.id + '">Edit</button>' +
        '<button class="btn btn-danger btn-sm" data-act="del" data-id="' + s.id + '">Hapus</button></div></div>';
    }).join("") || '<div class="empty">Belum ada layanan.</div>';
    host.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.id;
        if (btn.dataset.act === "edit") openServiceModal(id);
        if (btn.dataset.act === "del" && confirm("Hapus layanan ini?")) {
          Store.setServices(Store.getServices().filter(function (s) { return s.id !== id; }));
          renderServices(); renderDashboard(); toast("Layanan dihapus.");
        }
      });
    });
  }
  function openServiceModal(id) {
    editingServiceId = id || null;
    var s = id ? Store.getServices().find(function (x) { return x.id === id; }) : null;
    $("#service-modal-title").textContent = s ? "Edit Layanan" : "Layanan Baru";
    $("#s-title").value = s ? s.title : "";
    $("#s-icon").value = s ? s.icon : "brief";
    $("#s-short").value = s ? s.short : "";
    $("#s-desc").value = s ? s.desc : "";
    $("#service-modal").classList.add("open");
  }
  $("#btn-new-service").addEventListener("click", function () { openServiceModal(null); });
  $("#btn-cancel-service").addEventListener("click", function () { $("#service-modal").classList.remove("open"); });
  $("#service-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var title = $("#s-title").value.trim();
    if (!title) { toast("Judul layanan wajib diisi."); return; }
    var data = { title: title, icon: $("#s-icon").value, short: $("#s-short").value.trim(), desc: $("#s-desc").value.trim() };
    var list = Store.getServices();
    if (editingServiceId) {
      list = list.map(function (s) { return s.id === editingServiceId ? Object.assign({}, s, data) : s; });
      toast("Layanan diperbarui.");
    } else {
      list.push(Object.assign({ id: PTC.uid("s"), slug: PTC.slugify(title) }, data));
      toast("Layanan ditambahkan.");
    }
    Store.setServices(list);
    $("#service-modal").classList.remove("open");
    renderServices(); renderDashboard();
  });

  /* ---------- Pesan ---------- */
  function renderMessages() {
    var list = Store.getMessages();
    var host = $("#messages-list");
    host.innerHTML = list.map(function (m) {
      return '<div class="msg-item ' + (m.read ? "" : "unread") + '">' +
        '<div class="head"><strong>' + PTC.esc(m.name) + ' <span class="pill pill-unread">' + PTC.esc(m.topic) + "</span></strong>" +
        "<span>" + new Date(m.date).toLocaleString("id-ID") + "</span></div>" +
        "<p style='margin:.4rem 0'>" + PTC.esc(m.message) + "</p>" +
        "<small style='color:var(--muted)'>" + PTC.esc(m.email) + "</small>" +
        '<div class="row-actions" style="margin-top:.6rem">' +
          '<button class="btn btn-ghost btn-sm" data-act="read" data-id="' + m.id + '">' + (m.read ? "Tandai belum dibaca" : "Tandai sudah dibaca") + "</button>" +
          '<button class="btn btn-danger btn-sm" data-act="del" data-id="' + m.id + '">Hapus</button></div></div>';
    }).join("") || '<div class="empty">Belum ada pesan. Kirim pesan lewat halaman Kontak untuk mencoba.</div>';
    host.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.id;
        var msgs = Store.getMessages();
        if (btn.dataset.act === "read") {
          msgs = msgs.map(function (m) { return m.id === id ? Object.assign({}, m, { read: !m.read }) : m; });
          Store.setMessages(msgs);
        }
        if (btn.dataset.act === "del" && confirm("Hapus pesan ini?")) {
          Store.setMessages(msgs.filter(function (m) { return m.id !== id; }));
        }
        renderMessages(); renderDashboard();
      });
    });
  }

  /* ---------- Pengaturan ---------- */
  function renderSettings() {
    var s = Store.getSite();
    $("#set-name").value = s.name; $("#set-tagline").value = s.tagline;
    $("#set-hero-title").value = s.heroTitle; $("#set-hero-sub").value = s.heroSub;
    $("#set-wa").value = s.wa; $("#set-email").value = s.email;
    $("#set-address").value = s.address; $("#set-hours").value = s.hours;
  }
  $("#settings-form").addEventListener("submit", function (e) {
    e.preventDefault();
    Store.setSite({
      name: $("#set-name").value.trim(), tagline: $("#set-tagline").value.trim(),
      heroTitle: $("#set-hero-title").value.trim(), heroSub: $("#set-hero-sub").value.trim(),
      wa: $("#set-wa").value.trim().replace(/\D/g, ""), email: $("#set-email").value.trim(),
      address: $("#set-address").value.trim(), hours: $("#set-hours").value.trim()
    });
    toast("Pengaturan disimpan. Lihat hasilnya di homepage.");
  });
  $("#btn-export").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(Store.exportAll(), null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ptc-data.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Data diekspor (JSON).");
  });
  $("#btn-import").addEventListener("click", function () { $("#import-file").click(); });
  $("#import-file").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;
    file.text().then(function (text) {
      try { Store.importAll(JSON.parse(text)); renderAll(); toast("Data diimpor."); }
      catch (err) { toast("File JSON tidak valid."); }
    });
  });
  $("#btn-reset").addEventListener("click", function () {
    if (confirm("Reset semua data ke seed awal? Perubahan CMS akan hilang.")) {
      Store.resetAll(); renderAll(); toast("Data direset ke awal.");
    }
  });

  function renderAll() {
    renderDashboard(); renderArticles(); renderServices(); renderMessages(); renderSettings();
    showPage(currentPage());
  }
})();
