/* Persistencia local tolerante a fallos (localStorage). Si falla, memoria. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var KEY = (window.IX_CONFIG && window.IX_CONFIG.storageKey) || 'unica.ix.v1';
  var emptyState = { favorites: [], discovered: [], lastFace: null, activities: {} };
  var state = {
    favorites: [],
    discovered: [],
    lastFace: null,
    activities: {}
  };
  var mem = false;

  function stringList(v) {
    return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : [];
  }

  function cleanActivities(v) {
    var out = {};
    if (!v || typeof v !== 'object' || Array.isArray(v)) return out;
    Object.keys(v).forEach(function (k) { if (v[k] === true) out[k] = true; });
    return out;
  }

  function persist(next) {
    state = next;
    if (mem) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { mem = true; }
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return;
      state = {
        favorites: stringList(parsed.favorites),
        discovered: stringList(parsed.discovered),
        lastFace: (typeof parsed.lastFace === 'number' && isFinite(parsed.lastFace) && parsed.lastFace >= 0)
          ? Math.floor(parsed.lastFace) : null,
        activities: cleanActivities(parsed.activities)
      };
    } catch (e) {
      state = {
        favorites: emptyState.favorites.slice(),
        discovered: emptyState.discovered.slice(),
        lastFace: null,
        activities: {}
      };
      try { localStorage.removeItem(KEY); } catch (e2) { mem = true; }
    }
  }

  NS.store = {
    init: load,
    save: function () { persist(state); },
    get state() {
      return {
        favorites: state.favorites.slice(),
        discovered: state.discovered.slice(),
        lastFace: state.lastFace,
        activities: Object.assign({}, state.activities)
      };
    },
    setLastFace: function (face) {
      if (typeof face !== 'number' || !isFinite(face)) return;
      var clean = Math.floor(face);
      if (state.lastFace !== clean) {
        persist(Object.assign({}, state, { lastFace: clean }));
      }
    },
    toggleFavorite: function (id) {
      var has = state.favorites.indexOf(id) >= 0;
      var favorites = has
        ? state.favorites.filter(function (x) { return x !== id; })
        : state.favorites.concat(id);
      persist(Object.assign({}, state, { favorites: favorites }));
      return !has;
    },
    isFavorite: function (id) { return state.favorites.indexOf(id) >= 0; },
    markDiscovered: function (id) {
      if (state.discovered.indexOf(id) < 0) {
        persist(Object.assign({}, state, { discovered: state.discovered.concat(id) }));
      }
    },
    isDiscovered: function (id) { return state.discovered.indexOf(id) >= 0; },
    markActivity: function (id) {
      if (!id || state.activities[id]) return;
      var activities = Object.assign({}, state.activities);
      activities[id] = true;
      persist(Object.assign({}, state, { activities: activities }));
    },
    isActivityDone: function (id) { return !!state.activities[id]; }
  };
})();
