// Aparato de entrada: caras 0–6 (portada, nota, índice, línea del tiempo, ficha).

window.CARAS.push(
  { face: 0, plantilla: 'portada', parte: null, cornisa: '' },

  {
    face: 1, parte: null, cornisa: 'Nota de edición', inicioArticulo: false,
    bloques: [
      { tipo: 'kicker', texto: 'Portadilla' },
      { tipo: 'titulo', texto: 'Nota de edición' },
      { tipo: 'cita', estilo: 'epigrafe', texto: '«Sacrificio, estudio y responsabilidad».', atribucion: 'Lema institucional de la UNICA' },
      { tipo: 'parrafo', texto: 'Este libro recorre casi sesenta años de educación superior en Ciego de Ávila: de la Agronomía llegada de Camagüey en 1971 a la Excelencia de 2024. Es el relato de una institución que cambió de nombre y de naturaleza sin dejar de ser la misma casa.' },
      { tipo: 'parrafo', texto: 'El relato se organiza en seis partes y veinticuatro artículos, cada uno con entradilla, datos verificables y una lámina de archivo o un recuadro de cifras. Cuando las fuentes no coinciden, el texto dice solo lo comprobado y el apéndice (página 57) explica la discrepancia.' },
      { tipo: 'recuadro', titulo: 'Cómo leer esta edición', items: [
        'Las partes marcan las grandes etapas; los artículos, los giros concretos.',
        'Las láminas numeradas son huecos de archivo con lugar, año y fuente.',
        'La nota final explica los datos dudosos.'
      ] }
    ]
  },

  { face: 2, plantilla: 'indice', parte: null, cornisa: 'Índice', mitad: 0 },
  { face: 3, plantilla: 'indice', parte: null, cornisa: 'Índice', mitad: 1 },

  {
    face: 4, plantilla: 'linea', parte: null, cornisa: 'Línea del tiempo',
    titulo: 'Línea del tiempo 1967–2026', lamina: 1,
    hitos: [
      { anio: '1967', texto: 'Se crea la carrera de Agronomía en Camagüey, subordinada a la Universidad Central de Las Villas.' },
      { anio: '1971', texto: 'La Agronomía llega a Ciego de Ávila: Ruspoli, campamento Lenin, en Ceballos.' },
      { anio: '1976', texto: 'Ciego de Ávila se constituye como provincia y se decide construir un instituto superior.' },
      { anio: '1978', texto: '18 de septiembre: se instituye el Instituto Superior Agrícola de Ciego de Ávila (ISACA).' },
      { anio: '1987', texto: 'Reorganización en departamentos; aparece el laboratorio que dará origen a Bioplantas.' },
      { anio: '1996', texto: '27 de noviembre: el ISACA obtiene la categoría de Universidad de Ciego de Ávila.' }
    ]
  },

  {
    face: 5, plantilla: 'linea', parte: null, cornisa: 'Línea del tiempo',
    titulo: 'Línea del tiempo (continuación)',
    hitos: [
      { anio: '2001', texto: 'Nacen las facultades de Informática y Humanidades; comienza la universalización con 10 sedes municipales.' },
      { anio: '2008', texto: '30 aniversario: 7 403 graduados, 21 carreras y 226 convenios con 29 países.' },
      { anio: '2014', texto: 'Acuerdo 7599: fusión de la UNICA, Ciencias Pedagógicas y Cultura Física. Nace la universidad integrada.' },
      { anio: '2016', texto: 'La JAN otorga la categoría de institución certificada, la número 18 del país.' },
      { anio: '2018', texto: '40 aniversario: más de 18 000 profesionales y Distinción Mundial del COMAU.' },
      { anio: '2024', texto: 'Septiembre: la UNICA alcanza la categoría de Universidad de Excelencia, por primera vez.' },
      { anio: '2026', texto: 'Promoción 48 con 449 egresados y celebraciones del 48 aniversario en toda la provincia.' }
    ]
  },

  {
    face: 6, parte: null, cornisa: 'Ficha institucional',
    bloques: [
      { tipo: 'kicker', texto: 'Aparato' },
      { tipo: 'titulo', texto: 'Ficha institucional' },
      { tipo: 'datos', filas: [
        { etiqueta: 'Nombre oficial', valor: 'Universidad de Ciego de Ávila «Máximo Gómez Báez» (UNICA), pública (MES)' },
        { etiqueta: 'Fundación', valor: '18 de septiembre de 1978 (ISACA)' },
        { etiqueta: 'Estatus universitario', valor: '1996 (Consejo de Ministros)' },
        { etiqueta: 'Dirección', valor: 'Carretera a Morón km 9½, Ciego de Ávila' },
        { etiqueta: 'Rector', valor: 'Yurisbel Gallardo Ballat (desde 2020)' },
        { etiqueta: 'Facultades', valor: '7 (lista en la página 48)' },
        { etiqueta: 'Lema', valor: '«Sacrificio, estudio y responsabilidad»' }
      ] },
      { tipo: 'cifras', titulo: 'La UNICA en cifras', items: [
        { numero: '7', rotulo: 'facultades en 2024–2026' },
        { numero: '48', rotulo: 'aniversario en 2026' },
        { numero: '449', rotulo: 'egresados de la promoción 48' }
      ] },
      { tipo: 'parrafo', texto: 'Composición de 2024–2026; la estructura de facultades ha variado con los años.' }
    ]
  }
);
