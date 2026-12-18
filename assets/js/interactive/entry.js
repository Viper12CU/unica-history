/* Arranque de la capa interactiva. Todo aislado: si algo falla, el libro
   sigue funcionando. Sin red, sin dependencias. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});

  function init() {
    try {
      if (window.__introActive) {
        // Esperar a que la intro termine antes de marcar/anotar.
        var iv = setInterval(function () {
          if (!window.__introActive) { clearInterval(iv); boot(); }
        }, 250);
        setTimeout(function () { clearInterval(iv); boot(); }, 8000);
        return;
      }
      boot();
    } catch (e) { /* degradación total */ }
  }

  var booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    NS.registry.init();
    NS.store.init();
    NS.fichas.bind();
    if (NS.archive) NS.archive.bind();
    if (NS.timeline) NS.timeline.bind();
    if (NS.connections) NS.connections.bind();
    if (NS.map) NS.map.bind();
    if (NS.activities) NS.activities.bind();
    if (NS.progress) NS.progress.init();
    if (NS.pagejump) NS.pagejump.bind();
    NS.annotations.annotateVisible();

    window.addEventListener('book:navigate', function (ev) {
      var d = ev.detail || {};
      if (typeof d.face === 'number') NS.store.setLastFace(d.face);
      NS.annotations.annotateVisible();
      if (NS.progress && panelOpen()) NS.progress.refresh();
      if (!(NS.overlay && NS.overlay.isOpen())) {
        try { history.replaceState(null, '', '#p' + d.face); } catch (e) {}
      }
    });

    // Enlace profundo: #p<N> salta a la página; #ix=<id> abre la ficha.
    applyHash();
    window.addEventListener('hashchange', applyHash);
    window.addEventListener('popstate', function () {
      if (NS.overlay && NS.overlay.isOpen() && !/#ix=/.test(location.hash)) {
        NS.overlay.close();
      }
    });
    window.addEventListener('ix:entity-open', function (ev) {
      var id = ev.detail && ev.detail.id;
      if (id) {
        try { history.pushState({ ix: id }, '', '#ix=' + encodeURIComponent(id)); } catch (e) {}
      }
    });
    window.addEventListener('ix:dialog-closed', function () {
      var st = NS.nav.currentState && NS.nav.currentState();
      if (st) {
        try { history.replaceState(null, '', '#p' + st.face); } catch (e) {}
      }
    });
  }

  var applyingHash = false;
  function applyHash() {
    if (applyingHash || !NS.openEntity || !NS.nav) return;
    var h = location.hash || '';
    var ixMatch = h.match(/ix=([^&]+)/);
    var pMatch = h.match(/#p(\d+)/);
    applyingHash = true;
    try {
      if (ixMatch) {
        var id = null;
        try { id = decodeURIComponent(ixMatch[1]); } catch (e) { id = null; }
        if (id && NS.registry.get(id)) { NS.openEntity(id); return; }
      }
      if (pMatch) {
        var face = parseInt(pMatch[1], 10);
        var st = NS.nav.currentState && NS.nav.currentState();
        if (st && face !== st.face) NS.nav.goToFace(face);
      }
    } finally {
      applyingHash = false;
    }
  }

  function panelOpen() {
    if (NS.progress && typeof NS.progress.isOpen === 'function') return NS.progress.isOpen();
    var p = document.querySelector('.ix-context-panel');
    return !!(p && p.classList.contains('is-open'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
