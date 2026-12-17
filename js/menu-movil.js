// ================================
// MENÚ DE CAPAS EN CELULAR
// ================================
(function () {
  const pantallaChica = window.matchMedia('(max-width: 768px)');

  // Crea el fondo oscuro si no está en el HTML
  let fondo = document.getElementById('panel-fondo');
  if (!fondo) {
    fondo = document.createElement('div');
    fondo.id = 'panel-fondo';
    document.body.appendChild(fondo);
  }

  function abrir(estado) {
    const panel = document.getElementById('panel');
    const boton = document.getElementById('btn-panel');
    if (!panel) return;
    panel.classList.toggle('panel-abierto', estado);
    fondo.classList.toggle('visible', estado);
    if (boton) boton.setAttribute('aria-expanded', String(estado));
  }

  document.addEventListener('click', function (e) {
    const panel = document.getElementById('panel');
    if (!panel) return;

    // Botón del menú
    if (e.target.closest('#btn-panel')) {
      abrir(!panel.classList.contains('panel-abierto'));
      return;
    }

    // Toque sobre el fondo oscuro
    if (e.target.closest('#panel-fondo')) {
      abrir(false);
      return;
    }

    // Al elegir un evento de la lista o de la búsqueda, se cierra el cajón
    if (pantallaChica.matches && e.target.closest('.lista-elementos li, .resultado-busqueda')) {
      abrir(false);
    }
  });

  pantallaChica.addEventListener('change', function () { abrir(false); });

  console.log('Menú móvil listo');
})();