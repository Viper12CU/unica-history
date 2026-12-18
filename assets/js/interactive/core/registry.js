/* Registro de entidades: deriva láminas desde LIBRO/CARAS y combina el
   índice curado (IX_ENTIDADES). Sin duplicar hechos del libro. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});

  function normalize(s) {
    return (s || '').toLowerCase();
  }
  function stripAccents(s) {
    return (s || '').normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s;
  }
  function isWordChar(ch) {
    return !!ch && /[a-z0-9_]/i.test(ch);
  }
  function key(s) { return stripAccents(normalize(s)); }

  var byId = {};
  var byFace = {};
  var aliases = []; // {id, text, key, len}

  function addEntity(e) {
    if (!e || !e.id) return;
    if (byId[e.id]) { console.warn('UNICA_IX: entidad duplicada', e.id); return; }
    byId[e.id] = e;
    (e.caras || []).forEach(function (f) {
      (byFace[f] = byFace[f] || []).push(e.id);
    });
    (e.alias || []).concat([e.titulo]).forEach(function (a) {
      if (!a) return;
      aliases.push({ id: e.id, text: a, key: key(a), len: a.length });
    });
  }

  function deriveLaminas() {
    var libro = window.LIBRO || {};
    var laminas = libro.laminas || {};
    var caraOf = {};
    (window.CARAS || []).forEach(function (c) {
      (c.bloques || []).forEach(function (b) {
        if (b.tipo === 'lamina' && b.numero != null) {
          (caraOf[b.numero] = caraOf[b.numero] || []).push(c.face);
        }
      });
      if (c.plantilla === 'linea' && c.lamina != null) {
        (caraOf[c.lamina] = caraOf[c.lamina] || []).push(c.face);
      }
    });
    Object.keys(laminas).forEach(function (n) {
      var idx = Number(n);
      var meta = laminas[n] || {};
      addEntity({
        id: 'lamina:' + idx, tipo: 'lamina',
        titulo: 'Lámina ' + idx + ' — ' + (meta.marco || ''),
        alias: [],
        resumen: 'Lugar: ' + (meta.lugar || '—') + '. Año: ' + (meta.anio || '—') + '. Fuente: ' + (meta.fuente || '—') + '. Crédito: ' + (meta.credito || '—') + '.',
        caras: (caraOf[idx] || []).slice().sort(function (a, b) { return a - b; }),
        laminas: [idx], fecha: null, periodos: [], categorias: ['archivo'],
        fuentes: [], nivelConfianza: 'verificado', aviso: null,
        estado: 'publicado', media: [], laminaNumero: idx, laminaMeta: meta
      });
    });
  }

  function init() {
    byId = {}; byFace = {}; aliases = [];
    deriveLaminas();
    (window.IX_ENTIDADES || []).forEach(addEntity);
    // Más largo primero para resolver solapes (p. ej. nombre completo antes que sigla).
    aliases.sort(function (a, b) { return b.len - a.len; });
  }

  function findInText(text) {
    if (!text) return [];
    var kt = key(text);
    var out = [];
    aliases.forEach(function (a) {
      var idx = kt.indexOf(a.key);
      while (idx >= 0 && (isWordChar(kt[idx - 1]) || isWordChar(kt[idx + a.key.length]))) {
        idx = kt.indexOf(a.key, idx + 1);
      }
      if (idx >= 0) {
        var s = idx, e = idx + a.key.length;
        while (s < e && text[s] === ' ') s++;
        while (e > s && text[e - 1] === ' ') e--;
        out.push({ id: a.id, start: s, end: e, text: text.slice(s, e) });
      }
    });
    // Eliminar solapadas conservando la más larga.
    out.sort(function (x, y) { return (y.end - y.start) - (x.end - x.start); });
    var kept = [];
    out.forEach(function (m) {
      var overlaps = kept.some(function (k) { return m.start < k.end && m.end > k.start; });
      if (!overlaps) kept.push(m);
    });
    kept.sort(function (a, b) { return a.start - b.start; });
    return kept;
  }

  NS.registry = {
    init: init,
    get: function (id) { return byId[id] || null; },
    all: function () { return Object.keys(byId).map(function (k) { return byId[k]; }); },
    byFace: function (face) {
      var ids = byFace[face] || [];
      var seen = {}, out = [];
      ids.forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(byId[id]); } });
      return out.filter(Boolean);
    },
    forFaces: function (faces) {
      var seen = {}, out = [];
      (faces || []).forEach(function (f) {
        (byFace[f] || []).forEach(function (id) {
          if (!seen[id]) { seen[id] = 1; if (byId[id]) out.push(byId[id]); }
        });
      });
      return out;
    },
    relationsFor: function (id) {
      return (window.IX_RELACIONES || []).filter(function (r) {
        return r.origen === id || r.destino === id;
      });
    },
    findInText: findInText,
    _byId: function () { return byId; }
  };
})();
