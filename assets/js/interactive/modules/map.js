/* Mapa histórico ESQUEMÁTICO (SVG local). Sin coordenadas inventadas:
   posiciones referenciales del itinerario del libro, rotulado como tal. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function open() {
    var lugares = window.IX_LUGARES || [];
    var path = lugares.map(function (l) {
      return (l.x * 6.4).toFixed(1) + ',' + (l.y * 6.4).toFixed(1);
    }).join(' ');
    var dots = lugares.map(function (l) {
      var x = (l.x * 6.4).toFixed(1), y = (l.y * 6.4).toFixed(1);
      return '<g class="ix-map-dot" data-ix-map-place="' + esc(l.id) + '" tabindex="0" role="button" aria-label="' + esc(l.titulo) + '">' +
        '<circle cx="' + x + '" cy="' + y + '" r="7" fill="#2C4A3A" stroke="#A77A2E" stroke-width="1.5"/>' +
        '<text x="' + x + '" y="' + (Number(y) - 10) + '" text-anchor="middle" font-size="10" fill="#1E2A23">' + esc(l.titulo.split('—')[0].trim()) + '</text></g>';
    }).join('');
    NS.overlay.open(
      '<article class="ix-ficha"><header class="ix-ficha-head"><div>' +
      '<p class="ix-ficha-kicker">MAPA HISTÓRICO</p><h2 class="ix-ficha-title">Del Camagüey al campus</h2></div>' +
      '<button type="button" class="ix-close" data-ix-close aria-label="Cerrar mapa">Cerrar ✕</button></header>' +
      '<div class="ix-ficha-body">' +
      '<p class="ix-aviso"><strong>Esquema referencial:</strong> las posiciones son ilustrativas del itinerario narrado en el libro, no coordenadas geográficas. El libro no aporta coordenadas y no se inventan.</p>' +
      '<svg class="ix-map-svg" viewBox="0 0 640 400" role="group" aria-label="Mapa esquemático de lugares históricos">' +
      '<polyline points="' + path + '" fill="none" stroke="#A77A2E" stroke-width="2" stroke-dasharray="6 4"/>' + dots + '</svg>' +
      '<div data-ix-map-detail><p class="ix-meta">Toca un lugar para ver su detalle.</p></div>' +
      '</div></article>'
    );
    function select(id) {
      var l = (window.IX_LUGARES || []).filter(function (p) { return p.id === id; })[0];
      var wrap = document.querySelector('[data-ix-map-detail]');
      if (!l || !wrap) return;
      wrap.innerHTML = '<p><strong>' + esc(l.titulo) + '</strong></p><p>' + esc(l.texto) + '</p>' +
        '<div class="ix-actions">' +
        (l.entityId ? '<button type="button" class="ix-btn" data-ix-open="' + esc(l.entityId) + '">Abrir ficha</button>' : '') +
        ((l.caras && l.caras[0] != null) ? '<button type="button" class="ix-btn ix-btn-ghost" data-ix-goto="' + l.caras[0] + '">Ir a la página ' + l.caras[0] + '</button>' : '') +
        '</div>';
    }
    document.querySelectorAll('[data-ix-map-place]').forEach(function (g) {
      g.addEventListener('click', function () { select(g.dataset.ixMapPlace); });
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); select(g.dataset.ixMapPlace); }
      });
    });
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var m = e.target.closest && e.target.closest('[data-ix-module="map"]');
      if (m) open();
    });
  }

  NS.map = { open: open, bind: bind };
})();
