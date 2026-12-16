# Sacrificio, estudio y responsabilidad — Historia de la UNICA (1967–2026)

Revista-libro interactiva sobre la historia de la Universidad de Ciego de Ávila «Máximo Gómez Báez». Estática, sin dependencias externas ni conexión a internet: HTML, CSS y JavaScript locales.

## Cómo verlo

Sirve la raíz con cualquier servidor estático y abre `index.html`:

```bash
python3 -m http.server 8000
```

Comprueba dos anchos: `> 768px` (doble página) y `<= 768px` (página única). La intro se puede saltar con Esc, Espacio o clic; respeta `prefers-reduced-motion` y admite `?intro=static` para desactivarla.

## Estructura

- `index.html`: carcasa del libro (hojas, cinta, pestañas y controles). El contenido se genera al cargar.
- `data/libro.js`: metadatos de portada, partes, registro de láminas (1–31) e índice.
- `data/entrada.js` · `data/parte-1.js` … `data/parte-6.js` · `data/cierre.js`: contenido por cara. Cada cara declara su índice `face` (0–59) y sus bloques (kicker, titular, entradilla, párrafos, citas, recuadros, datos, cifras, láminas).
- `assets/js/render.js`: construye pliegos, caras, índice, pestañas, cornisas, folios y esquinas desde `data/`.
- `assets/js/book.js`: navegación, bloqueo de animación (560 ms), `inert` en caras ocultas, teclado y gesto táctil.
- `assets/js/intro.js`: introducción cinematográfica (palabras, caída del libro, dispersión), con salto por teclado/clic y modo estático.
- `assets/css/tokens.css`: paleta de tintas planas, `@font-face` locales y variables compartidas.
- `assets/css/book.css`: geometría 3D del libro, cinta, pestañas, esquinas y adaptación móvil (`<= 768px`).
- `assets/css/pages.css`: tipografía de página, componentes de artículo, láminas de archivo, línea del tiempo, índice y cierre.
- `assets/css/intro.css`: velo, palabras y animaciones de entrada del libro.
- `assets/fonts/`: fuentes locales empaquetadas para uso sin conexión.
- `assets/img/archivo/`: carpeta para fotografías de archivo verificadas (los huecos de lámina se activan al colocar los archivos).

## Capa interactiva (aditiva, offline)

Encima del libro, sin modificar su diseño ni su contenido, hay una capa de exploración (si no carga, el libro funciona igual):

- `data/interactive/`: `config.js`, `fuentes.js` (citas F# de la base de conocimientos local, que no se publica), `entidades.js` (fichas verificadas del propio libro; lo dudoso se marca «en discusión»), `relaciones.js`, `lugares.js` (posiciones esquemáticas, no geográficas) y `actividades.js`.
- `assets/js/interactive/`: `core/` (registro, almacenamiento local, navegación contextual vía `BookApp.goToFace`, overlay `<dialog>`, marcado inline sin efecto de layout) y `modules/` (fichas, archivo de láminas, cronología, mapa esquemático, red de conexiones, actividades, progreso, salto a página).
- `assets/css/interactive.css`: estilos exclusivos de la capa, con la paleta y fuentes locales. Sin bordes redondeados, coherente con el diseño existente.
- **Enlaces profundos:** `#p<N>` abre el libro en la página N; `#ix=<id>` abre la ficha de la entidad (p. ej. `#ix=inst%3Aisaca`). Botón **EXPLORAR** abre un drawer lateral derecho: entidades de la página actual, favoritos, última página, accesos a cronología, archivo, conexiones, mapa y actividades, y salto directo a una página (1–58) con vista previa y resumen automático.

## SEO

- URL canónica (GitHub Pages): `https://viper12cu.github.io/unica-history/` — declarada en `index.html` (canonical, Open Graph, Twitter y JSON-LD), `robots.txt` y `sitemap.xml`. Si el sitio se mueve a otro dominio, hay que actualizar los cuatro a la vez.
- El libro es una sola URL indexable: las páginas 0–59 se navegan con JavaScript (`#p<N>`), así que el sitemap lista solo la raíz. Al cambiar contenido en `data/` o en `index.html`, actualiza `<lastmod>` en `sitemap.xml`.
- Sin JavaScript, el `<noscript>` de `index.html` ofrece resumen, línea del tiempo e índice. Al cambiar el índice en `data/libro.js`, sincroniza esa lista.
- Iconos y manifiesto: `assets/img/favicon.svg` / `icon-192.png` / `icon-512.png` / `apple-touch-icon.png` y `manifest.webmanifest`. Todo local y offline, sin CDNs ni analítica.

## Editar contenido

Para corregir o ampliar un texto, edita el bloque correspondiente en el archivo de su parte (p. ej., `data/parte-2.js`). Para cambiar una ficha de foto, edita el registro en `data/libro.js`. Los índices de cara son explícitos: al insertar o quitar caras hay que renumerarlas de forma contigua (0–59) en los archivos afectados; el índice, las pestañas y los folios se recalculan solos.
