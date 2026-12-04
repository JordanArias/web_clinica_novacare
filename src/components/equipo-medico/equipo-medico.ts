/**
 * Lógica del módulo Equipo Médico:
 * - Buscador por nombre (insensible a acentos) y filtro por especialidad.
 * - Modal interactivo de perfil profesional con enlace prellenado y WhatsApp.
 * - Gestión independiente de mensajes de WhatsApp del módulo Equipo Médico.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP – EQUIPO MÉDICO
// ==========================================

const numeroWhatsAppEquipo = '59172945678';

const mensajesWhatsAppEquipo: Record<string, string> = {
  valeriaMendoza: 'Hola NOVACARE, quisiera consultar disponibilidad para consulta de Cardiología con la Dra. Valeria Mendoza.',
  alejandroRojas: 'Hola NOVACARE, deseo consultar horarios para Traumatología con el Dr. Alejandro Rojas.',
  camilaFernandez: 'Hola NOVACARE, quisiera información para agendar Pediatría con la Dra. Camila Fernández.',
  sebastianVargas: 'Hola NOVACARE, necesito consultar disponibilidad en Neurología con el Dr. Sebastián Vargas.',
  danielaSuarez: 'Hola NOVACARE, deseo consultar horarios para Ginecología con la Dra. Daniela Suárez.',
  mauricioHerrera: 'Hola NOVACARE, quisiera agendar una consulta de Medicina Interna con el Dr. Mauricio Herrera.',
  andreaSalinas: 'Hola NOVACARE, deseo consultar horarios para Dermatología con la Dra. Andrea Salinas.',
  nicolasMendez: 'Hola NOVACARE, quisiera consultar disponibilidad en Oftalmología con el Dr. Nicolás Méndez.',
  consultaEquipo: 'Hola NOVACARE Clínica Integral, deseo consultar horarios disponibles con su equipo médico especialista.',
};

function abrirWhatsAppEquipo(claveMensaje: string): void {
  const mensaje = mensajesWhatsAppEquipo[claveMensaje] ?? mensajesWhatsAppEquipo.consultaEquipo;
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppEquipo}?text=${encodeURIComponent(mensaje)}`;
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
// BUSCADOR Y FILTRO DE MÉDICOS
// ==========================================

function iniciarFiltrosMedicos(): void {
  const campoBusqueda = document.querySelector<HTMLInputElement>('[data-eq-search]');
  const selectorEspecialidad = document.querySelector<HTMLSelectElement>('[data-eq-specialty]');
  const tarjetas = Array.from(document.querySelectorAll<HTMLElement>('[data-eq-card]'));
  const contador = document.querySelector<HTMLElement>('[data-eq-count]');
  const estadoVacio = document.querySelector<HTMLElement>('[data-eq-empty]');
  const botonRestablecer = document.querySelector<HTMLButtonElement>('[data-eq-reset]');

  if (tarjetas.length === 0) return;

  const filtrarMedicos = (): void => {
    const consulta = normalizarTexto(campoBusqueda?.value ?? '');
    const especialidadSeleccionada = selectorEspecialidad?.value ?? 'todas';
    let totalVisibles = 0;

    tarjetas.forEach((tarjeta) => {
      const nombre = normalizarTexto(tarjeta.dataset.name ?? '');
      const especialidad = normalizarTexto(tarjeta.dataset.specialty ?? '');
      const coincideNombre = !consulta || nombre.includes(consulta) || especialidad.includes(consulta);
      const coincideEspecialidad =
        especialidadSeleccionada === 'todas' || especialidad === normalizarTexto(especialidadSeleccionada);

      const mostrar = coincideNombre && coincideEspecialidad;
      tarjeta.hidden = !mostrar;
      if (mostrar) totalVisibles += 1;
    });

    if (contador) {
      contador.textContent = `Mostrando ${totalVisibles} de ${tarjetas.length} especialistas`;
    }

    if (estadoVacio) {
      estadoVacio.hidden = totalVisibles > 0;
    }
  };

  campoBusqueda?.addEventListener('input', filtrarMedicos);
  selectorEspecialidad?.addEventListener('change', filtrarMedicos);

  botonRestablecer?.addEventListener('click', () => {
    if (campoBusqueda) campoBusqueda.value = '';
    if (selectorEspecialidad) selectorEspecialidad.value = 'todas';
    filtrarMedicos();
  });
}

// ==========================================
// MODAL DE PERFIL MÉDICO
// ==========================================

function iniciarModalPerfiles(): void {
  const modal = document.querySelector<HTMLElement>('[data-eq-modal]');
  const botonesAbrir = document.querySelectorAll<HTMLButtonElement>('[data-profile-open]');
  const botonesCerrar = document.querySelectorAll<HTMLElement>('[data-profile-close]');

  if (!modal) return;

  const foto = modal.querySelector<HTMLImageElement>('[data-profile-photo]');
  const especialidad = modal.querySelector<HTMLElement>('[data-profile-specialty]');
  const nombre = modal.querySelector<HTMLElement>('[data-profile-name]');
  const experiencia = modal.querySelector<HTMLElement>('[data-profile-exp]');
  const biografia = modal.querySelector<HTMLElement>('[data-profile-bio]');
  const horario = modal.querySelector<HTMLElement>('[data-profile-schedule]');
  const enlaceCita = modal.querySelector<HTMLAnchorElement>('[data-profile-book-link]');
  const botonWhatsAppPerfil = modal.querySelector<HTMLButtonElement>('[data-profile-wa-btn]');

  let claveWhatsAppActual = 'consultaEquipo';

  const cerrarModal = (): void => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  botonesAbrir.forEach((botonPerfil) => {
    botonPerfil.addEventListener('click', () => {
      const docName = botonPerfil.dataset.docName ?? '';
      const docSpec = botonPerfil.dataset.docSpecialty ?? '';
      claveWhatsAppActual = botonPerfil.dataset.docWa ?? 'consultaEquipo';

      if (foto) {
        foto.src = botonPerfil.dataset.docPhoto ?? '';
        foto.alt = docName;
      }
      if (especialidad) especialidad.textContent = docSpec;
      if (nombre) nombre.textContent = docName;
      if (experiencia) experiencia.textContent = botonPerfil.dataset.docExp ?? '';
      if (biografia) biografia.textContent = botonPerfil.dataset.docBio ?? '';
      if (horario) horario.textContent = botonPerfil.dataset.docSchedule ?? '';
      if (enlaceCita) {
        const params = new URLSearchParams({ especialidad: docSpec, medico: docName });
        enlaceCita.href = `/pacientes-y-citas/?${params.toString()}#reservar-cita`;
      }

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  botonWhatsAppPerfil?.addEventListener('click', () => {
    abrirWhatsAppEquipo(claveWhatsAppActual);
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
// BOTONES WHATSAPP DIRECTOS DEL MÓDULO
// ==========================================

function iniciarWhatsAppEquipo(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>('[data-eq-whatsapp]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', () => {
      const claveMensaje = botonWhatsApp.dataset.eqWhatsapp ?? 'consultaEquipo';
      abrirWhatsAppEquipo(claveMensaje);
    });
  });
}

iniciarFiltrosMedicos();
iniciarModalPerfiles();
iniciarWhatsAppEquipo();
