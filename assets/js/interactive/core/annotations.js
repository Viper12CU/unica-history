/* Marcado inline perezoso por cara visible (no modifica el texto ni el layout).
   A reposo la página se ve igual; el subrayado aparece en hover/focus. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var SKIP = 'button, a, .corner-turn, .toc-btn, .running-head, .page-footer, .archive-frame, .ix-anchor';

  function isSkipped(node) {
    var el = node.parentElement;
    while (el) {
      if (el.matches && el.matches(SKIP)) return true;
      if (el.classList && el.classList.contains('face') && el.hasAttribute('data-ix-done')) return false;
      el = el.parentElement;
    }
    return false;
  }

  function annotateTextNode(node) {
    if (!node.nodeValue || !node.nodeValue.trim()) return;
    var text = node.nodeValue;
    var matches = NS.registry.findInText(text);
    if (!matches.length) return;
    var frag = document.createDocumentFragment();
    var cursor = 0;
    matches.forEach(function (m) {
      if (m.start > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, m.start)));
      var span = document.createElement('span');
      span.className = 'ix-anchor';
      span.setAttribute('role', 'link');
      span.setAttribute('tabindex', '0');
      span.dataset.ix = m.id;
      span.textContent = text.slice(m.start, m.end);
      frag.appendChild(span);
      cursor = m.end;
    });
    if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
    node.parentNode.replaceChild(frag, node);
  }

  function annotateFace(faceEl) {
    if (!faceEl || faceEl.hasAttribute('data-ix-done')) return;
    // La contraportada (cara 59) es estática: sin palabras interactivas
    if (faceEl.getAttribute('data-face') === '59') return;
    if (!(window.IX_CONFIG && window.IX_CONFIG.annotations !== false)) return;
    var main = faceEl.querySelector('.page-main');
    if (!main) return;
    faceEl.setAttribute('data-ix-done', '1');
    var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) { if (!isSkipped(n)) nodes.push(n); }
    nodes.forEach(annotateTextNode);
  }

  function annotateVisible() {
    if (window.__introActive) return;
    var app = window.bookApp;
    if (!app) return;
    var st = app.getState();
    st.visibleFaces.forEach(function (f) {
      var el = document.querySelector('.face[data-face="' + f + '"]');
      if (el) annotateFace(el);
    });
  }

  NS.annotations = { annotateVisible: annotateVisible, annotateFace: annotateFace };
})();
