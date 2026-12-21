/* مكان واحد لاسم التطبيق: غيّر name/ar/by هنا وبس. */
window.BRAND = {
  name: "The Shield Ai — Hospitals",   /* الاسم الإنجليزي — بيظهر في الهيدر والسبلاش وعنوان الصفحة */
  ar: "الدرع لتأمين المستشفيات",             /* الاسم العربي — بيظهر تحت الاسم الإنجليزي */
  by: "Mo Khalefa Ai"      /* سطر المصمم + الحقوق */
};
(function () {
  var B = window.BRAND;
  function apply() {
    document.title = B.name + " | " + B.ar;
    Array.prototype.forEach.call(document.querySelectorAll("[data-brand]"), function (el) {
      var v = B[el.getAttribute("data-brand")];
      if (v) el.textContent = v;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
  window.BRAND_APPLY = apply;
})();
