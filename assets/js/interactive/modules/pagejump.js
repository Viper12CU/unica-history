/* Salto directo a una página desde el panel EXPLORAR.
   Al escribir el número (1–58, folio visible) muestra una vista previa
   con título y resumen derivados del contenido existente, sin inventar
   datos. Aditivo: si no carga, el libro funciona igual. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var MIN = 1, MAX = 58;
  var index = null;
  var bound = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function stripHtml(s) {
    return String(s == null ? '' : s)
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function truncate(text, max) {
    var t = stripHtml(text);
    if (t.length <= max) return t;
    var cut = t.slice(0, max);
    var sp = cut.lastIndexOf(' ');
    if (sp > 40) cut = cut.slice(0, sp);
    return cut.replace(/\s+$/, '') + '…';
  }

  function firstBlock(face, tipo) {
    var found = null;
    (face.bloques || []).forEach(function (b) {
      if (!found && b.tipo === tipo) found = b;
    });
    return found;
  }

  function buildIndex() {
    if (index) return index;
    index = {};
    var libro = window.LIBRO || {};
    var partes = {};
    (libro.partes || []).forEach(function (p) { if (p && p.clave) partes[p.clave] = p; });
    var indice = libro.indice || [];
    var corte = Math.ceil(indice.length / 2);

    (window.CARAS || []).forEach(function (face) {
      var titulo = null;
      if (face.plantilla === 'indice') {
        titulo = 'Índice';
      } else if (face.titulo) {
        titulo = face.titulo;
      } else {
        var tb = firstBlock(face, 'titulo');
        titulo = (tb && tb.texto) || face.cornisa || ('Página ' + face.face);
      }

      var texto = '';
      if (face.plantilla === 'indice') {
        var mitad = face.mitad === 1 ? indice.slice(corte) : indice.slice(0, corte);
        var nombres = mitad.slice(0, 3).map(function (e) { return e.titulo; }).join('; ');
        texto = 'Índice general del libro (' + (face.mitad === 1 ? 'segunda' : 'primera') +
          ' mitad): ' + nombres + '…';
      } else if (face.plantilla === 'linea' && face.hitos && face.hitos.length) {
        texto = face.hitos.slice(0, 2).map(function (h) {
          return h.anio + ' · ' + stripHtml(h.texto);
        }).join(' ');
      } else if (face.intro) {
        texto = face.intro;
      } else {
        var eb = firstBlock(face, 'entradilla');
        var pb = firstBlock(face, 'parrafo');
        var cb = firstBlock(face, 'cita');
        var db = firstBlock(face, 'datos');
        if (eb && eb.texto) texto = eb.texto;
        else if (pb && pb.texto) texto = pb.texto;
        else if (cb && cb.texto) texto = cb.texto;
        else if (db && db.filas && db.filas.length) {
          texto = db.filas.slice(0, 2).map(function (f) {
            return f.etiqueta + ': ' + stripHtml(f.valor);
          }).join(' · ');
        } else {
          texto = face.cornisa || '';
        }
      }

      var meta = '';
      var parte = face.parte && partes[face.parte];
      if (parte) meta = 'Parte ' + parte.clave + (parte.rango ? ' · ' + parte.rango : '');
      else if (face.face >= 56) meta = 'Apéndice';
      else if (face.face <= 6) meta = 'Aparato de entrada';

      index[face.face] = {
        page: face.face,
        title: String(titulo),
        summary: truncate(texto, 160),
        meta: meta
      };
    });
    return index;
  }

  function parsePage(raw) {
    var s = String(raw == null ? '' : raw).trim();
    if (!s) return { empty: true };
    if (!/^\d+$/.test(s)) return { error: 'Escribe un número entre ' + MIN + ' y ' + MAX + '.' };
    var n = parseInt(s, 10);
    if (n < MIN || n > MAX) return { error: 'Página fuera de rango (' + MIN + '–' + MAX + ').' };
    return { page: n };
  }

  function previewEl() { return document.querySelector('[data-ix-pagepreview]'); }
  function inputEl() { return document.querySelector('[data-ix-pageinput]'); }

  function renderPreview() {
    var prev = previewEl();
    var inp = inputEl();
    if (!prev || !inp) return;
    var parsed = parsePage(inp.value);
    if (parsed.empty) {
      prev.innerHTML = '<p class="ix-pagejump-hint">Escribe un número entre ' + MIN + ' y ' + MAX + '.</p>';
      return;
    }
    if (parsed.error) {
      prev.innerHTML = '<p class="ix-pagejump-error">' + esc(parsed.error) + '</p>';
      return;
    }
    var info = buildIndex()[parsed.page];
    if (!info) {
      prev.innerHTML = '<p class="ix-pagejump-error">Página fuera de rango (' + MIN + '–' + MAX + ').</p>';
      return;
    }
    var head = 'Página ' + info.page + (info.meta ? ' · ' + info.meta : '');
    prev.innerHTML =
      '<div class="ix-pagejump-card">' +
      '<p class="ix-pagejump-meta">' + esc(head) + '</p>' +
      '<p class="ix-pagejump-title">' + esc(info.title) + '</p>' +
      (info.summary ? '<p class="ix-pagejump-text">' + esc(info.summary) + '</p>' : '') +
      '<button type="button" class="ix-chip" data-ix-pagego="' + info.page + '">Ir a la página ' + info.page + '</button>' +
      '</div>';
  }

  function goToPage(n) {
    var page = (typeof n === 'string') ? parseInt(n, 10) : n;
    if (typeof page !== 'number' || isNaN(page) || page < MIN || page > MAX) return;
    if (NS.progress && typeof NS.progress.close === 'function') NS.progress.close();
    else {
      var panel = document.querySelector('.ix-context-panel');
      var btn = document.querySelector('.ix-context-btn');
      var scrim = document.querySelector('.ix-drawer-scrim');
      if (panel) {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        if ('inert' in panel) panel.inert = true;
        panel.setAttribute('inert', '');
      }
      if (scrim) scrim.classList.remove('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
    if (NS.nav && NS.nav.goToFace) NS.nav.goToFace(page);
  }

  function resetPreview() {
    var inp = inputEl();
    if (inp) inp.value = '';
    renderPreview();
  }

  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener('input', function (e) {
      if (e.target && e.target.matches && e.target.matches('[data-ix-pageinput]')) renderPreview();
    });
    document.addEventListener('click', function (e) {
      var go = e.target.closest && e.target.closest('[data-ix-pagego]');
      if (go) { goToPage(go.getAttribute('data-ix-pagego')); return; }
      var main = e.target.closest && e.target.closest('[data-ix-pagego-main]');
      if (main) {
        var inp = inputEl();
        var parsed = parsePage(inp ? inp.value : '');
        if (parsed.page != null) goToPage(parsed.page);
        else renderPreview();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      if (!e.target.matches || !e.target.matches('[data-ix-pageinput]')) return;
      e.preventDefault();
      var parsed = parsePage(e.target.value);
      if (parsed.page != null) goToPage(parsed.page);
      else renderPreview();
    });
    window.addEventListener('ix:panel-open', resetPreview);
  }

  NS.pagejump = { bind: bind, getInfo: function (n) { return buildIndex()[n] || null; } };
})();
