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

  function rueda(v) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }

  /* Pase de portada: descarga la pieza que toca y, con ella ya vista, la siguiente. No cambia hasta que la siguiente está lista */
  function pase() {
    document.querySelectorAll(".pase:not([data-listo])").forEach(function (p) {
      var it = [].slice.call(p.querySelectorAll(".pase__item"));
      if (!it.length) return;
      if (quieto) { p.querySelectorAll("video").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); }); return; }
      p.setAttribute("data-listo", "1");
      var i = 0, t, enPantalla = true, esperas = 0;
      function pedir(n) {
        it[n].querySelectorAll("[data-src]").forEach(function (m) {
          if (m.dataset.poster) { m.poster = m.dataset.poster; m.removeAttribute("data-poster"); }
          if (m.dataset.srcset) { m.srcset = m.dataset.srcset; m.removeAttribute("data-srcset"); }
          m.src = m.dataset.src; m.removeAttribute("data-src");
          if (m.tagName === "VIDEO") m.preload = "auto";
        });
      }
      function lista(n) {
        var v = it[n].querySelector("video"), f = it[n].querySelector("img");
        return v ? v.readyState >= 3 || !!v.error : !f || f.complete;
      }
      function mostrar(n) {
        clearTimeout(t);
        pedir(n);
        it.forEach(function (x, k) {
          x.classList.toggle("activa", k === n);
          var v = x.querySelector("video");
          if (!v) return;
          if (k === n) { try { v.currentTime = 0; rueda(v); } catch (e) {} }
          else v.pause();
        });
        if (it.length < 2) return;
        var v = it[n].querySelector("video");
        var dur = v && isFinite(v.duration) && v.duration > 0 ? v.duration : (v ? 9 : 6);
        if (v) v.onended = siguiente;
        t = setTimeout(siguiente, dur * 1000 + 300);
        var sig = (n + 1) % it.length;
        if (document.readyState === "complete") pedir(sig); else addEventListener("load", function () { pedir(sig); }, { once: true });
      }
      function siguiente() {
        clearTimeout(t);
        if (!enPantalla) return;
        var n = (i + 1) % it.length;
        pedir(n);
        if (!lista(n) && esperas++ < 16) { t = setTimeout(siguiente, 250); return; } /* como mucho 4 s */
        esperas = 0; i = n; mostrar(i);
      }
      mostrar(0);
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
        var ve = en[en.length - 1].isIntersecting;
        if (ve === enPantalla) return;
        enPantalla = ve;
        var v = it[i].querySelector("video");
        if (!ve) { clearTimeout(t); if (v) v.pause(); } else mostrar(i);
      }).observe(p);
    });
  }

  /* Vídeos de las fichas: se piden al acercarse y solo se mueven mientras se ven (con «reducir movimiento», quietos) */
  function bucles() {
    var vs = [].slice.call(document.querySelectorAll("video.video-fijo:not([data-listo])"));
    if (!vs.length) return;
    function entra(v) { v.preload = "auto"; if (!quieto) { v.dataset.ve = "1"; rueda(v); } }
    var io = "IntersectionObserver" in window && (window.__aecoVid || (window.__aecoVid = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) entra(e.target); else { delete e.target.dataset.ve; e.target.pause(); } });
    }, { rootMargin: "75% 0px" })));
    vs.forEach(function (v) {
      v.setAttribute("data-listo", "1");
      v.muted = true; v.loop = true; v.controls = false;
      if (quieto) { v.removeAttribute("autoplay"); v.pause(); }
      v.addEventListener("pause", function () { if (v.dataset.ve && !v.ended && document.visibilityState === "visible") rueda(v); });
      if (io) io.observe(v); else entra(v);
    });
  }
  function animar() { observar(); pase(); bucles(); }
  window.aecoAnimar = animar;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", animar); else animar();
})();
