/* Overlay con <dialog> (top-layer). Fallback a panel fijo si showModal no existe. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var dialog = null;
  var lastFocus = null;
  var isOpenState = false;

  function dispatchClosed() {
    try { window.dispatchEvent(new CustomEvent('ix:dialog-closed')); } catch (e) {}
  }

  function cleanup() {
    if (!isOpenState) return;
    isOpenState = false;
    var target = lastFocus;
    lastFocus = null;
    if (target && document.contains(target) && typeof target.focus === 'function') {
      try { target.focus(); } catch (e) {}
    }
    dispatchClosed();
  }

  function ensure() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'ix-dialog';
    dialog.setAttribute('aria-modal', 'true');
    document.body.appendChild(dialog);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) close();
    });
    dialog.addEventListener('keydown', trap);
    dialog.addEventListener('close', cleanup);
    return dialog;
  }

  function focusables() {
    return Array.prototype.slice.call(
      dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return !el.disabled && (el.offsetParent !== null || el.getClientRects().length > 0);
    });
  }

  function trap(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); e.stopPropagation();
    }
  }

  function open(html, opts) {
    ensure();
    if (!isOpenState) lastFocus = document.activeElement;
    dialog.innerHTML = html;
    var label = (opts && opts.label) || '';
    if (!label) {
      var t = dialog.querySelector('.ix-ficha-title');
      label = t ? t.textContent.trim() : '';
    }
    if (label) dialog.setAttribute('aria-label', label);
    else dialog.removeAttribute('aria-label');
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
      dialog.style.position = 'fixed';
      dialog.style.zIndex = '100';
      dialog.style.inset = '20px auto auto 50%';
      dialog.style.transform = 'translateX(-50%)';
    }
    isOpenState = true;
    var first = dialog.querySelector('.ix-close, button, [tabindex]');
    if (first) first.focus();
  }

  function close() {
    if (!dialog || !isOpenState) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
    cleanup();
  }

  function isOpen() { return isOpenState; }

  NS.overlay = { open: open, close: close, isOpen: isOpen, el: function () { return ensure(); } };
})();
