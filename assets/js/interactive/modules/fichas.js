/* Motor contextual + fichas. Abrir una ficha NO navega; navegar solo si el
   usuario pulsa «Ir a la página», tras capturar el origen. */
(function () {
  'use strict';
  var NS = (window.UNICA_IX = window.UNICA_IX || {});
  var TIPO_LABEL = {
    acontecimiento: 'Acontecimiento', persona: 'Persona', institucion: 'Institución',
    lugar: 'Lugar', documento: 'Documento', lamina: 'Lámina de archivo',
    proyecto: 'Proyecto', concepto: 'Concepto'
  };
  var CONF_LABEL = {
    'verificado': 'Verificado', 'secundario': 'Fuente única en el libro',
    'en-discusion': 'En discusión', 'pendiente': 'Pendiente de verificar'
  };

  var esc = NS.escapeHtml;

  function isSafeHttpUrl(u) {
    return typeof u === 'string' && /^https?:\/\//i.test(u);
  }

  function isSafeMediaSrc(src) {
    if (typeof src !== 'string' || !src) return false;
    return isSafeHttpUrl(src) || !/^[a-z][a-z0-9+.-]*:/i.test(src);
  }

  function fechaText(f) {
    if (!f) return '';
    var meses = ['', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    if (f.precision === 'dia' && f.mes && f.dia) return f.dia + ' de ' + meses[f.mes] + ' de ' + f.anio;
    if (f.precision === 'mes' && f.mes) return meses[f.mes] + ' de ' + f.anio;
    return String(f.anio || '');
  }

  function loadLaminaImage(n, meta) {
    var frame = document.querySelector('.ix-dialog [data-ix-lamina-frame]');
    if (!frame) return;
    var img = new Image();
    img.alt = (meta && meta.marco) || ('Lámina ' + n);
    img.onload = function () {
      if (!document.body.contains(frame)) return;
      frame.innerHTML = '';
      frame.classList.add('has-image');
      frame.appendChild(img);
    };
    img.onerror = function () { /* sin archivo: queda el hueco con su pie */ };
    img.src = 'assets/img/archivo/lamina-' + n + '.jpg';
  }

  function sourceList(ent) {
    var fuentes = window.IX_FUENTES || {};
    var ids = ent.fuentes || [];
    if (!ids.length) return '<p class="ix-meta">Sin fuente externa citada: el dato procede únicamente del texto del libro.</p>';
    return '<ul class="ix-sources">' + ids.map(function (fid) {
      var f = fuentes[fid];
      if (!f) return '<li><span class="ix-src-id">' + esc(fid) + '</span></li>';
      var urlHtml = (window.IX_CONFIG && window.IX_CONFIG.openSourceLinks && isSafeHttpUrl(f.url))
        ? '<a class="ix-src-url" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' + esc(f.url) + '</a>'
        : '<span class="ix-src-url">' + esc(f.url) + '</span>';
      return '<li><span class="ix-src-id">' + esc(fid) + '</span>' + esc(f.titulo) +
        ' <span class="ix-meta">(' + esc(f.tipo) + ')</span>' + urlHtml + '</li>';
    }).join('') + '</ul>';
  }

  function openEntity(id) {
    var ent = NS.registry.get(id);
    if (!ent) return;
    NS.nav.captureOrigin();
    NS.store.markDiscovered(id);
    var fav = NS.store.isFavorite(id);
    var rels = NS.registry.relationsFor(id);
    var relChips = '';
    if (rels.length) {
      var seen = {};
      var chips = rels.map(function (r) {
        var otherId = r.origen === id ? r.destino : r.origen;
        if (seen[otherId]) return '';
        seen[otherId] = 1;
        var o = NS.registry.get(otherId);
        if (!o) return '';
        return '<button type="button" class="ix-chip" data-ix-open="' + esc(otherId) + '">' + esc(o.titulo) + '</button>';
      }).filter(Boolean).join('');
      if (chips) relChips = '<p class="ix-section-title">Relacionado</p><div class="ix-chips">' + chips + '</div>';
    }
    var pageChips = (ent.caras || []).map(function (c) {
      return '<button type="button" class="ix-chip" data-ix-goto="' + c + '">Página ' + c + '</button>';
    }).join(' ');
    var lamChips = (ent.laminas || []).map(function (n) {
      return '<button type="button" class="ix-chip" data-ix-lamina="' + n + '">Lámina ' + n + '</button>';
    }).join(' ');
    var confCls = ent.nivelConfianza === 'verificado' ? 'ix-conf is-ok' : 'ix-conf';
    var avisoHtml = ent.aviso ? '<div class="ix-aviso"><strong>Nota:</strong> ' + esc(ent.aviso) + '</div>' : '';
    var mediaHtml = '';
    if (ent.tipo === 'lamina' && ent.laminaMeta) {
      var m = ent.laminaMeta;
      mediaHtml = '<div class="ix-frame ix-archive-frame" data-ix-lamina-frame="' + esc(String(ent.laminaNumero)) + '">' +
        esc(m.marco || 'Fotografía por incorporar') +
        '<br><span style="font-size:.82rem">Lugar: ' + esc(m.lugar || '—') + '. Año: ' + esc(m.anio || '—') +
        '. Fuente: ' + esc(m.fuente || '—') + '. Crédito: ' + esc(m.credito || '—') + '.</span></div>';
    } else if (ent.media && ent.media.length && isSafeMediaSrc(ent.media[0].archivo)) {
      mediaHtml = '<div class="ix-frame"><img src="' + esc(ent.media[0].archivo) + '" alt="' + esc(ent.titulo) + '"></div>';
    }

    var html =
      '<article class="ix-ficha">' +
      '<header class="ix-ficha-head"><div>' +
      '<p class="ix-ficha-kicker">' + esc((TIPO_LABEL[ent.tipo] || ent.tipo || '').toUpperCase()) + '</p>' +
      '<h2 class="ix-ficha-title">' + esc(ent.titulo) + '</h2></div>' +
      '<span class="' + confCls + '">' + esc(CONF_LABEL[ent.nivelConfianza] || ent.nivelConfianza || '') + '</span>' +
      '<button type="button" class="ix-close" data-ix-close aria-label="Cerrar ficha">Cerrar ✕</button></header>' +
      '<div class="ix-ficha-body">' +
      '<p class="ix-deck">' + esc(ent.resumen || '') + '</p>' +
      (fechaText(ent.fecha) ? '<p class="ix-meta">Fecha: ' + esc(fechaText(ent.fecha)) + '</p>' : '') +
      avisoHtml +
      (ent.ficha ? '<p>' + esc(ent.ficha) + '</p>' : '') +
      mediaHtml +
      (pageChips ? '<p class="ix-section-title">Aparece en el libro</p><div class="ix-chips">' + pageChips + '</div>' : '') +
      (lamChips ? '<p class="ix-section-title">Láminas relacionadas</p><div class="ix-chips">' + lamChips + '</div>' : '') +
      relChips +
      '<p class="ix-section-title">Fuentes</p>' + sourceList(ent) +
      '<div class="ix-actions">' +
      '<button type="button" class="ix-btn ix-btn-ghost" data-ix-fav="' + esc(id) + '" aria-pressed="' + (fav ? 'true' : 'false') + '">' +
      (fav ? '★ En favoritos' : '☆ Añadir a favoritos') + '</button>' +
      '<button type="button" class="ix-btn ix-btn-ghost" data-ix-connections="' + esc(id) + '">Ver conexiones</button>' +
      '<button type="button" class="ix-btn" data-ix-back>Volver a la lectura</button>' +
      '</div>' +
      '</div></article>';
    NS.overlay.open(html, { label: ent.titulo });
    if (ent.tipo === 'lamina' && ent.laminaMeta) loadLaminaImage(ent.laminaNumero, ent.laminaMeta);
    try {
      window.dispatchEvent(new CustomEvent('ix:entity-open', { detail: { id: id } }));
    } catch (e) {}
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var anchor = e.target.closest && e.target.closest('.ix-anchor[data-ix]');
      if (anchor) { e.preventDefault(); openEntity(anchor.dataset.ix); return; }
      var openBtn = e.target.closest && e.target.closest('[data-ix-open]');
      if (openBtn) { openEntity(openBtn.dataset.ixOpen); return; }
      var favBtn = e.target.closest && e.target.closest('[data-ix-fav]');
      if (favBtn) {
        var now = NS.store.toggleFavorite(favBtn.dataset.ixFav);
        favBtn.textContent = now ? '★ En favoritos' : '☆ Añadir a favoritos';
        favBtn.setAttribute('aria-pressed', now ? 'true' : 'false');
        favBtn.classList.toggle('is-fav', now);
        if (NS.progress) NS.progress.refresh();
        return;
      }
      var gotoBtn = e.target.closest && e.target.closest('[data-ix-goto]');
      if (gotoBtn) {
        NS.overlay.close();
        NS.nav.goToFace(parseInt(gotoBtn.dataset.ixGoto, 10));
        return;
      }
      var lamBtn = e.target.closest && e.target.closest('[data-ix-lamina]');
      if (lamBtn) {
        openEntity('lamina:' + lamBtn.dataset.ixLamina);
        return;
      }
      var backBtn = e.target.closest && e.target.closest('[data-ix-back]');
      if (backBtn) { NS.overlay.close(); return; }
      var closeBtn = e.target.closest && e.target.closest('[data-ix-close]');
      if (closeBtn) { NS.overlay.close(); return; }
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList &&
          e.target.classList.contains('ix-anchor')) {
        e.preventDefault();
        openEntity(e.target.dataset.ix);
      }
    });
  }

  NS.fichas = { open: openEntity, bind: bind };
  NS.openEntity = openEntity;
})();
