// Lugares del relato con posición ESQUEMÁTICA (x,y en viewBox 0-100 x 0-62).
// No son coordenadas geográficas: el libro no las aporta y no se inventan.
// Se dibuja el itinerario aproximado Camagüey -> Ceballos -> campus.
window.IX_LUGARES = [
  { id: 'lug:vista-hermosa', titulo: 'Vista Hermosa (Camagüey)', x: 8, y: 30, caras: [8], entityId: null,
    texto: 'Reparto de Camagüey donde comenzó la carrera de Agronomía en 1967, subordinada a la Universidad Central de Las Villas (cara 8).' },
  { id: 'lug:san-isidro', titulo: 'Finca San Isidro', x: 17, y: 24, caras: [8], entityId: null,
    texto: 'Segunda sede de la carrera en Camagüey, al este de la ciudad; después pasó al Instituto Tecnológico de la Caña (cara 8).' },
  { id: 'lug:instituto-cana', titulo: 'Instituto Tecnológico de la Caña', x: 15, y: 38, caras: [8], entityId: null,
    texto: 'Sede de la carrera a inicios de 1971 y centro que dirigía Víctor Manuel Esnard Torriente (cara 8).' },
  { id: 'lug:ruspoli', titulo: 'Ruspoli — campamento Lenin (Ceballos)', x: 38, y: 28, caras: [9], entityId: 'lugar:ceballos',
    texto: 'Primera sede en Ciego de Ávila (noviembre de 1971): aulas de tablas con techo de guano (caras 9–10).' },
  { id: 'lug:picolino', titulo: 'Campamento Picolino', x: 45, y: 22, caras: [10], entityId: 'lugar:ceballos',
    texto: 'Campamento de la Empresa Citrícola de Ceballos al noreste del municipio; allí continuó la facultad al crecer la matrícula (cara 10).' },
  { id: 'lug:guaimaro', titulo: 'Filial Pedagógica «Asamblea de Guáimaro»', x: 50, y: 33, caras: [10], entityId: 'lugar:ceballos',
    texto: 'Aulas, laboratorios y oficinas prestados por la filial pedagógica durante la itinerancia (cara 10).' },
  { id: 'lug:ramos', titulo: 'IPUEC Maximiliano Ramos («Ceballos 11»)', x: 41, y: 40, caras: [11], entityId: 'lugar:ceballos',
    texto: 'Última parada del periplo antes de elegir los terrenos de Santa Teresa (cara 11).' },
  { id: 'lug:santa-teresa', titulo: 'Finca Santa Teresa', x: 58, y: 30, caras: [12], entityId: null,
    texto: 'Terrenos de un plan lechero elegidos para el futuro instituto; allí se construyó después la Estación Experimental «Juan Tomás Roig» (caras 11–12).' },
  { id: 'lug:campus', titulo: 'Campus — Carretera de Morón km 9½', x: 74, y: 28, caras: [6, 28], entityId: 'lugar:campus-moron',
    texto: 'Sede central: Carretera a Morón km 9½, Ciego de Ávila (cara 6). Centro laico de gravedad junto a sedes municipales e integradas.' },
  { id: 'lug:biofabrica', titulo: 'Biofábrica / Bioplantas', x: 80, y: 36, caras: [21, 53], entityId: 'inst:bioplantas',
    texto: 'Área de producción inaugurada el 13 de agosto de 1992, aledaña a la universidad; hoy SEBIOCA (caras 21 y 53).' },
  { id: 'lug:teatro', titulo: 'Teatro Principal', x: 66, y: 42, caras: [45], entityId: null,
    texto: 'Escenario del acto central de graduación de la promoción 48 en julio de 2026 (cara 45).' },
  { id: 'lug:ascunce', titulo: 'Sede Manuel Ascunce', x: 70, y: 20, caras: [34], entityId: 'inst:ucp-ascunce',
    texto: 'Una de las tres sedes de la universidad integrada desde el 3 de septiembre de 2014 (cara 34).' },
  { id: 'lug:borrero', titulo: 'Sede Francisco Borrero', x: 82, y: 20, caras: [34], entityId: null,
    texto: 'Sede de Cultura Física integrada en 2014 a la universidad única (cara 34).' }
];
