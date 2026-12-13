// Actividades educativas. Todas las respuestas proceden del texto del libro
// (se cita la cara). Sin datos en discusión como respuesta única.
window.IX_ACTIVIDADES = [
  {
    id: 'act:fundacion', tipo: 'quiz',
    pregunta: '¿Cuándo se instituyó el ISACA?',
    opciones: ['18 de septiembre de 1978', '27 de noviembre de 1996', '2 de agosto de 2014'],
    respuesta: 0,
    explicacion: 'El 18 de septiembre de 1978 se instituyó el Instituto Superior Agrícola de Ciego de Ávila (cara 14). 1996 es el paso a universidad y 2014 la fusión.',
    caras: [14]
  },
  {
    id: 'act:bioplantas', tipo: 'quiz',
    pregunta: '¿Qué surgió en 1987 y daría origen a Bioplantas?',
    opciones: ['La Biofábrica', 'El laboratorio de micropropagación de plantas frutales', 'La Facultad de Humanidades'],
    respuesta: 1,
    explicacion: 'En 1987 surgió el laboratorio que con el tiempo se convertiría en el Centro de Bioplantas (caras 20 y 52). La Biofábrica se inauguró en 1992.',
    caras: [20, 52]
  },
  {
    id: 'act:integracion', tipo: 'quiz',
    pregunta: '¿Quién condujo la integración de 2014 con la premisa de «integrar, no sumar»?',
    opciones: ['Mario Manuel Ares Sánchez', 'Anisia Ruiz Gutiérrez', 'Yurisbel Gallardo Ballat'],
    respuesta: 1,
    explicacion: 'Anisia Ruiz Gutiérrez fue rectora (2014–2017) y explicó el método de la fusión (caras 32 y 34).',
    caras: [32, 34]
  },
  {
    id: 'act:2016', tipo: 'quiz',
    pregunta: '¿Qué categoría otorgó la JAN a la UNICA en 2016?',
    opciones: ['Universidad de Excelencia', 'Institución certificada (la n.º 18 del país)', 'Categoría calificada'],
    respuesta: 1,
    explicacion: 'Institución certificada, el segundo peldaño de la escala cubana; la Excelencia llegaría en 2024 (caras 35–36).',
    caras: [35, 36]
  },
  {
    id: 'act:facultades', tipo: 'quiz',
    pregunta: 'Según la composición 2024–2026 que describe el libro, ¿cuántas facultades reúne la UNICA?',
    opciones: ['6', '3', '7'],
    respuesta: 2,
    explicacion: 'Siete facultades en 2024–2026 (cara 48). El apéndice advierte que las listas dependen del año que describe cada fuente (p. 57).',
    caras: [48, 57]
  },
  {
    id: 'act:ordenar-hitos', tipo: 'ordenar',
    pregunta: 'Pon en orden cronológico estos hitos (toca las tarjetas en orden):',
    items: [
      { anio: '1978', texto: 'Se instituye el ISACA' },
      { anio: '1967', texto: 'Se crea la Agronomía en Camagüey' },
      { anio: '2024', texto: 'Universidad de Excelencia (septiembre)' },
      { anio: '1996', texto: 'El ISACA se hace universidad' },
      { anio: '1971', texto: 'La Agronomía llega a Ceballos' },
      { anio: '2014', texto: 'Acuerdo 7599: fusión e integración' }
    ],
    explicacion: 'Orden correcto: 1967 → 1971 → 1978 → 1996 → 2014 → 2024 (línea del tiempo, caras 4–5).',
    caras: [4, 5]
  }
];
