/* Progreso personal mínimo + riel de contexto de la página actual.
   Aditivo: botón flotante y panel; nunca toca .controls ni el libro. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var btn = null, panel = null, listEl = null, favEl = null, contEl = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var TIPO = {
    acontecimiento: 'HECHO', persona: 'PERSONA', institucion: 'INSTITUCIÓN',
    lugar: 'LUGAR', lamina: 'LÁMINA', concepto: 'CONCEPTO',
    proyecto: 'PROYECTO', documento: 'DOCUMENTO'
  };

  function item(e) {
    var fav = NS.store.isFavorite(e.id) ? ' ★' : '';
    return '<li><button type="button" class="ix-ctx-item" data-ix-open="' + esc(e.id) + '">' +
      '<span>' + esc(e.titulo) + fav + '</span>' +
      '<span class="ix-ctx-type">' + esc(TIPO[e.tipo] || (e.tipo || '').toUpperCase()) + '</span></button></li>';
  }

  function refresh() {
    if (!panel) return;
    var app = window.bookApp;
    var faces = app ? app.getState().visibleFaces : [0];
    var ents = NS.registry.forFaces(faces);
    listEl.innerHTML = ents.length
      ? ents.map(item).join('')
      : '<li class="ix-context-note">Sin fichas para esta página todavía.</li>';
    var favs = NS.store.state.favorites
      .map(function (id) { return NS.registry.get(id); })
      .filter(Boolean);
    favEl.innerHTML = favs.length
      ? '<p class="ix-context-section">TUS FAVORITOS</p><h3 class="ix-context-title" hidden>Favoritos</h3>' +
        '<ul class="ix-context-list">' + favs.map(item).join('') + '</ul>'
      : '';
    var last = NS.store.state.lastFace;
    contEl.innerHTML = (typeof last === 'number')
      ? '<button type="button" class="ix-continue" data-ix-continue="' + last + '">Continuar donde lo dejaste · página ' + last + '</button>'
      : '';
  }

  function closePanel(restoreFocus) {
    if (!panel) return;
    panel.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (restoreFocus && btn) btn.focus();
  }

  function ensureUI() {
    if (btn) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ix-context-btn';
    btn.textContent = 'EXPLORAR';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    document.body.appendChild(btn);

    panel = document.createElement('section');
    panel.className = 'ix-context-panel';
    panel.setAttribute('aria-label', 'Elementos históricos de esta página');
    panel.hidden = true;
    panel.innerHTML =
      '<div class="ix-context-head"><h2 class="ix-context-title">EN ESTA PÁGINA</h2>' +
      '<button type="button" class="ix-context-close" data-ix-panel-close aria-label="Cerrar panel">✕</button></div>' +
      '<div data-ix-continue-wrap></div>' +
      '<ul class="ix-context-list" data-ix-list></ul>' +
      '<p class="ix-context-section">EXPLORAR MÁS</p>' +
      '<div class="ix-explore-row">' +
      '<button type="button" class="ix-chip" data-ix-module="timeline">Cronología</button>' +
      '<button type="button" class="ix-chip" data-ix-module="archive">Archivo</button>' +
      '<button type="button" class="ix-chip" data-ix-module="connections">Conexiones</button>' +
      '<button type="button" class="ix-chip" data-ix-module="map">Mapa</button>' +
      '<button type="button" class="ix-chip" data-ix-module="activities">Actividades</button>' +
      '</div>' +
      '<p class="ix-context-section">IR A UNA PÁGINA</p>' +
      '<div class="ix-pagejump">' +
      '<label class="ix-pagejump-label" for="ixPageInput">Página</label>' +
      '<input id="ixPageInput" class="ix-pagejump-input" type="number" inputmode="numeric" min="1" max="58" step="1" placeholder="1–58" autocomplete="off" data-ix-pageinput />' +
      '<button type="button" class="ix-chip" data-ix-pagego-main>Ir</button>' +
      '</div>' +
      '<div class="ix-pagejump-preview" id="ixPagePreview" data-ix-pagepreview aria-live="polite"><p class="ix-pagejump-hint">Escribe un número entre 1 y 58.</p></div>' +
      '<div data-ix-favs></div>';
    document.body.appendChild(panel);
    listEl = panel.querySelector('[data-ix-list]');
    favEl = panel.querySelector('[data-ix-favs]');
    contEl = panel.querySelector('[data-ix-continue-wrap]');

    btn.addEventListener('click', function () {
      var willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) {
        refresh();
        try { window.dispatchEvent(new CustomEvent('ix:panel-open')); } catch (e) {}
      }
    });
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePanel(true);
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-ix-panel-close]')) {
        closePanel(true);
        return;
      }
      var cont = e.target.closest && e.target.closest('[data-ix-continue]');
      if (cont) {
        closePanel(false);
        NS.nav.goToFace(parseInt(cont.dataset.ixContinue, 10));
      }
    });
  }

  NS.progress = {
    init: function () { ensureUI(); refresh(); },
    refresh: refresh,
    close: function () { closePanel(false); }
  };
})();
