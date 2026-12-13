/* Actividades educativas: cuestionarios y ordenación cronológica.
   Respuestas derivadas solo del libro. Progreso en store.activities. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function quizHtml(act) {
    var opts = act.opciones.map(function (o, i) {
      return '<button type="button" class="ix-chip ix-act-opt" data-ix-act="' + esc(act.id) + '" data-ix-opt="' + i + '">' + esc(o) + '</button>';
    }).join('');
    return '<section class="ix-act" data-ix-act-block="' + esc(act.id) + '">' +
      '<h3 class="ix-act-q">' + esc(act.pregunta) + '</h3>' +
      '<div class="ix-chips">' + opts + '</div>' +
      '<div class="ix-act-feedback" data-ix-act-feedback aria-live="polite"></div>' +
      '<p class="ix-meta">Procede de la(s) página(s) ' + (act.caras || []).join(', ') + ' del libro.</p></section>';
  }

  function orderHtml(act) {
    var shuffled = shuffle(act.items.slice());
    var cards = shuffled.map(function (it) {
      return '<button type="button" class="ix-chip" data-ix-ord-pick="' + esc(act.id) + '" data-ix-anio="' + esc(it.anio) + '">' +
        '<strong>' + esc(it.anio) + '</strong> — ' + esc(it.texto) + '</button>';
    }).join('');
    return '<section class="ix-act" data-ix-act-block="' + esc(act.id) + '">' +
      '<h3 class="ix-act-q">' + esc(act.pregunta) + '</h3>' +
      '<div class="ix-chips" data-ix-ord-pool>' + cards + '</div>' +
      '<p class="ix-section-title">Tu orden</p><ol class="ix-act-order" data-ix-ord-seq></ol>' +
      '<div class="ix-actions"><button type="button" class="ix-btn" data-ix-ord-check="' + esc(act.id) + '">Comprobar</button>' +
      '<button type="button" class="ix-btn ix-btn-ghost" data-ix-ord-reset="' + esc(act.id) + '">Reiniciar</button></div>' +
      '<div class="ix-act-feedback" data-ix-act-feedback aria-live="polite"></div>' +
      '<p class="ix-meta">Procede de la(s) página(s) ' + (act.caras || []).join(', ') + ' del libro.</p></section>';
  }

  function open() {
    var acts = window.IX_ACTIVIDADES || [];
    var done = acts.filter(function (a) { return NS.store.state.activities[a.id]; }).length;
    NS.overlay.open(
      '<article class="ix-ficha"><header class="ix-ficha-head"><div>' +
      '<p class="ix-ficha-kicker">ACTIVIDADES</p><h2 class="ix-ficha-title">Comprueba lo leído</h2></div>' +
      '<button type="button" class="ix-close" data-ix-close aria-label="Cerrar actividades">Cerrar ✕</button></header>' +
      '<div class="ix-ficha-body">' +
      '<p class="ix-meta">Completadas: <span data-ix-act-done>' + done + '</span> de ' + acts.length + '. Las respuestas salen del propio libro; los datos en discusión se explican, no se evalúan.</p>' +
      acts.map(function (a) { return a.tipo === 'ordenar' ? orderHtml(a) : quizHtml(a); }).join('') +
      '</div></article>'
    );
  }

  function feedback(block, ok, act) {
    var fb = block.querySelector('[data-ix-act-feedback]');
    if (!fb) return;
    fb.innerHTML = '<p class="' + (ok ? 'ix-act-ok' : 'ix-act-ko') + '">' +
      (ok ? '✓ Correcto. ' : '✗ No exactamente. ') + esc(act.explicacion || '') + '</p>';
    if (ok) {
      NS.store.state.activities[act.id] = true;
      if (typeof NS.store.save === 'function') NS.store.save();
      else NS.store.setLastFace(NS.store.state.lastFace);
      var doneEl = document.querySelector('[data-ix-act-done]');
      if (doneEl) {
        var acts = window.IX_ACTIVIDADES || [];
        doneEl.textContent = String(acts.filter(function (a) { return NS.store.state.activities[a.id]; }).length);
      }
    }
  }

  function byId(id) {
    return (window.IX_ACTIVIDADES || []).filter(function (a) { return a.id === id; })[0];
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var m = e.target.closest && e.target.closest('[data-ix-module="activities"]');
      if (m) { open(); return; }
      var opt = e.target.closest && e.target.closest('[data-ix-act]');
      if (opt && opt.dataset.ixOpt != null) {
        var act = byId(opt.dataset.ixAct);
        if (!act) return;
        var block = opt.closest('[data-ix-act-block]');
        feedback(block, parseInt(opt.dataset.ixOpt, 10) === act.respuesta, act);
        return;
      }
      var pick = e.target.closest && e.target.closest('[data-ix-ord-pick]');
      if (pick) {
        var block2 = pick.closest('[data-ix-act-block]');
        var seq = block2.querySelector('[data-ix-ord-seq]');
        var li = document.createElement('li');
        li.textContent = pick.textContent.trim();
        li.dataset.anio = pick.dataset.ixAnio;
        seq.appendChild(li);
        pick.remove();
        return;
      }
      var chk = e.target.closest && e.target.closest('[data-ix-ord-check]');
      if (chk) {
        var act2 = byId(chk.dataset.ixOrdCheck);
        var block3 = chk.closest('[data-ix-act-block]');
        var seqEls = block3.querySelectorAll('[data-ix-ord-seq] li');
        var years = Array.prototype.map.call(seqEls, function (li) { return li.dataset.anio; });
        var expected = act2.items.map(function (i) { return i.anio; }).sort();
        var ok = years.length === expected.length && years.every(function (y, i) { return y === expected[i]; });
        feedback(block3, ok, act2);
        return;
      }
      var rst = e.target.closest && e.target.closest('[data-ix-ord-reset]');
      if (rst) { open(); }
    });
  }

  NS.activities = { open: open, bind: bind };
})();
