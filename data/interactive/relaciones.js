// Relaciones verificadas en el libro. Solo aristas respaldadas por texto/fuentes.
// Tipos: funda, se_convierte_en, se_fusiona_en, pertenece_a, rector_de,
//        aparece_en, ilustra, participa_en, deriva_de
window.IX_RELACIONES = [
  { origen: 'evt:1971-agronomia-llega', tipo: 'participa_en', destino: 'persona:omar-iglesia', caras: [9], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'evt:1971-agronomia-llega', tipo: 'participa_en', destino: 'persona:planellis', caras: [9], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'persona:esnard-torriente', tipo: 'participa_en', destino: 'evt:1971-agronomia-llega', caras: [8], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'evt:1971-agronomia-llega', tipo: 'ilustra', destino: 'lugar:ceballos', caras: [9, 10], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'inst:isaca', tipo: 'funda', destino: 'evt:1971-agronomia-llega', caras: [14], estado: 'publicado', fuentes: ['F3', 'F17'] },
  { origen: 'inst:isaca', tipo: 'se_convierte_en', destino: 'evt:1996-universidad', caras: [24, 25], estado: 'publicado', fuentes: ['F3', 'F17'] },
  { origen: 'inst:bioplantas', tipo: 'deriva_de', destino: 'evt:1987-reorganizacion', caras: [52, 53], estado: 'publicado', fuentes: ['F17', 'F24'] },
  { origen: 'inst:seboca', tipo: 'deriva_de', destino: 'inst:bioplantas', caras: [53], estado: 'publicado', fuentes: ['F25'] },
  { origen: 'evt:1996-universidad', tipo: 'participa_en', destino: 'persona:maximo-gomez', caras: [26, 27], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'evt:2001-universalizacion', tipo: 'participa_en', destino: 'persona:mario-ares', caras: [29], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'evt:2014-fusion', tipo: 'participa_en', destino: 'persona:anisia-ruiz', caras: [32, 34], estado: 'publicado', fuentes: ['F28'] },
  { origen: 'evt:2014-fusion', tipo: 'se_fusiona_en', destino: 'inst:ucp-ascunce', caras: [33, 34], estado: 'publicado', fuentes: ['F27'] },
  { origen: 'persona:anisia-ruiz', tipo: 'rector_de', destino: 'evt:2014-fusion', caras: [39], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'persona:celin-perez', tipo: 'rector_de', destino: 'inst:isaca', caras: [39], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'persona:yurisbel-gallardo', tipo: 'rector_de', destino: 'evt:2024-excelencia', caras: [43], estado: 'publicado', fuentes: ['F12'] },
  { origen: 'persona:mario-ares', tipo: 'rector_de', destino: 'evt:2001-universalizacion', caras: [29], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'persona:ramiro-castillo', tipo: 'rector_de', destino: 'evt:2001-universalizacion', caras: [30], estado: 'publicado', fuentes: ['F17'] },
  { origen: 'evt:2024-excelencia', tipo: 'participa_en', destino: 'persona:elme-carballo', caras: [41], estado: 'publicado', fuentes: [] },
  { origen: 'evt:2018-comau', tipo: 'participa_en', destino: 'concepto:lema', caras: [37], estado: 'publicado', fuentes: ['F9'] },
  { origen: 'lugar:campus-moron', tipo: 'aparece_en', destino: 'evt:2014-fusion', caras: [34], estado: 'publicado', fuentes: ['F1'] }
];
