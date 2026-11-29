/*
 * recursos.js — Bloque "Continúa construyendo tu plan"
 * Juan Votruba | Inversiones
 *
 * Un solo archivo para todas las landings. Se aloja en:
 *   https://newsletter.juanvotruba.com/recursos.js
 *
 * Uso en cualquier página:
 *   <div id="recursos"></div>
 *   <script src="https://newsletter.juanvotruba.com/recursos.js" defer></script>
 *
 * Opciones (atributos en el <div id="recursos">):
 *   data-excluir="newsletter"      → oculta recursos (separados por coma)
 *   data-max="3"                   → número máximo de tarjetas (por defecto 4)
 *
 * Reglas automáticas:
 *   - Nunca muestra la tarjeta de la página donde está (según el subdominio).
 *   - En mentoria.juanvotruba.com no muestra nada.
 *   - La mentoría siempre va primero y destacada.
 *
 * Para agregar un recurso nuevo: añade un objeto a RECURSOS y sube este archivo.
 * Para pausar uno (p. ej. aún no publicado): activo: false.
 */
(function () {
  "use strict";

  var RECURSOS = [
    {
      id: "mentoria",
      activo: true,
      destacado: true,
      etiqueta: "Acompañamiento personalizado",
      titulo: "Mentoría 1:1",
      texto: "Trabaja en tu estrategia financiera con una sesión individual.",
      cta: "Conocer la mentoría",
      url: "https://mentoria.juanvotruba.com",
      icono: "usuario"
    },
    {
      id: "newsletter",
      activo: true,
      etiqueta: "Newsletter semanal",
      titulo: "Lunes en Wall Street",
      texto: "Una perspectiva clara sobre los mercados y las inversiones.",
      cta: "Suscribirme",
      url: "https://newsletter.juanvotruba.com",
      icono: "correo"
    },
    {
      id: "anticaida",
      activo: true,
      etiqueta: "Guía práctica",
      titulo: "Plan para las caídas del mercado",
      texto: "Prepárate para afrontar la volatilidad con un plan definido.",
      cta: "Ver el plan",
      url: "https://anticaida.juanvotruba.com",
      icono: "escudo"
    },
    {
      id: "plantilla",
      activo: true,
      etiqueta: "Herramienta práctica",
      titulo: "Plantilla de 3 ETFs",
      texto: "Explora una estructura sencilla para organizar tus inversiones.",
      cta: "Ver la plantilla",
      url: "https://plantilla.juanvotruba.com",
      icono: "tabla"
    },
    {
      id: "retiro",
      activo: true,
      etiqueta: "Calculadora",
      titulo: "Calculadora de retiro",
      texto: "Calcula cuánto necesitas invertir para retirarte con tranquilidad.",
      cta: "Calcular mi número",
      url: "https://retiro.juanvotruba.com",
      icono: "meta"
    },
    {
      id: "calculadora",
      activo: true,
      etiqueta: "Calculadora · Ecuador",
      titulo: "Costos de invertir desde Ecuador",
      texto: "Compara comisiones, ISD y transferencias antes de invertir.",
      cta: "Ver la calculadora",
      url: "https://calculadora.juanvotruba.com",
      icono: "calculadora"
    }
  ];

  var ICONOS = {
    usuario: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    correo: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    escudo: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    tabla: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    meta: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    calculadora: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>'
  };

  var FLECHA = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  var CSS = [
    ":host{display:block;all:initial;}",
    ".rc{font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Inter','Segoe UI',sans-serif;color:#0D0B08;background:#F6F6F4;padding:56px 24px;-webkit-font-smoothing:antialiased;}",
    ".in{max-width:1120px;margin:0 auto;}",
    "h2{font-size:clamp(26px,3.2vw,36px);font-weight:800;letter-spacing:-.02em;line-height:1.15;margin:0 0 14px;}",
    ".sub{font-size:17px;color:#55524C;margin:0 0 32px;line-height:1.5;}",
    ".g{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));}",
    "a.c{display:flex;flex-direction:column;text-decoration:none;color:inherit;background:#fff;border:1px solid #E6E3DD;border-radius:16px;padding:28px;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease;}",
    "a.c:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(13,11,8,.08);border-color:#D9C46A;}",
    "a.c:focus-visible{outline:3px solid #F5C518;outline-offset:3px;}",
    "a.c.d{background:#FFFCF0;border-color:#E3C960;}",
    ".ic{width:52px;height:52px;border-radius:12px;background:#FCF1C4;display:flex;align-items:center;justify-content:center;color:#6B5308;margin-bottom:24px;}",
    ".et{font-size:12.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#7A5F0A;margin:0 0 10px;}",
    ".ti{font-size:22px;font-weight:800;letter-spacing:-.015em;line-height:1.2;margin:0 0 12px;}",
    ".tx{font-size:16px;line-height:1.55;color:#55524C;margin:0 0 24px;flex:1;}",
    ".ft{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #E6E3DD;padding-top:18px;color:#6B5308;font-weight:700;font-size:16px;}",
    "@media (max-width:560px){.rc{padding:40px 18px;}a.c{padding:22px;}}",
    "@media (prefers-reduced-motion:reduce){a.c{transition:none;}a.c:hover{transform:none;}}"
  ].join("");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  function paginaActual() {
    var host = (location.hostname || "").toLowerCase();
    var sub = host.split(".")[0];
    for (var i = 0; i < RECURSOS.length; i++) {
      if (RECURSOS[i].id === sub) return sub;
    }
    return null;
  }

  function tarjeta(r, origen) {
    var url = r.url + (r.url.indexOf("?") === -1 ? "?" : "&") + "ref=" + encodeURIComponent(origen || "otro");
    return '<a class="c' + (r.destacado ? " d" : "") + '" href="' + esc(url) + '" target="_blank" rel="noopener">' +
      '<div class="ic"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONOS[r.icono] + "</svg></div>" +
      '<p class="et">' + esc(r.etiqueta) + "</p>" +
      '<h3 class="ti">' + esc(r.titulo) + "</h3>" +
      '<p class="tx">' + esc(r.texto) + "</p>" +
      '<div class="ft"><span>' + esc(r.cta) + "</span>" + FLECHA + "</div></a>";
  }

  function montar() {
    var cont = document.getElementById("recursos");
    if (!cont || cont.getAttribute("data-montado")) return;
    cont.setAttribute("data-montado", "1");

    var actual = paginaActual();
    if (actual === "mentoria") return;

    var excluir = (cont.getAttribute("data-excluir") || "")
      .split(",").map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
    var max = parseInt(cont.getAttribute("data-max"), 10) || 4;

    var lista = RECURSOS.filter(function (r) {
      return r.activo && r.id !== actual && excluir.indexOf(r.id) === -1;
    }).slice(0, max);
    if (!lista.length) return;

    var html = '<section class="rc" aria-labelledby="rc-t"><div class="in">' +
      '<h2 id="rc-t">Continúa construyendo tu plan</h2>' +
      '<p class="sub">Recursos para seguir avanzando hacia tus objetivos financieros.</p>' +
      '<div class="g">' + lista.map(function (r) { return tarjeta(r, actual); }).join("") + "</div>" +
      "</div></section>";

    if (cont.attachShadow) {
      var raiz = cont.attachShadow({ mode: "open" });
      raiz.innerHTML = "<style>" + CSS + "</style>" + html;
    } else {
      cont.innerHTML = "<style>" + CSS + "</style>" + html;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montar);
  } else {
    montar();
  }
})();
