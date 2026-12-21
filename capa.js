/* الإجراءات التصحيحية (CAPA): كل نقطة تفشل في جولة بتعمل إجراء تصحيحي بمسؤول وميعاد وإغلاق بإثبات. */
(function () {
  var MK = window.MK;
  if (!MK) return;

  function st() { return MK.state; }
  function list() {
    if (!st().capas) st().capas = [];
    return st().capas;
  }
  function today() { return new Date().toISOString().slice(0, 10); }
  function addDays(days) {
    var d = new Date(); d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }
  function isOverdue(c) {
    return c.status !== "closed" && c.due && c.due < today();
  }
  function daysToClose(c) {
    if (!c.closedAt || !c.created) return null;
    return Math.max(0, Math.round((new Date(c.closedAt) - new Date(c.created)) / 86400000));
  }

  MK.capaAll = list;
  MK.capaOverdue = function () { return list().filter(isOverdue); };
  MK.capaIsOverdue = isOverdue;

  /* إنشاء إجراءات من جولة محفوظة */
  MK.onRoundSaved = function (round) {
    if (!round) return 0;
    var missed = round.missed || [];
    var made = 0;
    missed.forEach(function (code) {
      var p = MK.pointByCode(code);
      var openSame = list().filter(function (c) {
        return c.code === code && c.status !== "closed";
      })[0];
      if (openSame) return;                        // مفيش تكرار لنفس النقطة وهي لسه مفتوحة
      list().push({
        id: "ca" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        code: code,
        text: p ? p.t : code,
        dept: p ? p.dept : "",
        deptId: p ? (p.id.indexOf("ql-") === 0 ? p.id.split("-")[1] : p.id.split("-")[0]) : "",
        clause: p ? MK.clauseOf(p) : "",
        high: !!(p && p.high),
        roundId: round.id,
        roundType: round.type || "security",
        desc: p ? p.t : code,
        owner: "",
        due: addDays(p && p.high ? 7 : 14),
        status: "open",
        created: new Date().toISOString(),
        closedAt: null,
        closedBy: "",
        closeNote: "",
        photoId: null
      });
      made++;
    });
    if (made) MK.save();
    return made;
  };

  /* حذف جولة: نسأل عن الإجراءات المرتبطة */
  MK.deleteRound = function (id) {
    var linked = list().filter(function (c) { return c.roundId === id; });
    if (!linked.length) {
      if (!confirm("تحذف الجولة دي؟")) return;
      st().rounds = st().rounds.filter(function (r) { return r.id !== id; });
      MK.save(); MK.render(); MK.toast("اتحذفت الجولة");
      return;
    }
    var body = MK.sheet("حذف جولة",
      '<p class="muted">الجولة دي عليها <b>' + MK.ar(linked.length) + '</b> إجراء تصحيحي. تحب تعمل إيه فيهم؟</p>' +
      '<button class="btn btn-primary btn-block" id="keepCapa" type="button">احذف الجولة واسيب الإجراءات</button>' +
      '<button class="btn btn-ghost2 btn-block" id="delCapa" type="button">احذف الجولة والإجراءات المرتبطة بيها</button>' +
      '<button class="btn btn-text btn-block" id="cancelDel" type="button">إلغاء</button>');
    body.querySelector("#cancelDel").onclick = MK.closeSheet;
    function done(dropCapas) {
      st().rounds = st().rounds.filter(function (r) { return r.id !== id; });
      if (dropCapas) st().capas = list().filter(function (c) { return c.roundId !== id; });
      MK.save(); MK.closeSheet(); MK.render();
      MK.toast(dropCapas ? "اتحذفت الجولة والإجراءات" : "اتحذفت الجولة — الإجراءات باقية");
    }
    body.querySelector("#keepCapa").onclick = function () { done(false); };
    body.querySelector("#delCapa").onclick = function () { done(true); };
  };

  /* ---------- الشاشة ---------- */
  var filter = "all", q = "";

  MK.views.capas = function (root) {
    var all = list();
    var open = all.filter(function (c) { return c.status === "open"; }).length;
    var prog = all.filter(function (c) { return c.status === "progress"; }).length;
    var closed = all.filter(function (c) { return c.status === "closed"; });
    var late = all.filter(isOverdue).length;
    var closedDays = closed.map(daysToClose).filter(function (x) { return x !== null; });
    var avg = closedDays.length ? Math.round(closedDays.reduce(function (a, b) { return a + b; }, 0) / closedDays.length) : null;

    var rows = all.slice().reverse().filter(function (c) {
      if (filter === "open" && c.status !== "open") return false;
      if (filter === "progress" && c.status !== "progress") return false;
      if (filter === "closed" && c.status !== "closed") return false;
      if (filter === "late" && !isOverdue(c)) return false;
      if (q) {
        var hay = (c.text + " " + c.code + " " + c.owner + " " + c.dept + " " + (c.clause || "")).toLowerCase();
        if (hay.indexOf(q.toLowerCase()) < 0) return false;
      }
      return true;
    });

    function card(c) {
      var late2 = isOverdue(c);
      var stLabel = c.status === "closed" ? "مقفول" : (c.status === "progress" ? "جاري" : "مفتوح");
      return '<article class="card capa ' + (late2 ? "late" : "") + '">' +
        '<div class="row-between"><span class="mini-tag t-' + (c.roundType || "security") + '">' + MK.esc(c.dept || "غير محدد") + "</span>" +
        '<span class="pill ' + (c.status === "closed" ? "ok" : (late2 ? "warn" : "")) + '">' + stLabel + (late2 ? " · متأخر" : "") + "</span></div>" +
        '<p class="capa-t">' + MK.esc(c.desc || c.text) + "</p>" +
        '<div class="capa-meta"><span class="code-inline">' + MK.esc(c.code) + "</span>" +
        (c.clause ? ' <span class="mini-tag t-clause">جهار ' + MK.esc(c.clause) + "</span>" : "") +
        (c.high ? ' <span class="mini-tag t-high">خطورة عالية</span>' : "") + "</div>" +
        '<div class="capa-meta"><span>' + MK.ico("user") + " " + (c.owner ? MK.esc(c.owner) : '<b class="warn-txt">مفيش مسؤول</b>') + "</span>" +
        "<span>" + MK.ico("clock") + " الاستحقاق: " + MK.fmtDate(c.due) + "</span></div>" +
        (c.status === "closed"
          ? '<p class="ok-line">' + MK.ico("check") + " اتقفل " + MK.fmtDate(c.closedAt) + (c.closedBy ? " — " + MK.esc(c.closedBy) : "") + "</p>" +
            (c.closeNote ? '<p class="tiny-note">إثبات الإغلاق: ' + MK.esc(c.closeNote) + "</p>" : "") +
            (c.photoId ? '<div class="photo-row"><img class="photo-thumb" data-cphoto="' + c.photoId + '" alt="إثبات الإغلاق"></div>' : "")
          : '<div class="inc-actions">' +
            '<button class="btn btn-ghost2" type="button" data-own="' + c.id + '">مسؤول وميعاد</button>' +
            (c.status === "open" ? '<button class="btn btn-text" type="button" data-prog="' + c.id + '">ابدأ التنفيذ</button>' : "") +
            '<button class="btn btn-primary" type="button" data-close="' + c.id + '">اقفل بإثبات</button></div>') +
        "</article>";
    }

    root.innerHTML = '<section class="pad">' +
      '<div class="row-between"><h2>الإجراءات التصحيحية</h2><span class="muted">' + MK.ar(all.length) + " إجراء</span></div>" +
      '<div class="dash capa-stats">' +
      '<div class="stat-card"><span>مفتوح</span><b>' + MK.ar(open) + "</b></div>" +
      '<div class="stat-card"><span>جاري</span><b>' + MK.ar(prog) + "</b></div>" +
      '<div class="stat-card ' + (late ? "warn" : "") + '"><span>متأخر</span><b>' + MK.ar(late) + "</b></div>" +
      '<div class="stat-card"><span>متوسط أيام الإغلاق</span><b>' + (avg === null ? "—" : MK.ar(avg)) + "</b></div>" +
      "</div>" +
      '<div class="chips-row" id="capaFilter">' +
      [["all", "الكل"], ["open", "مفتوح"], ["progress", "جاري"], ["late", "متأخر"], ["closed", "مقفول"]].map(function (f) {
        return '<button class="chip-btn' + (filter === f[0] ? " on" : "") + '" type="button" data-f="' + f[0] + '">' + f[1] + "</button>";
      }).join("") + "</div>" +
      '<input class="input" id="capaSearch" placeholder="ابحث بالكود أو القسم أو المسؤول" value="' + MK.esc(q) + '">' +
      (rows.length ? rows.map(card).join("") : '<div class="card empty"><p>مفيش إجراءات في الفلتر ده.</p><p class="muted">أي نقطة تفشل في جولة بيتعملها إجراء تصحيحي تلقائي.</p></div>') +
      "</section>";

    root.querySelectorAll("[data-f]").forEach(function (b) {
      b.onclick = function () { filter = b.dataset.f; MK.render(); };
    });
    var srch = root.querySelector("#capaSearch");
    srch.oninput = function () { q = srch.value; MK.render(); };

    root.querySelectorAll("[data-prog]").forEach(function (b) {
      b.onclick = function () {
        var c = list().filter(function (x) { return x.id === b.dataset.prog; })[0];
        if (!c) return;
        c.status = "progress"; MK.save(); MK.render(); MK.toast("بدأ التنفيذ");
      };
    });
    root.querySelectorAll("[data-own]").forEach(function (b) {
      b.onclick = function () { ownerSheet(list().filter(function (x) { return x.id === b.dataset.own; })[0]); };
    });
    root.querySelectorAll("[data-close]").forEach(function (b) {
      b.onclick = function () { closeSheet(list().filter(function (x) { return x.id === b.dataset.close; })[0]); };
    });
    root.querySelectorAll("img[data-cphoto]").forEach(function (img) {
      MK.getClip(img.dataset.cphoto).then(function (blob) { if (blob) img.src = URL.createObjectURL(blob); });
    });
  };

  function ownerSheet(c) {
    if (!c) return;
    var body = MK.sheet("مسؤول وميعاد",
      '<label class="lbl" for="caOwner">المسؤول</label>' +
      '<input class="input" id="caOwner" value="' + MK.esc(c.owner || "") + '" placeholder="اسم المسؤول">' +
      '<label class="lbl" for="caDue">تاريخ الاستحقاق</label>' +
      '<input class="input" id="caDue" type="date" value="' + MK.esc(c.due || "") + '">' +
      '<label class="lbl" for="caDesc">وصف الإجراء</label>' +
      '<textarea class="input" id="caDesc" rows="3">' + MK.esc(c.desc || "") + "</textarea>" +
      '<button class="btn btn-primary btn-block" id="caSave" type="button">حفظ</button>');
    body.querySelector("#caSave").onclick = function () {
      c.owner = body.querySelector("#caOwner").value.trim();
      c.due = body.querySelector("#caDue").value || c.due;
      c.desc = body.querySelector("#caDesc").value.trim() || c.text;
      MK.save(); MK.closeSheet(); MK.render(); MK.toast("اتحفظ");
    };
  }

  var photoBuf = null;
  function closeSheet(c) {
    if (!c) return;
    photoBuf = null;
    var body = MK.sheet("إغلاق الإجراء",
      '<p class="muted">' + MK.esc(c.desc || c.text) + "</p>" +
      '<label class="lbl" for="clNote">إثبات الإغلاق (مطلوب)</label>' +
      '<textarea class="input" id="clNote" rows="3" placeholder="إيه اللي اتعمل بالظبط وامتى"></textarea>' +
      '<label class="lbl" for="clBy">اللي أغلق الإجراء</label>' +
      '<input class="input" id="clBy" value="' + MK.esc(MK.activeProfile().name || "") + '">' +
      '<div class="rec-row"><button class="btn btn-ghost2" id="clPhoto" type="button">' + MK.ico("camera") + " صورة إثبات (اختياري)</button>" +
      '<button class="btn btn-text danger" id="clPhotoDel" type="button" hidden>امسح الصورة</button></div>' +
      '<div id="clPrev"></div>' +
      '<button class="btn btn-primary btn-block" id="clGo" type="button">اقفل الإجراء</button>');
    var photoInput = document.createElement("input");
    photoInput.type = "file"; photoInput.accept = "image/*"; photoInput.hidden = true;
    document.body.appendChild(photoInput);
    MK.onCapaPhoto = function (path) {
      if (!path) { MK.toast("مش قادر أفتح الكاميرا"); return; }
      fetch(path).then(function (r) { return r.blob(); }).then(function (b) { setPrev(b); }).catch(function () { MK.toast("مش قادر أقرأ الصورة"); });
    };
    function setPrev(blob) {
      photoBuf = blob;
      body.querySelector("#clPrev").innerHTML = '<img class="photo-thumb" src="' + URL.createObjectURL(blob) + '" alt="إثبات">';
      body.querySelector("#clPhotoDel").hidden = false;
    }
    body.querySelector("#clPhoto").onclick = function () {
      if (window.AndroidBridge && AndroidBridge.capturePhoto) {
        try { AndroidBridge.capturePhoto(); return; } catch (e) { }
      }
      photoInput.click();
    };
    photoInput.onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (f) setPrev(f);
    };
    body.querySelector("#clPhotoDel").onclick = function () {
      photoBuf = null; body.querySelector("#clPrev").innerHTML = ""; body.querySelector("#clPhotoDel").hidden = true;
    };
    body.querySelector("#clGo").onclick = function () {
      var note = body.querySelector("#clNote").value.trim();
      if (note.length < 5) { MK.toast("اكتب إثبات الإغلاق الأول"); return; }
      var pid = photoBuf ? "cp" + Date.now() : null;
      function finish() {
        c.status = "closed";
        c.closedAt = new Date().toISOString();
        c.closedBy = body.querySelector("#clBy").value.trim();
        c.closeNote = note;
        c.photoId = pid;
        MK.save(); MK.closeSheet(); MK.render(); MK.toast("الإجراء اتقفل");
      }
      if (pid) {
        var guard = setTimeout(finish, 2500);
        MK.putClip(pid, photoBuf).then(function () { clearTimeout(guard); finish(); }, function () { clearTimeout(guard); finish(); });
      } else finish();
    };
  }

  /* بطاقة على الرئيسية + شارة المتأخر */
  var origHome = MK.views.home;
  MK.views.home = function (root) {
    origHome(root);
    var all = list();
    if (!all.length) return;
    var late = all.filter(isOverdue).length;
    var open = all.filter(function (c) { return c.status !== "closed"; }).length;
    var card = document.createElement("div");
    card.className = "card capa-home";
    card.innerHTML = '<div class="row-between"><div><b>الإجراءات التصحيحية</b>' +
      '<div class="muted tiny-note">' + MK.ar(open) + " مفتوح" + (late ? " · " + MK.ar(late) + " متأخر" : "") + "</div></div>" +
      (late ? '<span class="pill warn">' + MK.ar(late) + " متأخر</span>" : '<span class="pill ok">' + MK.ar(open) + "</span>") + "</div>";
    card.onclick = function () { MK.go("capas"); };
    var anchor = root.querySelector(".dash");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(card, anchor.nextSibling);
    else root.querySelector("section").appendChild(card);
  };
})();
