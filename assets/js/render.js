// Renderizador: construye las caras del libro desde data/ (LIBRO + CARAS).
// Se ejecuta de inmediato (scripts al final del body) para que book.js
// encuentre pliegos y caras al construirse en DOMContentLoaded.
(function () {
  var LIBRO = window.LIBRO;
  var book = document.getElementById('book');
  if (!LIBRO || !book) return;

  var caras = (window.CARAS || []).slice().sort(function (a, b) { return a.face - b.face; });
  var porCara = {};
  caras.forEach(function (c) { porCara[c.face] = c; });

  var vistos = {};
  caras.forEach(function (c) {
    if (vistos[c.face]) console.warn('Cara duplicada:', c.face);
    vistos[c.face] = true;
  });
  for (var i = 0; i < 60; i++) {
    if (!porCara[i]) console.warn('Falta la cara', i);
  }

  var meta = LIBRO.meta;
  var partes = {};
  (LIBRO.partes || []).forEach(function (p) { partes[p.clave] = p; });

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function html(tag, clase, contenido) {
    var n = el(tag, clase);
    n.innerHTML = contenido;
    return n;
  }

  function laminaHTML(numero, tamano) {
    var ficha = (LIBRO.laminas || {})[numero] || { marco: 'Fotografía por incorporar', lugar: '—', anio: '—', fuente: 'archivo', credito: 'Archivo de la UNICA' };
    var clase = 'archive-slot' + (tamano === 'media' ? ' archive-slot--half' : tamano === 'tira' ? ' archive-slot--strip' : '');
    var fig = el('figure', clase);
    fig.dataset.lamina = String(numero);
    var marco = el('div', 'archive-frame', ficha.marco);
    fig.appendChild(marco);
    // La imagen va en el DOM desde el inicio: con loading="lazy" una imagen
    // desconectada nunca llega al viewport y su carga jamás se dispara, así
    // que el onload que la insertaba nunca corría y quedaba el hueco vacío.
    // Oculta (visibility) hasta cargar para que no se vea el icono roto ni el
    // alt duplicando el texto del hueco.
    var img = new Image();
    img.alt = ficha.marco || ('Lámina ' + numero);
    img.loading = 'lazy';
    img.decoding = 'async';
    img.style.visibility = 'hidden';
    img.onload = function () {
      Array.prototype.slice.call(marco.childNodes).forEach(function (n) {
        if (n.nodeType === 3) marco.removeChild(n);
      });
      img.style.visibility = '';
      marco.classList.add('is-zoomable');
      marco.setAttribute('role', 'button');
      marco.setAttribute('tabindex', '0');
      marco.setAttribute('aria-label', 'Ampliar lámina ' + numero + ': ' + (ficha.marco || ''));
    };
    img.onerror = function () { img.remove(); /* sin archivo: queda el hueco con su pie */ };
    marco.appendChild(img);
    img.src = 'assets/img/archivo/lamina-' + numero + '.jpg';
    var cap = el('p', 'archive-caption');
    cap.appendChild(el('span', 'plate-number', 'Lámina ' + numero));
    cap.appendChild(el('span', null,
      'Lugar: ' + ficha.lugar + '. Año: ' + ficha.anio + '. Fuente: ' + ficha.fuente + '. Crédito: ' + ficha.credito + '.'));
    fig.appendChild(cap);
    return fig;
  }

  function bloqueHTML(b, face, esPrimerParrafo) {
    switch (b.tipo) {
      case 'kicker':
        return el('p', 'kicker', b.texto);
      case 'titulo':
        return el('h2', null, b.texto);
      case 'entradilla':
        return html('p', 'deck', b.texto);
      case 'parrafo': {
        var p = html('p', (face.plantilla === 'apertura' || esPrimerParrafo) ? (face.plantilla === 'apertura' ? 'deck drop-cap-off' : 'drop-cap') : null, b.texto);
        if (face.plantilla === 'apertura') p.className = 'deck';
        return p;
      }
      case 'cita': {
        var bq = el('blockquote', b.estilo === 'epigrafe' ? 'epigraph' : 'pullquote');
        bq.appendChild(html(face.plantilla === 'apertura' ? 'p' : 'p', null, b.texto));
        if (b.atribucion) bq.appendChild(el('footer', null, b.atribucion));
        if (b.estilo !== 'epigrafe') bq.classList.add('pullquote');
        return bq;
      }
      case 'lamina':
        return laminaHTML(b.numero, b.tamano);
      case 'recuadro': {
        var aside = el('aside', 'sidebar');
        if (b.titulo) aside.appendChild(el('h3', null, b.titulo));
        var ul = el('ul', 'sidebar-list');
        (b.items || []).forEach(function (it) { ul.appendChild(html('li', null, it)); });
        aside.appendChild(ul);
        return aside;
      }
      case 'datos': {
        var wrap = el('div', 'datos-block');
        if (b.titulo) wrap.appendChild(el('h3', null, b.titulo));
        var dl = el('dl', 'deflist');
        (b.filas || []).forEach(function (f) {
          var row = el('div', 'deflist-row');
          row.appendChild(el('dt', null, f.etiqueta));
          row.appendChild(html('dd', null, f.valor));
          dl.appendChild(row);
        });
        wrap.appendChild(dl);
        return wrap;
      }
      case 'cifras': {
        var box = el('div', 'facts');
        if (b.titulo) box.appendChild(el('h3', null, b.titulo));
        var grid = el('div', 'facts-grid');
        (b.items || []).forEach(function (it) {
          var cell = el('div', 'fact');
          cell.appendChild(el('span', 'fact-num', it.numero));
          cell.appendChild(el('span', 'fact-label', it.rotulo));
          grid.appendChild(cell);
        });
        box.appendChild(grid);
        return box;
      }
      case 'lista': {
        var list = el('ul', 'note-list');
        (b.items || []).forEach(function (it) { list.appendChild(html('li', null, it)); });
        return list;
      }
      case 'banner': {
        var banner = el('div', 'part-banner');
        banner.appendChild(el('span', 'chapter-label', b.etiqueta));
        banner.appendChild(el('p', 'part-banner-title', b.titulo));
        if (b.texto) banner.appendChild(html('p', 'part-banner-text', b.texto));
        return banner;
      }
      default:
        return el('div');
    }
  }

  function bloquesHTML(face) {
    var main = el('div', 'page-main');
    var parrafoVisto = false;
    (face.bloques || []).forEach(function (b) {
      var esPrimero = b.tipo === 'parrafo' && !parrafoVisto;
      if (b.tipo === 'parrafo') parrafoVisto = true;
      main.appendChild(bloqueHTML(b, face, esPrimero && face.inicioArticulo));
    });
    return main;
  }

  function cabecera(face) {
    var head = el('header', 'running-head');
    head.appendChild(el('span', null, meta.cornisa));
    head.appendChild(el('span', null, face.cornisa || ''));
    return head;
  }

  function pie(face) {
    var foot = el('footer', 'page-footer');
    foot.appendChild(el('span', null, 'Página ' + face.face));
    return foot;
  }

  function esquina(face, lado) {
    var btn = el('button', 'corner-turn ' + (lado === 'next' ? 'corner-next' : 'corner-prev'));
    btn.type = 'button';
    btn.dataset.action = lado;
    btn.setAttribute('aria-label',
      lado === 'next'
        ? (face.face === 0 ? 'Abrir libro' : face.face === 58 ? 'Cerrar el libro' : 'Pasar a la página siguiente')
        : (face.face === 1 ? 'Volver a la portada' : 'Volver a la página anterior'));
    return btn;
  }

  function indiceHTML(face) {
    var main = el('div', 'page-main');
    main.appendChild(el('h2', null, 'Índice'));
    var lista = el('ul', 'toc-list toc-compact');
    var entradas = LIBRO.indice || [];
    var corte = Math.ceil(entradas.length / 2);
    var propias = face.mitad === 1 ? entradas.slice(corte) : entradas.slice(0, corte);
    propias.forEach(function (en) {
      var li = el('li');
      var btn = el('button', 'toc-btn');
      btn.type = 'button';
      btn.dataset.gotoFace = String(en.face);
      if (en.marca) btn.appendChild(el('span', 'toc-mark', en.marca));
      btn.appendChild(el('span', 'toc-title', en.titulo));
      btn.appendChild(el('span', null, 'Pág. ' + en.face));
      li.appendChild(btn);
      lista.appendChild(li);
    });
    main.appendChild(lista);
    return main;
  }

  function lineaHTML(face) {
    var main = el('div', 'page-main');
    main.appendChild(el('h2', null, face.titulo || 'Línea del tiempo'));
    var tl = el('div', 'timeline');
    (face.hitos || []).forEach(function (h) {
      var item = el('div', 'timeline-item');
      item.appendChild(el('span', 'timeline-year', h.anio));
      item.appendChild(html('p', 'timeline-body', h.texto));
      tl.appendChild(item);
    });
    main.appendChild(tl);
    if (face.lamina) main.appendChild(laminaHTML(face.lamina, 'tira'));
    return main;
  }

  function comparadaHTML(face) {
    var main = el('div', 'page-main');
    main.appendChild(el('h2', null, face.titulo || 'Cronología comparada'));
    if (face.intro) main.appendChild(html('p', 'deck', face.intro));
    var wrap = el('div', 'compare-wrap');
    (face.filas || []).forEach(function (f) {
      var row = el('div', 'compare-row');
      row.appendChild(el('span', 'compare-year', f.anio));
      var body = el('div', 'compare-body');
      body.appendChild(html('p', null, f.hecho));
      body.appendChild(el('p', 'compare-meta', f.fuente + ' · ' + f.clave));
      row.appendChild(body);
      wrap.appendChild(row);
    });
    main.appendChild(wrap);
    return main;
  }

  function surcosSVG(className) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 600 320');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('aria-hidden', 'true');
    // Sol naciente sobre surcos concéntricos: motivo gofrado en dos pasadas
    // (sombra desplazada y línea de oro) para simular el relieve de la tapa.
    var motif =
      '<circle cx="300" cy="150" r="34" />' +
      '<circle cx="300" cy="150" r="24" opacity="0.7" />' +
      '<line x1="346" y1="150" x2="364" y2="150" />' +
      '<line x1="340" y1="127" x2="355" y2="118" />' +
      '<line x1="323" y1="110" x2="331" y2="95" />' +
      '<line x1="300" y1="104" x2="300" y2="86" />' +
      '<line x1="277" y1="110" x2="269" y2="95" />' +
      '<line x1="260" y1="127" x2="245" y2="118" />' +
      '<line x1="254" y1="150" x2="236" y2="150" />' +
      '<line x1="40" y1="196" x2="560" y2="196" />' +
      '<path d="M256 196 A44 44 0 0 0 344 196" />' +
      '<path d="M222 196 A78 78 0 0 0 378 196" />' +
      '<path d="M188 196 A112 112 0 0 0 412 196" />' +
      '<path d="M154 196 A146 146 0 0 0 446 196" />' +
      '<path d="M120 196 A180 180 0 0 0 480 196" />';
    svg.innerHTML =
      '<g transform="translate(0 1.6)" stroke="rgba(8, 16, 10, 0.5)" fill="none" stroke-width="1.2" opacity="0.55">' + motif + '</g>' +
      '<g stroke="#C9A255" fill="none" stroke-width="1.2" opacity="0.8">' + motif + '</g>';
    return svg;
  }

  function portadaHTML() {
    var top = el('div', 'cover-top');

    var dates = el('p', 'cover-dates');
    var ornA = el('span', 'cover-date-orn', '◆');
    ornA.setAttribute('aria-hidden', 'true');
    var ornB = el('span', 'cover-date-orn', '◆');
    ornB.setAttribute('aria-hidden', 'true');
    dates.appendChild(ornA);
    dates.appendChild(document.createTextNode(meta.fechas));
    dates.appendChild(ornB);
    top.appendChild(dates);

    var titleBlock = el('div', 'cover-title-block');
    titleBlock.appendChild(el('h1', 'cover-title', meta.titulo));
    top.appendChild(titleBlock);

    var subtitle = el('p', 'cover-subtitle');
    subtitle.appendChild(document.createTextNode(meta.subtitulo + '. '));
    subtitle.appendChild(el('span', 'cover-edition', meta.edicion || ''));
    top.appendChild(subtitle);

    var frag = document.createDocumentFragment();
    frag.appendChild(top);
    frag.appendChild(surcosSVG('cover-furrows'));
    return frag;
  }

  function creditosHTML() {
    var main = el('div', 'page-main back-main');
    // Misma tela gofrada que la portada: el colofón se compone directamente sobre ella.
    var label = el('div', 'back-label');

    // 1) Masthead: título de la página, fechas de la edición y sinopsis
    var head = el('header', 'back-masthead');
    var headTop = el('div', 'back-masthead-top');
    headTop.appendChild(el('h2', 'cover-back-title', 'Créditos y edición'));
    headTop.appendChild(el('span', 'back-dates', meta.fechas || ''));
    head.appendChild(headTop);
    head.appendChild(el('p', 'deck cover-back-deck', 'Revista-libro interactiva sobre la historia de la UNICA (1967–2026). Sin dependencias: se lee completa sin conexión.'));
    label.appendChild(head);

    // 2) Identidad: el autor como protagonista tipográfico de la contraportada
    var identidad = el('div', 'back-identity');
    identidad.appendChild(el('p', 'author-name', meta.autor || ''));
    if (meta.rol) identidad.appendChild(el('p', 'author-role', meta.rol));
    if (meta.institucion) identidad.appendChild(el('p', 'author-institution', meta.institucion));
    label.appendChild(identidad);

    label.appendChild(surcosSVG('back-furrows'));

    // 3) Colofón a dos columnas: autoría / proyecto (enlaces externos a GitHub)
    var grid = el('div', 'back-grid');
    var colAutor = el('section', 'back-col');
    colAutor.appendChild(el('h3', 'back-section-title', 'Autoría y desarrollo'));
    colAutor.appendChild(el('p', 'back-col-text', 'Diseño, maquetación y programación de esta edición digital.'));
    grid.appendChild(colAutor);
    var colProyecto = el('section', 'back-col');
    colProyecto.appendChild(el('h3', 'back-section-title', 'El proyecto'));
    var etiquetas = el('ul', 'back-list');
    function enlaceExterno(href, titulo) {
      var li = el('li', 'back-item');
      var a = el('a', 'back-item-link', titulo);
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', titulo + ' (se abre en una pestaña nueva)');
      li.appendChild(a);
      return li;
    }
    if (meta.perfil) etiquetas.appendChild(enlaceExterno(meta.perfil, 'Perfil en GitHub'));
    if (meta.repositorio) etiquetas.appendChild(enlaceExterno(meta.repositorio, 'Repositorio del proyecto'));
    colProyecto.appendChild(etiquetas);
    grid.appendChild(colProyecto);
    label.appendChild(grid);

    // 4) Pie: nota aclaratoria como pie editorial y botón de retorno
    var foot = el('footer', 'back-foot');
    var nota = el('section', 'back-note');
    nota.appendChild(el('h3', 'back-section-title', 'Nota aclaratoria'));
    nota.appendChild(el('p', null, meta.aviso || ''));
    foot.appendChild(nota);
    var volverWrap = el('div', 'back-return');
    var volver = el('button', 'ctrl-btn ctrl-btn-primary', 'Volver a la portada');
    volver.type = 'button';
    volver.dataset.gotoFace = '0';
    volverWrap.appendChild(volver);
    foot.appendChild(volverWrap);
    label.appendChild(foot);
    main.appendChild(label);
    return main;
  }

  function caraHTML(face) {
    var esBack = face.face % 2 === 1;
    var art = el('article', 'face ' + (esBack ? 'back' : 'front'));
    art.dataset.face = String(face.face);
    if (face.face === 0) art.classList.add('cover-front');
    if (face.face === 59) art.classList.add('cover-back');

    if (face.face === 0) {
      art.appendChild(portadaHTML());
      art.appendChild(esquina(face, 'next'));
      return art;
    }
    if (face.face === 59) {
      art.appendChild(creditosHTML());
      return art;
    }

    art.appendChild(cabecera(face));

    var main;
    if (face.plantilla === 'indice') main = indiceHTML(face);
    else if (face.plantilla === 'linea') main = lineaHTML(face);
    else if (face.plantilla === 'comparada') main = comparadaHTML(face);
    else if (face.plantilla === 'apertura') {
      main = el('div', 'page-main');
      var p = partes[face.parte];
      var head = el('div', 'chapter-head');
      head.appendChild(el('span', 'chapter-label', 'Parte ' + face.parte + (p ? ' · ' + p.rango : '')));
      main.appendChild(head);
      var parrafoVisto = false;
      (face.bloques || []).forEach(function (b) {
        var esPrimero = b.tipo === 'parrafo' && !parrafoVisto;
        if (b.tipo === 'parrafo') parrafoVisto = true;
        main.appendChild(bloqueHTML(b, face, esPrimero));
      });
      void parrafoVisto;
    } else {
      main = bloquesHTML(face);
    }

    art.appendChild(main);
    art.appendChild(pie(face));
    art.appendChild(esquina(face, esBack ? 'prev' : 'next'));
    return art;
  }

  // Armar pliegos: front = cara par, back = cara impar siguiente.
  for (var s = 0; s < 30; s++) {
    var sheet = el('section', 'sheet');
    sheet.dataset.sheet = String(s);
    var frente = porCara[s * 2];
    var vuelto = porCara[s * 2 + 1];
    if (frente) sheet.appendChild(caraHTML(frente));
    if (vuelto) sheet.appendChild(caraHTML(vuelto));
    book.appendChild(sheet);
  }

  // Pestañas de partes.
  var tabs = document.getElementById('edgeTabs');
  if (tabs) {
    (LIBRO.partes || []).forEach(function (p) {
      var btn = el('button', 'edge-tab', 'Parte ' + p.clave);
      btn.type = 'button';
      btn.dataset.tab = p.clave.toLowerCase();
      btn.dataset.gotoFace = String(p.face);
      tabs.appendChild(btn);
    });
  }
})();
