/* Archivo multimedia: visor de láminas. Degrada al hueco si no hay archivo
   local en assets/img/archivo/. Sin red. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function detailHtml(n) {
    var ent = NS.registry.get('lamina:' + n);
    var meta = (window.LIBRO && window.LIBRO.laminas && window.LIBRO.laminas[n]) || {};
    var caras = ent ? (ent.caras || []) : [];
    return '<div class="ix-frame ix-archive-frame" data-ix-frame="' + n + '">' +
      '<div><p>' + esc(meta.marco || 'Fotografía por incorporar') + '</p>' +
      '<p class="ix-meta">Archivo pendiente de incorporar en assets/img/archivo/</p></div></div>' +
      '<p class="ix-meta">Lámina ' + n + ' · Lugar: ' + esc(meta.lugar || '—') +
      '. Año: ' + esc(meta.anio || '—') + '. Fuente: ' + esc(meta.fuente || '—') +
      '. Crédito: ' + esc(meta.credito || '—') + '.</p>' +
      (caras.length ? '<div class="ix-actions"><button type="button" class="ix-btn" data-ix-goto="' + caras[0] + '">Ir a la página ' + caras[0] + '</button></div>' : '');
  }

  function showDetail(n) {
    var wrap = document.querySelector('[data-ix-archive-detail]');
    if (!wrap) return;
    wrap.innerHTML = detailHtml(n);
    // Si existe el archivo local, sustituye el hueco; si no, queda el hueco.
    var img = new Image();
    img.onload = function () {
      var f = wrap.querySelector('[data-ix-frame]');
      if (f) { f.innerHTML = ''; img.alt = (window.LIBRO.laminas[n] || {}).marco || ('Lámina ' + n); f.appendChild(img); }
    };
    img.onerror = function () { /* hueco visible */ };
    img.src = 'assets/img/archivo/lamina-' + n + '.jpg';
  }

  function open() {
    var items = [];
    for (var n = 1; n <= 31; n++) {
      var meta = (window.LIBRO.laminas || {})[n] || {};
      items.push('<button type="button" class="ix-chip ix-archive-chip" data-ix-archive-start="' + n + '">' +
        'Lámina ' + n + (meta.anio ? ' · ' + esc(meta.anio) : '') + '</button>');
    }
    NS.overlay.open(
      '<article class="ix-ficha"><header class="ix-ficha-head"><div>' +
      '<p class="ix-ficha-kicker">ARCHIVO</p><h2 class="ix-ficha-title">Láminas del libro</h2></div>' +
      '<button type="button" class="ix-close" data-ix-close aria-label="Cerrar archivo">Cerrar ✕</button></header>' +
      '<div class="ix-ficha-body"><p class="ix-meta">31 láminas con lugar, año, fuente y crédito. Cuando se incorpore cada fotografía verificada a assets/img/archivo/, aparecerá aquí; mientras tanto se muestra el hueco con su pie.</p>' +
      '<div class="ix-chips">' + items.join('') + '</div>' +
      '<div data-ix-archive-detail>' + detailHtml(1) + '</div>' +
      '</div></article>'
    );
    showDetail(1);
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var m = e.target.closest && e.target.closest('[data-ix-module="archive"]');
      if (m) { open(); return; }
      var s = e.target.closest && e.target.closest('[data-ix-archive-start]');
      if (s) showDetail(parseInt(s.dataset.ixArchiveStart, 10));
    });
  }

  NS.archive = { open: open, bind: bind };
})();
