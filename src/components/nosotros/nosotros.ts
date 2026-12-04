/**
 * Lógica del módulo Nosotros:
 * - Lightbox interactivo para la galería fotográfica de instalaciones.
 * - Gestión independiente de WhatsApp del módulo Nosotros.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP – MÓDULO NOSOTROS
// ==========================================

const numeroWhatsAppNosotros = '59172945678';

const mensajesWhatsAppNosotros: Record<string, string> = {
  visitaInstitucional:
    'Hola NOVACARE Clínica Integral, deseo recibir información sobre sus instalaciones y coordinar una consulta médica.',
};

function abrirWhatsAppNosotros(claveMensaje: string): void {
  const mensaje = mensajesWhatsAppNosotros[claveMensaje] ?? mensajesWhatsAppNosotros.visitaInstitucional;
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppNosotros}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

// ==========================================
// LIGHTBOX DE GALERÍA DE INSTALACIONES
// ==========================================

function iniciarLightboxInstalaciones(): void {
  const lightbox = document.querySelector<HTMLElement>('[data-nosotros-lightbox]');
  const imagenAmpliada = document.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const textoPie = document.querySelector<HTMLElement>('[data-lightbox-text]');
  const disparadores = document.querySelectorAll<HTMLButtonElement>('[data-lightbox-src]');
  const botonesCerrar = document.querySelectorAll<HTMLElement>('[data-lightbox-close]');

  if (!lightbox || !imagenAmpliada || !textoPie) return;

  const cerrarLightbox = (): void => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  disparadores.forEach((botonFoto) => {
    botonFoto.addEventListener('click', () => {
      const rutaImagen = botonFoto.dataset.lightboxSrc ?? '';
      const descripcion = botonFoto.dataset.lightboxCaption ?? '';

      imagenAmpliada.src = rutaImagen;
      imagenAmpliada.alt = descripcion;
      textoPie.textContent = descripcion;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  botonesCerrar.forEach((elementoCerrar) => {
    elementoCerrar.addEventListener('click', cerrarLightbox);
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && !lightbox.hidden) {
      cerrarLightbox();
    }
  });
}

// ==========================================
// BOTONES WHATSAPP DEL MÓDULO NOSOTROS
// ==========================================

function iniciarWhatsAppNosotros(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>('[data-nosotros-whatsapp]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', () => {
      const claveMensaje = botonWhatsApp.dataset.nosotrosWhatsapp ?? 'visitaInstitucional';
      abrirWhatsAppNosotros(claveMensaje);
    });
  });
}

iniciarLightboxInstalaciones();
iniciarWhatsAppNosotros();
