/* Red de conexiones: ego-network en SVG nativo desde IX_RELACIONES.
   Solo aristas verificadas del libro. Tocar un nodo abre su ficha. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function short(t) { return t.length > 26 ? t.slice(0, 25) + '…' : t; }

  function openFor(id) {
    var center = NS.registry.get(id);
    if (!center) return;
    var rels = NS.registry.relationsFor(id);
    var neighbors = [];
    var seen = {};
    rels.forEach(function (r) {
      var other = r.origen === id ? r.destino : r.origen;
      if (seen[other]) return;
      seen[other] = 1;
      var o = NS.registry.get(other);
      if (o) neighbors.push({ e: o, tipo: r.tipo });
    });
    var W = 640, H = 420, cx = W / 2, cy = H / 2, R = 150;
    var lines = '', nodes = '';
    neighbors.forEach(function (nb, i) {
      var a = (2 * Math.PI * i) / Math.max(1, neighbors.length) - Math.PI / 2;
      var x = Math.round(cx + R * Math.cos(a)), y = Math.round(cy + R * Math.sin(a));
      lines += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke="#A77A2E" stroke-width="1.5"/>';
      nodes += '<g class="ix-net-node" data-ix-open="' + esc(nb.e.id) + '" tabindex="0" role="button" aria-label="' + esc(nb.e.titulo) + '">' +
        '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#E8EAE1" stroke="#2C4A3A" stroke-width="1.5"/>' +
        '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="10" fill="#1E2A23">' + esc(short(nb.e.titulo)) + '</text></g>';
    });
    var centerNode = '<circle cx="' + cx + '" cy="' + cy + '" r="38" fill="#2C4A3A" stroke="#A77A2E" stroke-width="2"/>' +
      '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11" fill="#E8EAE1">' + esc(short(center.titulo)) + '</text>';
    var body = neighbors.length
      ? '<svg class="ix-net-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Red de relaciones de ' + esc(center.titulo) + '">' + lines + nodes + centerNode + '</svg>' +
        '<p class="ix-meta">Toca un nodo para abrir su ficha. Solo se muestran relaciones presentes en el libro.</p>'
      : '<p class="ix-meta">Sin relaciones registradas en el libro para esta entidad.</p>';
    NS.overlay.open(
      '<article class="ix-ficha"><header class="ix-ficha-head"><div>' +
      '<p class="ix-ficha-kicker">CONEXIONES</p><h2 class="ix-ficha-title">' + esc(center.titulo) + '</h2></div>' +
      '<button type="button" class="ix-close" data-ix-close aria-label="Cerrar conexiones">Cerrar ✕</button></header>' +
      '<div class="ix-ficha-body">' + body +
      '<div class="ix-actions"><button type="button" class="ix-btn" data-ix-open="' + esc(center.id) + '">Abrir ficha</button></div>' +
      '</div></article>'
    );
    // Teclado en nodos SVG.
    var nodesEls = document.querySelectorAll('.ix-net-node');
    Array.prototype.forEach.call(nodesEls, function (g) {
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); NS.openEntity(g.dataset.ixOpen); }
      });
    });
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-ix-connections]');
      if (b) { openFor(b.dataset.ixConnections); return; }
      var m = e.target.closest && e.target.closest('[data-ix-module="connections"]');
      if (m) openFor('inst:isaca');
    });
  }

  NS.connections = { open: openFor, bind: bind };
})();
