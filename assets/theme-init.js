(function () {
  try {
    var t = localStorage.getItem("surge_theme");
    if (t === "light" || t === "dark") {
      document.documentElement.setAttribute("data-theme", t);
    }
  } catch (_) {}
})();
