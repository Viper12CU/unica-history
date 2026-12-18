/* Cronología interactiva: experiencia aparte. Las páginas 4-5 y 56 del libro
   quedan intactas. Lee entidades con fecha del registro curado. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});

  var esc = NS.escapeHtml;

  function fechaText(f) {
    if (!f || f.anio == null) return '';
    var meses = ['', 'ene', 'feb', 'mar', 'abr', 'may', 'jun',
      'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    if (f.precision === 'dia' && f.mes && f.dia) return f.dia + ' ' + meses[f.mes] + ' ' + f.anio;
    if (f.precision === 'mes' && f.mes) return meses[f.mes] + ' ' + f.anio;
    return String(f.anio);
  }

  function events() {
    return NS.registry.all()
      .filter(function (e) { return e.fecha && e.fecha.anio && e.tipo !== 'lamina'; })
      .sort(function (a, b) { return a.fecha.anio - b.fecha.anio; });
  }

  function render(periodo, categoria) {
    var list = events().filter(function (e) {
      if (periodo && (e.periodos || []).indexOf(periodo) < 0) return false;
      if (categoria && (e.categorias || []).indexOf(categoria) < 0) return false;
      return true;
    });
    var wrap = document.querySelector('[data-ix-timeline-list]');
    if (!wrap) return;
    if (!list.length) { wrap.innerHTML = '<p class="ix-meta">Sin hitos con estos filtros.</p>'; return; }
    wrap.innerHTML = list.map(function (e) {
      var f = e.fecha;
      var when = fechaText(f);
      var aviso = e.nivelConfianza === 'en-discusion' ? ' <span class="ix-conf">EN DISCUSIÓN</span>' : '';
      return '<button type="button" class="ix-tl-item" data-ix-open="' + esc(e.id) + '">' +
        '<span class="ix-tl-year">' + esc(when) + '</span>' +
        '<span class="ix-tl-body"><strong>' + esc(e.titulo) + '</strong>' + aviso +
        '<span class="ix-tl-text">' + esc(e.resumen) + '</span></span></button>';
    }).join('');
  }

  function open() {
    var periodos = [
      ['I', 'Parte I · La tierra antes'], ['II', 'Parte II · ISACA'], ['III', 'Parte III · Universidad'],
      ['IV', 'Parte IV · Integración'], ['V', 'Parte V · Excelencia'], ['VI', 'Parte VI · Por dentro']
    ];
    var cats = [];
    events().forEach(function (e) {
      (e.categorias || []).forEach(function (c) { if (cats.indexOf(c) < 0) cats.push(c); });
    });
    NS.overlay.open(
      '<article class="ix-ficha"><header class="ix-ficha-head"><div>' +
      '<p class="ix-ficha-kicker">CRONOLOGÍA</p><h2 class="ix-ficha-title">Hitos 1967–2026</h2></div>' +
      '<button type="button" class="ix-close" data-ix-close aria-label="Cerrar cronología">Cerrar ✕</button></header>' +
      '<div class="ix-ficha-body">' +
      '<div class="ix-filters">' +
      '<label>Período <select data-ix-tl-periodo><option value="">Todos</option>' +
      periodos.map(function (p) { return '<option value="' + p[0] + '">' + esc(p[1]) + '</option>'; }).join('') +
      '</select></label>' +
      '<label>Categoría <select data-ix-tl-categoria><option value="">Todas</option>' +
      cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join('') +
      '</select></label></div>' +
      '<p class="ix-meta">Toca un hito para abrir su ficha. Los marcados «en discusión» reproducen la cautela del libro.</p>' +
      '<div data-ix-timeline-list class="ix-tl-list"></div>' +
      '</div></article>'
    );
    render('', '');
    var pSel = document.querySelector('[data-ix-tl-periodo]');
    var cSel = document.querySelector('[data-ix-tl-categoria]');
    function apply() { render(pSel.value, cSel.value); }
    pSel.addEventListener('change', apply);
    cSel.addEventListener('change', apply);
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var m = e.target.closest && e.target.closest('[data-ix-module="timeline"]');
      if (m) open();
    });
  }

  NS.timeline = { open: open, bind: bind };
})();
