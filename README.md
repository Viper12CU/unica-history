# Sacrificio, estudio y responsabilidad — Historia de la UNICA (1967–2026)

Revista-libro interactiva sobre la historia de la Universidad de Ciego de Ávila «Máximo Gómez Báez». Estática, sin dependencias externas ni conexión a internet: HTML, CSS y JavaScript locales.

## Estructura

- `index.html`: carcasa del libro (hojas, cinta, pestañas y controles). El contenido se genera al cargar.
- `data/libro.js`: metadatos de portada, partes, registro de láminas (1–31) e índice.
- `data/entrada.js` · `data/parte-1.js` … `data/parte-6.js` · `data/cierre.js`: contenido por cara. Cada cara declara su índice `face` (0–59) y sus bloques (kicker, titular, entradilla, párrafos, citas, recuadros, datos, cifras, láminas).
- `assets/js/render.js`: construye pliegos, caras, índice, pestañas, cornisas, folios y esquinas desde `data/`.
- `assets/js/book.js`: navegación, bloqueo de animación (560 ms), `inert` en caras ocultas, teclado y gesto táctil.
- `assets/css/tokens.css`: paleta de tintas planas y `@font-face` locales.
- `assets/css/book.css`: geometría 3D del libro, cinta, pestañas, esquinas y adaptación móvil (`<= 768px`).
- `assets/css/pages.css`: tipografía de página, componentes de artículo, láminas de archivo, línea del tiempo, índice y cierre.
- `assets/fonts/`: fuentes locales empaquetadas para uso sin conexión.
- `assets/img/archivo/`: carpeta para fotografías de archivo verificadas (los huecos de lámina se activan al colocar los archivos).

## Editar contenido

Para corregir o ampliar un texto, edita el bloque correspondiente en el archivo de su parte (p. ej., `data/parte-2.js`). Para cambiar una ficha de foto, edita el registro en `data/libro.js`. Los índices de cara son explícitos: al insertar o quitar caras hay que renumerarlas de forma contigua (0–59) en los archivos afectados; el índice, las pestañas y los folios se recalculan solos.
