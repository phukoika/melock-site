(function () {
  var saved = localStorage.getItem("melock.lang");
  var lang = saved === "vi" || saved === "en" ? saved : navigator.language.toLowerCase().indexOf("vi") === 0 ? "vi" : "en";
  function apply(next) {
    lang = next;
    document.documentElement.lang = next;
    localStorage.setItem("melock.lang", next);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.set === next);
    });
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".lang button");
    if (btn) apply(btn.dataset.set);
  });
  document.addEventListener("DOMContentLoaded", function () { apply(lang); });
  document.documentElement.lang = lang;
})();
