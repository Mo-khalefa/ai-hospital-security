/* وحدة التعليم والتدريب — Mo Khalefa Ai
   كل حاجة على الجهاز: فريق، دروس، جلسات، كفاءات، توجيه، خطة سنوية، وتقارير.
   البيانات كلها من edu-data.js — تقدر تضيف درس أو بند كفاءة من غير كود. */
(function () {
  var MK = window.MK;
  if (!MK) return;
  var ar = MK.ar, esc = MK.esc, uid = MK.uid;

  /* البيانات جاية من ملفات const — بنقراها بأمان بدل window.* */
  var CONST = {};
  try { CONST.lessons = EDU_LESSONS; } catch (e) { CONST.lessons = []; }
  try { CONST.topics = EDU_TOPICS; } catch (e) { CONST.topics = []; }
  try { CONST.comps = EDU_COMPETENCIES; } catch (e) { CONST.comps = []; }
  try { CONST.orient = EDU_ORIENTATION; } catch (e) { CONST.orient = []; }
  try { CONST.quiz = QUIZ; } catch (e) { CONST.quiz = []; }

  /* ---------- الحالة ---------- */
  function blankEdu() {
    return {
      staff: [],
      sessions: [],
      comps: [],
      orient: [],
      plan: { year: new Date().getFullYear(), items: [] },
      settings: { passMark: 70, refresherMonths: 12 }
    };
  }
  MK.edu = function () {
    var s = MK.state;
    if (!s.edu) s.edu = blankEdu();
    var e = s.edu;
    if (!e.staff) e.staff = [];
    if (!e.sessions) e.sessions = [];
    if (!e.comps) e.comps = [];
    if (!e.orient) e.orient = [];
    if (!e.plan) e.plan = { year: new Date().getFullYear(), items: [] };
    if (!e.settings) e.settings = { passMark: 70, refresherMonths: 12 };
    return e;
  };
  function save() { MK.save(); }

  function lessons() {
    var out = CONST.lessons.slice();
    out.unshift({
      id: "les-ai-basics", topic: "quality", title: "الاختبار الأساسي (عرض التطبيق)", minutes: 10,
      quiz: CONST.quiz.map(function (q) {
        return { q: q.q || q.t || "", o: q.opts || q.o || q.options || [], c: typeof q.a === "number" ? q.a : (q.c || 0), why: q.why || "" };
      })
    });
    return out;
  }
  function lessonById(id) {
    return lessons().filter(function (l) { return l.id === id; })[0] || null;
  }
  function topicName(id) {
    var t = CONST.topics.filter(function (x) { return x.id === id; })[0];
    return t ? t.name : "";
  }
  function staffById(id) {
    return MK.edu().staff.filter(function (s) { return s.id === id; })[0] || null;
  }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  /* نتيجة موظف في درس معين: أحدث جلسة */
  function lastResult(staffId, lessonId) {
    var best = null;
    MK.edu().sessions.forEach(function (se) {
      if (lessonId && se.lessonId !== lessonId) return;
      var r = (se.results || {})[staffId];
      if (!r) return;
      if (!best || new Date(se.at) > new Date(best.at)) best = { at: se.at, score: r.score, passed: r.passed, lessonId: se.lessonId };
    });
    return best;
  }
  function monthsSince(iso) {
    var d = new Date(iso), n = new Date();
    return (n.getFullYear() - d.getFullYear()) * 12 + (n.getMonth() - d.getMonth());
  }
  function overdue(st) {
    var e = MK.edu();
    var r = lastResult(st.id);
    if (!r) return true;
    if (!r.passed) return true;                       // محاولة فاشلة مش بتعتبر إتمام
    return monthsSince(r.at) >= (e.settings.refresherMonths || 12);
  }

  /* ---------- الهب ---------- */
  MK.views.training = function (root) {
    var e = MK.edu();
    var done = e.sessions.length;
    var staffN = e.staff.length;
    var passedAll = e.staff.filter(function (s) { return !overdue(s); }).length;
    var rate = staffN ? pct(passedAll, staffN) : 0;

    function card(route, icon, title, sub, badge) {
      return '<button class="big-btn" type="button" data-go="' + route + '">' +
        '<span class="big-ico">' + MK.ico(icon) + "</span>" +
        '<span class="big-txt"><b>' + title + "</b><small>" + sub + "</small></span>" +
        (badge ? '<span class="mini-tag">' + badge + "</span>" : "") +
        '<span class="big-arrow">›</span></button>';
    }

    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>التعليم والتدريب</h2><p>' +
      (staffN ? ar(staffN) + " فرد في الفريق · " + ar(done) + " جلسة متسجلة · " + ar(rate) + "٪ مكتملين"
              : "ضيف فريقك الأول، وبعدها سجّل الجلسات والكفاءات.") +
      "</p></div>" +
      '<div class="dash">' +
      '<div class="stat-card"><span>الفريق</span><b class="txt">' + ar(staffN) + "</b></div>" +
      '<div class="stat-card"><span>الجلسات</span><b class="txt">' + ar(done) + "</b></div>" +
      '<div class="stat-card"><span>مستحق تدريب</span><b class="txt">' + ar(e.staff.filter(overdue).length) + "</b></div>" +
      '<div class="stat-card wide"><span>نسبة الاكتمال</span><b class="txt">' + ar(rate) + "٪</b></div>" +
      "</div>" +
      card("eduLessons", "book", "مكتبة الدروس", ar(lessons().length) + " درس — مكافحة عدوى، سلامة، CPR، الكراش، DC، الفنتات، قرح الفراش") +
      card("eduStaff", "list", "فريق التدريب", staffN ? ar(staffN) + " فرد" : "ضيف الأسماء والأقسام والوظائف") +
      card("eduSession", "play", "جلسة تدريب", "اختار درس والفريق اللي حاضر، وكل واحد ياخد الأسئلة") +
      card("eduRecords", "check", "سجلات الفريق", "اللي خلّص، واللي مستحق، ونسبة كل قسم") +
      card("eduComp", "mask", "تقييم الكفاءات", "بنود كل وظيفة ودرجة كل فرد") +
      card("eduOrient", "door", "توجيه الموظف الجديد", "قائمة التوجيه لأي حد جديد") +
      card("eduPlan", "clock", "الخطة السنوية والاحتياجات", "خطة السنة واحتياجات التدريب") +
      card("eduReport", "share", "تقارير للاعتماد", "ملف فرد أو تقرير الفريق — جاهز للملف") +
      '<p class="tiny-note">كل حاجة محفوظة على الجهاز بس، ومفيش حسابات ولا مزامنة.</p>' +
      "</section>";
    root.querySelectorAll("[data-go]").forEach(function (b) {
      b.onclick = function () { MK.go(b.dataset.go); };
    });
  };

  /* ---------- الدروس ---------- */
  MK.views.eduLessons = function (root) {
    var byTopic = {};
    lessons().forEach(function (l) { (byTopic[l.topic] = byTopic[l.topic] || []).push(l); });
    var html = Object.keys(byTopic).map(function (t) {
      return '<p class="subhead">' + esc(topicName(t) || t) + "</p>" + byTopic[t].map(function (l) {
        return '<button class="dept-row" type="button" data-lesson="' + l.id + '">' +
          '<span class="dept-ico">' + MK.ico("book") + "</span>" +
          '<span class="dept-txt"><b>' + esc(l.title) + "</b><small>" +
          ar(l.minutes || 10) + " دقيقة · " + ar((l.cards || []).length) + " كارت · " + ar((l.quiz || []).length) + " سؤال</small></span>" +
          '<span class="big-arrow">›</span></button>';
      }).join("");
    }).join("");
    root.innerHTML = '<section class="pad">' + html + "</section>";
    root.querySelectorAll("[data-lesson]").forEach(function (b) {
      b.onclick = function () { MK.go("eduLesson/" + b.dataset.lesson); };
    });
  };

  MK.views.eduLesson = function (root, id) {
    var l = lessonById(id);
    if (!l) { MK.go("eduLessons"); return; }
    var cards = (l.cards || []).map(function (c, i) {
      return '<div class="card"><b>' + ar(i + 1) + ". " + esc(c.t) + "</b><p>" + esc(c.b) + "</p></div>";
    }).join("");
    var quizHtml = (l.quiz || []).map(function (q, qi) {
      return '<div class="card" data-q="' + qi + '"><b>' + esc(q.q) + "</b>" +
        (q.o || []).map(function (o, oi) {
          return '<button class="btn btn-ghost2 btn-block" type="button" data-ans="' + qi + ":" + oi + '">' + esc(o) + "</button>";
        }).join("") + "</div>";
    }).join("");
    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>' + esc(l.title) + "</h2><p>" + esc(topicName(l.topic)) + " · " + ar(l.minutes || 10) + " دقيقة</p></div>" +
      cards +
      (quizHtml ? '<p class="subhead">أسئلة الدرس</p><div id="quizBox">' + quizHtml + "</div>" +
        '<button class="btn btn-primary btn-block" id="lessonDone" type="button">خلصت الدرس</button>' : "") +
      "</section>";
    var answers = {};
    root.querySelectorAll("[data-ans]").forEach(function (b) {
      b.onclick = function () {
        var p = b.dataset.ans.split(":");
        var qi = +p[0], oi = +p[1];
        answers[qi] = oi;
        var card = root.querySelector('[data-q="' + qi + '"]');
        var q = l.quiz[qi];
        card.querySelectorAll("[data-ans]").forEach(function (x) {
          var xo = +x.dataset.ans.split(":")[1];
          x.classList.remove("on");
          if (xo === q.c) x.style.borderColor = "var(--accent)";
        });
        if (oi === q.c) b.classList.add("on");
        MK.toast(oi === q.c ? "صح" : "الإجابة الصح متظللة");
      };
    });
    var doneBtn = root.querySelector("#lessonDone");
    if (doneBtn) doneBtn.onclick = function () {
      var qs = l.quiz || [];
      var right = qs.filter(function (q, i) { return answers[i] === q.c; }).length;
      MK.toast("نتيجتك " + ar(right) + " من " + ar(qs.length));
      MK.go("eduLessons");
    };
  };

  /* ---------- الفريق ---------- */
  MK.views.eduStaff = function (root) {
    var e = MK.edu();
    var rows = e.staff.map(function (s) {
      var r = lastResult(s.id);
      return '<button class="dept-row" type="button" data-staff="' + s.id + '">' +
        '<span class="dept-ico">' + MK.ico("mask") + "</span>" +
        '<span class="dept-txt"><b>' + esc(s.name) + "</b><small>" + esc(s.dept || "بدون قسم") +
        (s.job ? " · " + esc(s.job) : "") + " · " +
        (r ? "آخر تدريب " + MK.fmtDate(r.at) + " (" + ar(r.score) + "٪)" : "لسه مفيش تدريب") + "</small></span>" +
        (overdue(s) ? '<span class="mini-tag t-high">مستحق</span>' : "") +
        '<span class="big-arrow">›</span></button>';
    }).join("");
    root.innerHTML = '<section class="pad">' +
      (e.staff.length ? '<div class="dept-list">' + rows + "</div>" : '<div class="card"><p>لسه مفيش أفراد. ضيف أول فرد من تحت.</p></div>') +
      '<button class="btn btn-primary btn-block" id="addStaff" type="button">' + MK.ico("plus") + " ضيف فرد</button>" +
      '<p class="tiny-note">الفريق هنا منفصل عن بروفايلات التطبيق: دول الموظفين اللي بيتدربوا.</p>' +
      "</section>";
    root.querySelectorAll("[data-staff]").forEach(function (b) {
      b.onclick = function () { MK.go("eduRecord/" + b.dataset.staff); };
    });
    root.querySelector("#addStaff").onclick = function () {
      var body = MK.sheet("فرد جديد",
        '<label class="lbl">الاسم</label><input id="stName" class="input" placeholder="اسم الموظف">' +
        '<label class="lbl">القسم</label><input id="stDept" class="input" placeholder="مثال: العناية">' +
        '<label class="lbl">الوظيفة</label>' +
        '<div class="chips-row" id="stJobs">' + CONST.comps.map(function (c, i) {
          return '<button class="chip-btn' + (i === 0 ? " on" : "") + '" type="button" data-job="' + esc(c.job) + '">' + esc(c.job) + "</button>";
        }).join("") + "</div>" +
        '<button class="btn btn-primary btn-block" id="stSave" type="button">احفظ</button>');
      var job = CONST.comps[0].job || "";
      body.querySelectorAll("[data-job]").forEach(function (b) {
        b.onclick = function () {
          body.querySelectorAll("[data-job]").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on"); job = b.dataset.job;
        };
      });
      body.querySelector("#stSave").onclick = function () {
        var name = body.querySelector("#stName").value.trim();
        if (!name) { MK.toast("اكتب الاسم"); return; }
        e.staff.push({
          id: uid("st"), name: name, dept: body.querySelector("#stDept").value.trim(),
          job: job, joinedAt: new Date().toISOString()
        });
        save(); MK.closeSheet(); MK.render(); MK.toast("اتضاف");
      };
    };
  };

  /* ---------- جلسة تدريب ---------- */
  MK.views.eduSession = function (root) {
    var e = MK.edu();
    if (!e.staff.length) {
      root.innerHTML = '<section class="pad"><div class="card"><p>ضيف الفريق الأول عشان تعمل جلسة.</p>' +
        '<button class="btn btn-primary btn-block" data-go="eduStaff" type="button">افتح الفريق</button></div></section>';
      root.querySelector("[data-go]").onclick = function () { MK.go("eduStaff"); };
      return;
    }
    var lessonRows = lessons().map(function (l) {
      return '<option value="' + l.id + '">' + esc(l.title) + "</option>";
    }).join("");
    var staffRows = e.staff.map(function (s) {
      return '<label class="chk"><input type="checkbox" data-att="' + s.id + '" checked> ' + esc(s.name) +
        " <small>(" + esc(s.dept || "-") + ")</small></label>";
    }).join("");
    root.innerHTML = '<section class="pad">' +
      '<div class="card"><h3>جلسة جديدة</h3>' +
      '<label class="lbl">الدرس</label><select id="seLesson" class="input">' + lessonRows + "</select>" +
      '<label class="lbl">المدرب</label><input id="seTrainer" class="input" placeholder="اسم المدرب">' +
      '<label class="lbl">الحاضرين</label>' + staffRows +
      '<button class="btn btn-primary btn-block" id="seStart" type="button">ابدأ الجلسة</button></div>' +
      '<p class="tiny-note">كل فرد بياخد نفس الأسئلة على نفس الجهاز، والنتيجة بتتسجل باسمه.</p>' +
      "</section>";
    root.querySelector("#seStart").onclick = function () {
      var lessonId = root.querySelector("#seLesson").value;
      var trainer = root.querySelector("#seTrainer").value.trim();
      var ids = Array.prototype.slice.call(root.querySelectorAll("[data-att]"))
        .filter(function (c) { return c.checked; }).map(function (c) { return c.dataset.att; });
      if (!ids.length) { MK.toast("اختار حاضر واحد على الأقل"); return; }
      runSession(root, lessonId, trainer, ids, 0, {});
    };
  };

  function runSession(root, lessonId, trainer, ids, idx, results) {
    var l = lessonById(lessonId);
    if (idx >= ids.length) {
      var e = MK.edu();
      var pass = e.settings.passMark || 70;
      var sess = {
        id: uid("se"), at: new Date().toISOString(), lessonId: lessonId, trainer: trainer,
        attendees: ids.slice(), passMark: pass, results: results
      };
      e.sessions.push(sess); save();
      var rows = ids.map(function (id) {
        var s = staffById(id) || { name: "?" };
        var r = results[id] || { score: 0, passed: false };
        return "<li>" + esc(s.name) + " — " + ar(r.score) + "٪ " + (r.passed ? "✔️" : "✖️") + "</li>";
      }).join("");
      MK.sheet("خلصت الجلسة",
        '<p>الدرس: <b>' + esc(l.title) + "</b></p><ul>" + rows + "</ul>" +
        '<p class="muted">النجاح من ' + ar(pass) + "٪</p>" +
        '<button class="btn btn-primary btn-block" id="seOk" type="button">تمام</button>');
      document.querySelector("#seOk").onclick = function () { MK.closeSheet(); MK.go("training"); };
      return;
    }
    var st = staffById(ids[idx]) || { name: "?" };
    var qs = (l.quiz || []).slice();
    var i = 0, right = 0;
    function step() {
      if (i >= qs.length) {
        var score = pct(right, qs.length);
        results[ids[idx]] = { score: score, passed: score >= (MK.edu().settings.passMark || 70) };
        MK.closeSheet();
        runSession(root, lessonId, trainer, ids, idx + 1, results);
        return;
      }
      var q = qs[i];
      var body = MK.sheet(st.name + " — سؤال " + ar(i + 1) + " من " + ar(qs.length),
        '<p class="muted">' + esc(l.title) + "</p><h4>" + esc(q.q) + "</h4>" +
        (q.o || []).map(function (o, oi) {
          return '<button class="btn btn-ghost2 btn-block" type="button" data-o="' + oi + '">' + esc(o) + "</button>";
        }).join(""));
      body.querySelectorAll("[data-o]").forEach(function (b) {
        b.onclick = function () {
          if (+b.dataset.o === q.c) right++;
          MK.closeSheet(); i++; step();
        };
      });
    }
    step();
  }

  /* ---------- سجلات الفريق ---------- */
  MK.views.eduRecords = function (root) {
    var e = MK.edu();
    var rows = e.staff.map(function (s) {
      var r = lastResult(s.id);
      return '<button class="dept-row" type="button" data-staff="' + s.id + '">' +
        '<span class="dept-ico">' + MK.ico("check") + "</span>" +
        '<span class="dept-txt"><b>' + esc(s.name) + "</b><small>" +
        (r ? "آخر تدريب " + MK.fmtDate(r.at) + " · " + ar(r.score) + "٪" : "لسه مفيش تدريب") + "</small></span>" +
        (overdue(s) ? '<span class="mini-tag t-high">مستحق</span>' : '<span class="mini-tag t-safety">تمام</span>') +
        '<span class="big-arrow">›</span></button>';
    }).join("");
    root.innerHTML = '<section class="pad">' +
      (e.staff.length ? '<div class="dept-list">' + rows + "</div>" : '<div class="card"><p>مفيش فريق مسجل.</p></div>') +
      "</section>";
    root.querySelectorAll("[data-staff]").forEach(function (b) {
      b.onclick = function () { MK.go("eduRecord/" + b.dataset.staff); };
    });
  };

  MK.views.eduRecord = function (root, id) {
    var s = staffById(id);
    if (!s) { MK.go("eduRecords"); return; }
    var e = MK.edu();
    var sess = e.sessions.filter(function (se) { return se.results && se.results[s.id]; });
    var rows = sess.map(function (se) {
      var l = lessonById(se.lessonId) || { title: se.lessonId };
      var r = se.results[s.id];
      return "<li>" + MK.fmtDate(se.at) + " — " + esc(l.title) + " — " + ar(r.score) + "٪ " + (r.passed ? "✔️" : "✖️") + "</li>";
    }).join("");
    var comps = e.comps.filter(function (c) { return c.staffId === s.id; });
    var compHtml = comps.length ? comps.map(function (c) {
      return "<li>" + MK.fmtDate(c.at) + " — " + esc(c.item) + " — " + esc(c.result) + "</li>";
    }).join("") : "<li>لسه مفيش تقييم كفاءة</li>";
    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>' + esc(s.name) + "</h2><p>" + esc(s.dept || "-") + (s.job ? " · " + esc(s.job) : "") + "</p></div>" +
      '<div class="card"><h3>الجلسات</h3>' + (rows ? "<ul>" + rows + "</ul>" : "<p>لسه مفيش جلسات.</p>") + "</div>" +
      '<div class="card"><h3>الكفاءات</h3><ul>' + compHtml + "</ul></div>" +
      '<button class="btn btn-primary btn-block" id="pdfStaff" type="button">ملف التدريب PDF</button>' +
      '<button class="btn btn-ghost2 btn-block" id="orientStaff" type="button">قائمة التوجيه</button>' +
      "</section>";
    root.querySelector("#pdfStaff").onclick = function () { staffPdf(s); };
    root.querySelector("#orientStaff").onclick = function () { MK.go("eduOrient/" + s.id); };
  };

  function staffPdf(s) {
    var e = MK.edu();
    var lines = [];
    lines.push("ملف تدريب — " + s.name);
    lines.push("القسم: " + (s.dept || "-") + " | الوظيفة: " + (s.job || "-"));
    lines.push("تاريخ الانضمام: " + MK.fmtDate(s.joinedAt));
    lines.push("");
    lines.push("الجلسات:");
    var any = false;
    e.sessions.forEach(function (se) {
      var r = se.results && se.results[s.id];
      if (!r) return;
      any = true;
      var l = lessonById(se.lessonId) || { title: se.lessonId };
      lines.push("- " + MK.fmtDate(se.at) + " | " + l.title + " | " + r.score + "% | " + (r.passed ? "ناجح" : "لم يجتز"));
    });
    if (!any) lines.push("- لا يوجد");
    lines.push("");
    lines.push("الكفاءات:");
    var anyC = false;
    e.comps.filter(function (c) { return c.staffId === s.id; }).forEach(function (c) {
      anyC = true;
      lines.push("- " + MK.fmtDate(c.at) + " | " + c.item + " | " + c.result);
    });
    if (!anyC) lines.push("- لا يوجد");
    lines.push("");
    lines.push("حالة التجديد: " + (overdue(s) ? "مستحق" : "ساري") + " (كل " + e.settings.refresherMonths + " شهر)");
    lines.push("");
    lines.push("© Mo Khalefa Ai 2027");
    MK.savePdf("ملف تدريب — " + s.name, lines.join("\n"));
  }

  /* ---------- الكفاءات ---------- */
  MK.views.eduComp = function (root) {
    var e = MK.edu();
    var groups = CONST.comps.map(function (g) {
      var rows = g.items.map(function (it) {
        var done = e.comps.filter(function (c) { return c.item === it && c.result === "منفذ"; }).length;
        return '<button class="dept-row" type="button" data-item="' + esc(it) + '">' +
          '<span class="dept-ico">' + MK.ico("check") + "</span>" +
          '<span class="dept-txt"><b>' + esc(it) + "</b><small>" + ar(done) + " فرد منفذ</small></span>" +
          '<span class="big-arrow">›</span></button>';
      }).join("");
      return '<p class="subhead">' + esc(g.job) + "</p>" + rows;
    }).join("");
    root.innerHTML = '<section class="pad">' + groups + "</section>";
    root.querySelectorAll("[data-item]").forEach(function (b) {
      b.onclick = function () {
        var item = b.dataset.item;
        if (!e.staff.length) { MK.toast("ضيف الفريق الأول"); return; }
        var body = MK.sheet("تقييم: " + item,
          e.staff.map(function (s) {
            return '<div class="row-between"><span>' + esc(s.name) + '</span><span class="row gap">' +
              '<button class="btn btn-ghost2" type="button" data-ok="' + s.id + '">منفذ</button>' +
              '<button class="btn btn-text danger" type="button" data-no="' + s.id + '">محتاج تدريب</button></span></div>';
          }).join(""));
        function record(sid, result) {
          e.comps.push({ id: uid("cp"), staffId: sid, item: item, result: result, at: new Date().toISOString() });
          save(); MK.toast("اتسجل"); MK.closeSheet(); MK.render();
        }
        body.querySelectorAll("[data-ok]").forEach(function (x) { x.onclick = function () { record(x.dataset.ok, "منفذ"); }; });
        body.querySelectorAll("[data-no]").forEach(function (x) { x.onclick = function () { record(x.dataset.no, "محتاج تدريب"); }; });
      };
    });
  };

  /* ---------- التوجيه ---------- */
  MK.views.eduOrient = function (root, id) {
    var e = MK.edu();
    var s = id ? staffById(id) : null;
    if (!s) {
      if (!e.staff.length) { root.innerHTML = '<section class="pad"><div class="card"><p>ضيف الفريق الأول.</p></div></section>'; return; }
      s = e.staff[0];
    }
    var rec = e.orient.filter(function (o) { return o.staffId === s.id; })[0];
    var items = CONST.orient;
    var checked = rec ? (rec.items || {}) : {};
    root.innerHTML = '<section class="pad">' +
      '<div class="card soft"><h2>توجيه: ' + esc(s.name) + "</h2><p>" + esc(s.dept || "-") + "</p></div>" +
      '<div class="card">' + items.map(function (it, i) {
        return '<label class="chk"><input type="checkbox" data-oi="' + i + '"' + (checked[i] ? " checked" : "") + "> " + esc(it) + "</label>";
      }).join("") + "</div>" +
      '<button class="btn btn-primary btn-block" id="oSave" type="button">احفظ التوجيه</button>' +
      "</section>";
    root.querySelector("#oSave").onclick = function () {
      var items2 = {};
      root.querySelectorAll("[data-oi]").forEach(function (c) { if (c.checked) items2[c.dataset.oi] = true; });
      if (rec) { rec.items = items2; rec.at = new Date().toISOString(); }
      else e.orient.push({ id: uid("or"), staffId: s.id, at: new Date().toISOString(), items: items2 });
      save(); MK.toast("اتحفظ التوجيه");
    };
  };

  /* ---------- الخطة السنوية ---------- */
  MK.views.eduPlan = function (root) {
    var e = MK.edu();
    var rows = (e.plan.items || []).map(function (it, i) {
      return '<div class="row-between"><span>' + esc(it.t) + " <small>(" + esc(it.when || "-") + ")</small></span>" +
        '<button class="btn btn-text danger" type="button" data-del="' + i + '">حذف</button></div>';
    }).join("");
    root.innerHTML = '<section class="pad">' +
      '<div class="card"><h3>خطة ' + ar(e.plan.year) + "</h3>" +
      (rows || '<p class="muted">لسه مفيش بنود. ضيف احتياجات التدريب للسنة.</p>') + "</div>" +
      '<div class="card"><h3>احتياج جديد</h3>' +
      '<input id="plT" class="input" placeholder="مثال: تدريب CPR للتمريض">' +
      '<input id="plW" class="input" placeholder="التوقيت (مثال: الربع الأول)">' +
      '<button class="btn btn-primary btn-block" id="plAdd" type="button">ضيف للخطة</button></div>' +
      "</section>";
    root.querySelector("#plAdd").onclick = function () {
      var t = root.querySelector("#plT").value.trim();
      if (!t) { MK.toast("اكتب البند"); return; }
      e.plan.items.push({ t: t, when: root.querySelector("#plW").value.trim() });
      save(); MK.render();
    };
    root.querySelectorAll("[data-del]").forEach(function (b) {
      b.onclick = function () { e.plan.items.splice(+b.dataset.del, 1); save(); MK.render(); };
    });
  };

  /* ---------- تقارير ---------- */
  MK.views.eduReport = function (root) {
    var e = MK.edu();
    var byDept = {};
    e.staff.forEach(function (s) {
      var d = s.dept || "بدون قسم";
      byDept[d] = byDept[d] || { n: 0, done: 0 };
      byDept[d].n++;
      if (!overdue(s)) byDept[d].done++;
    });
    var rows = Object.keys(byDept).map(function (d) {
      var x = byDept[d];
      return '<div class="row-between"><span>' + esc(d) + "</span><b>" + ar(x.done) + " / " + ar(x.n) + "</b></div>";
    }).join("");
    root.innerHTML = '<section class="pad">' +
      '<div class="card"><h3>تقرير الفريق</h3>' + (rows || '<p class="muted">مفيش فريق.</p>') + "</div>" +
      '<button class="btn btn-primary btn-block" id="teamPdf" type="button">تقرير الفريق PDF</button>' +
      '<p class="tiny-note">التقرير بيطلع نص عربي جاهز للطباعة أو للحفظ في ملف الاعتماد.</p>' +
      "</section>";
    root.querySelector("#teamPdf").onclick = function () {
      var lines = ["تقرير تدريب الفريق", "التاريخ: " + MK.fmtDate(new Date().toISOString()), ""];
      lines.push("إجمالي الفريق: " + e.staff.length);
      lines.push("مستحق تدريب: " + e.staff.filter(overdue).length);
      lines.push("");
      Object.keys(byDept).forEach(function (d) {
        lines.push(d + ": " + byDept[d].done + " من " + byDept[d].n);
      });
      lines.push("");
      lines.push("الجلسات: " + e.sessions.length);
      lines.push("");
      lines.push("© Mo Khalefa Ai 2027");
      MK.savePdf("تقرير تدريب الفريق", lines.join("\n"));
    };
  };
})();
