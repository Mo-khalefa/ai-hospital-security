/* ===== شاشات: الملخص، التحليل، الإعدادات، التدريب ===== */
(function () {
  "use strict";
  var MK = window.MK;
  var state = MK.state;
  var esc = MK.esc, ar = MK.ar, ico = MK.ico;

  /* ---------------- الملخص ---------------- */
  MK.views.summary = function (root) {
    var acc = SUMMARY.map(function (s, i) {
      return '<details class="card acc"' + (i === 0 ? " open" : "") + "><summary><b>" + esc(s.t) + "</b></summary>" +
        '<ul class="bullets">' + s.b.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul></details>";
    }).join("");

    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>ملخص العرض</h2><p>' + ar(SUMMARY.length) + " محاور مختصرة من العرض، ومعاها الرسوم التلاتة بأرقامها.</p></div>" +
      acc +
      '<h2 class="sec-title">الرسوم البيانية</h2>' +
      '<div class="chart-grid" id="chartGrid"></div>' +
      '<p class="tiny-note">المصدر: عرض «دور الذكاء الاصطناعي في تأمين المنشآت الطبية» — Occupational Injuries in Healthcare (Egypt 2021–2026), Training Charts.</p>' +
      "</section>";

    var grid = root.querySelector("#chartGrid");
    grid.innerHTML = CHARTS.map(function (c) {
      return '<article class="chart-card">' +
        '<div class="chart-head"><h3>' + esc(c.title) + '</h3><span class="en">' + esc(c.en) + "</span></div>" +
        '<p class="chart-sub">' + esc(c.sub) + "</p>" +
        '<div class="chart-body">' + (c.kind === "line" ? lineChart(c) : barChart(c)) + "</div>" +
        "</article>";
    }).join("");
    revealCharts(grid);
  };

  function lineChart(c) {
    var W = 340, H = 200, L = 22, R = 42, T = 22, B = 42;
    var plotW = W - L - R, plotH = H - T - B;
    var n = c.values.length;
    var pts = c.values.map(function (v, i) {
      return { x: L + (plotW * i) / (n - 1), y: T + plotH - ((v - c.min) / (c.max - c.min)) * plotH, v: v };
    });
    var path = pts.map(function (p, i) { return (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
    var area = path + " L" + pts[n - 1].x.toFixed(1) + " " + (T + plotH) + " L" + pts[0].x.toFixed(1) + " " + (T + plotH) + " Z";
    var grid = "", ticks = "";
    for (var t = c.min; t <= c.max; t += 2) {
      var y = T + plotH - ((t - c.min) / (c.max - c.min)) * plotH;
      grid += '<line class="grid" x1="' + L + '" y1="' + y.toFixed(1) + '" x2="' + (W - R) + '" y2="' + y.toFixed(1) + '"/>';
      ticks += '<text class="axis-txt" x="' + (W - R + 6) + '" y="' + (y + 3.2).toFixed(1) + '">' + t + "</text>";
    }
    var dots = pts.map(function (p, i) {
      return '<circle class="dot" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" style="transition-delay:' + (0.5 + i * 0.1) + 's"/>' +
        '<text class="val" x="' + p.x.toFixed(1) + '" y="' + (p.y - 10).toFixed(1) + '" text-anchor="middle" style="transition-delay:' + (0.6 + i * 0.1) + 's">' + p.v + "</text>";
    }).join("");
    var xl = c.labels.map(function (lab, i) {
      return '<text class="x-txt" x="' + pts[i].x.toFixed(1) + '" y="' + (H - 16) + '" text-anchor="middle">' + esc(lab) + "</text>";
    }).join("");
    return '<svg class="linechart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(c.title + ": " + c.values.join("، ")) + '">' +
      '<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".3"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>' +
      grid + ticks + '<path class="area" d="' + area + '"/><path class="path" d="' + path + '"/>' + dots + xl + "</svg>";
  }

  function barChart(c) {
    var bars = c.values.map(function (v) {
      return '<div class="bar-col">' +
        '<span class="bar-val">' + v.v + "</span>" +
        '<div class="bar" data-h="' + Math.round((v.v / c.max) * 112) + '"></div>' +
        '<span class="bar-lbl">' + esc(v.label) + '<span class="bar-en">' + esc(v.en) + "</span></span></div>";
    }).join("");
    return '<div class="bars">' + bars + "</div>";
  }

  function revealCharts(grid) {
    grid.querySelectorAll(".chart-card").forEach(function (card) {
      function go() {
        card.classList.add("in");
        card.querySelectorAll(".bar").forEach(function (b, i) {
          setTimeout(function () { b.style.height = b.dataset.h + "px"; }, 60 + i * 90);
        });
        var p = card.querySelector(".linechart .path");
        if (p && p.getTotalLength) p.style.setProperty("--len", p.getTotalLength());
      }
      if ("IntersectionObserver" in window) {
        var o = new IntersectionObserver(function (en) {
          en.forEach(function (e) { if (e.isIntersecting) { go(); o.disconnect(); } });
        }, { threshold: 0.2 });
        o.observe(card);
      } else go();
    });
  }

  /* ---------------- تحليل الحوادث ---------------- */
  function countBy(arr, fn) {
    var m = {};
    arr.forEach(function (x) { var k = fn(x); if (!k) return; m[k] = (m[k] || 0) + 1; });
    return m;
  }
  function topOf(m) {
    var best = null;
    Object.keys(m).forEach(function (k) { if (!best || m[k] > m[best]) best = k; });
    return best ? { key: best, n: m[best] } : null;
  }
  function hourWindow(incidents) {
    if (!incidents.length) return null;
    var buckets = {};
    incidents.forEach(function (i) {
      var h = new Date(i.at).getHours();
      var b = Math.floor(h / 3) * 3;
      buckets[b] = (buckets[b] || 0) + 1;
    });
    var best = null;
    Object.keys(buckets).forEach(function (k) { if (!best || buckets[k] > buckets[best]) best = k; });
    var from = +best, to = (from + 3) % 24;
    function lbl(h) {
      var d = new Date(2020, 0, 1, h);
      return MK.fmtTime(d.toISOString());
    }
    return { text: lbl(from) + " — " + lbl(to), n: buckets[best] };
  }

  function weeklyText() {
    var since = Date.now() - 7 * 86400000;
    var inc = state.incidents.filter(function (i) { return new Date(i.at).getTime() >= since; });
    var rounds = state.rounds.filter(function (r) { return new Date(r.endedAt).getTime() >= since; });
    var byType = countBy(inc, function (i) { return (TYPES[i.type] || {}).label; });
    var places = countBy(inc, function (i) { return i.place; });
    var tp = topOf(places);
    var hw = hourWindow(inc);
    var lines = [];
    lines.push("تقرير أسبوعي — " + MK.fmtDate(new Date().toISOString()));
    lines.push("الجولات: " + ar(rounds.length) + " جولة");
    var missedTotal = rounds.reduce(function (s, r) { return s + ((r.missed || []).length); }, 0);
    lines.push("نقاط فاتت في الجولات: " + ar(missedTotal));
    lines.push("الحوادث: " + ar(inc.length));
    if (inc.length) {
      lines.push("حسب النوع: " + Object.keys(byType).map(function (k) { return k + " " + ar(byType[k]); }).join(" — "));
      if (tp) lines.push("أكثر مكان: " + tp.key + " (" + ar(tp.n) + ")");
      if (hw) lines.push("أكثر وقت: " + hw.text + " (" + ar(hw.n) + ")");
      lines.push("");
      inc.slice().sort(function (a, b) { return new Date(a.at) - new Date(b.at); }).forEach(function (i, k) {
        lines.push(ar(k + 1) + ") " + (TYPES[i.type] || {}).label + " — " + (i.place || "بدون مكان") + " — " + MK.fmtDT(i.at) + " — خطورة " + (SEVERITIES.filter(function (s) { return s.id === i.severity; })[0] || {}).label);
        lines.push("   " + i.desc);
      });
    }
    lines.push("");
    lines.push("المصدر: تطبيق «تأمين المنشآت الطبية» — Mo Khalefa Ai");
    return lines.join("\n");
  }

  MK.views.analytics = function (root) {
    var inc = state.incidents;
    var byType = countBy(inc, function (i) { return i.type; });
    var tp = topOf(countBy(inc, function (i) { return i.place; }));
    var hw = hourWindow(inc);
    var maxN = Math.max.apply(null, Object.keys(byType).map(function (k) { return byType[k]; }).concat([1]));

    var typeRows = Object.keys(TYPES).map(function (k) {
      var n = byType[k] || 0;
      return '<div class="stat-row"><span class="tag tag-' + k + '">' + ico(TYPES[k].icon) + TYPES[k].label + "</span>" +
        '<span class="stat-bar"><span style="width:' + Math.round((n / maxN) * 100) + '%"></span></span>' +
        "<b>" + ar(n) + "</b></div>";
    }).join("");

    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>تحليل الحوادث</h2><p>أرقام من الحوادث المسجلة على جهازك بس.</p></div>' +
      (inc.length ? "" : '<div class="card empty"><p>لسه مفيش حوادث مسجلة — التحليل هيظهر أول ما تسجّل.</p></div>') +
      '<div class="card"><h3>عدد الحوادث لكل نوع</h3>' + typeRows + "</div>" +
      '<div class="stat-cards">' +
      '<div class="card stat"><span>أكثر مكان تكرارًا</span><b>' + (tp ? esc(tp.key) : "—") + "</b><small>" + (tp ? ar(tp.n) + " حادث" : "مفيش بيانات") + "</small></div>" +
      '<div class="card stat"><span>أكثر وقت تكرارًا</span><b>' + (hw ? esc(hw.text) : "—") + "</b><small>" + (hw ? ar(hw.n) + " حادث" : "مفيش بيانات") + "</small></div>" +
      "</div>" +
      '<div class="card"><h3>التقرير الأسبوعي</h3><pre class="report" id="wkText">' + esc(weeklyText()) + "</pre>" +
      '<button class="btn btn-primary btn-block" id="wkShare" type="button">' + ico("share") + " شارك التقرير</button>" +
      '<button class="btn btn-ghost2 btn-block" id="wkCopy" type="button">' + ico("copy") + " انسخ التقرير</button></div>" +
      "</section>";

    root.querySelector("#wkShare").onclick = function () { MK.share("تقرير أسبوعي", weeklyText()); };
    root.querySelector("#wkCopy").onclick = function () { MK.copy(weeklyText(), "التقرير اتنسخ"); };
  };

  /* ---------------- الإعدادات ---------------- */
  MK.views.settings = function (root) {
    var s = state.settings;
    var times = (s.times || []).map(function (t, i) {
      return '<div class="row-between gap"><input class="input time" type="time" value="' + t + '" data-time="' + i + '">' +
        '<button class="btn btn-text danger" type="button" data-deltime="' + i + '">حذف</button></div>';
    }).join("");

    var checks = (s.checks || []).map(function (c, i) {
      var due = c.lastAt ? new Date(new Date(c.lastAt).getTime() + c.days * 86400000) : null;
      var late = due && due <= new Date();
      return '<div class="check-row"><div><b>' + esc(c.name) + "</b><small>كل " + ar(c.days) + " يوم · " +
        (c.lastAt ? (late ? "متأخر" : "الفحص الجاي " + MK.fmtDate(due.toISOString())) : "لسه مفيش فحص") + "</small></div>" +
        '<div class="row gap"><button class="btn btn-ghost2" type="button" data-check="' + i + '">تم الفحص</button>' +
        '<button class="btn btn-text danger" type="button" data-delcheck="' + i + '">حذف</button></div></div>';
    }).join("");

    root.innerHTML = '<section class="pad">' +
      '<div class="card"><h3>' + ico("clock") + " مواعيد الجولات</h3>" +
      '<p class="muted">التطبيق ينبّهك إن في جولة مستحقة في المواعيد دي.</p>' +
      times +
      '<div class="row-between gap"><input class="input time" type="time" id="newTime" value="08:00"><button class="btn btn-ghost2" id="addTime" type="button">' + ico("plus") + " ضيف ميعاد</button></div></div>" +

      '<div class="card"><h3>' + ico("qr") + " فحص دوري (مخرج أو جهاز)</h3>" +
      '<p class="muted">أضف حاجة بتتفحص كل عدد أيام، والتطبيق يفضل يذكّرك.</p>' +
      checks +
      '<div class="row gap"><input class="input" id="newCheckName" placeholder="مثال: مخرج الطوارئ — الدور الأول"><input class="input num" id="newCheckDays" type="number" min="1" max="365" value="30"><button class="btn btn-ghost2" id="addCheck" type="button">ضيف</button></div></div>' +

      '<div class="card"><h3>' + ico("bell") + " التنبيهات</h3>" +
      '<p class="muted">التنبيهات بتظهر والتطبيق مفتوح أو في الخلفية (على أندرويد) لما تسمح بالإشعارات. مفيش سيرفر بيبعت تنبيهات.</p>' +
      '<button class="btn btn-ghost2 btn-block" id="notifyBtn" type="button">' + (s.notify ? "الإشعارات مفعّلة" : "اسمح بالإشعارات") + "</button></div>" +

      '<div class="card"><h3>' + ico("info") + " عن التطبيق</h3>" +
      "<p>تطبيق تنظيمي لمحمد خليفة — Mo Khalefa Ai. بيساعدك تمشي جولات أمنية بنقاط تفتيش، تسجّل حوادث وملاحظات، وتجهّز بلاغ أو تقرير جاهز.</p>" +
      '<p class="muted">كل البيانات على جهازك بس (localStorage) ومفيش أي إرسال لأي سيرفر. التطبيق مش بيراقب كاميرات ولا بيحمي شبكة، وأي ربط بأنظمة المنشأة الرسمية محتاج موافقة إدارة المستشفى.</p>' +
      '<p class="warn-line">' + esc(DISCLAIMER) + "</p></div>" +

      '<div class="card"><h3>' + ico("copy") + " بياناتك</h3>" +
      '<button class="btn btn-ghost2 btn-block" id="exportAll" type="button">صدّر نسخة من كل البيانات</button>' +
      '<button class="btn btn-ghost2 btn-block" id="themeBtn" type="button">' + ico("gear") + " " + (document.documentElement.getAttribute("data-theme") === "dark" ? "الوضع النهاري" : "الوضع الليلي") + "</button>" +
      '<button class="btn btn-text danger btn-block" id="clearAll" type="button">امسح كل البيانات</button></div>' +
      "</section>";

    root.querySelectorAll("[data-time]").forEach(function (inp) {
      inp.onchange = function () { s.times[+inp.dataset.time] = inp.value; MK.save(); MK.toast("اتحفظ الميعاد"); };
    });
    root.querySelectorAll("[data-deltime]").forEach(function (b) {
      b.onclick = function () { s.times.splice(+b.dataset.deltime, 1); MK.save(); MK.render(); };
    });
    root.querySelector("#addTime").onclick = function () {
      var v = root.querySelector("#newTime").value;
      if (!v) return;
      if (s.times.indexOf(v) >= 0) { MK.toast("الميعاد موجود"); return; }
      s.times.push(v);
      s.times.sort();
      MK.save(); MK.render();
    };
    root.querySelectorAll("[data-check]").forEach(function (b) {
      b.onclick = function () {
        s.checks[+b.dataset.check].lastAt = new Date().toISOString();
        MK.save(); MK.render(); MK.toast("اتسجل الفحص");
      };
    });
    root.querySelectorAll("[data-delcheck]").forEach(function (b) {
      b.onclick = function () { s.checks.splice(+b.dataset.delcheck, 1); MK.save(); MK.render(); };
    });
    root.querySelector("#addCheck").onclick = function () {
      var name = root.querySelector("#newCheckName").value.trim();
      var days = parseInt(root.querySelector("#newCheckDays").value, 10);
      if (!name) { MK.toast("اكتب اسم الحاجة اللي بتتفحص"); return; }
      if (!days || days < 1 || days > 365) { MK.toast("عدد الأيام من ١ لـ ٣٦٥"); return; }
      s.checks.push({ id: "c" + Date.now(), name: name, days: days, lastAt: null });
      MK.save(); MK.render(); MK.toast("اتضاف");
    };
    root.querySelector("#notifyBtn").onclick = function () {
      if (!("Notification" in window)) { MK.toast("المتصفح ده مش بيدعم الإشعارات"); return; }
      Notification.requestPermission().then(function (p) {
        s.notify = p === "granted";
        MK.save(); MK.render();
        MK.toast(s.notify ? "الإشعارات اتفعّلت" : "الإشعارات مرفوضة من المتصفح");
      });
    };
    root.querySelector("#exportAll").onclick = function () {
      MK.download("ta2min-data-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(state, null, 2));
      MK.toast("اتنزّلت نسخة");
    };
    root.querySelector("#themeBtn").onclick = function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      if (dark) document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", "dark");
      try { localStorage.setItem("mkai.theme", dark ? "light" : "dark"); } catch (e) {}
      MK.render();
    };
    root.querySelector("#clearAll").onclick = function () {
      if (!confirm("هتمسح كل الجولات والحوادث والإعدادات من الجهاز. متأكد؟")) return;
      localStorage.removeItem("mkai.app.v1");
      location.reload();
    };
  };

  /* ---------------- التدريب ---------------- */
  var q = { i: 0, score: 0, answered: false };

  MK.views.training = function (root) {
    renderQ(root);
  };

  function renderQ(root) {
    var Q = QUIZ[q.i];
    var KEY = ["أ", "ب", "ج", "د"];
    root.innerHTML = '<section class="pad">' +
      '<div class="card quiz-top"><div class="row-between"><span class="muted">سؤال ' + ar(q.i + 1) + " من " + ar(QUIZ.length) + "</span>" +
      '<span class="muted">أفضل نتيجة: ' + (state.best ? ar(state.best) + "/" + ar(QUIZ.length) : "—") + "</span></div>" +
      '<div class="bar"><span style="width:' + Math.round((q.i / QUIZ.length) * 100) + '%"></span></div></div>' +
      '<div class="card"><p class="q-text">' + esc(Q.q) + "</p>" +
      '<div class="opts" id="opts">' + Q.opts.map(function (o, k) {
        return '<button class="opt" type="button" data-k="' + k + '"><span class="key">' + KEY[k] + "</span><span>" + esc(o) + "</span></button>";
      }).join("") + "</div><div id=\"whySlot\"></div></div></section>";

    root.querySelectorAll(".opt").forEach(function (b) {
      b.onclick = function () { answer(root, +b.dataset.k); };
    });
  }

  function answer(root, k) {
    if (q.answered) return;
    q.answered = true;
    var Q = QUIZ[q.i];
    root.querySelectorAll(".opt").forEach(function (b) {
      b.classList.add("locked");
      var kk = +b.dataset.k;
      if (kk === Q.a) b.classList.add("correct");
      if (kk === k && kk !== Q.a) b.classList.add("wrong");
    });
    if (k === Q.a) q.score++;
    var last = q.i === QUIZ.length - 1;
    var slot = root.querySelector("#whySlot");
    slot.innerHTML = '<p class="why">' + (k === Q.a ? "<b>صح ✓</b> " : "<b>الصح: " + esc(Q.opts[Q.a]) + ".</b> ") + esc(Q.why) + "</p>" +
      '<button class="btn btn-primary btn-block" id="nextQ" type="button">' + (last ? "اعرض النتيجة" : "السؤال التالي") + "</button>";
    root.querySelector("#nextQ").onclick = function () {
      if (last) return finish(root);
      q.i++; q.answered = false;
      renderQ(root);
      window.scrollTo(0, 0);
    };
  }

  function finish(root) {
    if (q.score > state.best) { state.best = q.score; MK.save(); }
    var pct = Math.round((q.score / QUIZ.length) * 100);
    var msg = pct === 100 ? "ممتاز — كل الإجابات صح."
      : pct >= 70 ? "جيد جدًا — راجع اللي غلطت فيه وجرب تاني."
      : pct >= 40 ? "مقبول — خد لفة على الملخص وجرب من جديد."
      : "ارجع للملخص الأول وبعدين جرب تاني.";
    root.innerHTML = '<section class="pad"><div class="card result">' +
      '<div class="score-ring" style="--pct:' + pct + '"><b>' + ar(q.score) + "</b><span>من " + ar(QUIZ.length) + "</span></div>" +
      '<p class="q-text center">' + msg + "</p>" +
      '<p class="muted center">أفضل نتيجة: ' + ar(state.best) + " من " + ar(QUIZ.length) + "</p>" +
      '<button class="btn btn-primary btn-block" id="again" type="button">أعد التدريب</button>' +
      '<button class="btn btn-ghost2 btn-block" id="toSum" type="button">افتح الملخص</button>' +
      "</div></section>";
    root.querySelector("#again").onclick = function () { q = { i: 0, score: 0, answered: false }; renderQ(root); window.scrollTo(0, 0); };
    root.querySelector("#toSum").onclick = function () { MK.go("summary"); };
  }
})();
