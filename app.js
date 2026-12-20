(function () {
  "use strict";

  var ICONS = {
    brain: '<path d="M12 5.5c1.7 0 3 1.3 3 3v7c0 1.7-1.3 3-3 3s-3-1.3-3-3v-7c0-1.7 1.3-3 3-3Z"/><path d="M9 11H7.5a2.5 2.5 0 0 0 0 5H9M15 11h1.5a2.5 2.5 0 0 1 0 5H15"/>',
    chart: '<path d="M4 19V5M4 19h16"/><path d="m8 15 3-4 3 2 4-6"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3"/>',
    shield: '<path d="M12 3.5 19 6v6c0 4-3 6.8-7 8.5-4-1.7-7-4.5-7-8.5V6l7-2.5Z"/><path d="m9.2 12 2 2 3.6-3.8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/>',
    heart: '<path d="M12 19.5s-6.5-3.9-6.5-8.4A3.6 3.6 0 0 1 12 8.6a3.6 3.6 0 0 1 6.5 2.5c0 4.5-6.5 8.4-6.5 8.4Z"/>',
    file: '<path d="M14 4H7.5A1.5 1.5 0 0 0 6 5.5v13A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V8l-4-4Z"/><path d="M14 4v4h4M9 13h6M9 16h4"/>',
    camera: '<path d="M4 9.5A2.5 2.5 0 0 1 6.5 7h1.2l1.1-1.8h6.4L16.3 7h1.2A2.5 2.5 0 0 1 20 9.5v7A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-7Z"/><circle cx="12" cy="13" r="3.2"/>',
    fire: '<path d="M12 3.5c3 3 5 5.3 5 8.2A5 5 0 0 1 7 11.7c0-1.6.7-3 2-4.4.4 1.2 1.1 1.8 1.8 1.8 1 0 1.5-.9 1.2-5.6Z"/><path d="M12 20a2.6 2.6 0 0 0 2.6-2.6c0-1.4-1.1-2.4-2.6-3.9-1.5 1.5-2.6 2.5-2.6 3.9A2.6 2.6 0 0 0 12 20Z"/>',
    bolt: '<path d="M13.5 3 6 13.5h5l-1 7.5 8-11h-5l.5-7Z"/>',
    radar: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="m12 12 5.5-4"/>',
    device: '<rect x="3.5" y="5" width="12" height="9" rx="1.6"/><path d="M7 18h5"/><rect x="16.5" y="11" width="4.5" height="8" rx="1.4"/>',
    network: '<rect x="9" y="3" width="6" height="5" rx="1.4"/><rect x="3" y="16" width="6" height="5" rx="1.4"/><rect x="15" y="16" width="6" height="5" rx="1.4"/><path d="M12 8v4M6 16v-2h12v2"/>',
    mask: '<path d="M4.5 8.5C8 7 16 7 19.5 8.5c0 6-3.2 9.5-7.5 9.5S4.5 14.5 4.5 8.5Z"/><path d="M8 11.5c1.4-.6 2.6-.6 4 0M12 11.5c1.4-.6 2.6-.6 4 0"/>',
    map: '<path d="M9 4.5 4.5 6.5v13L9 17.5l6 2 4.5-2v-13L15 6.5l-6-2Z"/><path d="M9 4.5v13M15 6.5v13"/>',
    bio: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6.5 6.5l2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2"/>',
    robot: '<rect x="4.5" y="8" width="15" height="10" rx="3"/><circle cx="9.5" cy="13" r="1.2"/><circle cx="14.5" cy="13" r="1.2"/><path d="M12 4.5V8M9 18v2M15 18v2"/>',
    exit: '<path d="M14 4.5h3.5A1.5 1.5 0 0 1 19 6v12a1.5 1.5 0 0 1-1.5 1.5H14"/><path d="m10 8-4 4 4 4M6 12h9"/>',
    building: '<path d="M4 20V6.5L12 4l8 2.5V20"/><path d="M9 20v-5h6v5M9 9h1.5M13.5 9H15M9 12h1.5M13.5 12H15"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8.2v.2"/>'
  };

  function ico(name) {
    return '<span class="card-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.info) + "</svg></span>";
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------------- sections ---------------- */
  function cardHTML(it) {
    return (
      '<article class="card">' +
      (it.n ? '<span class="step-num">' + esc(it.n) + "</span>" : "") +
      ico(it.icon) +
      "<h3>" + esc(it.t) + (it.en ? '<span class="en">' + esc(it.en) + "</span>" : "") + "</h3>" +
      "<p>" + esc(it.d) + "</p></article>"
    );
  }
  function noteHTML(txt) {
    return '<div class="note"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS.info + "</svg><span>" + esc(txt) + "</span></div>";
  }
  function panelBullets(g) {
    var out = '<div class="panel"><h3>' + esc(g.h) + "</h3>";
    if (g.lead) out += "<p>" + esc(g.lead) + "</p>";
    if (g.sub) out += '<p class="subhead">' + esc(g.sub) + "</p>";
    if (g.bullets && g.bullets.length) {
      out += '<ul class="bullets">' + g.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>";
    }
    return out + "</div>";
  }
  function panelMini(g) {
    var out = '<div class="panel"><h3>' + esc(g.h) + "</h3>";
    if (g.lead) out += "<p>" + esc(g.lead) + "</p>";
    if (g.items) {
      out += '<div class="mini">' + g.items.map(function (it) {
        return '<div class="mini-item">' + ico(it.icon) + "<div><h4>" + esc(it.t) + "</h4><p>" + esc(it.d) + "</p></div></div>";
      }).join("") + "</div>";
    }
    return out + "</div>";
  }
  function panelDuo(g) {
    var out = '<div class="panel"><h3>' + esc(g.h) + "</h3><ul class=\"duo-list\">";
    out += g.items.map(function (it) {
      return '<li><span class="arrow" aria-hidden="true">↩</span><div><h4>' + esc(it.t) + "</h4><p>" + esc(it.d) + "</p></div></li>";
    }).join("");
    return out + "</ul></div>";
  }

  function sectionHTML(s) {
    var body = "";
    if (s.layout === "cards" || s.layout === "ladder") {
      body = '<div class="' + (s.layout === "ladder" ? "ladder" : "cards") + '">' + s.items.map(cardHTML).join("") + "</div>";
    } else if (s.layout === "steps") {
      body = '<ul class="steps">' + s.items.map(function (it) {
        return '<li><span class="num">' + esc(it.n) + "</span><div><h3>" + esc(it.t) + "</h3><p>" + esc(it.d) + "</p></div></li>";
      }).join("") + "</ul>";
    } else if (s.layout === "split") {
      body = '<div class="split">' + s.groups.map(function (g, i) { return i === 0 ? panelBullets(g) : panelMini(g); }).join("") + "</div>";
    } else if (s.layout === "duo") {
      body = '<div class="duo">' + s.groups.map(panelDuo).join("") + "</div>";
    }
    if (s.note) body += noteHTML(s.note);

    return (
      '<section class="section" id="sec-' + s.id + '">' +
      '<div class="section-head"><span class="ord">' + esc(s.ord) + "</span>" +
      "<h2>" + esc(s.title) + "</h2>" +
      (s.lead ? '<p class="lead">' + esc(s.lead) + "</p>" : "") +
      "</div>" + body + "</section>"
    );
  }

  var sectionsEl = document.getElementById("sections");
  sectionsEl.innerHTML = SECTIONS.map(sectionHTML).join("");

  /* ---------------- chips nav ---------------- */
  var chips = document.getElementById("chips");
  var chipTargets = SECTIONS.map(function (s) { return { id: "sec-" + s.id, label: s.chip }; })
    .concat([{ id: "charts", label: "الرسوم" }, { id: "quiz", label: "الاختبار" }]);
  chips.innerHTML = chipTargets.map(function (c) {
    return '<button class="chip" type="button" data-target="' + c.id + '">' + esc(c.label) + "</button>";
  }).join("");
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    var el = document.getElementById(b.dataset.target);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  var chipEls = Array.prototype.slice.call(chips.querySelectorAll(".chip"));
  function setActiveChip(id) {
    chipEls.forEach(function (c) { c.classList.toggle("active", c.dataset.target === id); });
    var active = chips.querySelector(".chip.active");
    if (active) {
      var left = active.offsetLeft - chips.clientWidth / 2 + active.clientWidth / 2;
      chips.scrollTo({ left: left, behavior: "smooth" });
    }
  }
  var navSections = chipTargets.map(function (c) { return document.getElementById(c.id); }).filter(Boolean);
  if ("IntersectionObserver" in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActiveChip(en.target.id);
      });
    }, { rootMargin: "-120px 0px -65% 0px", threshold: 0 });
    navSections.forEach(function (s) { navObs.observe(s); });
  }

  /* ---------------- charts ---------------- */
  var chartGrid = document.getElementById("chartGrid");

  function lineChart(c) {
    var W = 340, H = 200, L = 22, R = 42, T = 22, B = 42;
    var plotW = W - L - R, plotH = H - T - B;
    var min = c.min, max = c.max;
    var n = c.values.length;
    var pts = c.values.map(function (v, i) {
      var x = L + (plotW * i) / (n - 1);
      var y = T + plotH - ((v - min) / (max - min)) * plotH;
      return { x: x, y: y, v: v };
    });
    var path = pts.map(function (p, i) { return (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
    var area = path + " L" + pts[n - 1].x.toFixed(1) + " " + (T + plotH) + " L" + pts[0].x.toFixed(1) + " " + (T + plotH) + " Z";

    var grid = "", ticks = [];
    for (var t = min; t <= max; t += 2) {
      var y = T + plotH - ((t - min) / (max - min)) * plotH;
      grid += '<line class="grid" x1="' + L + '" y1="' + y.toFixed(1) + '" x2="' + (W - R) + '" y2="' + y.toFixed(1) + '"/>';
      ticks.push('<text class="axis-txt" x="' + (W - R + 6) + '" y="' + (y + 3.2).toFixed(1) + '">' + t + "</text>");
    }

    var dots = pts.map(function (p, i) {
      return '<circle class="dot" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" style="transition-delay:' + (0.6 + i * 0.12) + 's"/>' +
        '<text class="val" x="' + p.x.toFixed(1) + '" y="' + (p.y - 10).toFixed(1) + '" text-anchor="middle" style="transition-delay:' + (0.7 + i * 0.12) + 's">' + p.v + "</text>";
    }).join("");

    var xlabels = c.labels.map(function (lab, i) {
      return '<text class="x-txt" x="' + pts[i].x.toFixed(1) + '" y="' + (H - 16) + '" text-anchor="middle">' + esc(lab) + "</text>";
    }).join("");

    return '<svg class="linechart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(c.title + " — " + c.values.join("، ")) + '">' +
      "<defs><linearGradient id=\"lineGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">" +
      '<stop offset="0%" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>' +
      "</linearGradient></defs>" +
      grid + ticks + '<path class="area" d="' + area + '"/>' +
      '<path class="path" d="' + path + '"/>' + dots + xlabels + "</svg>";
  }

  function barChart(c) {
    var bars = c.values.map(function (v, i) {
      return '<div class="bar-col" data-v="' + v.v + '" data-i="' + i + '">' +
        '<span class="bar-val">' + v.v + "</span>" +
        '<div class="bar" data-h="' + Math.round((v.v / c.max) * 118) + '"></div>' +
        '<span class="bar-lbl">' + esc(v.label) + '<span class="bar-en">' + esc(v.en) + "</span></span>" +
        "</div>";
    }).join("");
    return '<div class="bars">' + bars + "</div>" +
      '<div class="bars-foot"><span>٠٪</span><span>' + c.max + "٪</span></div>";
  }

  chartGrid.innerHTML = CHARTS.map(function (c) {
    return '<article class="chart-card">' +
      '<div class="chart-head"><h3>' + esc(c.title) + '</h3><span class="en">' + esc(c.en) + "</span></div>" +
      '<p class="chart-sub">' + esc(c.sub) + "</p>" +
      '<div class="chart-body">' + (c.kind === "line" ? lineChart(c) : barChart(c)) + "</div>" +
      '<p class="chart-src">المصدر: عرض «دور الذكاء الاصطناعي في تأمين المنشآت الطبية» — Occupational Injuries in Healthcare (Egypt 2021–2026), Training Charts.</p>' +
      "</article>";
  }).join("");

  chartGrid.querySelectorAll(".bar-col").forEach(function (col) {
    col.addEventListener("click", function () {
      chartGrid.querySelectorAll(".bar-col.picked").forEach(function (o) { o.classList.remove("picked"); });
      col.classList.add("picked");
    });
  });

  /* reveal animations */
  function reveal(el) {
    el.classList.add("in");
    el.querySelectorAll(".bar").forEach(function (b, i) {
      setTimeout(function () { b.style.height = b.dataset.h + "px"; }, 80 + i * 110);
    });
    var p = el.querySelector(".linechart .path");
    if (p && p.getTotalLength) {
      var len = p.getTotalLength();
      p.style.setProperty("--len", len);
    }
  }
  var chartCards = chartGrid.querySelectorAll(".chart-card");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { reveal(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.25 });
    chartCards.forEach(function (c) { obs.observe(c); });
  } else {
    chartCards.forEach(reveal);
  }

  /* ---------------- quiz ---------------- */
  var AR = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }

  var quizBody = document.getElementById("quizBody");
  var quizResult = document.getElementById("quizResult");
  var quizBar = document.getElementById("quizBar");
  var quizCount = document.getElementById("quizCount");
  var scoreRing = document.getElementById("scoreRing");
  var scoreNum = document.getElementById("scoreNum");
  var quizMsg = document.getElementById("quizMsg");
  var KEY = ["أ", "ب", "ج", "د"];

  var state = { i: 0, score: 0, answered: false, done: false };

  function renderQuestion() {
    state.answered = false;
    var q = QUIZ[state.i];
    quizBody.innerHTML =
      '<div class="q-block"><div class="q-num">السؤال ' + ar(state.i + 1) + " من " + ar(QUIZ.length) + "</div>" +
      '<p class="q-text">' + esc(q.q) + "</p>" +
      '<div class="opts">' + q.opts.map(function (o, k) {
        return '<button class="opt" type="button" data-k="' + k + '"><span class="key">' + KEY[k] + "</span><span>" + esc(o) + "</span></button>";
      }).join("") + "</div></div>" +
      '<div id="whySlot"></div>';
    quizCount.textContent = ar(state.i) + " / " + ar(QUIZ.length);
    quizBar.style.width = ((state.i / QUIZ.length) * 100) + "%";
  }

  function answer(k) {
    if (state.answered) return;
    state.answered = true;
    var q = QUIZ[state.i];
    var opts = quizBody.querySelectorAll(".opt");
    opts.forEach(function (b) {
      b.classList.add("locked");
      var kk = +b.dataset.k;
      if (kk === q.a) b.classList.add("correct");
      if (kk === k && kk !== q.a) b.classList.add("wrong");
    });
    if (k === q.a) state.score++;

    var slot = document.getElementById("whySlot");
    var last = state.i === QUIZ.length - 1;
    slot.innerHTML = '<p class="why">' + (k === q.a ? "<b>صح ✓</b> " : "<b>الإجابة الصح: " + esc(q.opts[q.a]) + ".</b> ") + esc(q.why) + "</p>" +
      '<div style="margin-top:12px"><button class="btn btn-primary" id="nextBtn" type="button" style="background:var(--brand);color:#fff">' +
      (last ? "اعرض النتيجة" : "السؤال التالي") + "</button></div>";
    quizCount.textContent = ar(state.i + 1) + " / " + ar(QUIZ.length);
    quizBar.style.width = (((state.i + 1) / QUIZ.length) * 100) + "%";
    document.getElementById("nextBtn").addEventListener("click", function () {
      if (last) return finish();
      state.i++;
      renderQuestion();
      document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function finish() {
    state.done = true;
    quizBody.innerHTML = "";
    quizResult.hidden = false;
    scoreNum.textContent = ar(state.score);
    var pct = Math.round((state.score / QUIZ.length) * 100);
    scoreRing.style.setProperty("--pct", pct);
    var msg;
    if (pct === 100) msg = "ممتاز — أجبت على كل الأسئلة صح. محاور العرض كاملة عندك.";
    else if (pct >= 70) msg = "جيد جدًا — مستواك قوي، راجع المحاور اللي غلطت فيها وارجع للاختبار.";
    else if (pct >= 40) msg = "مقبول — خد لفة على المحاور تاني، خصوصًا الرسوم البيانية، وجرب من جديد.";
    else msg = "محتاج لفة كاملة على المحاور الأول، وبعدين ارجع للاختبار.";
    quizMsg.textContent = msg;
    quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  quizBody.addEventListener("click", function (e) {
    var b = e.target.closest(".opt");
    if (b) answer(+b.dataset.k);
  });
  document.getElementById("quizRestart").addEventListener("click", function () {
    state = { i: 0, score: 0, answered: false, done: false };
    quizResult.hidden = true;
    renderQuestion();
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  renderQuestion();

  /* ---------------- theme ---------------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("mkai-theme"); } catch (err) {}
  if (saved === "dark" || (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    root.setAttribute("data-theme", "dark");
  }
  document.getElementById("themeBtn").addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark";
    if (dark) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "dark");
    try { localStorage.setItem("mkai-theme", dark ? "light" : "dark"); } catch (err) {}
  });

  /* ---------------- scroll chrome ---------------- */
  var progress = document.getElementById("scrollProgress");
  var totop = document.getElementById("totop");
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? window.scrollY / h : 0;
    progress.style.transform = "scaleX(" + p + ")";
    totop.classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  totop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
