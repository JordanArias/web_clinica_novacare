/**
 * Lógica del Header global:
 * - Menú desplegable responsive en dispositivos móviles.
 * - Sombra dinámica del encabezado al desplazarse.
 */

function iniciarHeader(): void {
  const encabezado = document.querySelector<HTMLElement>('[data-site-header]');
  const botonMenu = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menuMovil = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const iconoMenu = document.querySelector<HTMLElement>('[data-menu-icon]');

  // Actualiza la apariencia del header al hacer scroll
  const actualizarEstadoScroll = (): void => {
    if (!encabezado) return;
    encabezado.classList.toggle('is-scrolled', window.scrollY > 18);
  };

  window.addEventListener('scroll', actualizarEstadoScroll, { passive: true });
  actualizarEstadoScroll();

  if (!botonMenu || !menuMovil) return;

  const cerrarMenu = (): void => {
    menuMovil.hidden = true;
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú de navegación');
    if (iconoMenu) iconoMenu.textContent = 'menu';
  };

  const alternarMenu = (): void => {
    const estaCerrado = menuMovil.hidden;
    menuMovil.hidden = !estaCerrado;
    botonMenu.setAttribute('aria-expanded', estaCerrado ? 'true' : 'false');
    botonMenu.setAttribute('aria-label', estaCerrado ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    if (iconoMenu) iconoMenu.textContent = estaCerrado ? 'close' : 'menu';
  };

  botonMenu.addEventListener('click', alternarMenu);

  // Cerrar al presionar Escape o al seleccionar un enlace
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && !menuMovil.hidden) {
      cerrarMenu();
      botonMenu.focus();
    }
  });

  const enlacesMovil = menuMovil.querySelectorAll('a');
  enlacesMovil.forEach((enlace) => {
    enlace.addEventListener('click', cerrarMenu);
  });
}

iniciarHeader();
