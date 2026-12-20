/* ===== طبقة البيانات — واجهة واحدة للوضع المحلي والوضع المتزامن =====
   الاستخدام:
     DataService.list("incidents", scope)   → مصفوفة السجلات
     DataService.save("incidents", record)  → حفظ/تحديث سجل
     DataService.merge("incidents", rows)   → دمج دفعة سجلات
     DataService.remove("incidents", id, scope)
   كل سجل بيحمل: id, hospital_id, profile_id, created_at, updated_at.
   الوضع الحالي "local": التخزين على الجهاز بس.
   الوضع "remote" لسه غير مهيّأ — بيرجع خطأ واضح لحد ما يتم ربط السيرفر بعقده. */
(function () {
  "use strict";
  var KEY = "mkai.app.v2";
  var KINDS = ["rounds", "incidents"];
  var DS = { mode: "local", kinds: KINDS, remote: { baseUrl: null, configured: false } };

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function persist(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }
  function scopeOf(scope) {
    var mk = window.MK;
    return {
      hospital_id: (scope && scope.hospital_id) || (mk && mk.activeHospital ? mk.activeHospital().id : null),
      profile_id: (scope && scope.profile_id) || (mk && mk.activeProfile ? mk.activeProfile().id : null)
    };
  }

  DS.list = function (kind, scope) {
    if (KINDS.indexOf(kind) < 0) throw new Error("unknown kind: " + kind);
    var d = load(), sc = scopeOf(scope), out = [];
    Object.keys(d.store || {}).forEach(function (pid) {
      var arr = (d.store[pid] && d.store[pid][kind]) || [];
      arr.forEach(function (r) {
        if (r.profile_id && r.profile_id !== sc.profile_id) return;
        if (r.hospital_id && r.hospital_id !== sc.hospital_id) return;
        out.push(r);
      });
    });
    return out.sort(function (a, b) { return String(b.updated_at || "").localeCompare(String(a.updated_at || "")); });
  };

  DS.save = function (kind, rec) {
    if (KINDS.indexOf(kind) < 0) throw new Error("unknown kind: " + kind);
    if (!rec || !rec.id) throw new Error("record needs id");
    var d = load(), sc = scopeOf(rec);
    var pid = rec.profile_id || sc.profile_id;
    if (!d.store) d.store = {};
    if (!d.store[pid]) d.store[pid] = { rounds: [], incidents: [] };
    if (!Array.isArray(d.store[pid][kind])) d.store[pid][kind] = [];
    var now = new Date().toISOString();
    var row = Object.assign({}, rec, {
      hospital_id: rec.hospital_id || sc.hospital_id,
      profile_id: pid,
      created_at: rec.created_at || now,
      updated_at: now
    });
    var arr = d.store[pid][kind];
    var i = arr.findIndex(function (x) { return x.id === row.id; });
    if (i >= 0) arr[i] = Object.assign({}, arr[i], row); else arr.push(row);
    persist(d);
    return row;
  };

  DS.merge = function (kind, rows) {
    var n = 0;
    (rows || []).forEach(function (r) { DS.save(kind, r); n++; });
    return n;
  };

  DS.remove = function (kind, id, scope) {
    var d = load(), sc = scopeOf(scope), removed = false;
    Object.keys(d.store || {}).forEach(function (pid) {
      var arr = d.store[pid][kind] || [];
      var before = arr.length;
      d.store[pid][kind] = arr.filter(function (r) { return r.id !== id; });
      if (d.store[pid][kind].length !== before) removed = true;
    });
    if (removed) persist(d);
    return removed;
  };

  DS.exportAll = function () {
    var d = load();
    return {
      app: "ta2min", version: 2, exportedAt: new Date().toISOString(),
      hospitals: d.hospitals || [], profiles: d.profiles || [],
      activeId: d.activeId || null, store: d.store || {}
    };
  };

  DS.importAll = function (obj) {
    if (!obj || !Array.isArray(obj.profiles) || !obj.store) throw new Error("invalid backup");
    persist({ hospitals: obj.hospitals || [], profiles: obj.profiles, activeId: obj.activeId || (obj.profiles[0] && obj.profiles[0].id), store: obj.store });
    return true;
  };

  /* الوضع المتزامن — واجهة جاهزة، غير مربوطة بأي خدمة */
  DS.remoteContract = function () {
    return {
      status: "not_configured",
      note: "لسه مفيش سيرفر. أول ما العقد (endpoints/جداول) يوصل، التنفيذ بيتم هنا: auth + list/save/merge لكل نوع سجل.",
      endpoints: ["POST /auth/login", "GET /:hospital/rounds", "POST /:hospital/rounds", "GET /:hospital/incidents", "POST /:hospital/incidents", "POST /sync/merge"],
      tables: ["hospitals", "profiles", "rounds", "incidents", "incident_audio"],
      keys: ["hospital_id", "profile_id", "id", "updated_at"]
    };
  };

  DS.login = function () {
    return Promise.reject(new Error("not_configured"));
  };

  window.DataService = DS;
})();
