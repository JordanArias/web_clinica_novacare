/**
 * Lógica del módulo Servicios Clínicos:
 * - Filtro de servicios por categoría asistencial.
 * - Acordeón interactivo para preguntas frecuentes.
 * - Gestión independiente de mensajes de WhatsApp por servicio.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP – SERVICIOS
// ==========================================

const numeroWhatsAppServicios = '59172945678';

const mensajesWhatsAppServicios: Record<string, string> = {
  consultaGeneral:
    'Hola NOVACARE Clínica Integral, deseo recibir información sobre horarios y preparación de sus servicios clínicos.',
  laboratorio:
    'Hola NOVACARE, quisiera consultar requisitos y horarios para análisis en el Laboratorio Clínico.',
  imagenologia:
    'Hola NOVACARE, necesito información sobre estudios de Imagenología (ecografía, radiografía, tomografía o resonancia).',
  cirugia:
    'Hola NOVACARE, quisiera orientación con el equipo de Admisión sobre el servicio de Cirugía y quirófanos.',
  hospitalizacion:
    'Hola NOVACARE, deseo información sobre requisitos de ingreso y habitaciones de Hospitalización.',
  uci: 'Hola NOVACARE, necesito información institucional sobre la Unidad de Cuidados Intensivos.',
  rehabilitacion:
    'Hola NOVACARE, quisiera consultar horarios y sesiones disponibles en el área de Rehabilitación y Fisioterapia.',
  vacunatorio:
    'Hola NOVACARE, deseo consultar disponibilidad de vacunas en el Vacunatorio.',
  presupuestoEstudios:
    'Hola NOVACARE, me gustaría consultar disponibilidad y presupuesto estimado para un estudio clínico.',
};

function abrirWhatsAppServicios(claveMensaje: string): void {
  const mensaje = mensajesWhatsAppServicios[claveMensaje] ?? mensajesWhatsAppServicios.consultaGeneral;
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppServicios}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

// ==========================================
// FILTRO DE SERVICIOS CLÍNICOS
// ==========================================

function iniciarFiltrosServicios(): void {
  const botonesFiltro = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-srv-filter]'));
  const tarjetas = Array.from(document.querySelectorAll<HTMLElement>('[data-srv-card]'));

  if (botonesFiltro.length === 0 || tarjetas.length === 0) return;

  botonesFiltro.forEach((botonFiltro) => {
    botonFiltro.addEventListener('click', () => {
      const categoriaSeleccionada = botonFiltro.dataset.srvFilter ?? 'todos';

      botonesFiltro.forEach((otroBoton) => {
        const esActivo = otroBoton === botonFiltro;
        otroBoton.classList.toggle('is-active', esActivo);
        otroBoton.setAttribute('aria-pressed', esActivo ? 'true' : 'false');
      });

      tarjetas.forEach((tarjeta) => {
        const categoriaTarjeta = tarjeta.dataset.category ?? '';
        tarjeta.hidden = categoriaSeleccionada !== 'todos' && categoriaTarjeta !== categoriaSeleccionada;
      });
    });
  });
}

// ==========================================
// ACORDEÓN DE PREGUNTAS FRECUENTES
// ==========================================

function iniciarAcordeonServicios(): void {
  const contenedor = document.querySelector<HTMLElement>('[data-srv-accordion]');
  if (!contenedor) return;

  const items = Array.from(contenedor.querySelectorAll<HTMLElement>('.srv-accordion__item'));

  items.forEach((item) => {
    const disparador = item.querySelector<HTMLButtonElement>('.srv-accordion__trigger');
    const panel = item.querySelector<HTMLElement>('.srv-accordion__panel');

    if (!disparador || !panel) return;

    disparador.addEventListener('click', () => {
      const estaAbierto = item.classList.contains('is-open');

      // Cerrar otros paneles para mantener la lectura ordenada
      items.forEach((otroItem) => {
        const otroBoton = otroItem.querySelector<HTMLButtonElement>('.srv-accordion__trigger');
        const otroPanel = otroItem.querySelector<HTMLElement>('.srv-accordion__panel');
        otroItem.classList.remove('is-open');
        if (otroBoton) otroBoton.setAttribute('aria-expanded', 'false');
        if (otroPanel) otroPanel.hidden = true;
      });

      if (!estaAbierto) {
        item.classList.add('is-open');
        disparador.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });
}

// ==========================================
// BOTONES WHATSAPP DE SERVICIOS
// ==========================================

function iniciarWhatsAppServicios(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>('[data-srv-whatsapp]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', () => {
      const claveMensaje = botonWhatsApp.dataset.srvWhatsapp ?? 'consultaGeneral';
      abrirWhatsAppServicios(claveMensaje);
    });
  });
}

iniciarFiltrosServicios();
iniciarAcordeonServicios();
iniciarWhatsAppServicios();
