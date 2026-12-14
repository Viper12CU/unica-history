/* Persistencia local tolerante a fallos (localStorage). Si falla, memoria. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var KEY = (window.IX_CONFIG && window.IX_CONFIG.storageKey) || 'unica.ix.v1';
  var state = { favorites: [], discovered: [], lastFace: null, activities: {} };
  var mem = false;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.favorites = Array.isArray(parsed.favorites) ? parsed.favorites : [];
          state.discovered = Array.isArray(parsed.discovered) ? parsed.discovered : [];
          state.lastFace = (typeof parsed.lastFace === 'number') ? parsed.lastFace : null;
          state.activities = parsed.activities && typeof parsed.activities === 'object' ? parsed.activities : {};
        }
      }
    } catch (e) { mem = true; }
  }
  function save() {
    if (mem) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { mem = true; }
  }

  NS.store = {
    init: load,
    save: save,
    get state() { return state; },
    setLastFace: function (face) {
      if (typeof face !== 'number') return;
      if (state.lastFace !== face) { state.lastFace = face; save(); }
    },
    toggleFavorite: function (id) {
      var i = state.favorites.indexOf(id);
      if (i >= 0) state.favorites.splice(i, 1); else state.favorites.push(id);
      save(); return state.favorites.indexOf(id) >= 0;
    },
    isFavorite: function (id) { return state.favorites.indexOf(id) >= 0; },
    markDiscovered: function (id) {
      if (state.discovered.indexOf(id) < 0) { state.discovered.push(id); save(); }
    },
    isDiscovered: function (id) { return state.discovered.indexOf(id) >= 0; }
  };
})();
