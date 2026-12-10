/* ===== Intro cinematográfico: línea de tiempo =====
   Palabras → caída del libro → dispersión → libro interactivo.
   Respeta prefers-reduced-motion y permite saltar (Esc / Espacio / clic en el velo).
*/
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
  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function keyHandler(e) {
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
  window.addEventListener('keydown', keyHandler, true);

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
    if (words) words.style.display = 'none';
    if (veil) {
      veil.style.opacity = '0';
      veil.style.pointerEvents = 'none';
    }
    window.__introActive = false;
    window.removeEventListener('keydown', keyHandler, true);
    if (veil) setTimeout(function () { veil.remove(); }, 300);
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

  if (veil) veil.addEventListener('click', skipNow);
})();
