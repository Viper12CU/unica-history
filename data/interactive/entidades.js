// Índice curado de entidades. Solo hechos ya presentes en el libro (data/);
// aquí no se inventan fechas, personas ni cifras. Sin este archivo, la capa
// interactiva no se activa y el libro sigue funcionando igual.
// Campos: id, tipo, titulo, alias, resumen, ficha, caras[], laminas[],
//         fecha, periodos[], categorias[], fuentes[F#], nivelConfianza,
//         aviso, estado (publicado|pendiente), media[]
window.IX_ENTIDADES = [
  {
    id: 'evt:1971-agronomia-llega', tipo: 'acontecimiento',
    titulo: 'La Agronomía llega a Ciego de Ávila (1971)',
    alias: ['campamento Lenin', 'Ruspoli'],
    resumen: 'En noviembre de 1971 la carrera de Agronomía se traslada de Camagüey a Ruspoli, el campamento Lenin, en el municipio Ceballos.',
    ficha: 'La carrera había nacido en Camagüey en 1967 (reparto Vista Hermosa) y pasó por la finca San Isidro y el Instituto Tecnológico de la Caña antes de llegar a Ciego de Ávila. La dirigía el ingeniero Omar Iglesia, auxiliado por José Elías Planellis. El libro (cara 9) registra la matrícula inicial de aquel momento.',
    caras: [8, 9], laminas: [3, 4], fecha: { anio: 1971, precision: 'anio' },
    periodos: ['I'], categorias: ['antecedentes'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'inst:isaca', tipo: 'institucion',
    titulo: 'Instituto Superior Agrícola de Ciego de Ávila (ISACA)',
    alias: ['ISACA', 'Instituto Superior Agrícola'],
    resumen: 'Instituido el 18 de septiembre de 1978: centro n.º 12 creado en el país, tercero agropecuario y primero de la provincia. Inició actividades en el curso 1978–1979 con Agronomía, Riego y Drenaje y Mecanización.',
    ficha: 'Nació con dos facultades —Agronomía y Riego-Mecanización— y tres carreras en curso diurno y para trabajadores. En 1980–1981 se suma Economía Agropecuaria y en 1983 surge la Facultad de Estudiantes Extranjeros. En 1987 se reorganiza en tres departamentos y aparece el laboratorio que daría origen a Bioplantas.',
    caras: [13, 14, 15, 16, 17, 18, 21], laminas: [6, 7, 8],
    fecha: { anio: 1978, mes: 9, dia: 18, precision: 'dia' },
    periodos: ['II'], categorias: ['institucional', 'fundacion'],
    fuentes: ['F3', 'F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'evt:1987-reorganizacion', tipo: 'acontecimiento',
    titulo: '1987: departamentos y el laboratorio de Bioplantas',
    alias: ['laboratorio de micropropagación', 'laboratorio de investigaciones'],
    resumen: 'En 1987 desaparecen las tres facultades y el trabajo se reorganiza en tres departamentos docentes adscritos al Rector; ese año surge el laboratorio de investigaciones y micropropagación de plantas frutales.',
    ficha: 'El laboratorio creció hasta necesitar cuerpo propio: el 13 de agosto de 1992 se inauguró la Biofábrica y el 30 de noviembre de 1993 el instituto regresó a la estructura por facultades. Del laboratorio de 1987 al Centro de Bioplantas hay una sola línea.',
    caras: [20, 21, 52], laminas: [10], fecha: { anio: 1987, precision: 'anio' },
    periodos: ['II'], categorias: ['institucional', 'ciencia'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'inst:bioplantas', tipo: 'institucion',
    titulo: 'Centro de Bioplantas',
    alias: ['Bioplantas', 'Centro de Bioplantas'],
    resumen: 'Nació en 1987 como laboratorio de micropropagación; en 1992 inauguró la Biofábrica de producción en masa (13 de agosto) y en 1996 alcanzó su récord de un millón de vitroplantas.',
    ficha: 'Constituido por dos laboratorios —introducción de tecnologías in vitro e inmersión temporal, y multiplicación acelerada—, casas de cultivo, control de calidad y comercialización, con 42 especialistas y técnicos. Su capacidad declarada era de cuatro millones de vitroplantas al año.',
    caras: [20, 21, 52, 53], laminas: [10, 29], fecha: { anio: 1987, precision: 'anio' },
    periodos: ['II', 'VI'], categorias: ['ciencia', 'biotecnologia'],
    fuentes: ['F17', 'F24'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'evt:1996-universidad', tipo: 'acontecimiento',
    titulo: '1996: el ISACA se hace universidad',
    alias: ['Universidad de Ciego de Ávila'],
    resumen: 'El Comité Ejecutivo del Consejo de Ministros aprobó conceder al centro la categoría de Universidad de Ciego de Ávila, a solicitud del claustro y del estudiantado. Esta edición usa el 27 de noviembre de 1996.',
    ficha: 'La decisión atendía a los resultados en formación, superación posgraduada, investigación científica y extensión universitaria. El libro usa el 27 de noviembre (EcuRed y Tumay); otra fuente cita el 29. El apéndice (p. 57) explica la discrepancia.',
    caras: [23, 24, 25], laminas: [12, 13],
    fecha: { anio: 1996, mes: 11, dia: 27, precision: 'dia' },
    periodos: ['III'], categorias: ['institucional'],
    fuentes: ['F3', 'F17'], nivelConfianza: 'en-discusion',
    aviso: 'La fecha exacta se discute entre fuentes (27 vs. 29 de noviembre). Esta edición usa el 27 y remite el detalle a la nota sobre fuentes (p. 57).',
    estado: 'publicado', media: []
  },
  {
    id: 'persona:maximo-gomez', tipo: 'persona',
    titulo: 'Máximo Gómez Báez, el Generalísimo',
    alias: ['Máximo Gómez Báez', 'Máximo Gómez', 'el Generalísimo'],
    resumen: 'Baní (1836) – La Habana (1905). General en Jefe del Ejército Libertador cubano; se opuso a la intervención estadounidense. La universidad adopta su nombre en la denominación completa.',
    ficha: 'La tesis de Tumay (2015) fecha la adopción del nombre en 2007; las fuentes de 2008 ya usan la denominación completa y no se ha localizado el acuerdo de 2007. El libro registra la fecha con esa cautela y remite el detalle a la nota sobre fuentes.',
    caras: [26, 27], laminas: [14], fecha: { anio: 1836, precision: 'anio' },
    periodos: ['III'], categorias: ['identidad'],
    fuentes: ['F16', 'F17'], nivelConfianza: 'verificado',
    aviso: 'No confundir la biografía (verificada) con la fecha de adopción del nombre (2007 según una sola tesis): la ficha distingue ambas cosas.',
    estado: 'publicado', media: []
  },
  {
    id: 'evt:2001-universalizacion', tipo: 'acontecimiento',
    titulo: '2001–2002: Informática, Humanidades y universalización',
    alias: ['universalización'],
    resumen: 'Se crean las facultades de Informática y de Humanidades y comienzan las 10 sedes universitarias municipales.',
    ficha: 'El balance de 2008 (cara 29) da la medida del crecimiento: 6 facultades, 21 carreras, más de 14 300 estudiantes, 7 403 graduados y 226 convenios con 29 países.',
    caras: [28, 29], laminas: [15], fecha: { anio: 2001, precision: 'anio' },
    periodos: ['III'], categorias: ['academico', 'territorio'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:mario-ares', tipo: 'persona',
    titulo: 'Mario Manuel Ares Sánchez',
    alias: ['Mario Manuel Ares Sánchez', 'Mario Ares Sánchez'],
    resumen: 'Rector de la universidad en 2008, según el balance del XXX aniversario que registra el libro.',
    ficha: 'El capítulo de 2013 lo menciona junto a Ramiro Castillo León: «Antes estuvieron Mario Manuel Ares Sánchez (2008) y Ramiro Castillo León (2013)». Del ISACA no hay lista completa de rectores localizada.',
    caras: [29, 39], laminas: [], fecha: { anio: 2008, precision: 'anio' },
    periodos: ['III'], categorias: ['gobierno'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:ramiro-castillo', tipo: 'persona',
    titulo: 'Ramiro Castillo León',
    alias: ['Ramiro Castillo León'],
    resumen: 'Vinculado a la casa desde 1988; rector en 2013, con motivo del XXXV aniversario.',
    ficha: 'En 2013 la universidad sumaba 13 266 graduados y 18 carreras en 6 facultades. El libro lo presenta como rector de aquel momento, en la línea de continuidad de los rectorados (cara 39).',
    caras: [30, 39], laminas: [], fecha: { anio: 2013, precision: 'anio' },
    periodos: ['III'], categorias: ['gobierno'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'evt:2014-fusion', tipo: 'acontecimiento',
    titulo: 'Acuerdo 7599: la fusión de 2014',
    alias: ['Acuerdo 7599', 'integración de 2014', 'universidad integrada'],
    resumen: 'El 2 de agosto de 2014 el Comité Ejecutivo del Consejo de Ministros dispuso la fusión: la Universidad de Ciego de Ávila, la Universidad de Ciencias Pedagógicas «Manuel Ascunce Domenech» y la Facultad de Cultura Física, en una sola universidad con tres sedes.',
    ficha: 'El 3 de septiembre de 2014 se constituyó la universidad integrada (sede central, Manuel Ascunce y Francisco Borrero). «Integrar, no sumar» fue la doctrina, según la rectora Anisia Ruiz Gutiérrez. Algunas crónicas cuentan cuatro centros al incluir la Facultad Regional de Ciencias Informáticas; esta edición sigue el acuerdo (tres entidades).',
    caras: [32, 33, 34], laminas: [17, 18],
    fecha: { anio: 2014, mes: 8, dia: 2, precision: 'dia' },
    periodos: ['IV'], categorias: ['integracion'],
    fuentes: ['F27', 'F28'], nivelConfianza: 'en-discusion',
    aviso: 'El Acuerdo 7599 enumera tres entidades fusionadas; una crónica cuenta cuatro centros. Se sigue el acuerdo y se explica la diferencia en la nota final (p. 57).',
    estado: 'publicado', media: []
  },
  {
    id: 'inst:ucp-ascunce', tipo: 'institucion',
    titulo: 'Universidad de Ciencias Pedagógicas «Manuel Ascunce Domenech»',
    alias: ['Universidad de Ciencias Pedagógicas', 'Manuel Ascunce'],
    resumen: 'Una de las tres entidades fusionadas por el Acuerdo 7599 en 2014; su sede forma parte de la universidad integrada desde ese momento.',
    ficha: 'El Instituto Superior Pedagógico «Manuel Ascunce Domenech» fue transformado en Universidad de Ciencias Pedagógicas de Ciego de Ávila por acuerdo de 25 de mayo de 2009 (Gaceta Oficial n.º 020). En 2014 se integra a la UNICA.',
    caras: [33, 34], laminas: [17], fecha: { anio: 2014, precision: 'anio' },
    periodos: ['IV'], categorias: ['integracion'],
    fuentes: ['F26', 'F27'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:anisia-ruiz', tipo: 'persona',
    titulo: 'Anisia Ruiz Gutiérrez',
    alias: ['Anisia Ruiz Gutiérrez'],
    resumen: 'Rectora (2014–2017); condujo la integración con la premisa de «integrar, no sumar».',
    ficha: 'Su frase define el método de la fusión: «Creamos una sola universidad, con la concepción avileña» (Cubadebate, 2016). El libro la presenta como rectora de la integración en las caras 32, 34 y 39.',
    caras: [32, 34, 39], laminas: [21], fecha: { anio: 2014, precision: 'anio' },
    periodos: ['IV'], categorias: ['gobierno'],
    fuentes: ['F28'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'evt:2016-certificacion', tipo: 'acontecimiento',
    titulo: '2016: institución certificada',
    alias: ['institución certificada'],
    resumen: 'La Junta de Acreditación Nacional otorga a la UNICA la categoría de institución certificada, la número 18 del país; el 100 % de más de 800 estudiantes examinados aprobó los exámenes integradores.',
    ficha: 'La acreditación cubana tiene tres peldaños —calificada, certificada, excelencia— y en 2016 solo dos universidades ostentaban el máximo: La Habana y la Central «Marta Abreu» de Las Villas. Que la integración avileña llegara al segundo peldaño dos años después indicaba que la fusión era una universidad funcionando.',
    caras: [35, 36], laminas: [19], fecha: { anio: 2016, precision: 'anio' },
    periodos: ['IV'], categorias: ['calidad'],
    fuentes: ['F8'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'evt:2018-comau', tipo: 'acontecimiento',
    titulo: '2018: 40 aniversario y distinción COMAU',
    alias: ['COMAU', 'XIII Convención Científica Internacional'],
    resumen: 'En el 40 aniversario: 39 graduaciones, más de 18 000 profesionales, 160 convenios con más de 20 países y la Distinción Mundial a la Excelencia Académica del COMAU.',
    ficha: 'Ese año se presentó el libro «Historia de la Universidad de Ciego de Ávila», de Alejo Martí Arias y Cruz Quiñones (EdUNICA, 2018; ISBN 978-959-16-4058), en la XIII Convención Científica Internacional, con 450 delegados.',
    caras: [37, 38], laminas: [20], fecha: { anio: 2018, precision: 'anio' },
    periodos: ['IV'], categorias: ['reconocimiento', 'internacional'],
    fuentes: ['F9'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:celin-perez', tipo: 'persona',
    titulo: 'Celín Pérez Nájera',
    alias: ['Celín Pérez Nájera'],
    resumen: 'Rectora (2017–2020) por Resolución 89; sucedió a Anisia Ruiz Gutiérrez en la continuidad del gobierno universitario.',
    ficha: 'El libro la ubica, junto a Anisia Ruiz Gutiérrez y Yurisbel Gallardo Ballat, en la tabla de rectorados de la década de la integración, la acreditación y el camino a la Excelencia (cara 39).',
    caras: [39], laminas: [21], fecha: { anio: 2017, precision: 'anio' },
    periodos: ['IV'], categorias: ['gobierno'],
    fuentes: ['F27'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:yurisbel-gallardo', tipo: 'persona',
    titulo: 'Yurisbel Gallardo Ballat',
    alias: ['Yurisbel Gallardo Ballat'],
    resumen: 'Rector desde 2020; en septiembre de 2024 atribuyó la categoría de Universidad de Excelencia al pueblo de Ciego de Ávila.',
    ficha: 'Vinculó el reconocimiento a la formación de doctores, los proyectos internacionales y las redes académicas. En la graduación de la promoción 48 (2026) recordó que esa generación ingresó «con mascarillas, con el miedo a la COVID-19» y estudió «con apagones, con carencias» (cara 46).',
    caras: [6, 39, 43, 46], laminas: [24], fecha: { anio: 2020, precision: 'anio' },
    periodos: ['V'], categorias: ['gobierno'],
    fuentes: ['F12'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'evt:2024-excelencia', tipo: 'acontecimiento',
    titulo: 'Septiembre de 2024: Universidad de Excelencia',
    alias: ['Universidad de Excelencia'],
    resumen: 'La Junta de Acreditación Nacional otorga a la UNICA la categoría de Universidad de Excelencia, por primera vez en su historia, tras la evaluación institucional de mayo de 2024 y la de seis carreras en 2023.',
    ficha: 'Habían pasado ocho años desde la certificación de 2016 —cuando solo La Habana y la Central de Las Villas ostentaban la Excelencia— y cuarenta y seis desde la fundación del ISACA.',
    caras: [40, 41, 42, 43, 44], laminas: [22, 23, 24],
    fecha: { anio: 2024, mes: 9, precision: 'mes' },
    periodos: ['V'], categorias: ['calidad', 'reconocimiento'],
    fuentes: ['F12'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:elme-carballo', tipo: 'persona',
    titulo: 'Elme Carballo Ramos',
    alias: ['Elme Carballo Ramos'],
    resumen: 'Doctor Honoris Causa en Ciencias Económicas conferido en el marco de la evaluación institucional de 2024, como reconocimiento a su trayectoria.',
    ficha: 'El libro lo menciona en una sola página (cara 41), dentro de las seis variables examinadas por la JAN en mayo de 2024. Es el único dato publicado en esta edición; su ficha queda intencionalmente breve.',
    caras: [41], laminas: [], fecha: { anio: 2024, precision: 'anio' },
    periodos: ['V'], categorias: ['reconocimiento'],
    fuentes: [], nivelConfianza: 'secundario',
    aviso: 'Dato único en el libro (cara 41). Ficha breve a propósito: no se amplía sin fuente adicional verificada.',
    estado: 'publicado', media: []
  },
  {
    id: 'inst:seboca', tipo: 'institucion',
    titulo: 'SEBIOCA (Semillas Biotecnológicas de Ciego de Ávila)',
    alias: ['SEBIOCA'],
    resumen: 'En enero de 2024 la Biofábrica se transformó en la mediana empresa estatal SEBIOCA, la primera mipyme estatal de la provincia.',
    ficha: 'La Biofábrica (inaugurada el 13 de agosto de 1992) había alcanzado en 1996 su récord histórico de un millón de vitroplantas. De la ciencia del laboratorio de 1987 a la empresa de 2024 hay una sola línea: el conocimiento que se vuelve producción.',
    caras: [47, 53], laminas: [29], fecha: { anio: 2024, precision: 'anio' },
    periodos: ['VI'], categorias: ['biotecnologia', 'empresa'],
    fuentes: ['F25'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:omar-iglesia', tipo: 'persona',
    titulo: 'Omar Iglesia',
    alias: ['Omar Iglesia'],
    resumen: 'Dirigía la carrera de Agronomía al trasladarse a Ciego de Ávila en 1971 (Ruspoli, campamento Lenin).',
    ficha: 'Auxiliado por José Elías Planellis. La matrícula de aquel primer momento —menos de ciento cuarenta estudiantes— dice mucho del tamaño del esfuerzo (cara 9).',
    caras: [9], laminas: [4], fecha: { anio: 1971, precision: 'anio' },
    periodos: ['I'], categorias: ['antecedentes'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'persona:planellis', tipo: 'persona',
    titulo: 'José Elías Planellis',
    alias: ['José Elías Planellis'],
    resumen: 'Auxiliar del ingeniero Omar Iglesia en la dirección de la carrera al llegar a Ceballos en 1971.',
    ficha: 'Mencionado únicamente en la cara 9, en el relato de la llegada de la Agronomía a Ruspoli. Ficha breve a propósito: no hay más datos publicados en esta edición.',
    caras: [9], laminas: [], fecha: { anio: 1971, precision: 'anio' },
    periodos: ['I'], categorias: ['antecedentes'],
    fuentes: ['F17'], nivelConfianza: 'secundario',
    aviso: 'Mención única en el libro (cara 9). No se amplía sin fuente adicional.',
    estado: 'publicado', media: []
  },
  {
    id: 'persona:esnard-torriente', tipo: 'persona',
    titulo: 'Víctor Manuel Esnard Torriente',
    alias: ['Esnard Torriente', 'Víctor Manuel Esnard Torriente'],
    resumen: 'Al frente de la carrera de Agronomía creada en Camagüey en 1967, mientras dirigía el Instituto Tecnológico de la Caña «Álvaro Barba Machado».',
    ficha: 'Su figura enlaza el origen camagüeyano con el tecnológico azucarero: una carrera de la caña y del surco, pensada para una provincia que todavía no existía como tal (cara 8).',
    caras: [8], laminas: [3], fecha: { anio: 1967, precision: 'anio' },
    periodos: ['I'], categorias: ['antecedentes'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'lugar:campus-moron', tipo: 'lugar',
    titulo: 'Campus de la UNICA — Carretera de Morón km 9½',
    alias: ['Carretera de Morón', 'Carretera a Morón km 9½', 'sede central'],
    resumen: 'Dirección institucional de la universidad: Carretera a Morón km 9½, Ciego de Ávila. Sede central durante y después de la integración de 2014.',
    ficha: 'La ficha institucional (cara 6) fija la dirección. La sede central deja de ser el único centro de gravedad tras la universalización (2001) y la integración (2014, con Manuel Ascunce y Francisco Borrero).',
    caras: [6, 28, 34], laminas: [1, 12, 17],
    fecha: null, periodos: ['III', 'IV'], categorias: ['territorio', 'institucional'],
    fuentes: ['F1', 'F3'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'lugar:ceballos', tipo: 'lugar',
    titulo: 'Ceballos — aulas de tabla y guano',
    alias: ['Ceballos'],
    resumen: 'Municipio del primer asentamiento avileño de la Agronomía (1971): campamentos Ruspoli/Lenin y Picolino, Filial Pedagógica «Asamblea de Guáimaro» e IPUEC Maximiliano Ramos.',
    ficha: 'Durante una década la facultad funcionó con techos prestados: aulas de tablas con techo de guano, una casa de mampostería para oficinas/laboratorio/biblioteca y albergue, y transporte de la Empresa Citrícola de Ceballos. La itinerancia es el relato fundacional de la Parte I.',
    caras: [9, 10, 11, 12], laminas: [2, 4, 5], fecha: { anio: 1971, precision: 'anio' },
    periodos: ['I'], categorias: ['territorio', 'antecedentes'],
    fuentes: ['F17'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  },
  {
    id: 'concepto:lema', tipo: 'concepto',
    titulo: 'Lema: «Sacrificio, estudio y responsabilidad»',
    alias: ['Sacrificio, estudio y responsabilidad'],
    resumen: 'Lema institucional de la UNICA; resume el programa de fondo de la casa desde las aulas de tabla y guano hasta la Excelencia.',
    ficha: '«Describe cómo se construyó esta casa: primero con tablas y guano, después con laboratorios y convenios, hoy con doctorados y proyectos» (epílogo, cara 58). El escudo y el himno no tienen descripción oficial localizada; el lema carga con el peso simbólico (cara 55).',
    caras: [1, 55, 58], laminas: [30], fecha: null,
    periodos: ['VI'], categorias: ['identidad'],
    fuentes: ['F1'], nivelConfianza: 'verificado', aviso: null, estado: 'publicado', media: []
  }
];
