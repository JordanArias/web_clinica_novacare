/**
 * Lógica del módulo Inicio (Home):
 * - Carrusel interactivo de testimonios de pacientes.
 * - Formulario rápido que redirige con parámetros a Pacientes y Citas.
 * - Modal lector de guías rápidas de artículos de salud.
 * - Gestión independiente de botones de WhatsApp del módulo Home.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP DEL MÓDULO HOME
// ==========================================

const numeroWhatsAppHome = '59172945678';

const mensajesWhatsAppHome: Record<string, string> = {
  serviciosClinicos:
    'Hola NOVACARE Clínica Integral, quisiera recibir información sobre sus servicios de laboratorio, imagenología o cirugía.',
  orientacionPreventiva:
    'Hola NOVACARE, acabo de leer una guía de salud en su web y me gustaría consultar por un chequeo médico preventivo.',
};

function abrirWhatsAppHome(claveMensaje: string): void {
  const mensaje = mensajesWhatsAppHome[claveMensaje] ?? mensajesWhatsAppHome.serviciosClinicos;
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppHome}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

// ==========================================
// CARRUSEL DE TESTIMONIOS
// ==========================================

function iniciarCarruselTestimonios(): void {
  const diapositivas = Array.from(document.querySelectorAll<HTMLElement>('[data-testimonial-slide]'));
  const indicadores = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-testimonial-dot]'));
  const botonAnterior = document.querySelector<HTMLButtonElement>('[data-testimonial-prev]');
  const botonSiguiente = document.querySelector<HTMLButtonElement>('[data-testimonial-next]');

  if (diapositivas.length === 0) return;

  let indiceActual = 0;

  const mostrarTestimonio = (nuevoIndice: number): void => {
    indiceActual = (nuevoIndice + diapositivas.length) % diapositivas.length;

    diapositivas.forEach((diapositiva, indice) => {
      const estaActiva = indice === indiceActual;
      diapositiva.hidden = !estaActiva;
      diapositiva.classList.toggle('is-active', estaActiva);
    });

    indicadores.forEach((punto, indice) => {
      const estaActivo = indice === indiceActual;
      punto.classList.toggle('is-active', estaActivo);
      punto.setAttribute('aria-selected', estaActivo ? 'true' : 'false');
    });
  };

  botonAnterior?.addEventListener('click', () => mostrarTestimonio(indiceActual - 1));
  botonSiguiente?.addEventListener('click', () => mostrarTestimonio(indiceActual + 1));

  indicadores.forEach((punto) => {
    punto.addEventListener('click', () => {
      const destino = Number(punto.dataset.testimonialDot ?? 0);
      mostrarTestimonio(destino);
    });
  });
}

// ==========================================
// FORMULARIO RÁPIDO DE SOLICITUD DE CITA
// ==========================================

function iniciarFormularioRapido(): void {
  const formularioRapido = document.querySelector<HTMLFormElement>('[data-home-quick-form]');
  if (!formularioRapido) return;

  // Establecer fecha mínima al día de hoy
  const campoFecha = formularioRapido.querySelector<HTMLInputElement>('input[name="fecha"]');
  if (campoFecha) {
    campoFecha.min = new Date().toISOString().split('T')[0];
  }

  formularioRapido.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const datos = new FormData(formularioRapido);
    const parametros = new URLSearchParams();

    const especialidad = String(datos.get('especialidad') ?? '').trim();
    const medico = String(datos.get('medico') ?? '').trim();
    const fecha = String(datos.get('fecha') ?? '').trim();
    const horario = String(datos.get('horario') ?? '').trim();

    if (especialidad) parametros.set('especialidad', especialidad);
    if (medico) parametros.set('medico', medico);
    if (fecha) parametros.set('fecha', fecha);
    if (horario) parametros.set('horario', horario);

    window.location.href = `/pacientes-y-citas/?${parametros.toString()}#reservar-cita`;
  });
}

// ==========================================
// MODAL DE ARTÍCULOS DE SALUD
// ==========================================

function iniciarModalArticulos(): void {
  const modal = document.querySelector<HTMLElement>('[data-article-modal]');
  const botonesAbrir = document.querySelectorAll<HTMLButtonElement>('[data-article-open]');
  const botonesCerrar = document.querySelectorAll<HTMLElement>('[data-article-close]');

  if (!modal) return;

  const nodoCategoria = modal.querySelector<HTMLElement>('[data-modal-category]');
  const nodoTitulo = modal.querySelector<HTMLElement>('[data-modal-title]');
  const nodoResumen = modal.querySelector<HTMLElement>('[data-modal-summary]');

  const cerrarModal = (): void => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  botonesAbrir.forEach((botonArticulo) => {
    botonArticulo.addEventListener('click', () => {
      if (nodoCategoria) nodoCategoria.textContent = botonArticulo.dataset.articleCategory ?? '';
      if (nodoTitulo) nodoTitulo.textContent = botonArticulo.dataset.articleTitle ?? '';
      if (nodoResumen) nodoResumen.textContent = botonArticulo.dataset.articleSummary ?? '';

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  botonesCerrar.forEach((elementoCerrar) => {
    elementoCerrar.addEventListener('click', cerrarModal);
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && !modal.hidden) {
      cerrarModal();
    }
  });
}

// ==========================================
// BOTONES WHATSAPP DEL MÓDULO HOME
// ==========================================

function iniciarWhatsAppHome(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>('[data-home-whatsapp]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', () => {
      const claveMensaje = botonWhatsApp.dataset.homeWhatsapp ?? 'serviciosClinicos';
      abrirWhatsAppHome(claveMensaje);
    });
  });
}

iniciarCarruselTestimonios();
iniciarFormularioRapido();
iniciarModalArticulos();
iniciarWhatsAppHome();
