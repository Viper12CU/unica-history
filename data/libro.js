// Datos centrales del libro. Cargar primero.
// Editar aquí: portada, partes, láminas e índice. El contenido de cada cara
// vive en los archivos de capítulo (data/parte-*.js) y aparatos.

window.CARAS = [];

window.LIBRO = {
  meta: {
    titulo: 'Sacrificio, estudio y responsabilidad',
    subtitulo: 'Historia de la UNICA (1967–2026)',
    edicion: 'Edición conmemorativa · 48 aniversario',
    fechas: '1967 — 2026',
    lema: 'Sacrificio, estudio y responsabilidad',
    cornisa: 'Sacrificio, estudio y responsabilidad',
    autor: 'Fabian Lemus Mora',
    rol: 'Estudiante de 4.º año de Ingeniería Informática',
    institucion: 'Universidad de Ciego de Ávila “Máximo Gómez Báez”',
    perfil: 'https://github.com/Viper12CU',
    repositorio: 'https://github.com/Viper12CU/unica-history',
    aviso: 'Esta página es un proyecto independiente de divulgación y diseño web; no constituye una publicación oficial de la Universidad de Ciego de Ávila “Máximo Gómez Báez”.'
  },

  partes: [
    { clave: 'I', nombre: 'La tierra antes de la universidad', rango: '1967–1978', face: 7 },
    { clave: 'II', nombre: 'El ISACA', rango: '1978–1996', face: 13 },
    { clave: 'III', nombre: 'La Universidad', rango: '1996–2014', face: 23 },
    { clave: 'IV', nombre: 'Integrar, no sumar', rango: '2014–2020', face: 32 },
    { clave: 'V', nombre: 'La era de la Excelencia', rango: '2020–2026', face: 40 },
    { clave: 'VI', nombre: 'La universidad por dentro', rango: '2024–2026', face: 48 }
  ],

  // Fichas de lámina: el renderizador compone el pie (Lugar · Año · Fuente · Crédito).
  laminas: {
    1:  { marco: 'Campus de la UNICA en la Carretera de Morón', lugar: 'Carretera de Morón, km 9½, Ciego de Ávila', anio: 'pendiente de archivo', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    2:  { marco: 'Cosecha de caña de azúcar en Cuba', lugar: 'Cuba', anio: 'referencia histórica', fuente: 'Wikimedia Commons', credito: 'Dominio público' },
    3:  { marco: 'Sedes de la Agronomía en Camagüey', lugar: 'Camagüey', anio: 'edición de referencia', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    4:  { marco: 'Trabajo en los campos de caña', lugar: 'Ciego de Ávila', anio: 'referencia histórica', fuente: 'Wikimedia Commons', credito: 'Dominio público' },
    5:  { marco: 'Construcción de un edificio institucional', lugar: '—', anio: 'edición de referencia', fuente: 'Wikimedia Commons (DPLA)', credito: 'Dominio público' },
    6:  { marco: 'Primeros años del ISACA', lugar: 'Ciego de Ávila', anio: 'referencia actual', fuente: 'archivo fotográfico del ISACA', credito: 'Archivo de la UNICA' },
    7:  { marco: 'Fundación del ISACA', lugar: 'Ciego de Ávila', anio: 'edición de referencia', fuente: 'prensa avileña', credito: 'Archivo provincial' },
    8:  { marco: 'Primeras aulas del ISACA', lugar: 'Sede del ISACA, Ciego de Ávila', anio: 'edición de referencia', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    9:  { marco: 'Estudiantes extranjeros del ISACA', lugar: 'Ciego de Ávila', anio: 'edición de referencia', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    10: { marco: 'Laboratorio de micropropagación de plantas', lugar: 'Centro de Bioplantas, Ciego de Ávila', anio: 'referencia actual', fuente: 'archivo del centro', credito: 'Centro de Bioplantas' },
    11: { marco: 'Biblioteca y aulas de la enseñanza dirigida', lugar: 'Ciego de Ávila', anio: 'edición de referencia', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    12: { marco: 'Sede central de la universidad', lugar: 'Carretera de Morón, km 9½, Ciego de Ávila', anio: 'edición de referencia', fuente: 'archivo histórico de la UNICA', credito: 'Archivo de la UNICA' },
    13: { marco: 'Acto académico de la universidad', lugar: 'Sede central, Ciego de Ávila', anio: 'edición de referencia', fuente: 'archivo histórico de la UNICA', credito: 'Archivo de la UNICA' },
    14: { marco: 'Máximo Gómez Báez, el Generalísimo', lugar: '—', anio: 'siglo XIX', fuente: 'retrato histórico', credito: 'Dominio público' },
    15: { marco: 'Sedes municipales de la universalización', lugar: 'Municipios de Ciego de Ávila', anio: 'edición de referencia', fuente: 'prensa provincial', credito: 'Archivo provincial' },
    16: { marco: 'La universidad en el territorio', lugar: 'Provincia de Ciego de Ávila', anio: '2013', fuente: 'prensa provincial', credito: 'Archivo provincial' },
    17: { marco: 'Sedes de la universidad integrada', lugar: 'Ciego de Ávila', anio: 'edición de referencia', fuente: 'prensa nacional y provincial', credito: 'Archivo de la UNICA' },
    18: { marco: 'Integración universitaria de 2014', lugar: 'Ciego de Ávila', anio: 'edición de referencia', fuente: 'prensa nacional', credito: 'Archivo de la UNICA' },
    19: { marco: 'Evaluación institucional de la JAN', lugar: 'Ciego de Ávila', anio: '2016', fuente: 'prensa nacional', credito: 'Archivo de la UNICA' },
    20: { marco: 'Convención Científica Internacional UNICA', lugar: 'Ciego de Ávila', anio: 'edición de referencia', fuente: 'prensa provincial', credito: 'Archivo de la UNICA' },
    21: { marco: 'Rectorado de la universidad', lugar: 'Sede central, Ciego de Ávila', anio: '2026', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    22: { marco: 'Campus de la UNICA hoy', lugar: 'Carretera de Morón, km 9½, Ciego de Ávila', anio: '2020–2026', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    23: { marco: 'Evaluación externa de carreras', lugar: 'Ciego de Ávila', anio: '2023–2024', fuente: 'prensa provincial', credito: 'Archivo provincial' },
    24: { marco: 'Universidad de Excelencia', lugar: 'Ciego de Ávila', anio: '2024', fuente: 'prensa nacional y provincial', credito: 'Archivo de la UNICA' },
    25: { marco: 'Graduación de la promoción 48', lugar: 'Teatro Principal, Ciego de Ávila', anio: '2026', fuente: 'prensa provincial', credito: 'Radio Surco' },
    26: { marco: 'Proyectos de desarrollo local', lugar: 'Provincia de Ciego de Ávila', anio: '2024–2026', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    27: { marco: 'Facultades y campus universitario', lugar: 'Sede central, Ciego de Ávila', anio: '2024–2026', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    28: { marco: 'Investigación y defensa de tesis', lugar: 'Ciego de Ávila', anio: 'edición de referencia', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' },
    29: { marco: 'Productos del Centro de Bioplantas', lugar: 'Ciego de Ávila', anio: 'referencia actual', fuente: 'archivo del centro', credito: 'Centro de Bioplantas' },
    30: { marco: 'Cooperación internacional de la UNICA', lugar: 'Ciego de Ávila y convenios', anio: '2026', fuente: 'prensa nacional', credito: 'Archivo de la UNICA' },
    31: { marco: 'Cierre conmemorativo del campus', lugar: 'Carretera de Morón, km 9½, Ciego de Ávila', anio: '2026', fuente: 'archivo institucional', credito: 'Archivo de la UNICA' }
  },

  // Índice: título corto, cara destino y marca de parte (I–VI, A = apéndice, '' = aparato).
  indice: [
    { titulo: 'Línea del tiempo 1967–2026', face: 4, marca: '' },
    { titulo: 'Ficha institucional', face: 6, marca: '' },
    { titulo: 'Una carrera sin casa (1967–1971)', face: 8, marca: 'I' },
    { titulo: 'Ceballos: aulas de tabla y guano', face: 10, marca: 'I' },
    { titulo: 'Provincia nueva, instituto nuevo', face: 12, marca: 'I' },
    { titulo: '18 de septiembre de 1978', face: 14, marca: 'II' },
    { titulo: 'El primer curso', face: 16, marca: 'II' },
    { titulo: 'Economía Agropecuaria y extranjeros', face: 18, marca: 'II' },
    { titulo: '1987: departamentos y Bioplantas', face: 20, marca: 'II' },
    { titulo: 'La enseñanza dirigida', face: 22, marca: 'II' },
    { titulo: '1996: el ISACA se hace universidad', face: 24, marca: 'III' },
    { titulo: 'Máximo Gómez Báez: el nombre y el hombre', face: 26, marca: 'III' },
    { titulo: 'Informática, Humanidades y universalización', face: 28, marca: 'III' },
    { titulo: 'La universidad como actor territorial', face: 30, marca: 'III' },
    { titulo: 'Acuerdo 7599: la fusión de 2014', face: 33, marca: 'IV' },
    { titulo: '2016: institución certificada', face: 35, marca: 'IV' },
    { titulo: '2018: 40 aniversario y COMAU', face: 37, marca: 'IV' },
    { titulo: 'Los rectorados', face: 39, marca: 'IV' },
    { titulo: 'El camino a la Excelencia (2023–2024)', face: 41, marca: 'V' },
    { titulo: 'Universidad de Excelencia (2024)', face: 43, marca: 'V' },
    { titulo: 'Promoción 48 y 48 aniversario', face: 45, marca: 'V' },
    { titulo: 'La universidad hoy: proyectos', face: 47, marca: 'V' },
    { titulo: 'Siete facultades, una oferta', face: 48, marca: 'VI' },
    { titulo: 'De 73 a 156 doctores', face: 50, marca: 'VI' },
    { titulo: 'Bioplantas y SEBIOCA', face: 52, marca: 'VI' },
    { titulo: 'Internacionalización e identidad', face: 54, marca: 'VI' },
    { titulo: 'Cronología comparada', face: 56, marca: 'A' },
    { titulo: 'Nota sobre fuentes y datos dudosos', face: 57, marca: 'A' },
    { titulo: 'Epílogo', face: 58, marca: 'A' }
  ]
};
