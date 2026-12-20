/* ===== نواة تطبيق «تأمين المنشآت الطبية» — Mo Khalefa Ai ===== */
(function () {
  "use strict";

  var MK = (window.MK = window.MK || {});
  MK.views = {};

  /* ---------- أيقونات ---------- */
  var ICONS = {
    shield: '<path d="M12 3.5 19 6v6c0 4-3 6.8-7 8.5-4-1.7-7-4.5-7-8.5V6l7-2.5Z"/><path d="m9.2 12 2 2 3.6-3.8"/>',
    camera: '<path d="M4 9.5A2.5 2.5 0 0 1 6.5 7h1.2l1.1-1.8h6.4L16.3 7h1.2A2.5 2.5 0 0 1 20 9.5v7A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-7Z"/><circle cx="12" cy="13" r="3.2"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/>',
    heart: '<path d="M12 19.5s-6.5-3.9-6.5-8.4A3.6 3.6 0 0 1 12 8.6a3.6 3.6 0 0 1 6.5 2.5c0 4.5-6.5 8.4-6.5 8.4Z"/>',
    mask: '<path d="M4.5 8.5C8 7 16 7 19.5 8.5c0 6-3.2 9.5-7.5 9.5S4.5 14.5 4.5 8.5Z"/><path d="M8 11.5c1.4-.6 2.6-.6 4 0M12 11.5c1.4-.6 2.6-.6 4 0"/>',
    device: '<rect x="3.5" y="5" width="12" height="9" rx="1.6"/><path d="M7 18h5"/><rect x="16.5" y="11" width="4.5" height="8" rx="1.4"/>',
    exit: '<path d="M14 4.5h3.5A1.5 1.5 0 0 1 19 6v12a1.5 1.5 0 0 1-1.5 1.5H14"/><path d="m10 8-4 4 4 4M6 12h9"/>',
    door: '<path d="M6 20V5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V20"/><path d="M4 20h16M14.5 12v.2"/>',
    oxygen: '<path d="M8 20V9a4 4 0 0 1 8 0v11"/><path d="M6.5 20h11"/><path d="M10.5 8.5h3"/>',
    drugs: '<rect x="3.5" y="9" width="12" height="6" rx="3" transform="rotate(-45 9.5 12)"/><path d="M13 5l6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4H6.5A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
    share: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"/>',
    alert: '<path d="M12 4 3.5 19h17L12 4Z"/><path d="M12 10v4M12 16.5v.2"/>',
    chart: '<path d="M4 19V5M4 19h16"/><path d="m8 15 3-4 3 2 4-6"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4V5.5Z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6V5.5Z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M4.6 7.5l1.7 1M17.7 15.5l1.7 1M4.6 16.5l1.7-1M17.7 8.5l1.7-1"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s6.5-6.2 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.8 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    back: '<path d="M9 5l7 7-7 7"/>',
    home: '<path d="M4 11.5 12 4l8 7.5V20H4v-8.5Z"/><path d="M10 20v-5h4v5"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4.5 6h.2M4.5 12h.2M4.5 18h.2"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M4 12h16"/>',
    play: '<path d="M8 5.5 18 12 8 18.5v-13Z"/>',
    bell: '<path d="M12 4a5 5 0 0 0-5 5v4l-1.5 3h13L17 13V9a5 5 0 0 0-5-5Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8.2v.2"/>',
    trend: '<path d="M4 17l5-6 4 3 6-8"/><path d="M15 6h4v4"/>'
  };
  MK.ico = function (name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.info) + "</svg>";
  };

  /* ---------- أدوات ---------- */
  var AR = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  MK.ar = function (n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); };
  MK.esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  var dateFmt = new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" });
  var timeFmt = new Intl.DateTimeFormat("ar-EG", { hour: "numeric", minute: "2-digit" });
  var dtFmt = new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  MK.fmtDate = function (iso) { try { return dateFmt.format(new Date(iso)); } catch (e) { return ""; } };
  MK.fmtTime = function (iso) { try { return timeFmt.format(new Date(iso)); } catch (e) { return ""; } };
  MK.fmtDT = function (iso) { try { return dtFmt.format(new Date(iso)); } catch (e) { return ""; } };
  MK.fmtDur = function (ms) {
    var m = Math.max(1, Math.round(ms / 60000));
    if (m < 60) return MK.ar(m) + " دقيقة";
    var h = Math.floor(m / 60), r = m % 60;
    return MK.ar(h) + " ساعة" + (r ? " و" + MK.ar(r) + " دقيقة" : "");
  };

  /* ---------- الحالة والتخزين ---------- */
  var KEY = "mkai.app.v1";
  var DEFAULTS = {
    rounds: [],
    current: null,
    incidents: [],
    best: 0,
    settings: { times: ["08:00", "20:00"], checks: [], notify: false, seen: {} }
  };
  var state = load();
  MK.state = state;

  function load() {
    var s;
    try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { s = null; }
    if (!s || typeof s !== "object") s = {};
    return {
      rounds: Array.isArray(s.rounds) ? s.rounds : [],
      current: s.current && typeof s.current === "object" ? s.current : null,
      incidents: Array.isArray(s.incidents) ? s.incidents : [],
      best: typeof s.best === "number" ? s.best : 0,
      settings: Object.assign({}, DEFAULTS.settings, s.settings || {})
    };
  }
  MK.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { MK.toast("مش قادر أحفظ على الجهاز"); }
  };

  /* ---------- كل نقاط التفتيش ---------- */
  MK.POINTS = [];
  CHECKLIST.forEach(function (g) {
    g.items.forEach(function (it) {
      MK.POINTS.push({ id: it.id, code: "MKAI-" + it.id.toUpperCase(), t: it.t, group: g.title });
    });
  });
  MK.pointByCode = function (code) {
    var c = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
    return MK.POINTS.filter(function (p) { return p.code === c || p.id.toUpperCase() === c; })[0] || null;
  };

  /* ---------- تنقل ---------- */
  var app = document.getElementById("app");
  var headerTitle = document.getElementById("hTitle");
  var backBtn = document.getElementById("backBtn");
  var navBar = document.getElementById("navBar");

  var ROUTES = {
    home: { title: "تأمين المنشآت الطبية", nav: "home" },
    round: { title: "جولة أمنية", nav: "round", back: "home" },
    history: { title: "سجل الجولات", back: "round" },
    incidents: { title: "الحوادث والملاحظات", nav: "incidents" },
    incidentNew: { title: "حادث جديد", back: "incidents" },
    actions: { title: "إجراءات سريعة", nav: "actions" },
    action: { title: "إجراء", back: "actions" },
    summary: { title: "ملخص الموضوع", back: "home" },
    analytics: { title: "تحليل الحوادث", back: "home" },
    settings: { title: "إعدادات", back: "home" },
    training: { title: "تدريب", nav: "training" }
  };

  MK.go = function (route) {
    if (location.hash === "#/" + route) render();
    else location.hash = "#/" + route;
  };

  function parse() {
    var h = (location.hash || "#/home").replace(/^#\/?/, "");
    var parts = h.split("/");
    return { name: parts[0] || "home", param: parts[1] ? decodeURIComponent(parts[1]) : null };
  }

  function render() {
    var r = parse();
    var meta = ROUTES[r.name] || ROUTES.home;
    headerTitle.textContent = meta.title;
    backBtn.style.visibility = meta.back ? "visible" : "hidden";
    backBtn.onclick = function () { MK.go(meta.back || "home"); };
    Array.prototype.forEach.call(navBar.querySelectorAll(".nav-item"), function (b) {
      b.classList.toggle("active", b.dataset.nav === meta.nav);
    });
    var view = MK.views[r.name];
    app.innerHTML = "";
    app.scrollTop = 0;
    window.scrollTo(0, 0);
    if (view) view(app, r.param);
    else MK.views.home(app);
    updateBanners();
  }
  MK.render = render;

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", function () {
    render();
    startDueWatcher();
  });

  /* ---------- شريط سفلي ---------- */
  navBar.innerHTML = [
    { id: "home", label: "الرئيسية", ico: "home", route: "home" },
    { id: "round", label: "جولة", ico: "qr", route: "round" },
    { id: "incidents", label: "حادث", ico: "alert", route: "incidents" },
    { id: "actions", label: "إجراءات", ico: "shield", route: "actions" },
    { id: "training", label: "تدريب", ico: "book", route: "training" }
  ].map(function (n) {
    return '<button class="nav-item" data-nav="' + n.id + '" data-route="' + n.route + '" type="button">' +
      MK.ico(n.ico) + "<span>" + n.label + "</span></button>";
  }).join("");
  navBar.addEventListener("click", function (e) {
    var b = e.target.closest(".nav-item");
    if (b) MK.go(b.dataset.route);
  });

  /* ---------- شيت / مودال ---------- */
  var sheetWrap = document.getElementById("sheetWrap");
  MK.sheet = function (title, html) {
    sheetWrap.innerHTML = '<div class="sheet-bg"></div><div class="sheet" role="dialog" aria-modal="true">' +
      '<div class="sheet-head"><h3>' + MK.esc(title) + '</h3><button class="icon-btn" id="sheetClose" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="sheet-body">' + html + "</div></div>";
    sheetWrap.classList.add("open");
    document.body.classList.add("no-scroll");
    sheetWrap.querySelector("#sheetClose").onclick = MK.closeSheet;
    sheetWrap.querySelector(".sheet-bg").onclick = MK.closeSheet;
    return sheetWrap.querySelector(".sheet-body");
  };
  MK.closeSheet = function () {
    sheetWrap.classList.remove("open");
    sheetWrap.innerHTML = "";
    document.body.classList.remove("no-scroll");
    MK.stopScan();
  };

  /* ---------- توست ---------- */
  var toastEl = document.getElementById("toast");
  var toastT;
  MK.toast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  };

  /* ---------- نسخ / مشاركة / تنزيل ---------- */
  MK.copy = function (text, okMsg) {
    function done() { MK.toast(okMsg || "اتنسخ"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { MK.toast("انسخ النص يدويًا"); }
      document.body.removeChild(ta);
    }
  };
  MK.share = function (title, text) {
    if (navigator.share) {
      navigator.share({ title: title, text: text }).catch(function () {});
    } else {
      MK.copy(text, "اتنسخ النص — الصقه في واتساب أو الإيميل");
    }
  };
  MK.download = function (name, text) {
    var blob = new Blob(["\ufeff" + text], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };

  /* ---------- الرئيسية ---------- */
  MK.views.home = function (root) {
    var last = state.rounds.length ? state.rounds[state.rounds.length - 1] : null;
    var incCount = state.incidents.length;
    var lastRoundTxt = last ? MK.fmtDT(last.endedAt) : "لسه مفيش جولة";
    var bestTxt = state.best ? MK.ar(state.best) + "/" + MK.ar(QUIZ.length) : "لسه";

    root.innerHTML =
      '<section class="home">' +
      '<div class="brand-hero">' +
      '<span class="brand-mark">M</span>' +
      '<div><h1>تأمين المنشآت الطبية</h1><p class="brand-sub">Mo Khalefa Ai</p></div>' +
      "</div>" +
      '<div id="dueSlot"></div>' +
      '<div class="big-grid">' +
      bigBtn("round", "qr", "جولة أمنية", "تمشي على نقاط التفتيش وتعلّم كل نقطة بمسح كودها.") +
      bigBtn("incidents", "alert", "تسجيل حادث", "تسجّل حادث أو ملاحظة خطر وتجهّز بلاغ جاهز.") +
      bigBtn("actions", "shield", "إجراءات سريعة", "تعرف في أول دقيقة تعمل إيه مع كل نوع خطر.") +
      bigBtn("training", "book", "تدريب", "١٠ أسئلة من محتوى العرض وتتحفظ أفضل نتيجة.") +
      "</div>" +
      '<div class="mini-stats">' +
      '<div><span>آخر جولة</span><b>' + MK.esc(lastRoundTxt) + "</b></div>" +
      "<div><span>حوادث مسجلة</span><b>" + MK.ar(incCount) + "</b></div>" +
      "<div><span>أفضل نتيجة</span><b>" + bestTxt + "</b></div>" +
      "</div>" +
      '<div class="quick-links">' +
      '<a href="#/summary">ملخص الموضوع</a><a href="#/analytics">تحليل الحوادث</a><a href="#/history">سجل الجولات</a><a href="#/settings">الإعدادات</a>' +
      "</div>" +
      '<p class="tiny-note">' + MK.esc(DISCLAIMER) + "</p>" +
      "</section>";

    root.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { MK.go(b.dataset.go); });
    });
  };

  function bigBtn(route, ico, title, sub) {
    return '<button class="big-btn" type="button" data-go="' + route + '">' +
      '<span class="big-ico">' + MK.ico(ico) + "</span>" +
      '<span class="big-txt"><b>' + title + "</b><small>" + sub + "</small></span>" +
      '<span class="big-arrow">›</span></button>';
  }

  /* ---------- الجولة ---------- */
  MK.views.round = function (root) {
    var cur = state.current;
    if (!cur) {
      root.innerHTML =
        '<section class="pad">' +
        '<div class="card soft"><h2>ابدأ جولة جديدة</h2>' +
        "<p>هتمشي على " + MK.ar(MK.POINTS.length) + " نقطة تفتيش في " + MK.ar(CHECKLIST.length) + " مجموعات. كل نقطة بتتعلّم بمسح كودها أو إدخال الكود القصير.</p>" +
        '<button class="btn btn-primary btn-block" id="startRound" type="button">' + MK.ico("play") + " ابدأ الجولة</button></div>" +
        '<div class="card"><div class="row-between"><h3>آخر جولة</h3><a class="link" href="#/history">السجل</a></div>' +
        (state.rounds.length ? lastRoundLine(state.rounds[state.rounds.length - 1]) : '<p class="muted">مفيش جولات مسجلة لسه.</p>') +
        "</div></section>";
      root.querySelector("#startRound").onclick = function () {
        state.current = { startedAt: new Date().toISOString(), checks: {} };
        MK.save();
        render();
      };
      return;
    }

    var done = Object.keys(cur.checks).length;
    var total = MK.POINTS.length;
    var pct = Math.round((done / total) * 100);

    var groups = CHECKLIST.map(function (g) {
      var rows = g.items.map(function (it) {
        var p = MK.pointByCode(it.id);
        var c = cur.checks[p.code];
        return '<button class="point ' + (c ? "ok" : "") + '" type="button" data-code="' + p.code + '">' +
          '<span class="point-state">' + (c ? MK.ico("check") : '<span class="dot"></span>') + "</span>" +
          '<span class="point-txt"><b>' + MK.esc(it.t) + "</b><small>" + (c ? "اتعلمت " + MK.fmtTime(c.at) : p.code) + "</small></span>" +
          "</button>";
      }).join("");
      return '<div class="point-group"><h3>' + MK.ico(g.icon) + "<span>" + MK.esc(g.title) + "</span></h3>" + rows + "</div>";
    }).join("");

    root.innerHTML =
      '<section class="pad">' +
      '<div class="card round-head">' +
      '<div class="row-between"><span class="muted">بدأت ' + MK.fmtTime(cur.startedAt) + "</span><b>" + MK.ar(done) + " / " + MK.ar(total) + "</b></div>" +
      '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
      "</div>" +
      groups +
      '<div class="sticky-cta"><button class="btn btn-primary btn-block" id="endRound" type="button">' +
      (done ? "أنهِ الجولة واحفظها" : "أنهِ الجولة") + "</button></div>" +
      "</section>";

    root.querySelectorAll(".point").forEach(function (b) {
      b.addEventListener("click", function () { openPoint(b.dataset.code); });
    });
    root.querySelector("#endRound").onclick = function () {
      if (!done) {
        if (!confirm("مفيش أي نقطة اتعلّمت. تحفظ الجولة كده؟")) return;
      }
      var now = new Date().toISOString();
      var passed = Object.keys(cur.checks);
      var missed = MK.POINTS.filter(function (p) { return !cur.checks[p.code]; }).map(function (p) { return p.code; });
      state.rounds.push({
        id: "r" + Date.now(),
        startedAt: cur.startedAt,
        endedAt: now,
        passed: passed,
        missed: missed
      });
      state.current = null;
      MK.save();
      MK.toast("اتحفظت الجولة — " + MK.ar(passed.length) + " نقطة");
      MK.go("history");
    };
  };

  function lastRoundLine(r) {
    var dur = new Date(r.endedAt) - new Date(r.startedAt);
    return '<div class="last-round"><b>' + MK.fmtDate(r.endedAt) + "</b><span>" + MK.fmtTime(r.endedAt) + " · " + MK.fmtDur(dur) +
      " · " + MK.ar(r.passed.length) + " نقطة اتعلمت</span></div>";
  }

  /* ---------- شيت النقطة ---------- */
  function openPoint(code) {
    var p = MK.pointByCode(code);
    if (!p) return;
    var cur = state.current;
    var already = cur && cur.checks[code];
    var html =
      '<p class="muted">' + MK.esc(p.group) + "</p>" +
      '<h4 class="pt-title">' + MK.esc(p.t) + "</h4>" +
      (already ? '<p class="ok-line">' + MK.ico("check") + " اتعلّمت " + MK.fmtTime(already.at) + "</p>" : "") +
      '<div class="qr-box"><img src="qr/' + p.id.toUpperCase() + '.svg" alt="كود النقطة ' + p.code + '" width="180" height="180">' +
      '<span class="code">' + p.code + "</span></div>" +
      '<button class="btn btn-primary btn-block" id="scanBtn" type="button">' + MK.ico("scan") + " امسح الكود بالكاميرا</button>" +
      '<div class="or">أو اكتب الكود</div>' +
      '<div class="code-row"><input id="codeInput" class="input" type="text" inputmode="text" autocomplete="off" placeholder="MKAI-XX"><button class="btn btn-ghost2" id="codeOk" type="button">تأكيد</button></div>' +
      '<div id="scanSlot"></div>' +
      (already ? '<button class="btn btn-text" id="undoPoint" type="button">إلغاء تعليم النقطة</button>' : "");

    var body = MK.sheet("نقطة تفتيش", html);

    body.querySelector("#codeOk").onclick = function () {
      var val = body.querySelector("#codeInput").value;
      verify(val);
    };
    body.querySelector("#codeInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") verify(body.querySelector("#codeInput").value);
    });
    body.querySelector("#scanBtn").onclick = function () { startScan(body); };
    var undo = body.querySelector("#undoPoint");
    if (undo) undo.onclick = function () {
      delete state.current.checks[code];
      MK.save(); MK.closeSheet(); render(); MK.toast("اتلغى تعليم النقطة");
    };

    function verify(val) {
      var found = MK.pointByCode(val);
      if (!found) { MK.toast("الكود مش صح — راجع الكود أو امسحه بالكاميرا"); return; }
      if (found.code !== code) { MK.toast("ده كود نقطة تانية: " + found.group); return; }
      markPoint(code);
      MK.closeSheet();
      MK.toast("اتعلمت: " + p.t);
    }
    MK._verifyCode = verify;
  }

  function markPoint(code) {
    if (!state.current) state.current = { startedAt: new Date().toISOString(), checks: {} };
    state.current.checks[code] = { at: new Date().toISOString() };
    MK.save();
    render();
  }

  /* ---------- ماسح الكود ---------- */
  var scanStream = null, scanTimer = null;
  function startScan(body) {
    var slot = body.querySelector("#scanSlot");
    if (!("BarcodeDetector" in window) || !navigator.mediaDevices) {
      slot.innerHTML = '<p class="warn">الكاميرا مش متاحة للمسح في المتصفح ده — اكتب الكود القصير اللي تحت صورة الكود.</p>';
      return;
    }
    slot.innerHTML = '<div class="scan"><video id="scanVideo" playsinline muted></video><p class="muted">وجّه الكاميرا على كود النقطة…</p><button class="btn btn-text" id="scanStop" type="button">إيقاف الكاميرا</button></div>';
    var video = slot.querySelector("#scanVideo");
    var detector = new BarcodeDetector({ formats: ["qr_code"] });
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }).then(function (stream) {
      scanStream = stream;
      video.srcObject = stream;
      video.play();
      scanTimer = setInterval(function () {
        detector.detect(video).then(function (codes) {
          if (codes && codes.length) {
            var raw = codes[0].rawValue || "";
            stopScan();
            MK._verifyCode && MK._verifyCode(raw);
          }
        }).catch(function () {});
      }, 700);
    }).catch(function () {
      slot.innerHTML = '<p class="warn">مش قادر أفتح الكاميرا. اكتب الكود القصير بدل المسح.</p>';
    });
    slot.querySelector("#scanStop").onclick = function () {
      stopScan();
      slot.innerHTML = "";
    };
  }
  MK.stopScan = function () {
    if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
    if (scanStream) {
      scanStream.getTracks().forEach(function (t) { t.stop(); });
      scanStream = null;
    }
  };

  /* ---------- سجل الجولات ---------- */
  MK.views.history = function (root) {
    if (!state.rounds.length) {
      root.innerHTML = '<section class="pad"><div class="card"><p class="muted">مفيش جولات مسجلة. ابدأ جولة من الشاشة الرئيسية.</p><button class="btn btn-primary btn-block" data-go="round" type="button">ابدأ جولة</button></div></section>';
      root.querySelector("[data-go]").onclick = function () { MK.go("round"); };
      return;
    }
    var list = state.rounds.slice().reverse().map(function (r) {
      var dur = new Date(r.endedAt) - new Date(r.startedAt);
      var missed = r.missed || [];
      return '<details class="card round-item">' +
        "<summary><b>" + MK.fmtDate(r.endedAt) + "</b>" +
        '<span class="muted">' + MK.fmtTime(r.startedAt) + " → " + MK.fmtTime(r.endedAt) + " · " + MK.fmtDur(dur) + "</span>" +
        '<span class="pill ' + (missed.length ? "warn" : "ok") + '">' + MK.ar((r.passed || []).length) + " اتعلمت · " + MK.ar(missed.length) + " فاتت</span>" +
        "</summary>" +
        '<div class="detail">' +
        (missed.length
          ? '<p class="subhead">نقاط فاتت</p><ul class="missed">' + missed.map(function (c) {
              var p = MK.pointByCode(c);
              return "<li>" + MK.esc(p ? p.t : c) + "</li>";
            }).join("") + "</ul>"
          : '<p class="ok-line">' + MK.ico("check") + " كل النقاط اتعلمت</p>") +
        "</div></details>";
    }).join("");
    root.innerHTML = '<section class="pad"><div class="row-between"><h2>الجولات</h2><span class="muted">' + MK.ar(state.rounds.length) + " جولة</span></div>" + list +
      '<div class="sticky-cta"><button class="btn btn-primary btn-block" data-go="round" type="button">جولة جديدة</button></div></section>';
    root.querySelector("[data-go]").onclick = function () { MK.go("round"); };
  };

  /* ---------- الحوادث ---------- */
  MK.views.incidents = function (root) {
    var list = state.incidents.slice().reverse();
    var html = list.length
      ? list.map(incCard).join("")
      : '<div class="card empty"><p>مفيش حوادث مسجلة.</p><p class="muted">سجّل أي حاجة تشوفها — الأمن، السيبراني، سلامة مريض، سلامة مهنية، أو جهاز طبي.</p></div>';
    root.innerHTML = '<section class="pad">' +
      '<div class="row-between"><h2>الحوادث والملاحظات</h2><span class="muted">' + MK.ar(list.length) + "</span></div>" +
      html +
      '<div class="sticky-cta"><button class="btn btn-primary btn-block" id="newInc" type="button">' + MK.ico("plus") + " حادث جديد</button></div></section>";
    root.querySelector("#newInc").onclick = function () { MK.go("incidentNew"); };
    root.querySelectorAll("[data-esc]").forEach(function (b) {
      b.addEventListener("click", function () { escalation(b.dataset.esc); });
    });
    root.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("تحذف الحادث ده؟")) return;
        state.incidents = state.incidents.filter(function (i) { return i.id !== b.dataset.del; });
        MK.save(); render(); MK.toast("اتحذف");
      });
    });
  };

  function sevLabel(id) {
    var s = SEVERITIES.filter(function (x) { return x.id === id; })[0];
    return s ? s.label : id;
  }
  function incCard(i) {
    var t = TYPES[i.type] || TYPES.security;
    return '<article class="card inc">' +
      '<div class="inc-top"><span class="tag tag-' + i.type + '">' + MK.ico(t.icon) + t.label + "</span>" +
      '<span class="pill sev-' + i.severity + '">' + sevLabel(i.severity) + "</span></div>" +
      "<p class=\"inc-desc\">" + MK.esc(i.desc) + "</p>" +
      '<div class="inc-meta">' + MK.ico("clock") + MK.fmtDT(i.at) + (i.place ? " · " + MK.ico("pin") + MK.esc(i.place) : "") + "</div>" +
      '<div class="inc-actions"><button class="btn btn-ghost2" type="button" data-esc="' + i.id + '">' + MK.ico("share") + " جهّز بلاغ</button>" +
      '<button class="btn btn-text danger" type="button" data-del="' + i.id + '">حذف</button></div>' +
      "</article>";
  }

  /* ---------- بلاغ جاهز ---------- */
  function reportText(i) {
    var t = TYPES[i.type] || TYPES.security;
    return "بلاغ حادث — " + t.label +
      "\nالمكان: " + (i.place || "غير محدد") +
      "\nالوقت: " + MK.fmtDate(i.at) + " — " + MK.fmtTime(i.at) +
      "\nالخطورة: " + sevLabel(i.severity) +
      "\nالوصف: " + i.desc +
      "\n\nمصدر البلاغ: تطبيق «تأمين المنشآت الطبية» — Mo Khalefa Ai";
  }

  function escalation(id) {
    var i = state.incidents.filter(function (x) { return x.id === id; })[0];
    if (!i) return;
    var text = reportText(i);
    var body = MK.sheet("بلاغ جاهز", '<pre class="report">' + MK.esc(text) + "</pre>" +
      '<button class="btn btn-primary btn-block" id="rShare" type="button">' + MK.ico("share") + " شارك البلاغ</button>" +
      '<button class="btn btn-ghost2 btn-block" id="rCopy" type="button">' + MK.ico("copy") + " انسخ النص</button>" +
      '<p class="tiny-note">ابعت البلاغ لمسؤول الأمن في منشأتك بالطريقة المعتمدة عندك. التطبيق مش بيبعت لأي حد لوحده.</p>');
    body.querySelector("#rShare").onclick = function () { MK.share("بلاغ حادث", text); };
    body.querySelector("#rCopy").onclick = function () { MK.copy(text, "البلاغ اتنسخ"); };
  }

  /* ---------- حادث جديد ---------- */
  MK.views.incidentNew = function (root) {
    var now = new Date();
    var local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    var places = [];
    state.incidents.forEach(function (i) { if (i.place && places.indexOf(i.place) < 0) places.push(i.place); });

    root.innerHTML = '<section class="pad"><form id="incForm" class="card form">' +
      '<label class="lbl">نوع الحادث</label>' +
      '<div class="chips-row" id="typeChips">' + Object.keys(TYPES).map(function (k, idx) {
        return '<button class="chip-btn' + (idx === 0 ? " on" : "") + '" type="button" data-type="' + k + '">' + MK.ico(TYPES[k].icon) + TYPES[k].label + "</button>";
      }).join("") + "</div>" +
      '<label class="lbl" for="fPlace">المكان</label>' +
      '<input id="fPlace" class="input" list="places" placeholder="مثال: مدخل الطوارئ — الدور الأرضي">' +
      "<datalist id=\"places\">" + places.map(function (p) { return '<option value="' + MK.esc(p) + '">'; }).join("") + "</datalist>" +
      '<label class="lbl">الخطورة</label>' +
      '<div class="chips-row" id="sevChips">' + SEVERITIES.map(function (s, idx) {
        return '<button class="chip-btn' + (idx === 1 ? " on" : "") + '" type="button" data-sev="' + s.id + '">' + s.label + "</button>";
      }).join("") + "</div>" +
      '<label class="lbl" for="fDesc">الوصف</label>' +
      '<textarea id="fDesc" class="input" rows="4" placeholder="إيه اللي حصل؟ إيه اللي شوفته بالظبط؟"></textarea>' +
      '<label class="lbl" for="fAt">الوقت</label>' +
      '<input id="fAt" class="input" type="datetime-local" value="' + local + '">' +
      '<button class="btn btn-primary btn-block" type="submit">' + MK.ico("check") + " احفظ الحادث</button>" +
      '<p class="tiny-note">كل ده بيتحفظ على جهازك بس. مفيش أي بيانات بتطلع من الموبايل.</p>' +
      "</form></section>";

    var type = "security", sev = "mid";
    root.querySelectorAll("[data-type]").forEach(function (b) {
      b.onclick = function () {
        type = b.dataset.type;
        root.querySelectorAll("[data-type]").forEach(function (x) { x.classList.toggle("on", x === b); });
      };
    });
    root.querySelectorAll("[data-sev]").forEach(function (b) {
      b.onclick = function () {
        sev = b.dataset.sev;
        root.querySelectorAll("[data-sev]").forEach(function (x) { x.classList.toggle("on", x === b); });
      };
    });
    root.querySelector("#incForm").onsubmit = function (e) {
      e.preventDefault();
      var desc = root.querySelector("#fDesc").value.trim();
      if (desc.length < 5) { MK.toast("اكتب وصف قصير للحادث"); return; }
      var at = root.querySelector("#fAt").value ? new Date(root.querySelector("#fAt").value).toISOString() : new Date().toISOString();
      state.incidents.push({
        id: "i" + Date.now(),
        type: type,
        place: root.querySelector("#fPlace").value.trim(),
        severity: sev,
        desc: desc,
        at: at,
        created: new Date().toISOString()
      });
      MK.save();
      MK.toast("اتحفظ الحادث");
      MK.go("incidents");
    };
  };

  /* ---------- إجراءات سريعة ---------- */
  MK.views.actions = function (root) {
    root.innerHTML = '<section class="pad"><div class="card soft"><h2>إجراءات سريعة</h2><p>اختار نوع الخطر، وهتلاقي مين تبلغ، أول دقيقة تعمل إيه، وإيه اللي تتجنبه.</p></div>' +
      ACTIONS.map(function (a) {
        var t = TYPES[a.id];
        return '<button class="big-btn" type="button" data-act="' + a.id + '">' +
          '<span class="big-ico">' + MK.ico(t.icon) + "</span>" +
          '<span class="big-txt"><b>' + MK.esc(a.title) + "</b><small>" + MK.esc(a.sub) + "</small></span>" +
          '<span class="big-arrow">›</span></button>';
      }).join("") +
      '<p class="tiny-note">الأرقام: استخدم أرقام الطوارئ المعتمدة في منشأتك. التطبيق مش بيقترح أرقام.</p></section>';
    root.querySelectorAll("[data-act]").forEach(function (b) {
      b.onclick = function () { MK.go("action/" + b.dataset.act); };
    });
  };

  MK.views.action = function (root, id) {
    var a = ACTIONS.filter(function (x) { return x.id === id; })[0];
    if (!a) { MK.go("actions"); return; }
    var t = TYPES[a.id];
    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><span class="tag tag-' + a.id + '">' + MK.ico(t.icon) + t.label + "</span>" +
      "<h2>" + MK.esc(a.title) + "</h2><p>" + MK.esc(a.sub) + "</p></div>" +
      '<div class="card"><h3>' + MK.ico("bell") + " مين تبلغ</h3><ul class=\"plain\">" + a.call.map(function (c) { return "<li>" + MK.esc(c) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="card"><h3>' + MK.ico("clock") + " أول دقيقة</h3><ol class=\"steps\">" + a.first.map(function (s) { return "<li>" + MK.esc(s) + "</li>"; }).join("") + "</ol></div>" +
      '<div class="card"><h3 class="danger-t">' + MK.ico("alert") + " تجنّب</h3><ul class=\"avoid\">" + a.avoid.map(function (s) { return "<li>" + MK.esc(s) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="sticky-cta"><button class="btn btn-primary btn-block" id="goInc" type="button">' + MK.ico("plus") + " سجّل حادث من النوع ده</button></div>" +
      "</section>";
    root.querySelector("#goInc").onclick = function () { MK.go("incidentNew"); };
  };

  /* ---------- تنبيهات مستحقة ---------- */
  function dueItems() {
    var out = [];
    var now = new Date();
    // جولة مستحقة: أقرب ميعاد جولة عدّى من غير جولة بعدها
    (state.settings.times || []).forEach(function (t) {
      var parts = t.split(":");
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +parts[0], +parts[1] || 0, 0, 0);
      if (d > now) return;
      var lastRound = state.rounds.length ? new Date(state.rounds[state.rounds.length - 1].endedAt) : null;
      if (!lastRound || lastRound < d) {
        out.push({ id: "round-" + t + "-" + d.toDateString(), label: "جولة مستحقة الساعة " + MK.fmtTime(d.toISOString()), route: "round" });
      }
    });
    // فحص دوري
    (state.settings.checks || []).forEach(function (c) {
      if (!c.lastAt) { out.push({ id: "chk-" + c.id + "-none", label: "فحص مطلوب: " + c.name, route: "settings" }); return; }
      var due = new Date(new Date(c.lastAt).getTime() + c.days * 86400000);
      if (due <= now) out.push({ id: "chk-" + c.id + "-" + due.toDateString(), label: "فحص متأخر: " + c.name + " (كل " + MK.ar(c.days) + " يوم)", route: "settings" });
    });
    return out;
  }
  MK.dueItems = dueItems;

  function updateBanners() {
    var slot = document.getElementById("dueSlot");
    if (!slot) return;
    var due = dueItems();
    if (!due.length) { slot.innerHTML = ""; return; }
    slot.innerHTML = '<div class="due">' + MK.ico("bell") +
      '<div><b>عندك ' + MK.ar(due.length) + " حاجة مستحقة</b>" + due.slice(0, 3).map(function (d) { return "<small>" + MK.esc(d.label) + "</small>"; }).join("") + "</div>" +
      '<button class="btn btn-ghost2" type="button" data-due="' + due[0].route + '">افتح</button></div>';
    var b = slot.querySelector("[data-due]");
    if (b) b.onclick = function () { MK.go(b.dataset.due); };
  }
  MK.updateBanners = updateBanners;

  function notifyDue() {
    if (!state.settings.notify || !("Notification" in window) || Notification.permission !== "granted") return;
    var due = dueItems();
    due.forEach(function (d) {
      if (state.settings.seen[d.id]) return;
      state.settings.seen[d.id] = Date.now();
      try { new Notification("تأمين المنشآت الطبية", { body: d.label }); } catch (e) {}
    });
    MK.save();
  }

  function startDueWatcher() {
    notifyDue();
    setInterval(function () {
      updateBanners();
      notifyDue();
    }, 60000);
  }
})();
