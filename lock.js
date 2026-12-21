/* قفل البروفايل: رقم سري ٤ أرقام لكل بروفايل، مخزّن كـhash (PBKDF2-SHA256) مش نص صريح. */
(function () {
  var MK = window.MK;
  if (!MK) return;

  function hex(bytes) {
    return Array.prototype.map.call(new Uint8Array(bytes), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function unhex(h) {
    var a = new Uint8Array(h.length / 2);
    for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16);
    return a;
  }
  function randomSalt() {
    var a = new Uint8Array(16);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return hex(a);
  }
  function derive(pin, saltHex) {
    if (!window.crypto || !window.crypto.subtle) return Promise.reject(new Error("no-crypto"));
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(String(pin)), { name: "PBKDF2" }, false, ["deriveBits"])
      .then(function (k) {
        return crypto.subtle.deriveBits({ name: "PBKDF2", salt: unhex(saltHex), iterations: 120000, hash: "SHA-256" }, k, 256);
      })
      .then(function (bits) { return hex(bits); });
  }

  var openThisSession = {};
  var suppressAsk = false;

  function byId(id) {
    var s = MK.state;
    for (var i = 0; i < s.profiles.length; i++) if (s.profiles[i].id === id) return s.profiles[i];
    return null;
  }

  var L = MK.lock = {
    has: function (p) { return !!(p && p.pin); },
    isLocked: function (id) { var p = byId(id); return !!p && !!p.pin && !openThisSession[p.id]; },
    lockedProfiles: function () {
      return MK.state.profiles.filter(function (p) { return !!p.pin; });
    },
    waitLeft: function (p) {
      if (!p || !p.lockUntil) return 0;
      var left = Math.ceil((p.lockUntil - Date.now()) / 1000);
      return left > 0 ? left : 0;
    },
    setPin: function (id, pin) {
      var p = byId(id);
      if (!p) return Promise.reject(new Error("no-profile"));
      var salt = randomSalt();
      return derive(pin, salt).then(function (hash) {
        p.pin = hash;
        p.pinSalt = salt;
        p.pinAt = new Date().toISOString();
        p.tries = 0;
        p.lockUntil = 0;
        openThisSession[p.id] = true;
        MK.save();
        return true;
      });
    },
    removePin: function (id) {
      var p = byId(id);
      if (!p) return;
      delete p.pin; delete p.pinSalt; delete p.pinAt; delete p.tries; delete p.lockUntil;
      openThisSession[p.id] = true;
      MK.save();
    },
    unlock: function (id, pin) {
      var p = byId(id);
      if (!p || !p.pin) return Promise.resolve(true);
      var wait = L.waitLeft(p);
      if (wait) return Promise.reject({ wait: wait });
      return derive(pin, p.pinSalt || "").then(function (hash) {
        if (hash === p.pin) {
          p.tries = 0; p.lockUntil = 0;
          openThisSession[p.id] = true;
          MK.save();
          return true;
        }
        p.tries = (p.tries || 0) + 1;
        if (p.tries >= 3) { p.tries = 0; p.lockUntil = Date.now() + 30000; }
        MK.save();
        throw { tries: p.tries, wait: L.waitLeft(p) };
      });
    },
    ask: ask,
    forget: forget
  };

  /* ---------- الواجهة ---------- */
  function wrapEl() {
    var w = document.getElementById("lockWrap");
    if (!w) {
      w = document.createElement("div");
      w.id = "lockWrap";
      w.className = "lockwrap";
      document.body.appendChild(w);
    }
    return w;
  }
  function hide() {
    var w = document.getElementById("lockWrap");
    if (w && w.parentNode) w.parentNode.removeChild(w);
  }

  function ask() {
    var p = byId(MK.state.activeId);
    if (!p || !p.pin || openThisSession[p.id]) { hide(); return; }
    if (L.lockedProfiles().length > 1) showPicker();
    else showPad(p);
  }

  function showPicker() {
    var w = wrapEl();
    var rows = L.lockedProfiles().map(function (p) {
      return '<button class="btn btn-ghost2 btn-block" type="button" data-pick="' + p.id + '">' +
        MK.esc(p.name || "بدون اسم") + (p.role ? " · " + MK.esc(p.role) : "") + "</button>";
    }).join("");
    w.innerHTML = '<div class="lockbox">' +
      '<img class="lock-logo" src="icon-192.png?v=16" alt="">' +
      "<h2>مين اللي بيفتح؟</h2>" +
      '<p class="muted">كل بروفايل ليه رقمه السري وبياناته لوحده.</p>' +
      '<div class="lock-list">' + rows + "</div></div>";
    w.querySelectorAll("[data-pick]").forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.pick;
        if (id !== MK.state.activeId) {
          suppressAsk = true;
          MK.switchProfile(id);
          suppressAsk = false;
        }
        showPad(byId(id));
      };
    });
  }

  function showPad(p) {
    var w = wrapEl();
    var buf = "";
    var multi = L.lockedProfiles().length > 1;
    w.innerHTML = '<div class="lockbox">' +
      '<img class="lock-logo" src="icon-192.png?v=16" alt="">' +
      "<h2>" + MK.esc(p.name || "بروفايل") + "</h2>" +
      '<p class="muted">' + (p.role ? MK.esc(p.role) + " · " : "") + "اكتب الرقم السري</p>" +
      '<div class="lock-dots" id="lockDots"><i></i><i></i><i></i><i></i></div>' +
      '<p class="lock-err" id="lockErr"></p>' +
      '<div class="lock-pad" id="lockPad">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button type="button" data-k="' + n + '">' + n + "</button>"; }).join("") +
      '<button type="button" class="lock-forgot" data-forgot="1">نسيت الرقم؟</button>' +
      '<button type="button" data-k="0">0</button>' +
      '<button type="button" class="lock-del" data-k="del">⌫</button>' +
      "</div>" +
      (multi ? '<button class="btn btn-text" type="button" id="lockOther">بروفايل تاني</button>' : "") +
      "</div>";

    var dots = w.querySelectorAll("#lockDots i");
    var err = w.querySelector("#lockErr");
    var pad = w.querySelector("#lockPad");

    function paint() {
      Array.prototype.forEach.call(dots, function (d, i) { d.className = i < buf.length ? "on" : ""; });
    }
    function freeze(sec) {
      pad.style.pointerEvents = "none";
      pad.style.opacity = ".5";
      var left = sec;
      err.textContent = "استنى " + MK.ar(left) + " ثانية وحاول تاني";
      var t = setInterval(function () {
        left--;
        if (left <= 0) { clearInterval(t); pad.style.pointerEvents = ""; pad.style.opacity = ""; err.textContent = ""; }
        else err.textContent = "استنى " + MK.ar(left) + " ثانية وحاول تاني";
      }, 1000);
    }
    var w0 = L.waitLeft(p);
    if (w0) freeze(w0);

    function submit() {
      L.unlock(p.id, buf).then(function () {
        hide();
        MK.render();
        MK.toast("أهلًا " + (p.name || ""));
      }).catch(function (e) {
        buf = "";
        paint();
        if (e && e.wait) freeze(e.wait);
        else if (e && e.tries) err.textContent = "الرقم غلط — فاضل " + MK.ar(3 - e.tries) + " محاولة";
        else err.textContent = "الرقم غلط";
      });
    }

    pad.querySelectorAll("[data-k]").forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.k;
        if (k === "del") buf = buf.slice(0, -1);
        else if (buf.length < 4) buf += k;
        paint();
        if (buf.length === 4) submit();
      };
    });
    pad.querySelector("[data-forgot]").onclick = function () { forget(p); };
    var other = w.querySelector("#lockOther");
    if (other) other.onclick = showPicker;
  }

  function forget(p) {
    var body = MK.sheet("نسيت الرقم؟",
      '<p class="muted">لو ده جهازك، اكتب كلمة <b>امسح</b> تحت وهنشيل القفل بس. بيانات البروفايل — الجولات والحوادث والتسجيلات — هتفضل زي ما هي.</p>' +
      '<label class="lbl" for="forgetWord">كلمة التأكيد</label>' +
      '<input class="input" id="forgetWord" placeholder="اكتب: امسح">' +
      '<button class="btn btn-primary btn-block" id="forgetGo" type="button">شيل القفل</button>');
    body.querySelector("#forgetGo").onclick = function () {
      var v = body.querySelector("#forgetWord").value.trim();
      if (v !== "امسح") { MK.toast("اكتب كلمة «امسح» للتأكيد"); return; }
      L.removePin(p.id);
      MK.closeSheet();
      hide();
      MK.render();
      MK.toast("القفل اتشال — البيانات زي ما هي");
    };
  }

  /* كل تبديل بروفايل يعدّي على القفل */
  var origSwitch = MK.switchProfile;
  MK.switchProfile = function (id) {
    origSwitch(id);
    if (!suppressAsk && L.isLocked(id)) ask();
  };

  /* بطاقة القفل في الإعدادات، بعد كارت البروفايلات */
  var origSettings = MK.views.settings;
  MK.views.settings = function (root) {
    origSettings(root);
    var anchor = root.querySelector("[data-pname]");
    var card = anchor ? anchor.closest(".card") : null;
    var box = document.createElement("div");
    box.className = "card";
    var rows = MK.state.profiles.map(function (p) {
      var locked = !!p.pin;
      return '<div class="row-between gap"><div><b>' + MK.esc(p.name || "بدون اسم") + "</b>" +
        (p.role ? ' <span class="muted">· ' + MK.esc(p.role) + "</span>" : "") +
        '<div class="muted tiny-note">' + (locked ? "مقفول برقم سري" : "مفتوح") + "</div></div>" +
        (locked
          ? '<button class="btn btn-text danger" type="button" data-unpin="' + p.id + '">شيل القفل</button>'
          : '<button class="btn btn-ghost2" type="button" data-setpin="' + p.id + '">اقفل البروفايل</button>') +
        "</div>";
    }).join("");
    box.innerHTML = "<h3>قفل البروفايل</h3>" +
      '<p class="muted">كل بروفايل يقدر ياخد رقم سري ٤ أرقام. القفل بيمنع الفتح بس — بيانات كل بروفايل لوحدها زي ما هي.</p>' + rows;
    if (card && card.parentNode) card.parentNode.insertBefore(box, card.nextSibling);
    else (root.querySelector("section") || root).appendChild(box);

    box.querySelectorAll("[data-setpin]").forEach(function (b) {
      b.onclick = function () { askNewPin(byId(b.dataset.setpin)); };
    });
    box.querySelectorAll("[data-unpin]").forEach(function (b) {
      b.onclick = function () {
        var p = byId(b.dataset.unpin);
        MK.sheet("شيل القفل", '<p class="muted">هيتشال الرقم السري من ' + MK.esc(p.name || "البروفايل") + ' والبيانات تفضل زي ما هي.</p>' +
          '<button class="btn btn-primary btn-block" id="unpinGo" type="button">شيل القفل</button>');
        document.querySelector("#unpinGo").onclick = function () {
          L.removePin(p.id); MK.closeSheet(); MK.render(); MK.toast("القفل اتشال");
        };
      };
    });
  };

  function askNewPin(p) {
    if (!p) return;
    if (!window.crypto || !window.crypto.subtle) { MK.toast("القفل محتاج اتصال آمن (https)"); return; }
    var body = MK.sheet("اقفل البروفايل",
      '<p class="muted">اختار رقم سري ٤ أرقام لـ' + MK.esc(p.name || "البروفايل") + '.</p>' +
      '<label class="lbl" for="pin1">الرقم السري</label>' +
      '<input class="input num" id="pin1" type="tel" inputmode="numeric" maxlength="4" placeholder="••••">' +
      '<label class="lbl" for="pin2">تأكيد الرقم</label>' +
      '<input class="input num" id="pin2" type="tel" inputmode="numeric" maxlength="4" placeholder="••••">' +
      '<button class="btn btn-primary btn-block" id="pinSave" type="button">احفظ القفل</button>');
    body.querySelector("#pinSave").onclick = function () {
      var a = body.querySelector("#pin1").value.trim();
      var b = body.querySelector("#pin2").value.trim();
      if (!/^\d{4}$/.test(a)) { MK.toast("الرقم لازم ٤ أرقام"); return; }
      if (a !== b) { MK.toast("الرقمين مش زي بعض"); return; }
      L.setPin(p.id, a).then(function () {
        MK.closeSheet(); MK.render(); MK.toast("البروفايل اتقفل");
      }).catch(function () { MK.toast("مش قادر أشغّل التشفير على المتصفح ده"); });
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () { if (L.isLocked(MK.state.activeId)) ask(); }, 1900);
  });
})();
