/* بوليش: يخلي الحقل اللي بيتكتب فيه فوق الكيبورد، ويظبط الشاشات القصيرة */
(function () {
  var MK = window.MK;
  if (!MK) return;

  function isField(el) {
    if (!el || !el.tagName) return false;
    var t = el.tagName.toLowerCase();
    return t === "input" || t === "textarea" || t === "select";
  }

  document.addEventListener("focusin", function (e) {
    if (!isField(e.target)) return;
    document.body.classList.add("keyboard-open");
    setTimeout(function () {
      try { e.target.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (err) { }
    }, 280);
  });
  document.addEventListener("focusout", function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (!isField(a)) document.body.classList.remove("keyboard-open");
    }, 120);
  });

  // شاشة قصيرة/كيبورد: نضمن إن الفوتر مش مدفون تحت الشريط
  window.addEventListener("resize", function () {
    var h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    document.body.classList.toggle("short-screen", h < 560);
  });
})();
