/* Λ E C O · animaciones de la web: aparición al hacer scroll y pase de portada */
(function () {
  var d = document.documentElement;
  var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!quieto && !window.aecoTarde) d.classList.add("anim"); // si llegó tarde, la página ya se está viendo: no se vuelve a ocultar

  function observar() {
    var els = document.querySelectorAll("[data-anim]:not(.visto)");
    if (quieto || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("visto"); }); return; }
    var io = window.__aecoIO || (window.__aecoIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); window.__aecoIO.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 }));
    els.forEach(function (e) { io.observe(e); });
  }

  function pase() {
    document.querySelectorAll(".pase:not([data-listo])").forEach(function (p) {
      var it = [].slice.call(p.querySelectorAll(".pase__item"));
      if (!it.length) return;
      if (quieto) { p.querySelectorAll("video").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); }); return; }
      p.setAttribute("data-listo", "1");
      var i = 0, t;
      function mostrar(n) {
        clearTimeout(t);
        it.forEach(function (x, k) {
          x.classList.toggle("activa", k === n);
          var v = x.querySelector("video");
          if (!v) return;
          if (k === n) { try { v.currentTime = 0; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
          else v.pause();
        });
        var v = it[n].querySelector("video");
        var dur = v && isFinite(v.duration) && v.duration > 0 ? v.duration : (v ? 9 : 6);
        if (v) v.onended = siguiente;
        if (it.length > 1) t = setTimeout(siguiente, dur * 1000 + 300);
      }
      function siguiente() { i = (i + 1) % it.length; mostrar(i); }
      mostrar(0);
    });
  }

  function bucles() {
    document.querySelectorAll("video.video-fijo").forEach(function (v) {
      if (quieto) { v.removeAttribute("autoplay"); v.pause(); return; }
      v.muted = true; v.loop = true; v.controls = false;
      v.addEventListener("pause", function () { if (!v.ended && document.visibilityState === "visible") { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } });
      var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    });
  }
  function animar() { observar(); pase(); bucles(); }
  window.aecoAnimar = animar;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", animar); else animar();
})();
