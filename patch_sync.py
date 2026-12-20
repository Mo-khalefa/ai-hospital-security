# 1) clean data-service helper
p = 'data-service.js'
s = open(p, encoding='utf-8').read()
old = '''  function storeFor(d, profileId) {
    if (!d.store) d.store = {};
    if (!d.store[profileId]) d.store[profileId] = { rounds: [], incidents: [] };
    if (!Array.isArray(d.store[profileId][kindSafe])) d.store[profileId][kindSafe] = [];
    return d.store[profileId];
  }
  var kindSafe = "rounds";

'''
assert old in s
s = s.replace(old, '')
open(p, 'w', encoding='utf-8').write(s)

# 2) rename record keys in app.js
p = 'app.js'
s = open(p, encoding='utf-8').read()
s = s.replace('        hospitalId: MK.activeHospital().id,\n        profileId: MK.activeProfile().id,',
              '        hospital_id: MK.activeHospital().id,\n        profile_id: MK.activeProfile().id,\n        created_at: cur.startedAt,\n        updated_at: new Date().toISOString(),')
s = s.replace('          hospitalId: MK.activeHospital().id, profileId: MK.activeProfile().id,',
              '          hospital_id: MK.activeHospital().id, profile_id: MK.activeProfile().id,')
open(p, 'w', encoding='utf-8').write(s)

# 3) login route + view, multi page update
p = 'app.js'
s = open(p, encoding='utf-8').read()
old = '''    multi: { title: "التشغيل في أكتر من مستشفى", back: "settings" },'''
new = '''    multi: { title: "التشغيل في أكتر من مستشفى", back: "settings" },
    login: { title: "تسجيل الدخول", back: "multi" },'''
assert old in s
s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)

p = 'app2.js'
s = open(p, encoding='utf-8').read()

old_intro = '''      '<div class="card"><div class="row-between"><h3>' + ico("lock") + " الوضع المتزامن بين الأجهزة</h3><span class=\\"mini-tag t-high\\">مش مفعّل</span></div>' +
      '<p class="muted">لو المستشفى طلبت إن الفريق يشوف نفس الجولات والحوادث على أجهزة مختلفة، ده محتاج البنية دي:</p>' +'''
new_intro = '''      '<div class="card"><div class="row-between"><h3>' + ico("lock") + " الوضع المتزامن بين الأجهزة</h3><span class=\\"mini-tag t-high\\">مش مفعّل</span></div>' +
      '<p class="muted">إدارة المنشأة موافقة مبدئيًا على النسخة المتزامنة. الخطوة الجاية: سيرفر وحسابات وصلاحيات — وده محتاج البنية دي:</p>' +'''
assert old_intro in s
s = s.replace(old_intro, new_intro)

old_warn = '''      '<p class="warn-line">الوضع ده مش شغال في التطبيق دلوقتي. البنية الحالية بتحفظ معرّف المستشفى ومعرّف البروفايل على كل سجل، عشان المزامنة تبقى أسهل لما تتعمل بموافقة.</p></div>' +'''
new_warn = '''      '<p class="warn-line">الوضع ده مش مفعّل في التطبيق دلوقتي — مفيش أي اتصال بأي سيرفر. البنية الحالية بتحفظ hospital_id و profile_id و updated_at على كل سجل، وطبقة البيانات (DataService) جاهزة بواجهة get/save/merge، عشان الربط يبقى خطوة واحدة لما السيرفر يجهز.</p>' +
      '<button class="btn btn-ghost2 btn-block" id="goLogin" type="button">' + ico("lock") + " تسجيل الدخول (قريبًا)</button></div>' +'''
assert old_warn in s
s = s.replace(old_warn, new_warn)

old_hook = '''    root.querySelector("#reqCopy").onclick = function () { MK.copy(requirementsText(), "ملف المتطلبات اتنسخ"); };'''
new_hook = '''    root.querySelector("#goLogin").onclick = function () { MK.go("login"); };
    root.querySelector("#reqCopy").onclick = function () { MK.copy(requirementsText(), "ملف المتطلبات اتنسخ"); };'''
assert old_hook in s
s = s.replace(old_hook, new_hook)

# add login view before training anchor
anchor = '  /* ---------------- التدريب ---------------- */'
login = r'''  /* ---------------- تسجيل الدخول (قريبًا) ---------------- */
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

'''
s = s.replace(anchor, login + anchor, 1)
open(p, 'w', encoding='utf-8').write(s)

# 4) index.html: add data-service script + bump v6
p = 'index.html'
s = open(p, encoding='utf-8').read()
s = s.replace('<script src="app2.js?v=5"></script>', '<script src="app2.js?v=5"></script>\n<script src="data-service.js?v=1"></script>')
for a, b in [('styles.css?v=5', 'styles.css?v=6'), ('data.js?v=5', 'data.js?v=6'), ('app.js?v=5', 'app.js?v=6'), ('app2.js?v=5', 'app2.js?v=6')]:
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)

# 5) sw.js: cache data-service + bump
p = 'sw.js'
s = open(p, encoding='utf-8').read()
s = s.replace('"app2.js?v=5"', '"app2.js?v=6", "data-service.js?v=1"')
s = s.replace('mkai-v5', 'mkai-v6').replace('?v=5', '?v=6')
open(p, 'w', encoding='utf-8').write(s)
print("sync layer wired")
