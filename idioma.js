// Elige el idioma de la página: el que el visitante escogió antes, o el de su navegador (español o inglés).
// También acepta #es o #en al final de la dirección.
(function () {
  var root = document.documentElement;
  function set(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set") === lang ? "true" : "false");
    }
    var t = root.getAttribute("data-title-" + lang);
    if (t) document.title = t;
    try { localStorage.setItem("idioma", lang); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem("idioma"); } catch (e) {}
  var hash = (location.hash || "").replace("#", "");
  var nav = (navigator.language || "es").toLowerCase();
  var lang = hash === "es" || hash === "en" ? hash : (saved || (nav.indexOf("es") === 0 ? "es" : "en"));
  set(lang);
  document.addEventListener("DOMContentLoaded", function () {
    set(root.getAttribute("data-lang"));
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () { set(this.getAttribute("data-set")); });
    }
  });
})();
