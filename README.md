# Sacrificio, estudio y responsabilidad — Historia de la UNICA (1967–2026)

Revista-libro interactiva sobre la historia de la Universidad de Ciego de Ávila «Máximo Gómez Báez». Estática, sin dependencias externas ni conexión a internet: HTML, CSS y JavaScript locales.

## Cómo verlo

Sirve la raíz con cualquier servidor estático y abre `index.html`:

```bash
python3 -m http.server 8000
```

Comprueba dos anchos: `> 768px` (doble página) y `<= 768px` (página única). La intro se puede saltar con Esc, Espacio, Enter o clic; respeta `prefers-reduced-motion` y admite `?intro=static` para ver la composición sin animación (se entra al libro con clic, Esc, Espacio o Enter).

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

## Funcionalidades implementadas

- **Libro de 60 caras (0–59) en 6 partes:** entrada, línea del tiempo 1967–2026, ficha institucional, parte I «La tierra antes de la universidad» (1967–1978), parte II «El ISACA» (1978–1996), parte III «La Universidad» (1996–2014), parte IV «Integrar, no sumar» (2014–2020), parte V «La era de la Excelencia» (2020–2026), parte VI «La universidad por dentro» y cierre (cronología comparada, nota sobre fuentes y datos dudosos y epílogo). El contenido se genera desde `data/`; no está escrito a mano en el HTML.
- **Pasar página como un libro:** en escritorio (`> 768px`) se ve un pliego abierto de dos caras con giro 3D de 560 ms; en móvil (`<= 768px`) se ve una sola cara. Al cambiar el ancho durante la lectura, la posición se convierte entre ambos modos sin perder la página.
- **Varias formas de navegar, sin aprender controles nuevos:** botones Anterior / Índice / Siguiente, esquinas de página, flechas del teclado (←/→), gesto táctil horizontal, pestañas laterales de las partes I–VI, cinta «ÍND» e índice clicable. Un indicador de estado anuncia «Portada», «Pliego N de …», «Créditos y edición» o «Página N de 60».
- **Introducción cinematográfica saltable:** palabras clave (TIERRA, ISACA, 1978, 1996, UNICA, EXCELENCIA…), caída del libro y dispersión de las palabras. Se puede saltar con Esc, Espacio, Enter o clic; se desactiva sola con `prefers-reduced-motion` y con `?intro=static` se muestra la composición sin animación hasta entrar al libro.
- **31 láminas de archivo con pie completo** (lugar, año, fuente y crédito, en `data/libro.js`). Si la foto existe en `assets/img/archivo/lamina-N.jpg`, se puede ampliar con clic o con Enter/Espacio y cerrar con Esc; la ampliación anima desde el hueco de la página hasta el centro de la pantalla. Si no hay archivo, queda el hueco con su pie, sin iconos rotos.
- **Capa de exploración (botón EXPLORAR, drawer lateral derecho):** fichas de entidades de la página actual, favoritos, última página leída, progreso de lectura, salto directo a una página (1–58) con vista previa y resumen, archivo de láminas, cronología interactiva, red de conexiones en SVG, mapa histórico esquemático (posiciones referenciales del relato, no coordenadas geográficas) y actividades educativas (cuestionarios y ordenación cronológica cuyas respuestas proceden del propio libro, con la página de procedencia citada). El progreso se guarda en el navegador (`localStorage`) y funciona sin cuenta ni red.
- **Enlaces profundos para compartir una página o una ficha concreta:** `#p<N>` abre el libro en la página N y `#ix=<id>` abre la ficha de la entidad (p. ej. `#ix=inst%3Aisaca`).
- **Accesibilidad y degradación:** las caras ocultas llevan `inert` y `aria-hidden` para que ni el teclado ni el lector de pantalla entren en ellas; el bloqueo de 560 ms impide girar dos veces seguidas; `prefers-reduced-motion` anula el giro y la intro; si la capa interactiva no carga, el libro funciona igual; sin JavaScript, el `<noscript>` ofrece resumen, línea del tiempo e índice. Todo el texto visible de la interfaz está en español (`<html lang="es">`).

## Estilo y diseño utilizado

- **Revista-libro / enciclopedia impresa, no una web genérica:** mesa oscura, libro con lomo, sombra y portada/contraportada ornamentales; la metáfora es leer una revista conmemorativa, no hacer scroll en una página.
- **Paleta de tintas planas** (`assets/css/tokens.css`): papel `#E8EAE1`, tinta `#1E2A23`, verde `#2C4A3A`, tierra `#7A2E22`, ocre `#A77A2E`, gris `#62685F` y mesa `#1A211C`. Sin degradados de neón ni blancos puros.
- **Tipografía editorial local:** Alegreya (serif, con cursiva) para el cuerpo y Archivo Condensed para titulares, cornisas y la portada. Componentes de revista clásica: kicker, titular, entradilla, capitular, citas destacadas, recuadros laterales, bloques de datos, cifras, folios y cornisa con el lema «Sacrificio, estudio y responsabilidad».
- **Todo recto:** `border-radius: 0` en todo el proyecto, también en la capa interactiva y en las barras de desplazamiento, para que lo añadido no desentone con el libro.
- **Diseño responsive pensado en dos gestos:** doble página con pestañas y cinta en escritorio; en móvil, página única a pantalla casi completa, giro simplificado, desplazamiento vertical del cuerpo de la página cuando el texto no cabe, folios siempre alineados a la derecha y controles siempre visibles abajo. Punto de corte único: `768px`.

## Tecnologías empleadas

- **Sin build step, sin framework, sin CDN, sin conexión:** HTML5 semántico, CSS propio y JavaScript vainilla (clases e IIFE). Todo es local y funciona offline; basta servir la raíz con un servidor estático (`python3 -m http.server 8000`).
- **CSS moderno:** variables personalizadas, `perspective` y `transform-style: preserve-3d` para el giro del pliego, `dvh` para que el libro quepa en el alto visible del móvil, animaciones `@keyframes` (caída del libro, dispersión de la intro) y la API Web Animations (`element.animate`) para el zoom FLIP de las láminas.
- **Fuentes locales** empaquetadas en `assets/fonts/` (Alegreya Regular/Italic/Bold y Archivo Condensed Bold, formato OTF) declaradas con `@font-face` y `font-display: swap`, con precarga de las dos críticas para el primer pintado. No hay fuentes remotas de Google ni de ningún otro servicio.
- **JavaScript organizado por capas:** `render.js` construye el libro desde los datos; `book.js` navega (bloqueo de animación, `inert`, teclado, gesto táctil, conversión escritorio↔móvil al redimensionar) y emite el evento `book:navigate`; `intro.js` y `lamina-zoom.js` son efectos aislados; la capa interactiva (`assets/js/interactive/`) se engancha a ese evento y a `BookApp.goToFace` sin reimplementar la navegación.
- **APIs del navegador usadas con fallback:** `<dialog>` en top-layer para las fichas (con panel fijo si `showModal` no existe), SVG nativo para la red de conexiones y el mapa esquemático, `localStorage` tolerante a fallos (si no está disponible, memoria), `history.pushState`/`replaceState` para los enlaces profundos y `matchMedia('(prefers-reduced-motion: reduce)')`.
- **SEO y publicación estática:** canónica, Open Graph, Twitter Cards y datos estructurados JSON-LD (Schema.org: `Book`, `CollegeOrUniversity`, `WebSite`) en `index.html`, más `robots.txt`, `sitemap.xml`, `manifest.webmanifest` e iconos locales (SVG, 192/512 px y apple-touch-icon). Sitio pensado para GitHub Pages sin pasos de compilación.

## Dificultades enfrentadas y cómo se solucionaron

- **El giro 3D en escritorio y la página única en móvil son dos modelos distintos.** Un pliego son dos caras; en móvil cada cara es una página. Se resolvió con un único estado (`currentSheet`/`currentFace`), el mapeo `Math.ceil(face/2)` para ir a una cara en escritorio y la conversión de posición al cruzar los 768 px (redimensionar no reinicia la lectura). Durante el giro se reasigna el `z-index` de los pliegos en movimiento y un bloqueo de 560 ms (0 ms si hay `prefers-reduced-motion`) evita giros dobles que romperían el orden de las hojas.
- **Las caras ocultas seguían siendo alcanzables por teclado y lector de pantalla.** Se sincroniza en cada render: solo las caras visibles carecen de `inert` y `aria-hidden="false"`. La contraportada (créditos) quedó además no interactiva a propósito.
- **La intro competía con el libro:** destellos antes del primer pintado, palabras que se solapaban y clics que navegaban mientras la intro aún corría. Soluciones: un script mínimo en el `<head>` que arma el estado de intro antes del primer pintado; cálculo de posiciones de las palabras sin colisiones antes de animar; bloqueo de la navegación mientras `__introActive`; y la capa interactiva espera a que la intro termine (con un tope de 8 s) antes de anotar las páginas.
- **Las imágenes con `loading="lazy"` nunca cargaban:** una imagen desconectada del viewport nunca llega a cargarse, así que el hueco quedaba vacío para siempre. La solución está documentada en `laminaHTML()` de `assets/js/render.js`: la `<img>` se inserta en el DOM desde el inicio oculta con `visibility` (sin icono roto ni alt duplicado) y se revela en `onload`; si `onerror`, se retira y queda el hueco con su pie. Las 31 láminas se rellenaron con fotografías de referencia verificadas y el alt/carga diferida se fijan desde el render, no a posteriori.
- **Los diálogos sobre un libro en 3D:** los `transform` con `preserve-3d` rompen `position` y capas; por eso las fichas interactivas usan `<dialog>` en top-layer (con respaldo de panel fijo), el subrayado de entidades aparece solo en hover/focus para no mover el texto de la página, y el zoom de lámina usa FLIP con `transform` en vez de recalcular layout.
- **Si se rompe la capa interactiva, no debe romperse el libro:** todo el arranque interactivo va envuelto en `try/catch`, cada módulo se comprueba antes de enlazarse y el evento `book:navigate` se emite dentro de un `try`. Comprobado por diseño: quitando los scripts de `interactive/`, el libro gira igual.
- **Datos históricos contradictorios:** la base de conocimientos local (privada, no publicada) marca con ⚠ lo dudoso —por ejemplo, el cambio de estatus de 1996 (27 de nov. en EcuRed frente a 29 de nov. en Juventud Rebelde), la fecha del nombre «Máximo Gómez Báez» (2007 según una sola tesis de 2015) o si la fusión de 2014 reunió 3 o 4 centros—. Nunca se presentan como hechos: el libro usa las fechas verificadas (ISACA el 18 de sep. de 1978; UNICA el 27 de nov. de 1996; Carretera de Morón km 9½; lema «Sacrificio, estudio y responsabilidad»), lo dudoso se marca «en discusión» en las fichas y el libro incluye una «Nota sobre fuentes y datos dudosos». Las actividades tampoco evalúan datos en discusión.
- **Una sola URL indexable pero 60 páginas:** el libro se navega con JavaScript (`#p<N>`), así que el sitemap lista solo la raíz, el `<noscript>` lleva resumen/línea del tiempo/índice sincronizado a mano, y al mover el dominio hay que actualizar canonical, OG/Twitter, JSON-LD, `robots.txt` y `sitemap.xml` a la vez. Es la deuda consciente de un libro-aplicación de una sola página.
- **Sin pipeline de pruebas ni build:** no hay tests ni linter; la verificación es manual en navegador a dos anchos (`> 768px` y `<= 768px`). El renderizador avisa por consola de caras duplicadas o ausentes (índices explícitos 0–59) para detectar errores de renumeración al editar contenido.

## Aporte real al estudiantado

> **A quién beneficia:** principalmente al estudiantado de la UNICA —en especial a quienes llegan nuevos a la universidad y no conocen su historia—, y también a docentes, personal universitario, familias y cualquier persona interesada en la historia de Ciego de Ávila. Lo hizo un estudiante de 4.º año de Ingeniería Informática de la propia universidad: es un proyecto estudiantil e independiente de divulgación, no una publicación oficial.

**Cómo se pensó la experiencia del usuario**

- **Lectura familiar, cero aprendizaje:** pasar página es el gesto de un libro de papel (doble página, esquinas, pestañas de parte, cinta al índice). Quien no sabe «usar una web» sabe usar esto; y quien prefiere teclado o móvil tiene flechas, botones y gesto táctil.
- **Pensado para estudiar, no solo para mirar:** el índice y las pestañas llevan a la parte buscada en un clic; el salto directo a página con vista previa permite ir a «la página del Acuerdo 7599» sin hojear las 60 caras; los enlaces profundos (`#p<N>`, `#ix=<id>`) permiten que un profesor comparta exactamente la página de una tarea o que un estudiante cite una ficha concreta. El drawer EXPLORAR guarda favoritos, última página y progreso, así que retomar la lectura días después es inmediato.
- **Pensado para conectividad real:** funciona entero sin internet (fuentes, fotos, datos y actividades son locales), se abre en el móvil con una sola mano y no gasta datos ni exige cuenta. En una facultad con red irregular o laboratorios con pocos equipos, el libro se puede copiar en una memoria USB y leerse igual.
- **Pensado para quien lee distinto:** respeta `prefers-reduced-motion` (sin giros mareantes ni intro obligatoria), se puede saltar la intro al instante, las caras ocultas salen del orden de lectura para lectores de pantalla y, sin JavaScript, queda un resumen navegable con la línea del tiempo y el índice.
- **Pensado para no mentir:** las fichas distinguen lo verificado de lo «en discusión», el mapa se rotula como esquemático y cada lámina lleva lugar, año, fuente y crédito. El alumnado aprende también qué no está demostrado todavía.

**Qué información útil ofrece**

- La historia completa de la institución en seis partes: los orígenes en Camagüey y Ceballos (1967–1978), la fundación del ISACA el 18 de septiembre de 1978, su conversión en Universidad de Ciego de Ávila el 27 de noviembre de 1996 («Máximo Gómez Báez»), la integración de 2014 (Acuerdo 7599), la certificación de 2016 y la categoría de Universidad de Excelencia en 2024, hasta la universidad de hoy (siete facultades, de 73 a 156 doctores, Bioplantas y SEBIOCA, internacionalización).
- Una **línea del tiempo 1967–2026** y una **cronología comparada** para situar cada hecho sin releer el libro entero.
- **Ficha institucional** con los datos fijos (sede en Carretera de Morón km 9½, lema «Sacrificio, estudio y responsabilidad») y fichas de entidades (instituciones, personas, centros) con sus relaciones: quién fundó qué, qué se fusionó en qué, qué pertenece a qué.
- **31 láminas de archivo** con pie verificable (lugar, año, fuente y crédito) y ampliación al tamaño de pantalla para estudiarlas en clase.
- **Actividades de comprobación** (cuestionario y ordenación cronológica) generadas solo desde el texto del libro, con la página de procedencia citada en cada respuesta: sirven para autoevaluarse antes de un examen o una clase y para que el docente compruebe la lectura sin preparar material aparte.
- Una **nota sobre fuentes y datos dudosos** que enseña a distinguir hechos probados de datos contradictorios, útil para trabajos de Historia, Comunicación o Informática que citen esta historia.
