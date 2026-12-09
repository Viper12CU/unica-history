document.addEventListener('DOMContentLoaded', () => {
  const places = {
    campus: '<strong>Sede central (Carretera de Morón, km 9½):</strong> Campus principal de la Universidad de Ciego de Ávila “Máximo Gómez Báez”.',
    moron: '<strong>Ruta a Morón:</strong> Eje vial norte de la provincia que conecta el campus con las zonas agrícolas y el municipio de Morón.',
    ciudad: '<strong>Ciudad de Ciego de Ávila:</strong> Capital provincial donde se proyecta la actividad académica y social de la universidad.'
  };

  const infoPanel = document.getElementById('mapInfo');
  const nodes = Array.from(document.querySelectorAll('.map-node'));

  function selectPlace(node) {
    const key = node.dataset.place;
    if (!infoPanel || !places[key]) return;
    nodes.forEach((n) => n.classList.remove('is-active'));
    node.classList.add('is-active');
    infoPanel.innerHTML = places[key];
  }

  nodes.forEach((node) => {
    node.addEventListener('click', () => selectPlace(node));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPlace(node);
      }
    });
  });
});
