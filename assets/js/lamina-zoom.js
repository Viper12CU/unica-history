/* Ampliación de lámina del libro: la imagen sale de su hueco en la página
   y se centra en la pantalla mientras crece (FLIP con transform). */
(function () {
  'use strict';
  var DUR = 440;
  var EASE = 'cubic-bezier(.22,.9,.24,1)';
  var state = null;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setBackgroundInert(on) {
    ['.book-stage', '.controls'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      if ('inert' in el) el.inert = on;
      if (on) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
  }

  function targetRect(img) {
    var natW = img.naturalWidth || 4, natH = img.naturalHeight || 3;
    var maxW = Math.min(window.innerWidth * 0.92, 1180);
    var maxH = window.innerHeight * 0.80;
    var w = Math.min(maxW, maxH * natW / natH);
    var h = w * natH / natW;
    if (h > maxH) { h = maxH; w = h * natW / natH; }
    return {
      left: (window.innerWidth - w) / 2,
      top: Math.max(12, (window.innerHeight - h) / 2 - 18),
      width: w, height: h
    };
  }

  function open(frame) {
    if (state) return;
    var img = frame.querySelector('img');
    if (!img) return;
    var fig = frame.closest('.archive-slot');
    var capEl = fig ? fig.querySelector('.archive-caption') : null;
    var src = frame.getBoundingClientRect();
    var dst = targetRect(img);

    var backdrop = document.createElement('div');
    backdrop.className = 'lamina-zoom-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    var wrap = document.createElement('figure');
    wrap.className = 'lamina-zoom';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', img.alt || 'Lámina ampliada');
    wrap.style.left = dst.left + 'px';
    wrap.style.top = dst.top + 'px';
    wrap.style.width = dst.width + 'px';
    wrap.style.height = dst.height + 'px';

    var big = document.createElement('img');
    big.src = img.src;
    big.alt = img.alt || '';
    wrap.appendChild(big);

    var cap = document.createElement('figcaption');
    cap.className = 'lamina-zoom-caption';
    if (capEl) {
      var plateEl = capEl.querySelector('.plate-number');
      var plate = plateEl ? plateEl.textContent.trim() : '';
      var rest = capEl.textContent.replace(plate, '').trim();
      cap.textContent = (plate + ' ' + rest).trim() || (img.alt || '');
    } else {
      cap.textContent = img.alt || '';
    }
    wrap.appendChild(cap);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lamina-zoom-close';
    closeBtn.setAttribute('aria-label', 'Cerrar ampliación');
    closeBtn.textContent = 'Cerrar ✕';
    wrap.appendChild(closeBtn);

    document.body.appendChild(backdrop);
    document.body.appendChild(wrap);
    setBackgroundInert(true);
    state = { wrap: wrap, backdrop: backdrop, closeBtn: closeBtn, frame: frame, anim: null };

    closeBtn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    backdrop.addEventListener('click', close);

    if (reduced.matches) {
      wrap.classList.add('is-open');
      backdrop.classList.add('is-open');
      closeBtn.focus();
      return;
    }

    var dx = (src.left + src.width / 2) - (dst.left + dst.width / 2);
    var dy = (src.top + src.height / 2) - (dst.top + dst.height / 2);
    var sx = Math.max(src.width / dst.width, 0.01);
    var sy = Math.max(src.height / dst.height, 0.01);
    wrap.style.transformOrigin = 'center center';
    var anim = wrap.animate(
      [
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' },
        { transform: 'translate(0px,0px) scale(1,1)' }
      ],
      { duration: DUR, easing: EASE, fill: 'backwards' }
    );
    state.anim = anim;
    backdrop.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 260, easing: 'ease-out', fill: 'backwards' }
    );
    anim.finished.then(function () {
      wrap.classList.add('is-open');
      if (state) closeBtn.focus();
    }).catch(function () {});
  }

  function close() {
    if (!state) return;
    var st = state;
    state = null;
    var wrap = st.wrap, backdrop = st.backdrop;
    var finished = false;
    function done() {
      if (finished) return;
      finished = true;
      wrap.remove();
      backdrop.remove();
      setBackgroundInert(false);
      if (st.frame && typeof st.frame.focus === 'function') {
        try { st.frame.focus({ preventScroll: true }); } catch (e) { st.frame.focus(); }
      }
    }
    if (reduced.matches || !wrap.animate) { done(); return; }
    var src = st.frame.getBoundingClientRect();
    var cur = wrap.getBoundingClientRect();
    var dx = (src.left + src.width / 2) - (cur.left + cur.width / 2);
    var dy = (src.top + src.height / 2) - (cur.top + cur.height / 2);
    var sx = Math.max(src.width / cur.width, 0.01);
    var sy = Math.max(src.height / cur.height, 0.01);
    var anim = wrap.animate(
      [
        { transform: 'translate(0px,0px) scale(1,1)' },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' }
      ],
      { duration: 320, easing: EASE, fill: 'forwards' }
    );
    backdrop.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 220, easing: 'ease-in', fill: 'forwards' }
    );
    anim.finished.then(done).catch(done);
    setTimeout(done, 420);
  }

  document.addEventListener('click', function (e) {
    var frame = e.target.closest && e.target.closest('.book .archive-frame.is-zoomable');
    if (frame) { e.preventDefault(); open(frame); }
  });

  document.addEventListener('keydown', function (e) {
    if (state) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') { e.preventDefault(); state.closeBtn.focus(); return; }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault(); e.stopPropagation(); return;
      }
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList &&
        e.target.classList.contains('is-zoomable')) {
      e.preventDefault(); open(e.target);
    }
  });
})();
