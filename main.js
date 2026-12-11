(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};
  var numero = String(cfg.whatsappNumero || "").replace(/\D/g, "");
  if (numero) {
    var wa = "https://wa.me/" + numero + (cfg.whatsappMensagem ? "?text=" + encodeURIComponent(cfg.whatsappMensagem) : "");
    document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
      el.setAttribute("href", wa); el.setAttribute("target", "_blank");
    });
  }
  document.querySelectorAll("[data-instagram]").forEach(function (el) {
    if (cfg.instagramUrl) el.setAttribute("href", cfg.instagramUrl);
  });
  var botao = document.querySelector(".menu-toggle"), menu = document.getElementById("menu-principal");
  if (botao && menu) {
    var fechar = function () { menu.classList.remove("is-open"); botao.setAttribute("aria-expanded", "false"); botao.setAttribute("aria-label", "Abrir menu"); };
    botao.addEventListener("click", function () {
      var a = menu.classList.toggle("is-open");
      botao.setAttribute("aria-expanded", a ? "true" : "false");
      botao.setAttribute("aria-label", a ? "Fechar menu" : "Abrir menu");
    });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", fechar); });
  }
  var hoje = new Date().getDay();
  document.querySelectorAll("[data-dia]").forEach(function (l) {
    if (Number(l.getAttribute("data-dia")) === hoje) {
      l.classList.add("is-today");
      var s = document.createElement("span"); s.className = "tag-hoje"; s.textContent = "Hoje";
      l.querySelector("th").appendChild(s);
    }
  });
})();
