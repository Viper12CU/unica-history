# Primero fue la tierra — Libro interactivo sobre la historia de la UNICA

Prototipo editorial estático en HTML, CSS y JavaScript sin dependencias externas ni conexión a internet.

## Estructura

- `index.html`: estructura del libro, portadas, capítulos, mapa y cuestionario.
- `assets/css/tokens.css`: paleta de 5 tintas planas y `@font-face` locales.
- `assets/css/book.css`: geometría 3D del libro, cinta amarilla, pestañas, esquinas y adaptación móvil (`<= 768px`).
- `assets/css/pages.css`: tipografía, huecos de archivo, mapa y cuestionario.
- `assets/js/book.js`: navegación, bloqueo de animación (`0.7s`), `inert` en caras ocultas y gesto táctil horizontal.
- `assets/js/map.js`: puntos del mapa accesibles con ratón y teclado.
- `assets/js/quiz.js`: cuestionario de una pregunta a la vez con opciones mezcladas.
- `assets/fonts/`: fuentes locales empaquetadas para uso sin conexión.
- `assets/img/archivo/`: carpeta para fotografías de archivo verificadas.
