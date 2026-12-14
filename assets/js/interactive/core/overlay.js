/* Overlay con <dialog> (top-layer): sortea el 3D del libro y gestiona foco.
   Fallback a panel fijo si showModal no existe. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var dialog = null;
  var lastFocus = null;

  function ensure() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'ix-dialog';
    dialog.setAttribute('aria-modal', 'true');
    document.body.appendChild(dialog);
    dialog.addEventListener('click', function (e) {
      // Cerrar al pulsar fuera del contenido (solo área del backdrop).
      if (e.target === dialog) close();
    });
    return dialog;
  }

  function focusables() {
    return Array.prototype.slice.call(
      dialog.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
  }

  function trap(e) {
    if (e.key === 'Tab') {
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    // Con diálogo abierto, las flechas no deben pasar página detrás.
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); e.stopPropagation();
    }
  }

  function open(html, opts) {
    ensure();
    lastFocus = document.activeElement;
    dialog.innerHTML = html;
    var label = (opts && opts.label) || '';
    if (!label) {
      var t = dialog.querySelector('.ix-ficha-title');
      label = t ? t.textContent.trim() : '';
    }
    if (label) dialog.setAttribute('aria-label', label);
    else dialog.removeAttribute('aria-label');
    dialog.addEventListener('keydown', trap);
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
      dialog.style.position = 'fixed';
      dialog.style.zIndex = '100';
      dialog.style.inset = '20px auto auto 50%';
      dialog.style.transform = 'translateX(-50%)';
    }
    var first = dialog.querySelector('.ix-close, button, [tabindex]');
    if (first) first.focus();
  }

  function close() {
    if (!dialog) return;
    dialog.removeEventListener('keydown', trap);
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    try { window.dispatchEvent(new CustomEvent('ix:dialog-closed')); } catch (e) {}
  }

  function isOpen() { return !!dialog && (dialog.open || dialog.hasAttribute('open')); }

  NS.overlay = { open: open, close: close, isOpen: isOpen, el: function () { return ensure(); } };
})();
