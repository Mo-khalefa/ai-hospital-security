/* الشبكة لأمر واحد بس: فحص لو فيه نسخة أحدث.
   بيقرأ ملف واحد ثابت (version.json) وقت الفتح. مفيش أي بيانات بتطلع من الجهاز.
   من غير نت: التطبيق بيفتح ويشتغل عادي، بدون أي رسالة أو تأخير. */
(function () {
  var MK = window.MK;
  if (!MK) return;

  var APP = window.MK_APP || { versionCode: 0, versionName: "" };
  var K_LAST = "mkai.net.last", K_DISMISS = "mkai.upd.dismiss";

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

  MK.appInfo = APP;
  MK.lastCheck = function () { try { return JSON.parse(get(K_LAST) || "null"); } catch (e) { return null; } };

  function parse(d) {
    if (!d || typeof d !== "object") return null;
    var vc = parseInt(d.versionCode, 10);
    if (!vc) return null;
    return {
      versionCode: vc,
      versionName: String(d.versionName || ""),
      url: String(d.url || ""),
      note: String(d.note || "")
    };
  }

  /* ملف التحديث على الموقع الثابت. جوه التطبيق المسار النسبي بيوصل لأصل محلي
     (appassets) ومفيش فيه version.json، فالرابط المطلق هو اللي بيشتغل على الجهاز. */
  var UPDATE_URL = "https://mo-khalefa.github.io/ai-hospital-security/version.json";
  function grab(url) {
    return fetch(url, { cache: "no-store", mode: "cors" })
      .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); });
  }
  MK.checkNet = function () {
    if (!window.fetch) return Promise.resolve(null);
    return grab(UPDATE_URL + "?t=" + Date.now())
      .catch(function () { return grab("version.json?t=" + Date.now()); })
      .then(function (d) {
        var v = parse(d);
        if (v) set(K_LAST, JSON.stringify(v));
        return v;
      })
      .catch(function () { return MK.lastCheck(); });   // فشل الفحص ما بيمنعش التطبيق
  };

  function dismissedToday(vc) {
    try {
      var d = JSON.parse(get(K_DISMISS) || "null");
      return d && d.vc === vc && d.day === new Date().toISOString().slice(0, 10);
    } catch (e) { return false; }
  }

  MK.showUpdate = function (v) {
    if (!v || v.versionCode <= (APP.versionCode || 0)) return false;
    if (dismissedToday(v.versionCode)) return false;
    if (document.getElementById("updBar")) return true;
    var b = document.createElement("div");
    b.id = "updBar";
    b.className = "updbar";
    b.innerHTML = '<span class="upd-txt">يوجد تحديث جديد' + (v.versionName ? " (" + MK.esc(v.versionName) + ")" : "") + "</span>" +
      '<button class="upd-go" type="button" id="updGo">تحديث</button>' +
      '<button class="upd-later" type="button" id="updLater">لاحقًا</button>';
    document.body.insertBefore(b, document.body.firstChild);
    document.body.classList.add("has-upd");
    b.querySelector("#updGo").onclick = function () {
      var url = v.url || "";
      if (!url) { MK.toast("لينك التحديث مش متاح دلوقتي"); return; }
      if (window.AndroidBridge && AndroidBridge.openUrl) { try { AndroidBridge.openUrl(url); return; } catch (e) { } }
      window.open(url, "_blank");
    };
    b.querySelector("#updLater").onclick = function () {
      set(K_DISMISS, JSON.stringify({ vc: v.versionCode, day: new Date().toISOString().slice(0, 10) }));
      var el = document.getElementById("updBar");
      if (el) el.parentNode.removeChild(el);
      document.body.classList.remove("has-upd");
    };
    return true;
  };

  MK.netInit = function () {
    MK.checkNet().then(function (v) { if (v) MK.showUpdate(v); }).catch(function () { });
  };

  /* فحص التحديث مش بس عند الفتح: كمان أول ما النت يرجع، وأول ما التطبيق يرجع للمقدمة.
     فيه حد أدنى ساعة بين أي فحصين، والفشل ما بيعملش أي حاجة ولا بيوقف التطبيق. */
  var K_CHECKED = "mkai.net.checkedAt";
  var MIN_GAP = 60 * 60 * 1000;
  function dueNow() {
    var t = 0;
    try { t = parseInt(get(K_CHECKED) || "0", 10) || 0; } catch (e) { t = 0; }
    return (Date.now() - t) >= MIN_GAP;
  }
  function quietCheck() {
    if (!navigator.onLine) return;
    if (!dueNow()) return;
    try { set(K_CHECKED, String(Date.now())); } catch (e) { }
    MK.netInit();
  }
  MK.netQuietCheck = quietCheck;

  window.addEventListener("load", function () {
    setTimeout(function () { try { MK.netInit(); try { set(K_CHECKED, String(Date.now())); } catch (e) { } } catch (e) { } }, 1200);
  });
  window.addEventListener("online", function () { setTimeout(quietCheck, 800); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") setTimeout(quietCheck, 600);
  });
})();
