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

  function rangeData(sinceMs) {
    var inc = state.incidents.filter(function (i) { return new Date(i.at).getTime() >= sinceMs; });
    var rounds = state.rounds.filter(function (r) { return new Date(r.endedAt).getTime() >= sinceMs; });
    var passed = rounds.reduce(function (a, r) { return a + (r.passed || []).length; }, 0);
    var missed = rounds.reduce(function (a, r) { return a + ((r.missed || []).length); }, 0);
    var byRoundType = countBy(rounds, function (r) { return MK.roundType(r).key; });
    return { inc: inc, rounds: rounds, passed: passed, missed: missed, byRoundType: byRoundType };
  }

  function deptName(id) {
    if (!id) return "غير محدد";
    var d = MK.allDepts().filter(function (x) { return x.id === id; })[0];
    return d ? d.name : "غير محدد";
  }

  function reportText(label, d) {
    var byType = countBy(d.inc, function (i) { return (TYPES[i.type] || {}).label; });
    var tp = topOf(countBy(d.inc, function (i) { return i.place; }));
    var hw = hourWindow(d.inc);
    var lines = [];
    lines.push("تقرير " + label + " — " + MK.fmtDate(new Date().toISOString()) + " " + MK.fmtTime(new Date().toISOString()));
    lines.push("الجولات: " + ar(d.rounds.length) + " · نقاط اتعدّت: " + ar(d.passed) + " · نقاط فاتت: " + ar(d.missed));
    if (d.rounds.length) {
      lines.push("الجولات حسب النوع: " + Object.keys(MK.ROUND_TYPES).map(function (k) {
        return MK.ROUND_TYPES[k].label + " " + ar((d.byRoundType || {})[k] || 0);
      }).join(" — "));
    }
    lines.push("الحوادث والملاحظات: " + ar(d.inc.length));
    if (d.inc.length) {
      lines.push("حسب النوع: " + Object.keys(byType).map(function (k) { return k + " " + ar(byType[k]); }).join(" — "));
      if (tp) lines.push("أكثر مكان: " + tp.key + " (" + ar(tp.n) + ")");
      if (hw) lines.push("أكثر وقت: " + hw.text + " (" + ar(hw.n) + ")");
      lines.push("");
      d.inc.slice().sort(function (a, b) { return new Date(a.at) - new Date(b.at); }).forEach(function (i, k) {
        lines.push(ar(k + 1) + ") " + (TYPES[i.type] || {}).label + " — " + deptName(i.dept) + (i.place ? " — " + i.place : "") +
          " — " + MK.fmtDT(i.at) + " — " + (SEVERITIES.filter(function (s) { return s.id === i.severity; })[0] || {}).label);
        lines.push("   " + i.desc);
      });
    }
    var capas = (state.capas || []);
    var openC = capas.filter(function (c) { return c.status !== "closed"; });
    var todayS = new Date().toISOString().slice(0, 10);
    var lateC = openC.filter(function (c) { return c.due && c.due < todayS; });
    lines.push("");
    lines.push("الإجراءات التصحيحية: " + ar(openC.length) + " مفتوح · " + ar(lateC.length) + " متأخر");
    if (openC.length) {
      openC.slice(0, 20).forEach(function (c, k) {
        lines.push(ar(k + 1) + ") " + c.code + (c.clause ? " [جهار " + c.clause + "]" : "") + " — " + (c.dept || "غير محدد") +
          " — المسؤول: " + (c.owner || "غير محدد") + " — الاستحقاق: " + MK.fmtDate(c.due) +
          (c.due && c.due < todayS ? " (متأخر)" : ""));
        lines.push("   " + c.desc);
      });
    }
    lines.push("");
    lines.push("المصدر: تطبيق «الدرع لتأمين المستشفيات»" + (MK.profTag ? MK.profTag() : ""));
    return lines.join("\n");
  }

  function repCard(id, label, d) {
    var list = d.inc.length
      ? d.inc.slice().sort(function (a, b) { return new Date(b.at) - new Date(a.at); }).slice(0, 6).map(function (i) {
          var t = TYPES[i.type] || TYPES.security;
          return '<li><span class="rep-dot dot-' + i.type + '"></span><div><b>' + esc(t.label) + " · " + esc(deptName(i.dept)) + "</b>" +
            "<small>" + MK.fmtDT(i.at) + (i.place ? " · " + esc(i.place) : "") + "</small></div></li>";
        }).join("")
      : '<li class="rep-empty">مفيش حوادث في الفترة دي</li>';
    return '<div class="card rep-card">' +
      '<div class="rep-head"><span class="brand-mark">M</span><div><b>تقرير ' + esc(label) + '</b><small>' + MK.fmtDate(new Date().toISOString()) + "</small></div></div>" +
      '<div class="rep-grid">' +
      '<div><b>' + ar(d.rounds.length) + "</b><span>جولة</span></div>" +
      '<div><b>' + ar(d.passed) + "</b><span>نقطة اتعدّت</span></div>" +
      '<div><b>' + ar(d.inc.length) + "</b><span>حادث</span></div>" +
      "</div>" +
      '<ul class="rep-list">' + list + "</ul>" +
      '<div class="rep-actions"><button class="btn btn-primary" type="button" data-copy="' + id + '">' + ico("copy") + " انسخ</button>" +
      '<button class="btn btn-ghost2" type="button" data-share="' + id + '">' + ico("share") + " شارك</button>" +
      '<button class="btn btn-ghost2" type="button" data-pdf="' + id + '">' + ico("download") + " PDF</button></div>" +
      "</div>";
  }

  function mapBlocks() {
    var counts = {};
    state.incidents.forEach(function (i) { if (i.dept) counts[i.dept] = (counts[i.dept] || 0) + 1; });
    var depts = MK.visibleDepts();
    var max = 1;
    Object.keys(counts).forEach(function (k) { if (counts[k] > max) max = counts[k]; });
    var blocks = depts.map(function (d) {
      var n = counts[d.id] || 0;
      var level = n === 0 ? 0 : Math.min(3, Math.ceil((n / max) * 3));
      return '<div class="map-block lvl-' + level + '" title="' + esc(d.name) + '">' +
        '<span class="map-name">' + esc(d.name) + "</span>" +
        (n ? '<span class="map-n">' + ar(n) + "</span>" : "") +
        "</div>";
    }).join("");
    return '<div class="map-card card"><div class="row-between"><h3>' + ico("pin") + " خريطة المستشفى</h3><span class=\"muted\">عدد الحوادث</span></div>" +
      '<div class="map">' + blocks + "</div>" +
      '<div class="map-legend"><span><i class="lg-0"></i>٠</span><span><i class="lg-1"></i>١–٢</span><span><i class="lg-2"></i>٣–٤</span><span><i class="lg-3"></i>٥+</span></div>' +
      '<p class="tiny-note">الرسم تخطيطي مبسّط بيتلوّن من بياناتك المحلية — مش خريطة فعلية للمبنى.</p></div>';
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
        '<span class="stat-bar"><span style="width:' + Math.round((n / maxN) * 100) + '%"></span></span><b>' + ar(n) + "</b></div>";
    }).join("");

    var shift = rangeData(Date.now() - 12 * 3600000);
    var week = rangeData(Date.now() - 7 * 86400000);

    var rTypes = MK.ROUND_TYPES, rBy = countBy(state.rounds, function (r) { return MK.roundType(r).key; });
    var rMax = Math.max.apply(null, Object.keys(rTypes).map(function (k) { return rBy[k] || 0; }).concat([1]));
    var roundRows = Object.keys(rTypes).map(function (k) {
      var n = rBy[k] || 0;
      return '<div class="stat-row"><span class="mini-tag t-' + k + '">' + rTypes[k].label + "</span>" +
        '<span class="stat-bar"><span style="width:' + Math.round((n / rMax) * 100) + '%"></span></span><b>' + ar(n) + "</b></div>";
    }).join("");

    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>تحليل الحوادث</h2><p>كل الأرقام من البيانات المحفوظة على جهازك.</p></div>' +
      mapBlocks() +
      '<div class="stat-cards">' +
      '<div class="card stat"><span>أكثر مكان تكرارًا</span><b>' + (tp ? esc(tp.key) : "—") + "</b><small>" + (tp ? ar(tp.n) + " حادث" : "مفيش بيانات") + "</small></div>" +
      '<div class="card stat"><span>أكثر وقت تكرارًا</span><b>' + (hw ? esc(hw.text) : "—") + "</b><small>" + (hw ? ar(hw.n) + " حادث" : "مفيش بيانات") + "</small></div>" +
      "</div>" +
      '<div class="card"><h3>عدد الحوادث لكل نوع</h3>' + typeRows + "</div>" +
      '<div class="card"><h3>الجولات حسب النوع</h3>' + roundRows + "</div>" +
      (function () {
        var cp = state.capas || [];
        var op = cp.filter(function (c) { return c.status !== "closed"; });
        var td = new Date().toISOString().slice(0, 10);
        var lt = op.filter(function (c) { return c.due && c.due < td; });
        var cl = cp.filter(function (c) { return c.status === "closed" && c.closedAt && c.created; });
        var avg = cl.length ? Math.round(cl.reduce(function (a, c) { return a + (new Date(c.closedAt) - new Date(c.created)) / 86400000; }, 0) / cl.length) : null;
        return '<div class="card"><h3>الإجراءات التصحيحية</h3>' +
          '<div class="stat-row"><span>مفتوح</span><b>' + ar(op.length) + "</b></div>" +
          '<div class="stat-row"><span>متأخر</span><b>' + ar(lt.length) + "</b></div>" +
          '<div class="stat-row"><span>مقفول</span><b>' + ar(cl.length) + "</b></div>" +
          '<div class="stat-row"><span>متوسط أيام الإغلاق</span><b>' + (avg === null ? "—" : ar(avg)) + "</b></div>" +
          '<button class="btn btn-ghost2 btn-block" type="button" data-go="capas">افتح الإجراءات التصحيحية</button></div>';
      })() +
      repCard("shift", "وردية (آخر ١٢ ساعة)", shift) +
      repCard("week", "أسبوعي (آخر ٧ أيام)", week) +
      '<p class="tiny-note">' + esc(DISCLAIMER) + "</p>" +
      "</section>";

    var goBtn = root.querySelector('[data-go="capas"]');
    if (goBtn) goBtn.onclick = function () { MK.go("capas"); };
    var texts = { shift: reportText("وردية", shift), week: reportText("أسبوعي", week) };
    root.querySelectorAll("[data-copy]").forEach(function (b) {
      b.onclick = function () { MK.copy(texts[b.dataset.copy], "التقرير اتنسخ"); };
    });
    root.querySelectorAll("[data-share]").forEach(function (b) {
      b.onclick = function () { MK.share("تقرير", texts[b.dataset.share]); };
    });
    var pdfTitles = { shift: "تقرير وردية — آخر ١٢ ساعة", week: "تقرير أسبوعي — آخر ٧ أيام" };
    root.querySelectorAll("[data-pdf]").forEach(function (b) {
      b.onclick = function () {
        MK.savePdf(pdfTitles[b.dataset.pdf] || "تقرير", texts[b.dataset.pdf]);
      };
    });
  };

  /* ---------------- الإعدادات ---------------- */
  var settingsDeptSet = "std";

  MK.views.settings = function (root) {
    var s = state.settings;
    var hospRows = state.hospitals.map(function (h) {
      return '<div class="row gap"><input class="input" data-hosp="' + h.id + '" value="' + esc(h.name) + '" placeholder="اسم المستشفى">' +
        (state.hospitals.length > 1 ? '<button class="btn btn-text danger" type="button" data-delhosp="' + h.id + '">حذف</button>' : "") + "</div>";
    }).join("");
    var profRows = state.profiles.map(function (p) {
      var on = p.id === state.activeId;
      return '<div class="prof-edit' + (on ? " on" : "") + '">' +
        '<div class="row-between"><b>' + esc(p.name || "بدون اسم") + (on ? ' <span class="mini-tag t-safety">الحالي</span>' : "") + "</b>" +
        (state.profiles.length > 1 ? '<button class="btn btn-text danger" type="button" data-delprof="' + p.id + '">حذف</button>' : "") + "</div>" +
        '<div class="row gap"><input class="input" data-pname="' + p.id + '" value="' + esc(p.name) + '" placeholder="الاسم">' +
        '<input class="input" data-prole="' + p.id + '" value="' + esc(p.role || "") + '" placeholder="الدور / القسم"></div>' +
        '<select class="input" data-phosp="' + p.id + '">' +
        state.hospitals.map(function (h) { return '<option value="' + h.id + '"' + (h.id === p.hospitalId ? " selected" : "") + ">" + esc(h.name || "منشأة بدون اسم") + "</option>"; }).join("") +
        "</select>" +
        (on ? "" : '<button class="btn btn-ghost2 btn-block" type="button" data-switch="' + p.id + '">بدّل لهذا البروفايل</button>') +
        "</div>";
    }).join("");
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

    var hidD = s.hiddenDepts || [], hidP = s.hiddenPoints || [];
    var deptSet = settingsDeptSet;
    var deptRows = MK.allDepts(deptSet).map(function (d) {
      var hiddenCount = d.points.filter(function (p) { return hidP.indexOf(p.id) >= 0; }).length;
      var off = hidD.indexOf((deptSet === "quality" ? "q:" : deptSet === "ic" ? "ic:" : "") + d.id) >= 0;
      return '<button class="dept-row static' + (off ? " off" : "") + '" type="button" data-dept="' + d.id + '">' +
        '<span class="dept-ico">' + ico(d.icon) + "</span>" +
        '<span class="dept-txt"><b>' + esc(d.name) + "</b><small>" +
        (off ? "القسم مخفي" : ar(d.points.length - hiddenCount) + " من " + ar(d.points.length) + " نقطة ظاهرة") +
        (d.custom ? " · مضافة منك" : "") + "</small></span>" +
        '<span class="big-arrow">›</span></button>';
    }).join("");

    root.innerHTML = '<section class="pad">' +
      '<div class="card"><h3>' + ico("home") + " المستشفيات</h3>" + hospRows +
      '<button class="btn btn-ghost2 btn-block" id="addHosp" type="button">' + ico("plus") + " ضيف مستشفى</button></div>" +

      '<div class="card"><h3>' + ico("gear") + " البروفايلات</h3>" + profRows +
      '<button class="btn btn-ghost2 btn-block" id="addProf" type="button">' + ico("plus") + " ضيف بروفايل</button>" +
      '<p class="tiny-note">كل بروفايل ليه جولاته وحوادثه وتقاريره لوحده على نفس الجهاز.</p></div>' +

      '<div class="card"><h3>' + ico("qr") + " الأقسام والنقاط</h3>" +
      '<div class="chips-row" id="deptSetChips">' +
      '<button class="chip-btn' + (deptSet === "std" ? " on" : "") + '" type="button" data-dset="std">جولات الأمن والسلامة</button>' +
      '<button class="chip-btn' + (deptSet === "quality" ? " on" : "") + '" type="button" data-dset="quality">جولة الجودة</button>' +
      '<button class="chip-btn' + (deptSet === "ic" ? " on" : "") + '" type="button" data-dset="ic">جولة مكافحة العدوى</button>' +
      "</div>" +
      '<p class="muted">اختار القسم عشان تخفي أو تضيف نقاط. أي حاجة مش موجودة في مستشفاك تخفيها.</p>' +
      '<div class="dept-list">' + deptRows + "</div>" +
      (deptSet === "std" ? '<button class="btn btn-ghost2 btn-block" id="addDept" type="button">' + ico("plus") + " ضيف قسم</button>" : "") +
      '<button class="btn btn-ghost2 btn-block" id="myCodes" type="button">' + ico("qr") + " أكواد أقسامي ونقاطي</button>" +
      '<button class="btn btn-ghost2 btn-block" id="qrPrintAll" type="button">' + ico("qr") + " أكواد كل النقاط — ورقة جاهزة للطباعة</button>" +
      '<p class="tiny-note">ورقة A4 فيها كود QR لكل نقطة تفتيش، تتطبع وتتعلّق في القسم.</p>' + "</div>" +

      '<div class="card"><h3>' + ico("clock") + " مواعيد الجولات</h3>" +
      '<p class="muted">التطبيق ينبّهك إن في جولة مستحقة في المواعيد دي.</p>' + times +
      '<div class="row-between gap"><input class="input time" type="time" id="newTime" value="08:00">' +
      '<button class="btn btn-ghost2" id="addTime" type="button">' + ico("plus") + " ضيف ميعاد</button></div></div>" +

      '<div class="card"><h3>' + ico("list") + " فحص دوري (مخرج أو جهاز)</h3>" +
      '<p class="muted">أضف حاجة بتتفحص كل عدد أيام، والتطبيق يفضل يذكّرك.</p>' + checks +
      '<div class="row gap"><input class="input" id="newCheckName" placeholder="مثال: مخرج الطوارئ — الدور الأول">' +
      '<input class="input num" id="newCheckDays" type="number" min="1" max="365" value="30">' +
      '<button class="btn btn-ghost2" id="addCheck" type="button">ضيف</button></div></div>' +

      '<div class="card"><h3>' + ico("bell") + " التنبيهات</h3>" +
      '<p class="muted">لما تفعّلها، الموبايل ينبّهك بإشعار في ميعاد الجولة أو الفحص الدوري حتى لو التطبيق مقفول. الإشعارات محلية على جهازك — مفيش سيرفر بيبعت حاجة.</p>' +
      '<button class="btn btn-ghost2 btn-block" id="notifyBtn" type="button">' + (s.notify ? "الإشعارات مفعّلة" : "اسمح بالإشعارات") + "</button></div>" +

      '<div class="card"><h3>' + ico("copy") + " بياناتك</h3>" +
      '<button class="btn btn-ghost2 btn-block" id="exportAll" type="button">صدّر نسخة من كل البيانات</button>' +
      '<button class="btn btn-ghost2 btn-block" id="shareBackup" type="button">' + ico("share") + " شارك / احفظ نسخة احتياطية</button>" +
      (function () {
        var bl = MK.backupList();
        if (!bl.length) return '<p class="tiny-note">النسخة التلقائية بتتحفظ على الجهاز كل يوم أول ما تفتح التطبيق.</p>';
        return '<p class="tiny-note">آخر نسخة تلقائية: ' + esc(bl[0].day) + ' (' + ar(bl[0].kb) + ' كيلوبايت) · محفوظ ' + ar(bl.length) + ' نسخة</p>' +
          '<div class="row gap">' + bl.slice(0, 3).map(function (b) {
            return '<button class="btn btn-text" type="button" data-restore="' + esc(b.key) + '">استرجع ' + esc(b.day) + '</button>';
          }).join("") + '</div>';
      })() +
      '<label class="btn btn-ghost2 btn-block" for="importFile">استورد نسخة JSON</label>' +
      '<input type="file" id="importFile" accept="application/json,.json" hidden>' +
      '<button class="btn btn-ghost2 btn-block" id="themeBtn" type="button">' + ico("gear") + " " + (document.documentElement.getAttribute("data-theme") === "dark" ? "الوضع النهاري" : "الوضع الليلي") + "</button>" +
      '<button class="btn btn-text danger btn-block" id="clearAll" type="button">امسح كل البيانات</button></div>' +

      '<div class="card"><h3>' + ico("info") + " التشغيل في أكتر من مستشفى</h3>" +
      '<p class="muted">الوضع الحالي بدون سيرفر، والوضع المتزامن اللي لسه محتاج موافقة وربط.</p>' +
      '<button class="btn btn-ghost2 btn-block" id="goMulti" type="button">افتح الصفحة</button></div>' +

      '<div class="card"><h3>' + ico("info") + " عن التطبيق</h3>" +
      "<p><b>" + (window.BRAND ? BRAND.name + " · " + BRAND.ar : "The Shield Ai · الدرع") + "</b> — تطبيق تنظيمي لمحمد خليفة. بيساعدك تمشي جولات أمنية بنقاط تفتيش على أقسام المستشفى، تسجّل حوادث وملاحظات (نص أو صوت)، وتجهّز بلاغ أو تقرير وردية جاهز.</p>" +
      '<p class="muted"><span dir="ltr" style="unicode-bidi:isolate">© 2027 ' + (window.BRAND ? BRAND.by : "Mo Khalefa Ai") + '</span> · كل الحقوق محفوظة.</p>' +
      '<a class="btn btn-ghost2 btn-block" href="https://wa.me/201094645454?text=' + encodeURIComponent("رأيي في تطبيق The Shield Ai إنه ") + '" target="_blank" rel="noopener">' + ico("bell") + " يهمني رأيك (واتساب)</a>" +
      '<p class="muted">كل البيانات — بما فيها التسجيلات الصوتية — على جهازك بس (localStorage + IndexedDB) ومفيش أي إرسال لأي سيرفر. التطبيق مش بيراقب كاميرات ولا بيحمي شبكة، وأي ربط بأنظمة المنشأة الرسمية محتاج موافقة إدارة المستشفى.</p>' +
      '<p class="warn-line">' + esc(DISCLAIMER) + "</p></div>" +
      "</section>";

    /* المستشفيات والبروفايلات */
    root.querySelectorAll("[data-hosp]").forEach(function (inp) {
      inp.onchange = function () {
        var h = state.hospitals.filter(function (x) { return x.id === inp.dataset.hosp; })[0];
        if (h) { h.name = inp.value.trim(); MK.save(); MK.toast("اتحفظ اسم المستشفى"); }
      };
    });
    root.querySelector("#addHosp").onclick = function () {
      state.hospitals.push({ id: MK.uid("h"), name: "مستشفى جديد" });
      MK.save(); MK.render();
    };
    root.querySelectorAll("[data-delhosp]").forEach(function (b) {
      b.onclick = function () {
        if (state.profiles.some(function (p) { return p.hospitalId === b.dataset.delhosp; })) {
          MK.toast("فيه بروفايل مربوط بالمستشفى ده"); return;
        }
        state.hospitals = state.hospitals.filter(function (h) { return h.id !== b.dataset.delhosp; });
        MK.save(); MK.render();
      };
    });
    root.querySelectorAll("[data-pname]").forEach(function (inp) {
      inp.onchange = function () {
        var p = state.profiles.filter(function (x) { return x.id === inp.dataset.pname; })[0];
        if (p) { p.name = inp.value.trim(); MK.save(); MK.toast("اتحفظ"); MK.refreshProfileBtn(); }
      };
    });
    root.querySelectorAll("[data-prole]").forEach(function (inp) {
      inp.onchange = function () {
        var p = state.profiles.filter(function (x) { return x.id === inp.dataset.prole; })[0];
        if (p) { p.role = inp.value.trim(); MK.save(); MK.toast("اتحفظ"); }
      };
    });
    root.querySelectorAll("[data-phosp]").forEach(function (sel) {
      sel.onchange = function () {
        var p = state.profiles.filter(function (x) { return x.id === sel.dataset.phosp; })[0];
        if (p) { p.hospitalId = sel.value; MK.save(); MK.toast("اتحفظ"); }
      };
    });
    root.querySelectorAll("[data-switch]").forEach(function (b) {
      b.onclick = function () { MK.switchProfile(b.dataset.switch); MK.toast("اتبدّل البروفايل"); };
    });
    root.querySelector("#addProf").onclick = function () {
      var id = MK.uid("p");
      state.profiles.push({ id: id, name: "بروفايل جديد", role: "", hospitalId: MK.activeHospital().id });
      state.store[id] = { rounds: [], current: null, incidents: [], best: 0, customDepts: [], customPoints: [], settings: null };
      MK.save();
      MK.switchProfile(id);
      MK.toast("اتضاف بروفايل — عدّل اسمه فوق");
    };
    root.querySelectorAll("[data-delprof]").forEach(function (b) {
      b.onclick = function () {
        if (!confirm("تحذف البروفايل وكل بياناته من الجهاز؟")) return;
        var id = b.dataset.delprof;
        state.profiles = state.profiles.filter(function (p) { return p.id !== id; });
        delete state.store[id];
        if (state.activeId === id) {
          state.activeId = state.profiles[0].id;
          MK.hydrate();
        }
        MK.save(); MK.render(); MK.toast("اتحذف");
      };
    });

    /* أقسام */
    root.querySelectorAll("[data-dset]").forEach(function (b) {
      b.onclick = function () { settingsDeptSet = b.dataset.dset; MK.render(); };
    });
    root.querySelectorAll("[data-dept]").forEach(function (b) {
      b.onclick = function () { deptSheet(b.dataset.dept, deptSet); };
    });
    var myCodesBtn = root.querySelector("#myCodes");
    if (myCodesBtn) myCodesBtn.onclick = function () { myCodesSheet(); };
    var qrPrintBtn = root.querySelector("#qrPrintAll");
    if (qrPrintBtn) qrPrintBtn.onclick = function () {
      var w = window.open("qr-print-all.html", "_blank");
      if (!w) location.href = "qr-print-all.html";
    };

    var addDeptBtn = root.querySelector("#addDept");
    if (addDeptBtn) addDeptBtn.onclick = function () {
      var body = MK.sheet("قسم جديد",
        '<label class="lbl" for="ndName">اسم القسم</label>' +
        '<input id="ndName" class="input" placeholder="مثال: العيادات الخارجية">' +
        '<button class="btn btn-primary btn-block" id="ndSave" type="button">أضف القسم</button>');
      body.querySelector("#ndSave").onclick = function () {
        var name = body.querySelector("#ndName").value.trim();
        if (!name) { MK.toast("اكتب اسم القسم"); return; }
        var id = "cus" + Date.now();
        state.customDepts.push({ id: id, name: name, icon: "list" });
        MK.save(); MK.closeSheet(); MK.render(); MK.toast("اتضاف القسم");
      };
    };

    /* مواعيد */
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
      s.times.push(v); s.times.sort();
      MK.save(); MK.render();
    };

    /* فحص دوري */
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

    root.querySelector("#goMulti").onclick = function () { MK.go("multi"); };
    root.querySelector("#notifyBtn").onclick = function () {
      if (window.AndroidBridge && AndroidBridge.requestNotificationPermission) {
        try { AndroidBridge.requestNotificationPermission(); return; } catch (e) { }
      }
      if (!("Notification" in window)) { MK.toast("المتصفح ده مش بيدعم الإشعارات"); return; }
      Notification.requestPermission().then(function (perm) {
        s.notify = perm === "granted";
        MK.save(); MK.render();
        MK.toast(s.notify ? "الإشعارات اتفعّلت" : "الإشعارات مرفوضة من المتصفح");
      });
    };
    root.querySelector("#exportAll").onclick = function () {
      MK.download("ta2min-data-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify({
        app: "ta2min", version: 2, exportedAt: new Date().toISOString(),
        hospitals: state.hospitals, profiles: state.profiles, activeId: state.activeId, store: state.store
      }, null, 2));
      MK.toast("اتنزّلت نسخة");
    };
    root.querySelector("#shareBackup").onclick = function () { MK.shareBackup(); };
    root.querySelectorAll("[data-restore]").forEach(function (b) {
      b.onclick = function () { MK.restoreBackup(b.dataset.restore); };
    });
    root.querySelector("#importFile").onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result);
          if (!d || !Array.isArray(d.hospitals) || !Array.isArray(d.profiles) || !d.store) throw new Error("bad");
          if (!confirm("هيتم استبدال كل البيانات الحالية بالنسخة دي. متأكد؟")) return;
          localStorage.setItem("mkai.app.v2", JSON.stringify({
            hospitals: d.hospitals, profiles: d.profiles, activeId: d.activeId, store: d.store
          }));
          location.reload();
        } catch (err) { MK.toast("الملف مش نسخة صالحة"); }
      };
      r.readAsText(f);
    };
    root.querySelector("#themeBtn").onclick = function () { MK.toggleTheme(); MK.render(); };
    root.querySelector("#clearAll").onclick = function () {
      if (!confirm("هتمسح كل الجولات والحوادث والإعدادات من الجهاز. متأكد؟")) return;
      localStorage.removeItem("mkai.app.v1");
      location.reload();
    };
  };

  /* أكواد الأقسام والنقاط المضافة من المستخدم */
  function myCodesSheet() {
    var mine = MK.allDepts("std").filter(function (d) {
      return d.custom || (d.points || []).some(function (p) { return p.custom; });
    });
    if (!mine.length) {
      MK.sheet("أكواد أقسامي", '<p class="muted">لسه مفيش أقسام أو نقاط مضافة منك. ضيف قسم أو نقطة الأول، وبعدها الأكواد بتتولّد هنا.</p>');
      return;
    }
    var rows = mine.map(function (d) {
      var pts = d.points.filter(function (p) { return p.custom; });
      if (!pts.length) return "";
      return '<p class="subhead">' + esc(d.name) + "</p>" + pts.map(function (p) {
        var code = "MKAI-" + String(p.id).toUpperCase();
        return '<div class="card" style="margin-bottom:10px;text-align:center">' +
          '<div style="display:flex;justify-content:center">' + (MK.qrSvg(code, 170) || "") + "</div>" +
          '<div class="code">' + code + "</div>" +
          '<div class="muted">' + esc(p.t) + "</div></div>";
      }).join("");
    }).join("");
    var body = MK.sheet("أكواد أقسامي",
      '<p class="muted">الأكواد دي بتتولّد جوّه التطبيق لنقاطك انت. اطبعها والصقها في مكانها.</p>' +
      rows +
      '<button class="btn btn-primary btn-block" id="saveMyCodes" type="button">احفظها كملف للطباعة</button>');
    body.querySelector("#saveMyCodes").onclick = function () {
      var html = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>أكواد أقسامي</title>' +
        '<style>body{font-family:Cairo,system-ui,sans-serif;padding:16px;text-align:center}' +
        '.card{border:1px solid #d5dee6;border-radius:8px;padding:10px;margin:0 0 10px;display:inline-block;width:44%}' +
        '.code{font-weight:800;direction:ltr;font-size:12px;margin-top:6px}</style></head><body>' +
        '<h2>The Shield Ai — أكواد أقسامي</h2>' + rows + '<p>© Mo Khalefa Ai 2027</p></body></html>';
      MK.download("TheShieldAi-my-codes.html", html);
    };
  }

  /* شيت إدارة نقاط القسم */
  function deptSheet(deptId, set) {
    var s = state.settings;
    var q = set === "quality";
    var d = MK.allDepts(set).filter(function (x) { return x.id === deptId; })[0];
    if (!d) return;
    var hidD = s.hiddenDepts || [], hidP = s.hiddenPoints || [];
    var deptKey = (set === "quality" ? "q:" : set === "ic" ? "ic:" : "") + deptId;
    var body = MK.sheet(d.name, '<div id="ptList"></div>');

    function renderList() {
      var off = hidD.indexOf(deptKey) >= 0;
      var rows = d.points.map(function (p) {
        var hidden = hidP.indexOf(p.id) >= 0;
        var tp = POINT_TYPES[p.type] || POINT_TYPES.safety;
        var cl = MK.clauseOf(p);
        return '<div class="pt-row' + (hidden ? " off" : "") + '">' +
          '<div><b>' + esc(p.t) + "</b><small>" +
          '<span class="mini-tag t-' + p.type + '">' + tp.label + "</span>" +
          (p.high ? '<span class="mini-tag t-high">خطورة عالية</span>' : "") +
          '<button class="clause-btn" type="button" data-clause="' + p.id + '">' +
          (cl ? "جهار " + esc(cl) : "اربطها ببند جهار") + "</button></small></div>" +
          '<button class="btn btn-text" type="button" data-pt="' + p.id + '">' + (hidden ? "إظهار" : "إخفاء") + "</button></div>";
      }).join("");
      body.querySelector("#ptList").innerHTML =
        (off ? '<p class="warn">القسم مخفي بالكامل.</p>' : "") +
        rows +
        (set === "ic" ? "" : '<button class="btn btn-ghost2 btn-block" id="addPt" type="button">' + ico("plus") + " ضيف نقطة للقسم</button>") +
        '<button class="btn btn-text btn-block" id="toggleDept" type="button">' + (off ? "إظهار القسم كله" : "إخفاء القسم كله") + "</button>" +
        (d.custom ? '<button class="btn btn-text danger btn-block" id="delDept" type="button">حذف القسم</button>' : "");

      body.querySelectorAll("[data-clause]").forEach(function (b) {
        b.onclick = function () {
          var pid = b.dataset.clause;
          var pt = d.points.filter(function (x) { return x.id === pid; })[0];
          var cur = pt ? MK.clauseOf(pt) : "";
          var sh = MK.sheet("بند جهار",
            '<p class="muted">اكتب رقم بند جهار اللي النقطة دي بتربطه (مثال: IPC.04). سيب الخانة فاضية لو مش عايز ربط.</p>' +
            '<label class="lbl" for="clauseIn">رقم البند</label>' +
            '<input class="input" id="clauseIn" value="' + esc(cur) + '" placeholder="IPC.04">' +
            '<button class="btn btn-primary btn-block" id="clauseSave" type="button">حفظ</button>' +
            '<button class="btn btn-text" id="clauseClear" type="button">شيل الربط</button>');
          sh.querySelector("#clauseSave").onclick = function () {
            MK.setClause(pid, sh.querySelector("#clauseIn").value);
            MK.closeSheet();
            d = MK.allDepts(set).filter(function (x) { return x.id === deptId; })[0];
            renderList(); MK.toast("اتحفظ بند جهار");
          };
          sh.querySelector("#clauseClear").onclick = function () {
            MK.setClause(pid, "");
            MK.closeSheet();
            d = MK.allDepts(set).filter(function (x) { return x.id === deptId; })[0];
            renderList();
          };
        };
      });
      body.querySelectorAll("[data-pt]").forEach(function (b) {
        b.onclick = function () {
          var id = b.dataset.pt;
          var i = hidP.indexOf(id);
          if (i >= 0) hidP.splice(i, 1); else hidP.push(id);
          s.hiddenPoints = hidP;
          MK.save();
          d = MK.allDepts(set).filter(function (x) { return x.id === deptId; })[0];
          renderList();
        };
      });
      body.querySelector("#toggleDept").onclick = function () {
        var i = hidD.indexOf(deptKey);
        if (i >= 0) hidD.splice(i, 1); else hidD.push(deptKey);
        s.hiddenDepts = hidD;
        MK.save(); renderList(); MK.render();
      };
      var del = body.querySelector("#delDept");
      if (del) del.onclick = function () {
        if (!confirm("تحذف القسم ده وكل نقاطه؟")) return;
        state.customDepts = state.customDepts.filter(function (x) { return x.id !== d.id; });
        state.customPoints = state.customPoints.filter(function (x) { return x.dept !== d.id; });
        MK.save(); MK.closeSheet(); MK.render();
      };
      var ap = body.querySelector("#addPt");
      if (ap) ap.onclick = function () { addPointForm(); };
    }

    function addPointForm() {
      var type = "safety";
      body.querySelector("#ptList").innerHTML =
        '<label class="lbl">نص النقطة</label>' +
        '<input id="npT" class="input" placeholder="مثال: مخرج الطوارئ الخلفي مفتوح">' +
        '<label class="lbl">النوع</label>' +
        '<div class="chips-row" id="npTypes">' + Object.keys(POINT_TYPES).map(function (k, i) {
          return '<button class="chip-btn' + (i === 1 ? " on" : "") + '" type="button" data-nptype="' + k + '">' + POINT_TYPES[k].label + "</button>";
        }).join("") + "</div>" +
        '<label class="chk"><input type="checkbox" id="npHigh"> نقطة خطورة عالية</label>' +
        '<button class="btn btn-primary btn-block" id="npSave" type="button">احفظ النقطة</button>';
      if (type === "safety") type = "safety";
      body.querySelectorAll("[data-nptype]").forEach(function (b) {
        b.onclick = function () {
          type = b.dataset.nptype;
          body.querySelectorAll("[data-nptype]").forEach(function (x) { x.classList.toggle("on", x === b); });
        };
      });
      body.querySelector("#npSave").onclick = function () {
        var t = body.querySelector("#npT").value.trim();
        if (!t) { MK.toast("اكتب نص النقطة"); return; }
        state.customPoints.push({
          id: (q ? "qlp" : "p") + Date.now(), t: t, type: type,
          high: body.querySelector("#npHigh").checked, dept: d.id, q: q, g: "" 
        });
        MK.save();
        d = MK.allDepts(set).filter(function (x) { return x.id === deptId; })[0];
        renderList();
        MK.toast("اتضافت النقطة");
      };
    }

    renderList();
  }

  /* ---------------- التشغيل في أكتر من مستشفى ---------------- */
  function requirementsText() {
    var h = MK.activeHospital();
    var p = MK.activeProfile();
    return [
      "طلب موافقة — تطبيق «تأمين المنشآت الطبية»",
      "",
      "إيه هو: تطبيق على الموبايل بيساعد العاملين يعملوا جولات أمن وسلامة على أقسام المستشفى بنقاط تفتيش، ويسجّلوا حوادث وملاحظات، ويجهّزوا بلاغ وتقرير جاهز.",
      "",
      "البيانات اللي بيخزّنها (على الجهاز نفسه):",
      "• اسم المنشأة والبروفايل (اسم/دور) — اختياري.",
      "• نتائج الجولات: وقت البدء والانتهاء والنقاط اللي اتعدّت واللي فاتت.",
      "• الحوادث: النوع، القسم، المكان، الخطورة، الوصف، الوقت، وملاحظة صوتية لو اتسجلت.",
      "• إعدادات التنبيهات والفحص الدوري.",
      "مفيش أي بيانات بتتبعت لأي سيرفر في الوضع الحالي، ومفيش ربط بأنظمة المستشفى.",
      "",
      "المطلوب موافقة عليه:",
      "١) استخدام التطبيق كأداة تنظيم داخل المنشأة (مش جهاز طبي ومش بديل عن سياسات السلامة).",
      "٢) توزيع اللينك على العاملين المعنيين، والموافقة على اسم المنشأة في التطبيق.",
      "٣) لو مطلوب ربط بأنظمة المنشأة (نظام الحوادث/الأمن) أو تشغيل متزامن بين أجهزة: موافقة إدارة المستشفى وتنسيق مع IT.",
      "",
      "بيانات التواصل: " + (p.name || "—") + (p.role ? " — " + p.role : "") + (h.name ? " — " + h.name : ""),
      "",
      "ملاحظة: التطبيق أداة توعية وتنظيم، ومش بديل عن سياسات المستشفى وإجراءات الطوارئ المعتمدة."
    ].join("\n");
  }

  MK.views.multi = function (root) {
    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>التشغيل في أكتر من مستشفى</h2><p>فيه وضعين: وضع محلي شغال دلوقتي على كل جهاز لوحده، ووضع متزامن بين الأجهزة — ده لسه مش مفعّل.</p></div>' +

      '<div class="card"><div class="row-between"><h3>' + ico("home") + " الوضع الحالي (بدون سيرفر)</h3><span class=\"mini-tag t-safety\">شغال</span></div>" +
      '<ol class="steps">' +
      "<li>كل البيانات محفوظة على جهازك بس — جولات، حوادث، تسجيلات صوتية، وتقارير.</li>" +
      "<li>لو بتشتغل في أكتر من مستشفى: ضيف المستشفى من الإعدادات، واعمل بروفايل لكل واحد — كل بروفايل بياناته منفصلة.</li>" +
      "<li>للنقل أو الاحتفاظ بنسخة: الإعدادات ← صدّر نسخة JSON. وللاسترجاع: استورد نسخة JSON.</li>" +
      "<li>لمشاركة تقرير: تحليل الحوادث ← تقرير وردية أو أسبوعي ← انسخ أو شارك كنص.</li>" +
      "<li>لو زميل عايز يستخدمه: يفتح نفس اللينك على جهازه ويبدأ من عنده — البيانات مش بتتشارك تلقائيًا.</li>" +
      "</ol></div>" +

      '<div class="card"><div class="row-between"><h3>' + ico("lock") + " الوضع المتزامن بين الأجهزة</h3><span class=\"mini-tag t-high\">مش مفعّل</span></div>" +
      '<p class="muted">إدارة المنشأة موافقة مبدئيًا على النسخة المتزامنة. الخطوة الجاية: سيرفر وحسابات وصلاحيات — وده محتاج البنية دي:</p>' +
      '<ol class="steps">' +
      "<li>سيرفر وقاعدة بيانات (استضافة معتمدة من IT المستشفى).</li>" +
      "<li>حسابات وصلاحيات: مين يشوف حوادث مين، ومين يعتمد التقرير.</li>" +
      "<li>تشفير الاتصال (HTTPS) وتشفير البيانات المخزنة.</li>" +
      "<li>سياسة احتفاظ وحذف للبيانات (مدة الحفظ، مين يقدر يحذف، نسخ احتياطي).</li>" +
      "<li>موافقة إدارة المستشفى وتنسيق مع IT، وأي موافقات قانونية على بيانات المنشأة.</li>" +
      "<li>الربط بأنظمة المنشأة (نظام الحوادث/الأمن) لو اتقرر — بيحتاج وصول رسمي وتكامل معتمد.</li>" +
      "<li>تجربة محدودة في قسم واحد قبل التعميم.</li>" +
      "</ol>" +
      '<p class="warn-line">الوضع ده مش مفعّل في التطبيق دلوقتي — مفيش أي اتصال بأي سيرفر. البنية الحالية بتحفظ hospital_id و profile_id و updated_at على كل سجل، وطبقة البيانات (DataService) جاهزة بواجهة get/save/merge، عشان الربط يبقى خطوة واحدة لما السيرفر يجهز.</p>' +
      '<button class="btn btn-ghost2 btn-block" id="goLogin" type="button">' + ico("lock") + " تسجيل الدخول (قريبًا)</button></div>" +

      '<div class="card"><h3>' + ico("copy") + " ملف المتطلبات</h3>" +
      '<p class="muted">نص جاهز تقدمه لإدارة المستشفى: إيه التطبيق، إيه البيانات اللي بيخزّنها، وإيه المطلوب موافقة عليه.</p>' +
      '<button class="btn btn-primary btn-block" id="reqCopy" type="button">' + ico("copy") + " جهّز ملف المتطلبات</button>" +
      '<button class="btn btn-ghost2 btn-block" id="reqShare" type="button">' + ico("share") + " شارك النص</button></div>" +
      '<p class="tiny-note">' + esc(DISCLAIMER) + "</p>" +
      "</section>";

    root.querySelector("#goLogin").onclick = function () { MK.go("login"); };
    root.querySelector("#reqCopy").onclick = function () { MK.copy(requirementsText(), "ملف المتطلبات اتنسخ"); };
    root.querySelector("#reqShare").onclick = function () { MK.share("ملف المتطلبات", requirementsText()); };
  };

  /* ---------------- تسجيل الدخول (قريبًا) ---------------- */
  MK.views.login = function (root) {
    var c = window.DataService ? DataService.remoteContract() : { status: "not_configured", endpoints: [], tables: [] };
    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>تسجيل الدخول</h2><p>الحسابات هتكون للمزامنة بين أجهزة الفريق. لسه مش مفعّلة — التطبيق دلوقتي شغال محلي بالكامل.</p></div>' +
      '<div class="card"><label class="lbl">البريد الإلكتروني</label>' +
      '<input class="input" type="email" placeholder="name@hospital.example" disabled>' +
      '<label class="lbl">كلمة السر</label>' +
      '<input class="input" type="password" placeholder="••••••••" disabled>' +
      '<button class="btn btn-primary btn-block" type="button" disabled style="opacity:.55">قريبًا</button>' +
      '<p class="tiny-note">مفيش أي مفتاح أو خدمة خارجية متصلة بالتطبيق. أول ما السيرفر يجهز بموافقة المنشأة، هيتفعّل التسجيل والمزامنة من هنا.</p></div>' +
      '<div class="card"><h3>' + ico("info") + " العقد الجاهز للربط</h3>" +
      '<p class="muted">واجهة الخدمة في التطبيق: get / save / merge لكل نوع سجل (جولات، حوادث) بمفاتيح hospital_id و profile_id.</p>' +
      '<p class="tiny-note" style="direction:ltr;text-align:left">' + esc(c.endpoints.join(" · ")) + "</p></div>" +
      "</section>";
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
      '<span class="muted">أفضل نتيجة: ' + (state.best ? ar(state.best) + " من " + ar(QUIZ.length) : "—") + "</span></div>" +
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
