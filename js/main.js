/* Mateus Alves Viegas — portfólio
   1. Animação de "extração" no hero (fonte -> campos estruturados)
   2. Revelação suave dos blocos ao rolar a página
   Ambas respeitam prefers-reduced-motion. */

(function () {
  "use strict";

  var reduced = window.matchMedia &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. extração ---------- */
  var lines  = Array.prototype.slice.call(document.querySelectorAll(".ln"));
  var fields = Array.prototype.slice.call(document.querySelectorAll(".field"));

  function showAll() {
    fields.forEach(function (f) { f.classList.add("is-in"); });
  }

  function runExtraction() {
    if (reduced || !lines.length) { showAll(); return; }

    lines.forEach(function (line, i) {
      var name = line.getAttribute("data-field");
      var field = document.querySelector('.field[data-field="' + name + '"]');

      setTimeout(function () {
        line.classList.add("is-hot");
        setTimeout(function () {
          if (field) field.classList.add("is-in");
          setTimeout(function () { line.classList.remove("is-hot"); }, 420);
        }, 200);
      }, 420 + i * 380);
    });
  }

  /* começa quando o bloco aparece, e só uma vez.
     A rede de segurança garante que os campos nunca fiquem ocultos. */
  var panel = document.querySelector(".extract");
  var started = false;

  function start() {
    if (started) { return; }
    started = true;
    runExtraction();
  }

  if (panel && "IntersectionObserver" in window) {
    var once = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { start(); once.disconnect(); }
      });
    }, { threshold: 0.12 });
    once.observe(panel);

    /* se por algum motivo o observer não disparar, mostra tudo */
    setTimeout(function () { if (!started) { started = true; showAll(); } }, 6000);
  } else {
    showAll();
  }

  /* ---------- 2. reveal ---------- */
  var targets = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (t) { t.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    targets.forEach(function (t) { io.observe(t); });
  }
})();
