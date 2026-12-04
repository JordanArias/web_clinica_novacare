/**
 * Lógica del módulo Especialidades Médicas:
 * - Buscador por nombre y palabras clave (insensible a acentos).
 * - Filtros por categoría clínica.
 * - Gestión independiente de mensajes de WhatsApp por especialidad.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP – ESPECIALIDADES
// ==========================================

const numeroWhatsAppEspecialidades = '59172945678';

const mensajesWhatsAppEspecialidades: Record<string, string> = {
  cardiologia: 'Hola NOVACARE, quisiera consultar horarios disponibles para una consulta de Cardiología.',
  pediatria: 'Hola NOVACARE, deseo información para agendar una consulta en Pediatría.',
  neurologia: 'Hola NOVACARE, necesito consultar disponibilidad en la especialidad de Neurología.',
  ginecologia: 'Hola NOVACARE, quisiera recibir información para reservar cita en Ginecología.',
  traumatologia: 'Hola NOVACARE, necesito agendar una evaluación con un especialista en Traumatología.',
  dermatologia: 'Hola NOVACARE, deseo información sobre horarios para consulta de Dermatología.',
  oncologia: 'Hola NOVACARE, quisiera orientación para agendar una consulta en Oncología.',
  medicinaInterna: 'Hola NOVACARE, deseo programar una consulta en Medicina Interna.',
  oftalmologia: 'Hola NOVACARE, quisiera consultar disponibilidad para examen visual en Oftalmología.',
  urologia: 'Hola NOVACARE, necesito información para solicitar turno en Urología.',
  endocrinologia: 'Hola NOVACARE, deseo consultar horarios para consulta de Endocrinología.',
  gastroenterologia: 'Hola NOVACARE, quisiera información para agendar cita en Gastroenterología.',
  orientacionEspecialidad:
    'Hola NOVACARE Clínica Integral, necesito orientación para elegir la especialidad médica adecuada.',
};

function abrirWhatsAppEspecialidades(claveMensaje: string): void {
  const mensaje =
    mensajesWhatsAppEspecialidades[claveMensaje] ?? mensajesWhatsAppEspecialidades.orientacionEspecialidad;
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppEspecialidades}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

// ==========================================
// BUSCADOR Y FILTROS DE ESPECIALIDADES
// ==========================================

function iniciarFiltrosEspecialidades(): void {
  const campoBusqueda = document.querySelector<HTMLInputElement>('[data-esp-search]');
  const botonesFiltro = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-esp-filter]'));
  const tarjetas = Array.from(document.querySelectorAll<HTMLElement>('[data-esp-card]'));
  const contador = document.querySelector<HTMLElement>('[data-esp-count]');
  const estadoVacio = document.querySelector<HTMLElement>('[data-esp-empty]');
  const botonRestablecer = document.querySelector<HTMLButtonElement>('[data-esp-reset]');

  if (tarjetas.length === 0) return;

  let categoriaActiva = 'todas';

  const aplicarFiltros = (): void => {
    const consulta = normalizarTexto(campoBusqueda?.value ?? '');
    let totalVisibles = 0;

    tarjetas.forEach((tarjeta) => {
      const categoria = tarjeta.dataset.category ?? '';
      const palabrasClave = normalizarTexto(tarjeta.dataset.name ?? '');
      const textoVisible = normalizarTexto(tarjeta.textContent ?? '');

      const coincideCategoria = categoriaActiva === 'todas' || categoria === categoriaActiva;
      const coincideTexto = !consulta || palabrasClave.includes(consulta) || textoVisible.includes(consulta);
      const mostrar = coincideCategoria && coincideTexto;

      tarjeta.hidden = !mostrar;
      if (mostrar) totalVisibles += 1;
    });

    if (contador) {
      contador.textContent = `Mostrando ${totalVisibles} de ${tarjetas.length} especialidades`;
    }

    if (estadoVacio) {
      estadoVacio.hidden = totalVisibles > 0;
    }
  };

  campoBusqueda?.addEventListener('input', aplicarFiltros);

  botonesFiltro.forEach((botonFiltro) => {
    botonFiltro.addEventListener('click', () => {
      categoriaActiva = botonFiltro.dataset.espFilter ?? 'todas';

      botonesFiltro.forEach((otroBoton) => {
        const esActivo = otroBoton === botonFiltro;
        otroBoton.classList.toggle('is-active', esActivo);
        otroBoton.setAttribute('aria-pressed', esActivo ? 'true' : 'false');
      });

      aplicarFiltros();
    });
  });

  botonRestablecer?.addEventListener('click', () => {
    categoriaActiva = 'todas';
    if (campoBusqueda) campoBusqueda.value = '';

    botonesFiltro.forEach((boton) => {
      const esTodas = boton.dataset.espFilter === 'todas';
      boton.classList.toggle('is-active', esTodas);
      boton.setAttribute('aria-pressed', esTodas ? 'true' : 'false');
    });

    aplicarFiltros();
  });
}

// ==========================================
// BOTONES WHATSAPP DE ESPECIALIDADES
// ==========================================

function iniciarWhatsAppEspecialidades(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>('[data-esp-whatsapp]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', () => {
      const claveMensaje = botonWhatsApp.dataset.espWhatsapp ?? 'orientacionEspecialidad';
      abrirWhatsAppEspecialidades(claveMensaje);
    });
  });
}

iniciarFiltrosEspecialidades();
iniciarWhatsAppEspecialidades();
