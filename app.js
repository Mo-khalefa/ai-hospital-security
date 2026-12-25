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
    trend: '<path d="M4 17l5-6 4 3 6-8"/><path d="M15 6h4v4"/>',
    download: '<path d="M12 4v11M8 11l4 4 4-4"/><path d="M5 19h14"/>'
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

  /* ---------- الحالة والتخزين (مستشفيات + بروفايلات) ---------- */
  var KEY = "mkai.app.v2";
  var OLDKEY = "mkai.app.v1";

  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  MK.uid = uid;
  function blankSettings() {
    return { times: ["08:00", "20:00"], checks: [], notify: false, seen: {}, hiddenDepts: [], hiddenPoints: [] };
  }
  function blankStore() {
    return { rounds: [], current: null, incidents: [], capas: [], best: 0, customDepts: [], customPoints: [], settings: blankSettings() };
  }

  function normalize(raw) {
    if (!raw || typeof raw !== "object") raw = {};
    var st = {
      hospitals: Array.isArray(raw.hospitals) ? raw.hospitals : [],
      profiles: Array.isArray(raw.profiles) ? raw.profiles : [],
      activeId: raw.activeId || null,
      store: raw.store && typeof raw.store === "object" ? raw.store : {}
    };
    if (!st.hospitals.length) st.hospitals.push({ id: "h1", name: "" });
    if (!st.profiles.length) st.profiles.push({ id: "p1", name: "", role: "", hospitalId: st.hospitals[0].id });
    if (!st.activeId || !st.profiles.some(function (p) { return p.id === st.activeId; })) st.activeId = st.profiles[0].id;
    st.profiles.forEach(function (p) {
      if (!p.hospitalId || !st.hospitals.some(function (h) { return h.id === p.hospitalId; })) p.hospitalId = st.hospitals[0].id;
      if (!st.store[p.id]) st.store[p.id] = blankStore();
      var x = st.store[p.id];
      x.settings = Object.assign(blankSettings(), x.settings || {});
      x.rounds = Array.isArray(x.rounds) ? x.rounds : [];
      x.incidents = Array.isArray(x.incidents) ? x.incidents : [];
      x.customDepts = Array.isArray(x.customDepts) ? x.customDepts : [];
      x.customPoints = Array.isArray(x.customPoints) ? x.customPoints : [];
      x.current = x.current && typeof x.current === "object" ? x.current : null;
      x.best = typeof x.best === "number" ? x.best : 0;
    });
    return st;
  }

  function loadState() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { raw = null; }
    if (!raw) {
      var old = null;
      try { old = JSON.parse(localStorage.getItem(OLDKEY) || "null"); } catch (e) { old = null; }
      if (old && ((old.rounds && old.rounds.length) || (old.incidents && old.incidents.length))) {
        raw = {
          hospitals: [{ id: "h1", name: "" }],
          profiles: [{ id: "p1", name: "", role: "", hospitalId: "h1" }],
          activeId: "p1",
          store: {
            p1: {
              rounds: old.rounds || [], current: old.current || null, incidents: old.incidents || [],
              best: old.best || 0, customDepts: old.customDepts || [], customPoints: old.customPoints || [],
              settings: old.settings || {}
            }
          }
        };
      }
    }
    return normalize(raw);
  }

  var state = loadState();
  MK.state = state;

  function hydrate() {
    var x = state.store[state.activeId];
    if (!x) x = state.store[state.activeId] = blankStore();
    // a profile created in this session starts with a bare store; normalise it here
    x.settings = Object.assign(blankSettings(), x.settings || {});
    x.rounds = Array.isArray(x.rounds) ? x.rounds : [];
    x.incidents = Array.isArray(x.incidents) ? x.incidents : [];
    x.customDepts = Array.isArray(x.customDepts) ? x.customDepts : [];
    x.customPoints = Array.isArray(x.customPoints) ? x.customPoints : [];
    state.rounds = x.rounds;
    state.current = x.current;
    state.incidents = x.incidents;
    state.capas = x.capas = Array.isArray(x.capas) ? x.capas : [];
    state.best = x.best;
    state.customDepts = x.customDepts;
    state.customPoints = x.customPoints;
    state.settings = x.settings;
  }
  MK.hydrate = hydrate;
  hydrate();

  MK.activeProfile = function () {
    var p = state.profiles.filter(function (x) { return x.id === state.activeId; })[0];
    return p || state.profiles[0];
  };
  MK.activeHospital = function () {
    var p = MK.activeProfile();
    return state.hospitals.filter(function (h) { return h.id === p.hospitalId; })[0] || state.hospitals[0];
  };

  MK.save = function () {
    var x = state.store[state.activeId];
    if (!x) { x = state.store[state.activeId] = blankStore(); }
    x.rounds = state.rounds; x.current = state.current; x.incidents = state.incidents; x.capas = state.capas || [];
    x.best = state.best; x.customDepts = state.customDepts; x.customPoints = state.customPoints;
    x.settings = state.settings;
    try {
      localStorage.setItem(KEY, JSON.stringify({
        hospitals: state.hospitals, profiles: state.profiles, activeId: state.activeId, store: state.store
      }));
    } catch (e) { MK.toast("مش قادر أحفظ على الجهاز"); }
    try { MK.autoBackup(); } catch (e) { }
    try { if (MK.syncReminders) MK.syncReminders(); } catch (e) { }
  };

  MK.switchProfile = function (id) {
    if (!state.store[id]) return;
    MK.save();
    state.activeId = id;
    hydrate();
    MK.save();
    render();
  };

  /* ---------- الأقسام والنقاط ---------- */
  /* set: "std" (أمن/سلامة/سيبراني) أو "quality" (جولة جودة) */
  MK.roundSet = function () {
    var t = state.current && state.current.type;
    if (t === "quality" || t === "ic") return t;
    return "std";
  };
  MK.allDepts = function (set) {
    var q = set === "quality";
    var ic = set === "ic";
    var custom = (q || ic) ? [] : (state.customDepts || []).map(function (d) {
      return { id: d.id, name: d.name, icon: d.icon || "list", custom: true, points: [] };
    });
    var base = (q ? QUALITY_DEPARTMENTS : ic ? IC_DEPARTMENTS : DEPARTMENTS).map(function (d) {
      return { id: d.id, name: d.name, icon: d.icon, points: d.points.slice() };
    });
    var depts = base.concat(custom);
    (state.customPoints || []).forEach(function (p) {
      if (q || ic || !!p.q) return;
      var d = depts.filter(function (x) { return x.id === p.dept; })[0];
      if (d) d.points = d.points.concat([{ id: p.id, t: p.t, type: p.type, high: !!p.high, custom: true }]);
    });
    return depts;
  };
  MK.visibleDepts = function (set) {
    var hidD = state.settings.hiddenDepts || [];
    var hidP = state.settings.hiddenPoints || [];
    var pre = set === "quality" ? "q:" : set === "ic" ? "ic:" : "";
    return MK.allDepts(set).map(function (d) {
      return {
        id: d.id, name: d.name, icon: d.icon, custom: !!d.custom,
        points: d.points.filter(function (p) { return hidP.indexOf(p.id) < 0; })
      };
    }).filter(function (d) { return hidD.indexOf(pre + d.id) < 0 && d.points.length > 0; });
  };
  MK.allPoints = function (set) {
    var out = [];
    MK.visibleDepts(set).forEach(function (d) {
      d.points.forEach(function (p) {
        out.push({
          id: p.id,
          code: "MKAI-" + p.id.toUpperCase(),
          t: p.t, type: p.type, high: !!p.high, g: p.g || "",
          dept: d.name, deptId: d.id, builtin: !p.custom
        });
      });
    });
    return out;
  };
  /* بند جهار (GAHAR) لكل نقطة: الافتراضي من البيانات، وأي تعديل بيتحفظ في الإعدادات */
  MK.clauseOf = function (p) {
    if (!p) return "";
    var ov = (state.settings.clauses || {})[p.id];
    if (ov !== undefined && ov !== null) return String(ov).trim();
    return p.g || "";
  };
  MK.setClause = function (pointId, clause) {
    var s2 = state.settings;
    if (!s2.clauses) s2.clauses = {};
    var v = String(clause || "").trim();
    if (v) s2.clauses[pointId] = v; else delete s2.clauses[pointId];
    MK.save();
  };
  MK.pointByCode = function (code) {
    var c = String(code || "").trim().toUpperCase().replace(/\s+/g, "");
    if (c.indexOf("MKAI-") === 0) c = c.slice(5);
    var sets = [MK.allPoints("std"), MK.allPoints("quality"), MK.allPoints("ic")];
    for (var s2 = 0; s2 < sets.length; s2++) {
      var all = sets[s2];
      for (var i = 0; i < all.length; i++) {
        if (all[i].id.toUpperCase() === c) return all[i];
      }
    }
    return null;
  };

  /* ---------- تنقل ---------- */
  var app = document.getElementById("app");
  var headerTitle = document.getElementById("hTitle");
  var headerSub = document.getElementById("hSub");
  var backBtn = document.getElementById("backBtn");
  var navBar = document.getElementById("navBar");

  var ROUTES = {
    home: { title: "تأمين المنشآت الطبية", nav: "home" },
    round: { title: "الجولة", nav: "round", back: "home" },
    roundDept: { title: "نقاط القسم", back: "round" },
    history: { title: "سجل الجولات", back: "round" },
    capas: { title: "الإجراءات التصحيحية", back: "home" },
    incidents: { title: "الحوادث والملاحظات", nav: "incidents" },
    incidentNew: { title: "حادث جديد", back: "incidents" },
    actions: { title: "إجراءات سريعة", nav: "actions" },
    action: { title: "إجراء", back: "actions" },
    summary: { title: "ملخص الموضوع", back: "home" },
    analytics: { title: "تحليل الحوادث", back: "home" },
    settings: { title: "إعدادات", back: "home" },
    deck: { title: "العرض الأصلي", back: "settings" },
    multi: { title: "التشغيل في أكتر من مستشفى", back: "settings" },
    login: { title: "تسجيل الدخول", back: "multi" },
    training: { title: "التعليم والتدريب", nav: "training" },
    eduLessons: { title: "مكتبة الدروس", back: "training" },
    eduLesson: { title: "درس", back: "eduLessons" },
    eduStaff: { title: "فريق التدريب", back: "training" },
    eduSession: { title: "جلسة تدريب", back: "training" },
    eduRecords: { title: "سجلات الفريق", back: "training" },
    eduRecord: { title: "سجل فرد", back: "eduRecords" },
    eduComp: { title: "تقييم الكفاءات", back: "training" },
    eduOrient: { title: "توجيه الموظف الجديد", back: "training" },
    eduPlan: { title: "الخطة السنوية", back: "training" },
    eduReport: { title: "تقارير الاعتماد", back: "training" }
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
    try { MK.stopScan(); } catch (e) { }   // never leave the camera open after leaving a screen
    var r = parse();
    var meta = ROUTES[r.name] || ROUTES.home;
    headerTitle.textContent = meta.title === "تأمين المنشآت الطبية" ? (window.BRAND ? BRAND.name : "The Shield Ai") : meta.title;
    if (headerSub) {
      var pr = MK.activeProfile(), hp = MK.activeHospital();
      // سطر واحد قصير: اسم المستشفى لو موجود، وإلا اسم البروفايل — الاسم الكامل في التلميح
      var subFull = [hp && hp.name, pr && pr.name].filter(Boolean).join(" · ");
      var subTxt = (hp && hp.name) ? hp.name : ((pr && pr.name) || "الدرع");
      headerSub.textContent = subTxt;
      headerSub.title = subFull || subTxt;
    }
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
    var ft = document.createElement("div");
    ft.className = "app-footer";
    ft.setAttribute("dir", "ltr");
    ft.textContent = "© 2027 " + (window.BRAND ? BRAND.by : "Mo Khalefa Ai");
    app.appendChild(ft);
    if (MK.refreshProfileBtn) MK.refreshProfileBtn();
    updateBanners();
  }
  MK.render = render;

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", function () {
    render();
    startDueWatcher();
    if (MK.refreshProfileBtn) MK.refreshProfileBtn();
    var sp = document.getElementById("splash");
    setTimeout(function () {
      if (sp) {
        sp.classList.add("hide");
        setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 400);
      }
      try { MK.autoBackup(); } catch (e) { }
      try { if (MK.syncReminders) MK.syncReminders(); } catch (e) { }
      try { MK.loadApkUrl(); } catch (e) { }
      onboarding();
    }, 3000);
  });

  function onboarding() {
    var p = MK.activeProfile();
    var h = MK.activeHospital();
    if (p.name || h.name) return;
    var body = MK.sheet("أهلًا بيك",
      '<p class="muted">اكتب اسمك على الأقل عشان التطبيق يبقى على مقاسك. الباقي اختياري، وتقدر تعدّله في أي وقت من الإعدادات.</p>' +
      '<label class="lbl" for="obH">اسم المستشفى</label>' +
      '<input id="obH" class="input" placeholder="مثال: مستشفى ...">' +
      '<label class="lbl" for="obN">اسمك</label>' +
      '<input id="obN" class="input" placeholder="اسمك أو اسمك المختصر">' +
      '<p class="field-err" id="obNErr" hidden>اكتب اسمك الأول عشان تكمل.</p>' +
      '<label class="lbl" for="obD">الدور / القسم</label>' +
      '<input id="obD" class="input" placeholder="مثال: أمن — وردية ليلية">' +
      '<button class="btn btn-primary btn-block" id="obSave" type="button">ابدأ</button>', { locked: true });
    var inN = body.querySelector("#obN"), errN = body.querySelector("#obNErr");
    function clearErr() { errN.hidden = true; inN.classList.remove("bad"); }
    inN.addEventListener("input", clearErr);
    body.querySelector("#obSave").onclick = function () {
      var nm = inN.value.trim();
      if (!nm) {
        errN.hidden = false;
        inN.classList.add("bad");
        inN.focus();
        return;
      }
      h.name = body.querySelector("#obH").value.trim();
      p.name = nm;
      p.role = body.querySelector("#obD").value.trim();
      MK.save(); MK.closeSheet(); render();
    };
  }

  /* ---------- بروفايلات ---------- */
  function profileSheet() {
    var list = state.profiles.map(function (p) {
      var h = state.hospitals.filter(function (x) { return x.id === p.hospitalId; })[0] || {};
      var on = p.id === state.activeId;
      return '<button class="dept-row' + (on ? " full" : "") + '" type="button" data-prof="' + p.id + '">' +
        '<span class="avatar">' + MK.esc((p.name || "؟").slice(0, 1)) + "</span>" +
        '<span class="dept-txt"><b>' + MK.esc(p.name || "بروفايل بدون اسم") + "</b><small>" +
        MK.esc(p.role || "بدون دور") + (h.name ? " · " + MK.esc(h.name) : "") + "</small></span>" +
        (on ? '<span class="mini-tag t-safety">الحالي</span>' : '<span class="big-arrow">›</span>') + "</button>";
    }).join("");
    var body = MK.sheet("البروفايلات", list +
      '<button class="btn btn-primary btn-block" id="newProf" type="button">' + MK.ico("plus") + " بروفايل جديد</button>" +
      '<p class="tiny-note">كل بروفايل ليه جولاته وحوادثه وتقاريره لوحده. البيانات كلها على الجهاز.</p>');
    body.querySelectorAll("[data-prof]").forEach(function (b) {
      b.onclick = function () {
        MK.closeSheet();
        if (b.dataset.prof !== state.activeId) { MK.switchProfile(b.dataset.prof); MK.toast("اتبدّل البروفايل"); }
      };
    });
    body.querySelector("#newProf").onclick = function () {
      var b2 = MK.sheet("بروفايل جديد",
        '<label class="lbl" for="npName">الاسم</label><input id="npName" class="input" placeholder="اسمك">' +
        '<label class="lbl" for="npRole">الدور / القسم</label><input id="npRole" class="input" placeholder="مثال: تمريض — عناية">' +
        '<label class="lbl" for="npHosp">المستشفى</label><select id="npHosp" class="input">' +
        state.hospitals.map(function (h) { return '<option value="' + h.id + '">' + MK.esc(h.name || "منشأة بدون اسم") + "</option>"; }).join("") +
        "</select>" +
        '<button class="btn btn-primary btn-block" id="npSave" type="button">أضف البروفايل</button>');
      b2.querySelector("#npSave").onclick = function () {
        var name = b2.querySelector("#npName").value.trim();
        if (!name) { MK.toast("اكتب الاسم"); return; }
        var id = uid("p");
        state.profiles.push({ id: id, name: name, role: b2.querySelector("#npRole").value.trim(), hospitalId: b2.querySelector("#npHosp").value });
        state.store[id] = blankStore();
        MK.save();
        MK.closeSheet();
        MK.switchProfile(id);
        MK.toast("اتضاف البروفايل");
      };
    };
  }
  MK.profileSheet = profileSheet;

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

  /* ---------- الوضع الليلي ---------- */
  MK.toggleTheme = function () {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "dark");
    try { localStorage.setItem("mkai.theme", dark ? "light" : "dark"); } catch (e) {}
    var b = document.getElementById("themeToggle");
    if (b) b.setAttribute("aria-label", dark ? "الوضع الليلي" : "الوضع النهاري");
  };
  var tt = document.getElementById("themeToggle");
  if (tt) tt.onclick = MK.toggleTheme;

  /* ---------- زر البروفايل ---------- */
  var pb = document.getElementById("profileBtn");
  MK.refreshProfileBtn = function () {
    if (!pb) return;
    var p = MK.activeProfile();
    pb.textContent = (p && p.name ? p.name : "؟").slice(0, 1);
  };
  if (pb) pb.onclick = function () { if (MK.profileSheet) MK.profileSheet(); };

  /* ---------- شيت / مودال ---------- */
  var sheetWrap = document.getElementById("sheetWrap");
  MK.sheet = function (title, html, opts) {
    var locked = !!(opts && opts.locked);
    sheetWrap.innerHTML = '<div class="sheet-bg"></div><div class="sheet" role="dialog" aria-modal="true">' +
      '<div class="sheet-head"><h3>' + MK.esc(title) + '</h3>' +
      (locked ? "" : '<button class="icon-btn" id="sheetClose" type="button" aria-label="إغلاق">✕</button>') + '</div>' +
      '<div class="sheet-body">' + html + "</div></div>";
    sheetWrap.classList.add("open");
    document.body.classList.add("no-scroll");
    if (!locked) {
      sheetWrap.querySelector("#sheetClose").onclick = MK.closeSheet;
      sheetWrap.querySelector(".sheet-bg").onclick = MK.closeSheet;
    }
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
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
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

  /* ---------- رابط الـAPK ---------- */
  function loadApkUrl() {
    try {
      fetch("apk.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
        if (!d || !d.file) return;
        var a = document.getElementById("apkBtn");
        if (a) a.setAttribute("href", d.file);
      }).catch(function () { });
    } catch (e) { }
  }
  MK.loadApkUrl = loadApkUrl;

  /* ---------- PDF ---------- */
  MK.savePdf = function (title, text) {
    if (window.AndroidBridge && AndroidBridge.exportPdf) {
      try { AndroidBridge.exportPdf(title || "تقرير", text || ""); return; } catch (e) { }
    }
    var w = null;
    try { w = window.open("", "_blank"); } catch (e) { w = null; }
    if (!w) { MK.toast("المتصفح منع نافذة الطباعة — استخدم «انسخ النص»"); return; }
    function esc2(x) { return String(x).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
    try {
      w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>' + esc2(title) +
        '</title><style>body{font-family:Cairo,system-ui,sans-serif;padding:24px;line-height:1.9;white-space:pre-wrap;font-size:14px}' +
        'h1{font-size:18px;margin:0 0 14px;border-bottom:2px solid #c9a227;padding-bottom:8px}</style></head><body><h1>' +
        esc2(title) + '</h1>' + esc2(text) + '</body></html>');
      w.document.close();
      setTimeout(function () { try { w.focus(); w.print(); } catch (e) { } }, 400);
    } catch (e) {
      MK.toast("مش قادر أجهّز الطباعة — استخدم «انسخ النص»");
    }
  };

  /* ---------- نسخة احتياطية ---------- */
  var BK = "mkai.backup.";
  function backupJson() {
    return JSON.stringify({
      app: "ta2min", version: 2, exportedAt: new Date().toISOString(),
      hospitals: state.hospitals, profiles: state.profiles, activeId: state.activeId, store: state.store
    });
  }
  var lastBackupAt = 0;
  MK.autoBackup = function (force) {
    var now = Date.now();
    if (!force && now - lastBackupAt < 3600000) return;
    lastBackupAt = now;
    try {
      var day = new Date().toISOString().slice(0, 10);
      localStorage.setItem(BK + day, backupJson());
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(BK) === 0) keys.push(k);
      }
      keys.sort();
      while (keys.length > 7) { localStorage.removeItem(keys.shift()); }
    } catch (e) { }
  };
  MK.backupList = function () {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(BK) === 0) {
          var v = localStorage.getItem(k) || "";
          out.push({ key: k, day: k.slice(BK.length), kb: Math.max(1, Math.round(v.length / 1024)) });
        }
      }
    } catch (e) { }
    out.sort(function (a, b) { return a.day < b.day ? 1 : -1; });
    return out;
  };
  MK.restoreBackup = function (key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) { MK.toast("النسخة مش موجودة"); return; }
      var d = JSON.parse(raw);
      if (!d || !Array.isArray(d.hospitals) || !Array.isArray(d.profiles) || !d.store) throw new Error("bad");
      if (!confirm("هيتم استرجاع نسخة " + key.slice(BK.length) + " واستبدال البيانات الحالية. متأكد؟")) return;
      localStorage.setItem("mkai.app.v2", JSON.stringify({
        hospitals: d.hospitals, profiles: d.profiles, activeId: d.activeId, store: d.store
      }));
      location.reload();
    } catch (e) { MK.toast("النسخة مش صالحة"); }
  };
  MK.shareBackup = function () {
    var json = backupJson();
    var name = "the-shield-ai-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    if (window.AndroidBridge && AndroidBridge.shareFile) {
      try { AndroidBridge.shareFile(name, json, "application/json"); return; } catch (e) { }
    }
    MK.download(name, json);
    MK.toast("اتنزّلت نسخة");
  };

  /* ---------- تنبيهات النظام ---------- */
  function nextOccurrence(hhmm) {
    var p = String(hhmm).split(":");
    var d = new Date();
    d.setHours(+p[0] || 0, +p[1] || 0, 0, 0);
    if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
    return d.getTime();
  }
  function syncReminders() {
    if (!window.AndroidBridge || !AndroidBridge.scheduleReminders) return;
    try {
      var s = state.settings, list = [];
      if (s && s.notify) {
        (s.times || []).forEach(function (t) {
          list.push({ at: nextOccurrence(t), title: "جولة مستحقة", body: "موعد الجولة الساعة " + t, route: "round" });
        });
        (s.checks || []).forEach(function (c) {
          if (!c.lastAt) return;
          var due = new Date(c.lastAt).getTime() + (c.days || 30) * 86400000;
          if (due <= Date.now()) return;
          list.push({ at: due + 9 * 3600000, title: "فحص دوري مستحق", body: c.name + " — كل " + MK.ar(c.days) + " يوم", route: "settings" });
        });
      }
      list.sort(function (a, b) { return a.at - b.at; });
      AndroidBridge.scheduleReminders(JSON.stringify(list.slice(0, 12)));
    } catch (e) { }
  }
  MK.syncReminders = syncReminders;
  MK.onNotifyPermission = function (ok) {
    state.settings.notify = !!ok;
    MK.save();
    render();
    MK.toast(ok ? "الإشعارات اتفعّلت — هنبّهك في مواعيد الجولات والفحص" : "الإشعارات مرفوضة — تقدر تفعّلها من إعدادات الموبايل");
  };

  /* ---------- الرئيسية ---------- */
  function countUp(el, to) {
    var start = performance.now(), dur = 750;
    function tick(t) {
      var p = Math.min(1, (t - start) / dur);
      el.textContent = MK.ar(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function statCard(id, label, value) {
    return '<div class="stat-card"><span>' + label + "</span>" +
      '<b id="' + id + '" data-to="' + value + '">٠</b></div>';
  }

  MK.views.home = function (root) {
    var today = new Date().toISOString().slice(0, 10);
    var roundsToday = state.rounds.filter(function (r) { return (r.endedAt || "").slice(0, 10) === today; });
    var pointsToday = roundsToday.reduce(function (a, r) { return a + (r.passed || []).length; }, 0);
    var weekAgo = Date.now() - 7 * 86400000;
    var incWeek = state.incidents.filter(function (i) { return new Date(i.at).getTime() >= weekAgo; });
    var byDept = {};
    state.incidents.forEach(function (i) { if (i.dept) byDept[i.dept] = (byDept[i.dept] || 0) + 1; });
    var topDept = null;
    Object.keys(byDept).forEach(function (k) { if (!topDept || byDept[k] > byDept[topDept]) topDept = k; });
    var topName = "—";
    if (topDept) {
      var dd = MK.allDepts().filter(function (x) { return x.id === topDept; })[0];
      topName = dd ? dd.name : "—";
    }
    var prof = MK.activeProfile();
    var hosp = MK.activeHospital();
    var hello = prof.name ? "أهلًا " + prof.name : "أهلًا بيك";

    root.innerHTML =
      '<section class="home">' +
      '<div class="brand-hero">' +
      '<div><p class="hello">' + MK.esc(hello) + "</p>" +
      "<h1>تأمين المنشآت الطبية</h1>" +
      '<p class="brand-sub">' + (hosp.name ? MK.esc(hosp.name) : "Mo Khalefa Ai") + (prof.role ? " · " + MK.esc(prof.role) : "") + "</p></div>" +
      "</div>" +
      '<div id="dueSlot"></div>' +
      '<div class="type-chips">' +
      Object.keys(ROUND_TYPES).map(function (k) {
        var n = roundsToday.filter(function (r) { return MK.roundType(r).key === k; }).length;
        return '<span class="mini-tag t-' + k + '">' + ROUND_TYPES[k].label + " " + MK.ar(n) + "</span>";
      }).join("") +
      "</div>" +
      '<div class="dash">' +
      statCard("st1", "جولات النهاردة", roundsToday.length) +
      statCard("st2", "نقاط اتعدّت النهاردة", pointsToday) +
      statCard("st3", "حوادث آخر ٧ أيام", incWeek.length) +
      '<div class="stat-card wide"><span>أعلى قسم في الحوادث</span><b class="txt">' + MK.esc(topName) + "</b></div>" +
      "</div>" +
      '<button class="btn btn-primary btn-block btn-xl" type="button" data-go="round">' + MK.ico("qr") + " ابدأ جولة</button>" +
      '<div class="big-grid two">' +
      bigBtn("incidents", "alert", "تسجيل حادث", "حادث أو ملاحظة خطر وبلاغ جاهز.") +
      bigBtn("actions", "shield", "إجراءات سريعة", "أول دقيقة مع كل نوع خطر.") +
      bigBtn("training", "book", "التعليم والتدريب", "دروس وجلسات وكفاءات وسجلات الفريق.") +
      bigBtn("settings", "gear", "الإعدادات", "المواعيد والأقسام والنقاط.") +
      "</div>" +
      '<div class="quick-links">' +
      '<a href="#/summary">ملخص الموضوع</a><a href="#/analytics">تحليل الحوادث</a><a href="#/history">سجل الجولات</a>' +
      "</div>" +
      (!window.AndroidBridge
        ? '<a class="btn btn-ghost2 btn-block" id="apkBtn" href="download/TheShieldAi.apk" download="TheShieldAi.apk" rel="noopener">' + MK.ico("download") + " تحميل نسخة الأندرويد (APK)</a>"
        : "") +
      '<p class="tiny-note">' + MK.esc(DISCLAIMER) + "</p>" +
      "</section>";

    root.querySelectorAll("[data-go]").forEach(function (b) {
      b.onclick = function () { MK.go(b.dataset.go); };
    });
    root.querySelectorAll(".stat-card b[data-to]").forEach(function (el) {
      countUp(el, parseInt(el.dataset.to, 10) || 0);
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
    var set = MK.roundSet();
    var depts = MK.visibleDepts(set);
    var all = MK.allPoints(set);
    var total = all.length;
    var done = cur ? all.filter(function (p) { return cur.checks[p.code]; }).length : 0;
    var pct = total ? Math.round((done / total) * 100) : 0;

    if (!depts.length) {
      root.innerHTML = '<section class="pad"><div class="card"><p>كل الأقسام مخفية. افتح الإعدادات ورجّع اللي موجود في مستشفاك.</p>' +
        '<button class="btn btn-primary btn-block" data-go="settings" type="button">افتح الإعدادات</button></div></section>';
      root.querySelector("[data-go]").onclick = function () { MK.go("settings"); };
      return;
    }

    var rows = depts.map(function (d) {
      var n = d.points.length;
      var c = cur ? d.points.filter(function (p) { return cur.checks["MKAI-" + p.id.toUpperCase()]; }).length : 0;
      var full = n && c === n;
      var highLeft = cur ? d.points.filter(function (p) { return p.high && !cur.checks["MKAI-" + p.id.toUpperCase()]; }).length : d.points.filter(function (p) { return p.high; }).length;
      return '<button class="dept-row' + (full ? " full" : "") + '" type="button" data-dept="' + d.id + '">' +
        '<span class="dept-ico">' + MK.ico(d.icon) + "</span>" +
        '<span class="dept-txt"><b>' + MK.esc(d.name) + "</b><small>" + MK.ar(n) + " نقطة" +
        (highLeft ? ' · <span class="hi-dot"></span>' + MK.ar(highLeft) + " خطورة عالية" : "") +
        (d.custom ? " · مضافة منك" : "") + "</small></span>" +
        '<span class="dept-prog' + (full ? " full" : "") + '">' + MK.ar(c) + " من " + MK.ar(n) + "</span>" +
        '<span class="big-arrow">›</span></button>';
    }).join("");

    root.innerHTML = '<section class="pad">' +
      (cur
        ? '<div class="card round-head"><div class="row-between"><span class="muted"><span class="mini-tag t-' + MK.roundType(cur).key + '">' + MK.roundType(cur).meta.label + '</span>بدأت ' + MK.fmtTime(cur.startedAt) + "</span><b>" + MK.ar(done) + " / " + MK.ar(total) + '</b></div><div class="bar big"><span style="width:' + pct + '%"></span></div><div class="row-between tiny"><span>' + MK.ar(pct) + '٪</span><span>فاضل ' + MK.ar(total - done) + '</span></div></div>'
        : '<div class="card soft"><h2>ابدأ جولة جديدة</h2><p>' + MK.ar(total) + " نقطة تفتيش في " + MK.ar(depts.length) + " قسم. اختار القسم وعلّم كل نقطة بمسح كودها.</p></div>") +
      '<div class="dept-list">' + rows + "</div>" +
      '<div class="sticky-cta">' + (cur
        ? '<button class="btn btn-primary btn-block" id="endRound" type="button">أنهِ الجولة واحفظها</button>'
        : '<button class="btn btn-primary btn-block" id="startRound" type="button">' + MK.ico("play") + " ابدأ الجولة</button>") + "</div>" +
      '<p class="tiny-note">تقدر تضيف أو تخفي أقسام ونقاط من الإعدادات.</p>' +
      "</section>";

    root.querySelectorAll("[data-dept]").forEach(function (b) {
      b.onclick = function () { MK.go("roundDept/" + b.dataset.dept); };
    });
    var st = root.querySelector("#startRound");
    if (st) st.onclick = pickRoundType;
    var en = root.querySelector("#endRound");
    if (en) en.onclick = finishRound;
  };

  function pickRoundType() {
    var rows = Object.keys(ROUND_TYPES).map(function (k) {
      var t = ROUND_TYPES[k];
      return '<button class="dept-row" type="button" data-rt="' + k + '">' +
        '<span class="dept-ico">' + MK.ico(t.icon) + "</span>" +
        '<span class="dept-txt"><b>' + t.label + "</b><small>" + t.sub + "</small></span>" +
        '<span class="big-arrow">›</span></button>';
    }).join("");
    var body = MK.sheet("نوع الجولة",
      '<p class="muted">اختار نوع الجولة الأول. الجولة بتتسجل بنوعها في السجل والتحليل.</p>' + rows);
    body.querySelectorAll("[data-rt]").forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.rt;
        state.current = { startedAt: new Date().toISOString(), checks: {}, type: k };
        MK.save(); MK.closeSheet(); render();
        MK.toast("بدأت " + ROUND_TYPES[k].label);
      };
    });
  }

  function finishRound() {
    var cur = state.current;
    if (!cur) return;
    var all = MK.allPoints(MK.roundSet());
    var done = all.filter(function (p) { return cur.checks[p.code]; }).length;
    var missed = all.filter(function (p) { return !cur.checks[p.code]; });
    var highMissed = missed.filter(function (p) { return p.high; });
    var body = MK.sheet("خلاصة الجولة",
      '<div class="sum-grid">' +
      '<div class="sum-box ok"><b>' + MK.ar(done) + "</b><span>نقطة اتعدّت</span></div>" +
      '<div class="sum-box"><b>' + MK.ar(missed.length) + "</b><span>نقطة فاضلة</span></div>" +
      '<div class="sum-box warn"><b>' + MK.ar(highMissed.length) + "</b><span>خطورة عالية فاضلة</span></div>" +
      "</div>" +
      (highMissed.length ? '<p class="subhead">أهم اللي فاضل</p><ul class="missed">' +
        highMissed.slice(0, 6).map(function (p) { return "<li>" + MK.esc(p.t) + " <small>(" + MK.esc(p.dept) + (MK.clauseOf(p) ? " · جهار " + MK.esc(MK.clauseOf(p)) : "") + ")</small></li>"; }).join("") + "</ul>" : '<p class="ok-line">' + MK.ico("check") + " كل نقاط الخطورة العالية اتعدّت</p>") +
      '<button class="btn btn-primary btn-block" id="saveRound" type="button">احفظ الجولة</button>' +
      '<button class="btn btn-text" id="cancelRound" type="button">رجوع للجولة</button>');
    body.querySelector("#cancelRound").onclick = MK.closeSheet;
    body.querySelector("#saveRound").onclick = function () {
      state.rounds.push({
        id: uid("r"),
        hospital_id: MK.activeHospital().id,
        profile_id: MK.activeProfile().id,
        created_at: cur.startedAt,
        updated_at: new Date().toISOString(),
        startedAt: cur.startedAt,
        endedAt: new Date().toISOString(),
        type: cur.type || "security",
        passed: Object.keys(cur.checks),
        missed: missed.map(function (p) { return p.code; })
      });
      state.current = null;
      try { MK.onRoundSaved && MK.onRoundSaved(state.rounds[state.rounds.length - 1]); } catch (e) { }
      MK.save();
      MK.closeSheet();
      var made = (state.rounds[state.rounds.length - 1] && state.rounds[state.rounds.length - 1].missed || []).length;
      MK.toast("اتحفظت الجولة — " + MK.ar(done) + " نقطة" + (made ? " · " + MK.ar(made) + " إجراء تصحيحي" : ""));
      MK.go("history");
    };
  }

  MK.views.roundDept = function (root, id) {
    var d = MK.visibleDepts(MK.roundSet()).filter(function (x) { return x.id === id; })[0];
    if (!d) { MK.go("round"); return; }
    var cur = state.current;
    var rows = d.points.map(function (p) {
      var code = "MKAI-" + p.id.toUpperCase();
      var c = cur && cur.checks[code];
      var tp = POINT_TYPES[p.type] || POINT_TYPES.safety;
      return '<button class="point ' + (c ? "ok " : "") + (p.high ? "high" : "") + '" type="button" data-code="' + code + '">' +
        '<span class="point-state">' + (c ? MK.ico("check") : '<span class="dot"></span>') + "</span>" +
        '<span class="point-txt"><b>' + MK.esc(p.t) + "</b>" +
        '<small><span class="mini-tag t-' + p.type + '">' + tp.label + "</span>" +
        (MK.clauseOf(p) ? '<span class="mini-tag t-clause">جهار ' + MK.esc(MK.clauseOf(p)) + "</span>" : "") +
        (p.high ? '<span class="mini-tag t-high">خطورة عالية</span>' : "") +
        (c ? " · اتعلّمت " + MK.fmtTime(c.at) : "") + "</small></span></button>";
    }).join("");
    var c2 = cur ? d.points.filter(function (p) { return cur.checks["MKAI-" + p.id.toUpperCase()]; }).length : 0;
    root.innerHTML = '<section class="pad">' +
      '<div class="card"><div class="row-between"><h2>' + MK.esc(d.name) + '</h2><span class="pill">' + MK.ar(c2) + " من " + MK.ar(d.points.length) + "</span></div>" +
      '<div class="bar"><span style="width:' + Math.round((c2 / d.points.length) * 100) + '%"></span></div>' +
      (cur ? "" : '<p class="warn">لسه مفيش جولة مفتوحة — اضغط «ابدأ الجولة» من شاشة الجولة الأول.</p>') + "</div>" +
      '<div class="point-group">' + rows + "</div></section>";
    root.querySelectorAll(".point").forEach(function (b) {
      b.onclick = function () {
        if (!state.current) { MK.toast("ابدأ الجولة الأول"); return; }
        openPoint(b.dataset.code);
      };
    });
  };

  /* ---------- شيت النقطة ---------- */
  function openPoint(code) {
    var p = MK.pointByCode(code);
    if (!p) { MK.toast("النقطة دي مش موجودة"); return; }
    var cur = state.current;
    var already = cur && cur.checks[p.code];
    var tp = POINT_TYPES[p.type] || POINT_TYPES.safety;
    var qrFile = "qr/" + p.id.toUpperCase() + ".svg";
    var html =
      '<div class="row-between"><span class="muted">' + MK.esc(p.dept) + "</span>" +
      '<span><span class="mini-tag t-' + p.type + '">' + tp.label + "</span>" + (p.high ? '<span class="mini-tag t-high">خطورة عالية</span>' : "") + "</span></div>" +
      '<h4 class="pt-title">' + MK.esc(p.t) + "</h4>" +
      (already ? '<p class="ok-line">' + MK.ico("check") + " اتعلّمت " + MK.fmtTime(already.at) + "</p>" : "") +
      (p.builtin
        ? '<div class="qr-box"><img src="' + qrFile + '" alt="كود النقطة ' + p.code + '" width="180" height="180" onerror="this.style.display=\'none\'">' +
          '<span class="code">' + p.code + "</span>" +
          '<span class="clause-line">' + (MK.clauseOf(p)
            ? "بند جهار: <b>" + MK.esc(MK.clauseOf(p)) + "</b>" + (window.GAHAR_AR && GAHAR_AR[MK.clauseOf(p)] ? " — " + MK.esc(GAHAR_AR[MK.clauseOf(p)]) : "") +
              '<br><small>المرجع: دليل جهار لمعايير اعتماد المستشفيات — إصدار ٢٠٢٥</small>'
            : "لسه مش مربوط ببند جهار — اربطه من الإعدادات") + "</span></div>"
        : '<div class="qr-box">' + (MK.qrSvg(p.code, 180) || "") + '<span class="code">' + p.code + "</span>" +
          '<span class="clause-line">النقطة دي مضافة منك — اطبع الكود ده والصقه على المكان.</span></div>') +
      '<button class="btn btn-primary btn-block" id="scanBtn" type="button">' + MK.ico("scan") + " امسح الكود بالكاميرا</button>" +
      '<div class="or">أو اكتب الكود</div>' +
      '<div class="code-row"><input id="codeInput" class="input" type="text" autocomplete="off" placeholder="MKAI-XX"><button class="btn btn-ghost2" id="codeOk" type="button">تأكيد</button></div>' +
      '<div id="scanSlot"></div>' +
      (already ? '<button class="btn btn-text" id="undoPoint" type="button">إلغاء تعليم النقطة</button>' : "");

    var body = MK.sheet("نقطة تفتيش", html);
    body.querySelector("#codeOk").onclick = function () { verify(body.querySelector("#codeInput").value); };
    body.querySelector("#codeInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") verify(body.querySelector("#codeInput").value);
    });
    body.querySelector("#scanBtn").onclick = function () {
      MK.askCamera(function (ok) {
        if (!ok) {
          scanFallback(body, "إذن الكاميرا مقفول للتطبيق ده. افتح الإعدادات واسمح بالكاميرا، أو اكتب الكود تحت.");
          return;
        }
        if (canScanInline()) startScan(body, function () { nativeQrScan(body); });
        else nativeQrScan(body);
      });
    };
    var undo = body.querySelector("#undoPoint");
    if (undo) undo.onclick = function () {
      delete state.current.checks[p.code];
      MK.save(); MK.closeSheet(); render(); MK.toast("اتلغى تعليم النقطة");
    };

    function verify(val) {
      var found = MK.pointByCode(val);
      if (!found) { MK.toast("الكود مش صح — راجع الكود أو امسحه بالكاميرا"); return; }
      if (found.code !== p.code) { MK.toast("ده كود نقطة تانية: " + found.dept); return; }
      markPoint(p.code);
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
  var scanToken = 0;

  /* الكاميرا جوه التطبيق متاحة؟ (WebView بعد ما barcode-polyfill يتحمّل) */
  function canScanInline() {
    return !!window.BarcodeDetector && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }

  /* نطلب إذن الكاميرا وقت الاستخدام بس، وبعدها نختار المسار */
  MK.askCamera = function (cb) {
    if (window.AndroidBridge && AndroidBridge.requestCamera) {
      MK._camCb = cb;
      try { AndroidBridge.requestCamera(); return; } catch (e) { }
    }
    cb(true);
  };
  MK.onCameraPermission = function (ok) {
    var cb = MK._camCb;
    MK._camCb = null;
    if (cb) cb(!!ok);
  };

  /* رسالة إذن مقفول + زرار يفتح إعدادات التطبيق */
  MK.permissionHelp = function (title, msg) {
    var extra = (window.AndroidBridge && AndroidBridge.openAppSettings)
      ? '<button class="btn btn-primary btn-block" id="permSet" type="button">افتح إعدادات التطبيق</button>' : "";
    var body = MK.sheet(title, '<p class="muted">' + MK.esc(msg) + "</p>" + extra +
      '<p class="tiny-note">من الإعدادات: الأذونات ← الكاميرا / المايك ← اسمح، وبعدها جرّب تاني.</p>');
    var btn = body.querySelector("#permSet");
    if (btn) btn.onclick = function () { try { AndroidBridge.openAppSettings(); } catch (e) { } };
  };

  /* بديل المسح: صورة من الجهاز + زرار الإعدادات */
  function scanFallback(body, msg) {
    var slot = body && body.querySelector ? body.querySelector("#scanSlot") : null;
    if (!slot) { MK.toast(msg); return; }
    slot.innerHTML = '<p class="warn">' + MK.esc(msg) + "</p>" +
      '<input id="qrFile" class="input" type="file" accept="image/*" capture="environment">' +
      (window.AndroidBridge && AndroidBridge.openAppSettings
        ? '<button class="btn btn-ghost2 btn-block" id="qrSettings" type="button">افتح إعدادات التطبيق</button>' : "");
    var qf = slot.querySelector("#qrFile");
    qf.onchange = function () {
      var f = qf.files && qf.files[0];
      if (!f) return;
      decodeQrImage(URL.createObjectURL(f));
    };
    var sb = slot.querySelector("#qrSettings");
    if (sb) sb.onclick = function () { try { AndroidBridge.openAppSettings(); } catch (e) { } };
  }

  /* تطبيق كاميرا الموبايل (مسار أندرويد الأصلي) */
  function nativeQrScan(body) {
    if (window.AndroidBridge && AndroidBridge.captureQrPhoto) {
      MK._scanBody = body;
      try { AndroidBridge.captureQrPhoto(); return; } catch (e) { }
    }
    scanFallback(body, "الكاميرا مش متاحة هنا — اختار صورة الكود أو اكتبه تحت.");
  }
  /* كود النقطة من صورة كاميرا (أندرويد أو المتصفح) */
  function decodeQrImage(src) {
    var img = new Image();
    img.onload = function () {
      try {
        var cv = document.createElement("canvas");
        cv.width = img.naturalWidth || img.width;
        cv.height = img.naturalHeight || img.height;
        var cx = cv.getContext("2d");
        cx.drawImage(img, 0, 0);
        var data = cx.getImageData(0, 0, cv.width, cv.height);
        var found = window.jsQR ? jsQR(data.data, data.width, data.height) : null;
        if (found && found.data) { MK._verifyCode && MK._verifyCode(found.data); }
        else {
          MK.toast("مش لاقي كود واضح في الصورة — قرّب الكاميرا من الكود وجرّب تاني");
          scanFallback(MK._scanBody, "الصورة مش واضحة. جرّب تصوّر الكود تاني من قريب، أو اكتبه تحت.");
        }
      } catch (e) {
        MK.toast("مش لاقي كود واضح في الصورة — قرّب الكاميرا من الكود وجرّب تاني");
        scanFallback(MK._scanBody, "الصورة مش واضحة. جرّب تصوّر الكود تاني من قريب، أو اكتبه تحت.");
      }
    };
    img.onerror = function () { MK.toast("مش قادر أقرأ الصورة — اكتب الكود القصير"); };
    img.src = src;
  }
  MK.onQrPhoto = function (path) {
    if (!path) {
      MK.toast("كاميرا الموبايل مافتحتش — جرّب «اختار صورة الكود» أو اكتبه تحت");
      scanFallback(MK._scanBody, "كاميرا الموبايل مافتحتش. اختار صورة الكود من الجهاز، أو اكتب الكود تحت، أو اسمح بالكاميرا من إعدادات التطبيق.");
      return;
    }
    decodeQrImage(path);
  };

  function startScan(body, onFail) {
    var slot = body.querySelector("#scanSlot");
    if (!slot) return;
    if (!canScanInline()) {
      if (onFail) { onFail(); return; }
      scanFallback(body, "المسح المباشر مش متاح في المتصفح ده. صوّر الكود بالكاميرا أو اكتبه تحت.");
      return;
    }
    var token = ++scanToken;
    slot.innerHTML = '<div class="scan"><video id="scanVideo" playsinline muted></video><p class="muted">وجّه الكاميرا على كود النقطة…</p><button class="btn btn-text" id="scanStop" type="button">إيقاف الكاميرا</button></div>';
    var video = slot.querySelector("#scanVideo");
    var detector = new BarcodeDetector({ formats: ["qr_code"] });
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }).then(function (stream) {
      // the user may have pressed stop (or left the screen) while the camera was opening
      if (token !== scanToken || !slot.isConnected) {
        stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { } });
        return;
      }
      // once the camera is open, any failure here must release it again
      try {
        scanStream = stream;
        video.srcObject = stream;
        var pl = video.play();
        if (pl && pl.catch) pl.catch(function () { });
        scanTimer = setInterval(function () {
          detector.detect(video).then(function (codes) {
            if (codes && codes.length) {
              var raw = codes[0].rawValue || "";
              MK.stopScan();
              MK._verifyCode && MK._verifyCode(raw);
            }
          }).catch(function () { });
        }, 700);
      } catch (err) {
        try { stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e2) { } }); } catch (e3) { }
        scanStream = null;
        if (token === scanToken && slot.isConnected) {
          if (onFail) onFail();
          else scanFallback(body, "مش قادر أشغّل الكاميرا — اختار صورة الكود أو اكتبه تحت.");
        }
      }
    }).catch(function (err) {
      if (token !== scanToken) return;
      var denied = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
      if (denied) {
        MK.permissionHelp("إذن الكاميرا", "التطبيق محتاج إذن الكاميرا عشان يمسح كود النقطة. من الإعدادات اسمح بالكاميرا وجرّب تاني.");
      }
      if (onFail) onFail();
      else scanFallback(body, denied
        ? "إذن الكاميرا مقفول — افتح الإعدادات واسمح بالكاميرا، أو اختار صورة الكود."
        : "مش قادر أفتح الكاميرا — اختار صورة الكود أو اكتبه تحت.");
    });
    slot.querySelector("#scanStop").onclick = function () {
      MK.stopScan();
      if (slot.isConnected) slot.innerHTML = "";
    };
  }
  MK.stopScan = function () {
    scanToken++;                       // cancels a camera that is still opening
    if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
    if (scanStream) {
      try { scanStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { }
      scanStream = null;
    }
    var v = document.getElementById("scanVideo");
    if (v) { try { v.pause(); v.srcObject = null; } catch (e) { } }
  };
  window.addEventListener("pagehide", function () { try { MK.stopScan(); } catch (e) { } });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { try { MK.stopScan(); } catch (e) { } }
  });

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
      var rt = MK.roundType(r);
      return '<details class="card round-item">' +
        '<summary><span class="mini-tag t-' + rt.key + '">' + rt.meta.label + "</span>" +
        "<b>" + MK.fmtDate(r.endedAt) + "</b>" +
        '<span class="muted">' + MK.fmtTime(r.startedAt) + " → " + MK.fmtTime(r.endedAt) + " · " + MK.fmtDur(dur) + "</span>" +
        '<span class="pill ' + (missed.length ? "warn" : "ok") + '">' + MK.ar((r.passed || []).length) + " اتعلمت · " + MK.ar(missed.length) + " فاتت</span>" +
        "</summary>" +
        '<div class="detail">' +
        (missed.length
          ? '<p class="subhead">نقاط فاتت</p><ul class="missed">' + missed.map(function (c) {
              var p = MK.pointByCode(c);
              return "<li>" + MK.esc(p ? p.t : c) + (p && MK.clauseOf(p) ? ' <small class="clause-inline">جهار ' + MK.esc(MK.clauseOf(p)) + "</small>" : "") + "</li>";
            }).join("") + "</ul>"
          : '<p class="ok-line">' + MK.ico("check") + " كل النقاط اتعلمت</p>") +
        '<button class="btn btn-text danger" type="button" data-delround="' + r.id + '">حذف الجولة</button>' +
        "</div></details>";
    }).join("");
    root.innerHTML = '<section class="pad"><div class="row-between"><h2>الجولات</h2><span class="muted">' + MK.ar(state.rounds.length) + " جولة</span></div>" + list +
      '<div class="sticky-cta"><button class="btn btn-primary btn-block" data-go="round" type="button">جولة جديدة</button></div></section>';
    root.querySelector("[data-go]").onclick = function () { MK.go("round"); };
    root.querySelectorAll("[data-delround]").forEach(function (b) {
      b.onclick = function () { MK.deleteRound(b.dataset.delround); };
    });
  };

  /* ---------- تخزين الصوت محليًا (IndexedDB) ---------- */
  var DB = null;
  function db() {
    return new Promise(function (res, rej) {
      if (DB) return res(DB);
      if (!window.indexedDB) return rej(new Error("no idb"));
      var r = indexedDB.open("mkai-audio", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("clips"); };
      r.onsuccess = function () { DB = r.result; res(DB); };
      r.onerror = function () { rej(r.error); };
    });
  }
  MK.putClip = function (id, blob) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var tx = d.transaction("clips", "readwrite");
        tx.objectStore("clips").put(blob, id);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  };
  MK.getClip = function (id) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var tx = d.transaction("clips", "readonly");
        var rq = tx.objectStore("clips").get(id);
        rq.onsuccess = function () { res(rq.result || null); };
        rq.onerror = function () { rej(rq.error); };
      });
    }).catch(function () { return null; });
  };
  MK.delClip = function (id) {
    db().then(function (d) {
      var tx = d.transaction("clips", "readwrite");
      tx.objectStore("clips").delete(id);
    }).catch(function () {});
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
        var gone = state.incidents.filter(function (i) { return i.id === b.dataset.del; })[0];
        if (gone && gone.audioId) MK.delClip(gone.audioId);
        if (gone && gone.photoId) MK.delClip(gone.photoId);
        state.incidents = state.incidents.filter(function (i) { return i.id !== b.dataset.del; });
        MK.save(); render(); MK.toast("اتحذف");
      });
    });
    root.querySelectorAll("img[data-photo]").forEach(function (img) {
      MK.getClip(img.dataset.photo).then(function (blob) {
        if (blob) img.src = URL.createObjectURL(blob);
      });
    });
    root.querySelectorAll("audio[data-audio]").forEach(function (a) {
      MK.getClip(a.dataset.audio).then(function (blob) {
        if (blob) a.src = URL.createObjectURL(blob);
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
      (i.photoId ? '<div class="photo-row"><img class="photo-thumb" data-photo="' + i.photoId + '" alt="صورة الحادث"></div>' : "") +
      (i.audioId ? '<div class="audio-row"><audio controls preload="none" data-audio="' + i.audioId + '"></audio></div>' : "") +
      '<div class="inc-actions"><button class="btn btn-ghost2" type="button" data-esc="' + i.id + '">' + MK.ico("share") + " جهّز بلاغ</button>" +
      '<button class="btn btn-text danger" type="button" data-del="' + i.id + '">حذف</button></div>' +
      "</article>";
  }

  /* ---------- أنواع الجولات ---------- */
  var ROUND_TYPES = {
    health: { label: "جولة صحية", short: "صحية", icon: "heart", sub: "مرور على النظافة والتعقيم وسلامة المريض" },
    security: { label: "جولة أمنية", short: "أمنية", icon: "shield", sub: "الأبواب والكاميرات والتحكم في الدخول" },
    safety: { label: "جولة سلامة مهنية", short: "سلامة مهنية", icon: "mask", sub: "مخاطر العمل والأجهزة والمواد والوقاية" },
    quality: { label: "جولة جودة", short: "جودة", icon: "check", sub: "سلامة المريض والتوثيق والأدوية ورضا المرضى" },
    ic: { label: "جولة مكافحة العدوى", short: "مكافحة العدوى", icon: "mask", sub: "نظافة الأيدي والتطهير والتعقيم والعزل والنفايات والترصد" }
  };
  MK.ROUND_TYPES = ROUND_TYPES;
  MK.roundType = function (r) {
    var k = (r && r.type) || "security";
    return { key: k, meta: ROUND_TYPES[k] || ROUND_TYPES.security };
  };

  /* ---------- توليد كود QR لأي نقطة (حتى المضافة من المستخدم) ---------- */
  MK.qrSvg = function (code, px) {
    try {
      if (typeof qrcode !== "function") return "";
      var q = qrcode(0, "M");
      q.addData(String(code));
      q.make();
      var n = q.getModuleCount(), d = "", r, c;
      for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (q.isDark(r, c)) d += "M" + c + "," + r + "h1v1h-1z";
      var size = px || 180;
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges">' +
        '<rect width="' + n + '" height="' + n + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
    } catch (e) { return ""; }
  };

  /* ---------- بلاغ جاهز ---------- */
  function profTag() {
    try {
      var p = MK.activeProfile();
      var n = p && p.name ? String(p.name).trim() : "";
      return n ? " — البروفايل: " + n : "";
    } catch (e) { return ""; }
  }

  MK.profTag = profTag;

  function reportText(i) {
    var t = TYPES[i.type] || TYPES.security;
    var rep = i.created || i.at;
    return "بلاغ حادث — " + t.label +
      "\nالمكان: " + (i.place || "غير محدد") +
      "\nوقت الإبلاغ: " + MK.fmtDate(rep) + " — " + MK.fmtTime(rep) +
      "\nوقت الحادث: " + MK.fmtDate(i.at) + " — " + MK.fmtTime(i.at) +
      "\nالخطورة: " + sevLabel(i.severity) +
      "\nالوصف: " + i.desc +
      "\n\nمصدر البلاغ: تطبيق «الدرع لتأمين المستشفيات»" + profTag();
  }

  function escalation(id) {
    var i = state.incidents.filter(function (x) { return x.id === id; })[0];
    if (!i) return;
    var text = reportText(i);
    var body = MK.sheet("بلاغ جاهز", '<pre class="report">' + MK.esc(text) + "</pre>" +
      '<button class="btn btn-primary btn-block" id="rShare" type="button">' + MK.ico("share") + " شارك البلاغ</button>" +
      '<button class="btn btn-ghost2 btn-block" id="rCopy" type="button">' + MK.ico("copy") + " انسخ النص</button>" +
      '<button class="btn btn-ghost2 btn-block" id="rPdf" type="button">' + MK.ico("download") + " حفظ PDF</button>" +
      '<p class="tiny-note">ابعت البلاغ لمسؤول الأمن في منشأتك بالطريقة المعتمدة عندك. التطبيق مش بيبعت لأي حد لوحده.</p>');
    var tp = TYPES[i.type] || TYPES.security;
    body.querySelector("#rPdf").onclick = function () { MK.savePdf("بلاغ حادث — " + tp.label, text); };
    body.querySelector("#rShare").onclick = function () {
      if (i.photoId && window.AndroidBridge && AndroidBridge.shareWithPhoto) {
        MK.getClip(i.photoId).then(function (blob) {
          if (!blob) { MK.share("بلاغ حادث", text); return; }
          var fr = new FileReader();
          fr.onload = function () {
            try { AndroidBridge.shareWithPhoto(text, String(fr.result)); }
            catch (e) { MK.share("بلاغ حادث", text); }
          };
          fr.onerror = function () { MK.share("بلاغ حادث", text); };
          fr.readAsDataURL(blob);
        }).catch(function () { MK.share("بلاغ حادث", text); });
      } else {
        MK.share("بلاغ حادث", text);
      }
    };
    body.querySelector("#rCopy").onclick = function () { MK.copy(text, "البلاغ اتنسخ"); };
  }

  /* ---------- حادث جديد ---------- */
  MK.views.incidentNew = function (root) {
    var now = new Date();
    var local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    var places = [];
    state.incidents.forEach(function (i) { if (i.place && places.indexOf(i.place) < 0) places.push(i.place); });
    var depts = MK.allDepts();

    root.innerHTML = '<section class="pad"><form id="incForm" class="card form">' +
      '<label class="lbl">نوع الحادث</label>' +
      '<div class="chips-row" id="typeChips">' + Object.keys(TYPES).map(function (k, idx) {
        return '<button class="chip-btn' + (idx === 0 ? " on" : "") + '" type="button" data-type="' + k + '">' + MK.ico(TYPES[k].icon) + TYPES[k].label + "</button>";
      }).join("") + "</div>" +
      '<label class="lbl" for="fDept">القسم</label>' +
      '<select id="fDept" class="input">' + depts.map(function (d) { return '<option value="' + d.id + '">' + MK.esc(d.name) + "</option>"; }).join("") + '<option value="">قسم تاني / غير محدد</option></select>' +
      '<label class="lbl" for="fPlace">المكان بالتفصيل</label>' +
      '<input id="fPlace" class="input" list="places" placeholder="مثال: مدخل الطوارئ — الدور الأرضي">' +
      '<datalist id="places">' + places.map(function (p) { return '<option value="' + MK.esc(p) + '">'; }).join("") + "</datalist>" +
      '<label class="lbl">الخطورة</label>' +
      '<div class="chips-row" id="sevChips">' + SEVERITIES.map(function (s, idx) {
        return '<button class="chip-btn' + (idx === 1 ? " on" : "") + '" type="button" data-sev="' + s.id + '">' + s.label + "</button>";
      }).join("") + "</div>" +
      '<label class="lbl" for="fDesc">الوصف</label>' +
      '<textarea id="fDesc" class="input" rows="4" placeholder="إيه اللي حصل؟ إيه اللي شوفته بالظبط؟"></textarea>' +
      '<label class="lbl">ملاحظة صوتية (اختياري)</label>' +
      '<div class="rec-row"><button class="btn btn-ghost2" id="recBtn" type="button">' + MK.ico("bell") + ' <span id="recLbl">سجّل ملاحظة صوتية</span></button>' +
      '<span class="rec-time" id="recTime"></span></div>' +
      '<div id="recPreview"></div>' +
      '<label class="lbl">صورة (اختياري)</label>' +
      '<div class="rec-row"><button class="btn btn-ghost2" id="photoBtn" type="button">' + MK.ico("camera") + ' صوّر أو اختار صورة</button>' +
      '<button class="btn btn-text danger" id="delPhoto" type="button" hidden>امسح الصورة</button></div>' +
      '<input id="fPhoto" type="file" accept="image/*" capture="environment" hidden>' +
      '<div id="photoPreview"></div>' +
      '<label class="lbl" for="fAt">وقت الحادث</label>' +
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

    /* تسجيل صوتي */
    var rec = null, chunks = [], clipBlob = null, timer = null, secs = 0;
    var recBtn = root.querySelector("#recBtn"), recLbl = root.querySelector("#recLbl"),
        recTime = root.querySelector("#recTime"), preview = root.querySelector("#recPreview");
    var nativeRec = false;
    recBtn.onclick = function () {
      if (window.AndroidBridge && AndroidBridge.startRecording) {
        if (nativeRec) { try { AndroidBridge.stopRecording(); } catch (e) { } return; }
        try { AndroidBridge.startRecording(); }
        catch (e) { MK.toast("مش قادر أفتح المايك — الحادث بيتحفظ من غير ملاحظة صوتية"); }
        return;
      }
      if (rec && rec.state === "recording") { rec.stop(); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) { MK.toast("التسجيل الصوتي مش مدعوم في المتصفح ده"); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        chunks = [];
        rec = new MediaRecorder(stream);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () {
          clearInterval(timer);
          stream.getTracks().forEach(function (t) { t.stop(); });
          clipBlob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
          recLbl.textContent = "سجّل من جديد";
          recTime.textContent = "";
          preview.innerHTML = '<audio controls src="' + URL.createObjectURL(clipBlob) + '"></audio>' +
            '<button class="btn btn-text danger" id="delRec" type="button">امسح التسجيل</button>';
          preview.querySelector("#delRec").onclick = function () {
            clipBlob = null; preview.innerHTML = ""; recLbl.textContent = "سجّل ملاحظة صوتية";
          };
        };
        rec.start();
        secs = 0;
        recLbl.textContent = "إيقاف التسجيل";
        timer = setInterval(function () {
          secs++;
          recTime.textContent = MK.ar(Math.floor(secs / 60)) + ":" + MK.ar(("0" + (secs % 60)).slice(-2));
        }, 1000);
      }).catch(function () { MK.toast("مش قادر أفتح المايك — الحادث بيتحفظ من غير ملاحظة صوتية"); });
    };

    /* تسجيل من الطبقة الأصلية (تطبيق أندرويد) */
    MK.onRecordStarted = function (ok) {
      if (!ok) {
        MK.toast("مش قادر أفتح المايك — الحادث بيتحفظ من غير ملاحظة صوتية");
        MK.permissionHelp("إذن المايك", "التطبيق محتاج إذن المايك عشان تسجّل ملاحظة صوتية. من الإعدادات اسمح بالمايك وجرّب تاني — أو كمّل الحادث من غير تسجيل.");
        return;
      }
      nativeRec = true;
      recLbl.textContent = "إيقاف التسجيل";
      secs = 0;
      recTime.textContent = "٠:٠٠";
      clearInterval(timer);
      timer = setInterval(function () {
        secs++;
        recTime.textContent = MK.ar(Math.floor(secs / 60)) + ":" + MK.ar(("0" + (secs % 60)).slice(-2));
      }, 1000);
    };
    MK.onRecordingDone = function (path, seconds) {
      nativeRec = false;
      clearInterval(timer);
      recTime.textContent = "";
      recLbl.textContent = "سجّل من جديد";
      if (!path) { MK.toast("التسجيل ماقفلش صح — جرّب تاني"); return; }
      fetch(path).then(function (r) { return r.blob(); }).then(function (b) {
        if (!b || !b.size) { MK.toast("التسجيل فاضي — جرّب تاني"); return; }
        clipBlob = b;
        preview.innerHTML = '<audio controls src="' + URL.createObjectURL(b) + '"></audio>' +
          '<button class="btn btn-text danger" id="delRec" type="button">امسح التسجيل</button>';
        preview.querySelector("#delRec").onclick = function () {
          clipBlob = null; preview.innerHTML = ""; recLbl.textContent = "سجّل ملاحظة صوتية";
        };
        MK.toast("التسجيل جاهز (" + MK.ar(seconds) + " ثانية)");
      }).catch(function () { MK.toast("مش قادر أقرأ التسجيل — الحادث بيتحفظ من غير ملاحظة صوتية"); });
    };

    /* صورة الحادث (اختيارية) */
    var photoBlob = null;
    var photoPrev = root.querySelector("#photoPreview");
    var photoInput = root.querySelector("#fPhoto");
    var delPhoto = root.querySelector("#delPhoto");
    root.querySelector("#photoBtn").onclick = function () {
      if (window.AndroidBridge && AndroidBridge.capturePhoto) {
        try { AndroidBridge.capturePhoto(); return; } catch (e) { }
      }
      photoInput.click();
    };
    MK.onPhoto = function (path) {
      if (!path) {
        MK.toast("كاميرا الموبايل مافتحتش — اختار صورة من الجهاز أو كمّل من غير صورة");
        try { photoInput.click(); } catch (e) { }
        return;
      }
      fetch(path).then(function (r) { return r.blob(); }).then(function (b) {
        if (!b || !b.size) { MK.toast("الصورة فاضية — جرّب تاني"); return; }
        setPhoto(b);
      }).catch(function () { MK.toast("مش قادر أقرأ الصورة — الحادث بيتحفظ من غيرها"); });
    };
    function setPhoto(fileOrBlob) {
      var img = new Image();
      var url = URL.createObjectURL(fileOrBlob);
      img.onload = function () {
        try {
          var max = 1280, sc = Math.min(1, max / Math.max(img.width, img.height));
          var cv = document.createElement("canvas");
          cv.width = Math.max(1, Math.round(img.width * sc));
          cv.height = Math.max(1, Math.round(img.height * sc));
          cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
          cv.toBlob(function (b) {
            URL.revokeObjectURL(url);
            if (!b) { MK.toast("مش قادر أقرأ الصورة — الحادث بيتحفظ من غيرها"); return; }
            photoBlob = b;
            photoPrev.innerHTML = '<img class="photo-thumb" src="' + URL.createObjectURL(b) + '" alt="صورة الحادث">';
            delPhoto.hidden = false;
          }, "image/jpeg", 0.82);
        } catch (err) { MK.toast("مش قادر أقرأ الصورة — الحادث بيتحفظ من غيرها"); }
      };
      img.onerror = function () { MK.toast("مش قادر أقرأ الصورة — الحادث بيتحفظ من غيرها"); };
      img.src = url;
    }
    delPhoto.onclick = function () {
      photoBlob = null;
      photoPrev.innerHTML = "";
      delPhoto.hidden = true;
      photoInput.value = "";
    };
    photoInput.onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      setPhoto(f);
    };

    root.querySelector("#incForm").onsubmit = function (e) {
      e.preventDefault();
      var desc = root.querySelector("#fDesc").value.trim();
      if (desc.length < 5) { MK.toast("اكتب وصف قصير للحادث"); return; }
      var at = root.querySelector("#fAt").value ? new Date(root.querySelector("#fAt").value).toISOString() : new Date().toISOString();
      var id = "i" + Date.now();
      var audioId = clipBlob ? "a" + Date.now() : null;
      var photoId = photoBlob ? "ph" + Date.now() : null;
      function done() {
        state.incidents.push({
          id: id, type: type, dept: root.querySelector("#fDept").value,
          hospital_id: MK.activeHospital().id, profile_id: MK.activeProfile().id,
          place: root.querySelector("#fPlace").value.trim(),
          severity: sev, desc: desc, at: at,
          created: new Date().toISOString(), audioId: audioId, photoId: photoId
        });
        MK.save();
        MK.toast("اتحفظ الحادث");
        MK.go("incidents");
      }
      var pending = [];
      var savedOnce = false;
      function save() { if (savedOnce) return; savedOnce = true; done(); }
      if (audioId) pending.push(MK.putClip(audioId, clipBlob).catch(function () { }));
      if (photoId) pending.push(MK.putClip(photoId, photoBlob).catch(function () { }));
      if (pending.length) {
        // the incident is never lost if the device refuses to store the clip
        var guard = setTimeout(save, 2500);
        Promise.all(pending).then(function () { clearTimeout(guard); save(); },
                                  function () { clearTimeout(guard); save(); });
      } else save();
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
