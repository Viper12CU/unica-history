/* ===== Intro cinematográfico: palabras → caída del libro → dispersión → libro interactivo.
   Respeta prefers-reduced-motion y permite saltar (Esc / Espacio / clic en el velo).
   Las palabras se colocan sin solapes y centradas antes de animar. ===== */
(function () {
  'use strict';

  var root = document.documentElement;
  var veil = document.getElementById('introVeil');
  var words = document.getElementById('introWords');
  var book = document.querySelector('.book');

  if (!window.__introActive) {
    endIntro();
    return;
  }

  var timer = null;
  var resizeTimer = null;
  var started = false;
  var staticMode = /[?&]intro=static/.test(window.location.search);

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    if (resizeTimer) {
      clearTimeout(resizeTimer);
      resizeTimer = null;
    }
  }

  function keyHandler(e) {
    if (staticMode) return;
    if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      e.stopImmediatePropagation();
      skipNow();
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }
  if (!staticMode) window.addEventListener('keydown', keyHandler, true);

  function skipNow() {
    clearTimer();
    endIntro(true);
  }

  function endIntro() {
    clearTimer();
    root.classList.remove('intro-running', 'intro-pending');
    root.classList.add('intro-done');
    if (book) {
      book.classList.remove('is-dropping');
      book.style.opacity = '';
    }
    if (words) {
      words.classList.remove('is-scattering');
      words.style.display = 'none';
    }
    if (veil) {
      veil.style.opacity = '0';
      veil.style.pointerEvents = 'none';
    }
    window.__introActive = false;
    if (!staticMode) window.removeEventListener('keydown', keyHandler, true);
    if (veil) setTimeout(function () { veil.remove(); }, 300);
  }

  // Reparto medido: máxima dispersión (farthest-point), sin solapes, por todo el lienzo.
  function layoutWords() {
    if (!words) return;
    var items = Array.prototype.slice.call(words.querySelectorAll('.intro-word'));
    if (!items.length) return;
    var W = words.clientWidth;
    var H = words.clientHeight;
    if (!W || !H) return;

    var pad = Math.max(10, Math.round(W * 0.012));
    var margin = Math.round(Math.min(W, H) * 0.05);
    var cx = W / 2;
    var cy = H / 2;
    var maxRx = W / 2 - margin;
    var maxRy = H / 2 - margin;
    var GOLDEN = Math.PI * (3 - Math.sqrt(5));

    var data = items.map(function (el, i) {
      var w = el.offsetWidth;
      var h = el.offsetHeight;
      var rot = Math.abs(parseFloat((el.style.getPropertyValue('--rot') || '0').replace('deg', '')) || 0);
      var rad = rot * Math.PI / 180;
      var cos = Math.cos(rad);
      var sin = Math.sin(rad);
      return {
        el: el, i: i,
        bw: Math.abs(w * cos) + Math.abs(h * sin),
        bh: Math.abs(w * sin) + Math.abs(h * cos),
        area: 0
      };
    });
    data.forEach(function (d) { d.area = d.bw * d.bh; });
    data.sort(function (a, b) { return b.area - a.area; });

    // Candidatos repartidos uniformemente por toda la elipse (patrón girasol).
    var cand = [];
    var MAXK = 2000;
    for (var k = 0; k < MAXK; k++) {
      var t = 0.9 * Math.sqrt((k + 0.5) / MAXK);
      var a = k * GOLDEN;
      cand.push({ x: cx + maxRx * t * Math.cos(a), y: cy + maxRy * t * Math.sin(a) });
    }

    var placed = [];

    function overlaps(box, b) {
      return !(box.x + box.bw / 2 + pad <= b.x - b.bw / 2 ||
               box.x - box.bw / 2 - pad >= b.x + b.bw / 2 ||
               box.y + box.bh / 2 + pad <= b.y - b.bh / 2 ||
               box.y - box.bh / 2 - pad >= b.y + b.bh / 2);
    }

    function fits(box) {
      return box.x - box.bw / 2 >= margin && box.x + box.bw / 2 <= W - margin &&
             box.y - box.bh / 2 >= margin && box.y + box.bh / 2 <= H - margin;
    }

    function applyPos(el, x, y, i) {
      el.style.left = (x / W * 100).toFixed(3) + '%';
      el.style.top = (y / H * 100).toFixed(3) + '%';
      var dx = x - cx;
      var dy = y - cy;
      var len = Math.hypot(dx, dy) || 1;
      var reach = Math.max(W, H) * 1.18;
      el.style.setProperty('--sx', Math.round(dx / len * reach) + 'px');
      el.style.setProperty('--sy', Math.round(dy / len * reach) + 'px');
      var sr = (i % 2 === 0 ? 1 : -1) * (10 + (i * 7) % 18);
      el.style.setProperty('--sr', sr + 'deg');
    }

    data.forEach(function (d) {
      var attempt = 0;
      var ok = false;
      while (attempt < 3 && !ok) {
        var cur = (attempt === 0) ? d : measureOne(d.el);
        var bw = cur.bw, bh = cur.bh;
        var best = null, bestScore = -Infinity;
        for (var i = 0; i < cand.length; i++) {
          var c = cand[i];
          var box = { x: c.x, y: c.y, bw: bw, bh: bh };
          if (!fits(box)) continue;
          var hit = false;
          for (var j = 0; j < placed.length; j++) {
            if (overlaps(box, placed[j])) { hit = true; break; }
          }
          if (hit) continue;
          var score;
          if (placed.length === 0) {
            score = -Math.hypot(c.x - cx, c.y - cy);
          } else {
            var md = Infinity;
            for (var j = 0; j < placed.length; j++) {
              var dd = Math.hypot(c.x - placed[j].x, c.y - placed[j].y);
              if (dd < md) md = dd;
            }
            score = md;
          }
          if (score > bestScore) { bestScore = score; best = c; }
        }
        if (best) {
          placed.push({ x: best.x, y: best.y, bw: bw, bh: bh });
          applyPos(d.el, best.x, best.y, d.i);
          ok = true;
        } else {
          var size = parseFloat(getComputedStyle(d.el).fontSize || '0');
          if (!size) break;
          d.el.style.fontSize = Math.round(size * 0.88) + 'px';
          attempt++;
        }
      }
      if (!ok) {
        // Fallback: candidato con mínimo solape acumulado.
        var fbX = cx, fbY = cy, fbScore = Infinity;
        for (var i = 0; i < cand.length; i++) {
          var c = cand[i];
          var box = { x: c.x, y: c.y, bw: d.bw, bh: d.bh };
          if (!fits(box)) continue;
          var score = 0;
          for (var j = 0; j < placed.length; j++) {
            var p = placed[j];
            var ox = Math.min(box.x + box.bw / 2, p.x + p.bw / 2) - Math.max(box.x - box.bw / 2, p.x - p.bw / 2);
            var oy = Math.min(box.y + box.bh / 2, p.y + p.bh / 2) - Math.max(box.y - box.bh / 2, p.y - p.bh / 2);
            if (ox > 0 && oy > 0) score += ox * oy + pad * (ox + oy);
          }
          if (score < fbScore) { fbScore = score; fbX = c.x; fbY = c.y; }
        }
        placed.push({ x: fbX, y: fbY, bw: d.bw, bh: d.bh });
        applyPos(d.el, fbX, fbY, d.i);
      }
    });
  }

  function measureOne(el) {
    var w = el.offsetWidth;
    var h = el.offsetHeight;
    var rot = Math.abs(parseFloat((el.style.getPropertyValue('--rot') || '0').replace('deg', '')) || 0);
    var rad = rot * Math.PI / 180;
    var cos = Math.cos(rad);
    var sin = Math.sin(rad);
    return { w: w, h: h, bw: Math.abs(w * cos) + Math.abs(h * sin), bh: Math.abs(w * sin) + Math.abs(h * cos) };
  }

  function startTimeline() {
    if (words) words.classList.add('is-ready');
    if (staticMode) {
      setStaticWords();
      return;
    }
    // Revelar: el velo parte negro y se funde dejando ver la mesa y las palabras.
    if (veil) veil.style.opacity = '0';
    // 1) Palabras entran con sus animation-delay (CSS).
    // 2) El libro cae cuando las palabras están asentadas.
    timer = setTimeout(function () {
      root.classList.remove('intro-pending');
      if (book) book.classList.add('is-dropping');

      // 3) Al impacto (~58 % de la caída, 0.52 s) las palabras se dispersan.
      timer = setTimeout(function () {
        if (words) words.classList.add('is-scattering');

        // 4) Cierre: se ocultan palabras/velo y el libro queda usable.
        timer = setTimeout(function () {
          endIntro();
        }, 850);
      }, 520);
    }, 1800);

    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layoutWords, 120);
    });

    if (veil) veil.addEventListener('click', skipNow);
  }

  function setStaticWords() {
    if (!words) return;
    items.forEach(function (el) {
      var rot = parseFloat((el.style.getPropertyValue('--rot') || '0').replace('deg', '')) || 0;
      var entOp = el.style.getPropertyValue('--ent-op');
      el.style.animation = 'none';
      el.style.opacity = entOp !== '' ? entOp : '1';
      el.style.filter = 'blur(0)';
      el.style.transform = 'rotate(' + rot + 'deg)';
    });
    if (veil) {
      veil.style.opacity = '0';
      veil.style.pointerEvents = 'none';
    }
  }

  var items = [];
  if (words) items = Array.prototype.slice.call(words.querySelectorAll('.intro-word'));

  function begin() {
    if (started) return;
    started = true;
    layoutWords();
    startTimeline();
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(begin);
    setTimeout(begin, 1200);
  } else {
    begin();
  }
})();
