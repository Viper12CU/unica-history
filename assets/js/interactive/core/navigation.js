/* Navegación contextual: usa SIEMPRE BookApp.goToFace (no reimplementa).
   Captura origen (face/pliego/scroll) y permite volver exactamente. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var historyStack = [];
  var pendingOrigin = null;

  function app() { return window.bookApp || null; }
  function state() { var a = app(); return a ? a.getState() : null; }

  function visibleMain(face) {
    var el = document.querySelector('.face[data-face="' + face + '"] .page-main');
    return el || null;
  }

  function captureScroll() {
    var st = state(); var map = {};
    if (st) st.visibleFaces.forEach(function (f) {
      var m = visibleMain(f);
      map[f] = m ? m.scrollTop : 0;
    });
    return map;
  }

  function restoreScroll(map) {
    if (!map) return;
    Object.keys(map).forEach(function (f) {
      var m = visibleMain(Number(f));
      if (m) m.scrollTop = map[f];
    });
  }

  function goWhenFree(face, cb, tries) {
    var a = app();
    if (!a) return;
    if (window.__introActive) return;
    if (a.isAnimating && (tries || 0) < 40) {
      setTimeout(function () { goWhenFree(face, cb, (tries || 0) + 1); }, 80);
      return;
    }
    a.goToFace(face);
    if (cb) setTimeout(cb, a.flipDuration || 0);
  }

  NS.nav = {
    captureOrigin: function () {
      var st = state();
      pendingOrigin = st ? {
        face: st.face, sheet: st.sheet, isMobile: st.isMobile,
        visibleFaces: st.visibleFaces.slice(), scroll: captureScroll()
      } : null;
      return pendingOrigin;
    },
    origin: function () { return pendingOrigin; },
    goToFace: function (face) {
      var origin = this.captureOrigin();
      if (origin) historyStack.push(origin);
      goWhenFree(face);
    },
    back: function () {
      var o = historyStack.pop() || pendingOrigin;
      if (!o) return;
      var scroll = o.scroll;
      goWhenFree(o.face, function () { restoreScroll(scroll); });
    },
    currentState: state
  };
})();
