/**
 * Lógica del módulo Pacientes y Citas:
 * - Prellenado automático desde parámetros de URL (?especialidad, ?medico, ?fecha, ?horario).
 * - Sincronización amigable entre especialidad y médico.
 * - Validación completa de campos obligatorios del formulario de solicitud de citas.
 * - Preparación de resumen visual y enlace de WhatsApp sin simular reservas confirmadas.
 * - Acordeón de preguntas frecuentes y gestión independiente de WhatsApp del módulo.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP – PACIENTES Y CITAS
// ==========================================

const numeroWhatsAppPacientes = '59172945678';

const mensajesWhatsAppPacientes: Record<string, string> = {
  urgenciasOrientacion:
    'Hola NOVACARE Urgencias 24h, necesito orientación médica urgente e información de acceso a la guardia.',
  consultaUbicacion:
    'Hola NOVACARE Clínica Integral, quisiera recibir indicaciones para llegar y consultar horarios de admisión.',
};

interface DatosSolicitudCita {
  nombre: string;
  telefono: string;
  correo: string;
  especialidad: string;
  medico: string;
  fecha: string;
  horario: string;
  modalidad: string;
  motivo: string;
}

function abrirEnlaceWhatsApp(textoMensaje: string): void {
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppPacientes}?text=${encodeURIComponent(textoMensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

function construirMensajeCitaWhatsApp(datos: DatosSolicitudCita): string {
  const lineas = [
    'Hola NOVACARE Clínica Integral, deseo solicitar una cita médica con los siguientes datos:',
    `- Paciente: ${datos.nombre}`,
    `- Teléfono: ${datos.telefono}`,
    `- Correo: ${datos.correo}`,
    `- Especialidad: ${datos.especialidad}`,
    `- Médico de preferencia: ${datos.medico}`,
    `- Modalidad: ${datos.modalidad}`,
    `- Fecha preferida: ${datos.fecha}`,
    `- Horario preferido: ${datos.horario}`,
  ];

  if (datos.motivo) {
    lineas.push(`- Motivo de consulta: ${datos.motivo}`);
  }

  lineas.push('Quedo atento(a) a la confirmación de disponibilidad por parte de Admisión.');
  return lineas.join('\n');
}

// ==========================================
// FORMULARIO DE SOLICITUD DE CITAS
// ==========================================

function iniciarFormularioCitas(): void {
  const formulario = document.querySelector<HTMLFormElement>('[data-booking-form]');
  const panelConfirmacion = document.querySelector<HTMLElement>('[data-booking-confirmation]');
  const listaResumen = document.querySelector<HTMLElement>('[data-booking-summary]');
  const botonEnviarWhatsApp = document.querySelector<HTMLButtonElement>('[data-send-booking-whatsapp]');
  const botonRestablecer = document.querySelector<HTMLButtonElement>('[data-reset-booking]');
  const selectorEspecialidad = document.querySelector<HTMLSelectElement>('[data-booking-specialty]');
  const selectorMedico = document.querySelector<HTMLSelectElement>('[data-booking-doctor]');
  const campoFecha = document.querySelector<HTMLInputElement>('[data-booking-date]');

  if (!formulario || !panelConfirmacion || !listaResumen) return;

  // Establecer la fecha mínima en el día actual
  const hoyIso = new Date().toISOString().split('T')[0];
  if (campoFecha) {
    campoFecha.min = hoyIso;
  }

  // Filtrar visualmente los médicos sugeridos según la especialidad elegida
  const sincronizarMedicosPorEspecialidad = (): void => {
    if (!selectorEspecialidad || !selectorMedico) return;
    const especialidadElegida = selectorEspecialidad.value;
    const opciones = Array.from(selectorMedico.options);

    opciones.forEach((opcion) => {
      const especialidadMedico = opcion.dataset.spec;
      if (!especialidadMedico) {
        opcion.hidden = false;
        return;
      }
      const coincide = !especialidadElegida || especialidadMedico === especialidadElegida;
      opcion.hidden = !coincide;
    });

    const opcionActual = selectorMedico.selectedOptions[0];
    if (opcionActual?.hidden) {
      selectorMedico.value = 'Cualquier especialista disponible';
    }
  };

  selectorEspecialidad?.addEventListener('change', sincronizarMedicosPorEspecialidad);

  // Prellenar campos si el usuario llegó con parámetros desde otra página
  const params = new URLSearchParams(window.location.search);
  const paramEspecialidad = params.get('especialidad');
  const paramMedico = params.get('medico');
  const paramFecha = params.get('fecha');
  const paramHorario = params.get('horario');

  if (paramEspecialidad && selectorEspecialidad) {
    selectorEspecialidad.value = paramEspecialidad;
    sincronizarMedicosPorEspecialidad();
  }
  if (paramMedico && selectorMedico) {
    selectorMedico.value = paramMedico;
  }
  if (paramFecha && campoFecha) {
    campoFecha.value = paramFecha;
  }
  if (paramHorario) {
    const selectorHorario = formulario.querySelector<HTMLSelectElement>('select[name="horario"]');
    if (selectorHorario) selectorHorario.value = paramHorario;
  }

  let ultimaSolicitudValida: DatosSolicitudCita | null = null;

  const mostrarError = (nombreCampo: string, mensaje: string): void => {
    const campo = formulario.querySelector<HTMLElement>(`[name="${nombreCampo}"]`);
    const contenedor = campo?.closest('.pac-field');
    const nodoError = formulario.querySelector<HTMLElement>(`[data-error-for="${nombreCampo}"]`);

    contenedor?.classList.toggle('has-error', Boolean(mensaje));
    if (nodoError) nodoError.textContent = mensaje;
  };

  const limpiarErrores = (): void => {
    ['nombre', 'telefono', 'correo', 'especialidad', 'fecha', 'horario'].forEach((campo) => {
      mostrarError(campo, '');
    });
  };

  const validarSolicitud = (datos: DatosSolicitudCita): boolean => {
    limpiarErrores();
    let esValido = true;

    if (datos.nombre.length < 3) {
      mostrarError('nombre', 'Ingresa tu nombre completo (mínimo 3 caracteres).');
      esValido = false;
    }

    const soloDigitos = datos.telefono.replace(/\D/g, '');
    if (soloDigitos.length < 7) {
      mostrarError('telefono', 'Ingresa un número de teléfono válido.');
      esValido = false;
    }

    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronCorreo.test(datos.correo)) {
      mostrarError('correo', 'Ingresa un correo electrónico válido.');
      esValido = false;
    }

    if (!datos.especialidad) {
      mostrarError('especialidad', 'Selecciona la especialidad médica requerida.');
      esValido = false;
    }

    if (!datos.fecha || datos.fecha < hoyIso) {
      mostrarError('fecha', 'Selecciona una fecha igual o posterior a hoy.');
      esValido = false;
    }

    if (!datos.horario) {
      mostrarError('horario', 'Selecciona tu franja horaria preferida.');
      esValido = false;
    }

    return esValido;
  };

  const renderizarResumen = (datos: DatosSolicitudCita): void => {
    const entradas: Array<[string, string]> = [
      ['Paciente', datos.nombre],
      ['Teléfono', datos.telefono],
      ['Correo electrónico', datos.correo],
      ['Especialidad', datos.especialidad],
      ['Médico de preferencia', datos.medico],
      ['Modalidad', datos.modalidad],
      ['Fecha preferida', datos.fecha],
      ['Horario preferido', datos.horario],
    ];

    if (datos.motivo) {
      entradas.push(['Motivo de consulta', datos.motivo]);
    }

    listaResumen.replaceChildren();

    entradas.forEach(([etiqueta, valor]) => {
      const fila = document.createElement('div');
      fila.className = 'pac-confirmation__row';

      const termino = document.createElement('dt');
      termino.textContent = etiqueta;

      const detalle = document.createElement('dd');
      detalle.textContent = valor;

      fila.append(termino, detalle);
      listaResumen.append(fila);
    });
  };

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const formData = new FormData(formulario);

    const datos: DatosSolicitudCita = {
      nombre: String(formData.get('nombre') ?? '').trim(),
      telefono: String(formData.get('telefono') ?? '').trim(),
      correo: String(formData.get('correo') ?? '').trim(),
      especialidad: String(formData.get('especialidad') ?? '').trim(),
      medico: String(formData.get('medico') ?? 'Cualquier especialista disponible').trim(),
      fecha: String(formData.get('fecha') ?? '').trim(),
      horario: String(formData.get('horario') ?? '').trim(),
      modalidad: String(formData.get('modalidad') ?? 'Presencial en clínica').trim(),
      motivo: String(formData.get('motivo') ?? '').trim(),
    };

    if (!validarSolicitud(datos)) {
      const primerError = formulario.querySelector<HTMLElement>('.has-error input, .has-error select');
      primerError?.focus();
      return;
    }

    ultimaSolicitudValida = datos;
    renderizarResumen(datos);
    formulario.hidden = true;
    panelConfirmacion.hidden = false;
    panelConfirmacion.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  botonEnviarWhatsApp?.addEventListener('click', () => {
    if (!ultimaSolicitudValida) return;
    const mensajeCita = construirMensajeCitaWhatsApp(ultimaSolicitudValida);
    abrirEnlaceWhatsApp(mensajeCita);
  });

  botonRestablecer?.addEventListener('click', () => {
    panelConfirmacion.hidden = true;
    formulario.hidden = false;
    limpiarErrores();
  });
}

// ==========================================
// ACORDEÓN DE PREGUNTAS FRECUENTES
// ==========================================

function iniciarAcordeonPacientes(): void {
  const contenedor = document.querySelector<HTMLElement>('[data-pac-accordion]');
  if (!contenedor) return;

  const items = Array.from(contenedor.querySelectorAll<HTMLElement>('.pac-accordion__item'));

  items.forEach((item) => {
    const disparador = item.querySelector<HTMLButtonElement>('.pac-accordion__trigger');
    const panel = item.querySelector<HTMLElement>('.pac-accordion__panel');

    if (!disparador || !panel) return;

    disparador.addEventListener('click', () => {
      const estaAbierto = item.classList.contains('is-open');

      items.forEach((otroItem) => {
        const otroBoton = otroItem.querySelector<HTMLButtonElement>('.pac-accordion__trigger');
        const otroPanel = otroItem.querySelector<HTMLElement>('.pac-accordion__panel');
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
// BOTONES WHATSAPP DIRECTOS DEL MÓDULO
// ==========================================

function iniciarWhatsAppPacientes(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>('[data-pac-whatsapp]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', () => {
      const claveMensaje = botonWhatsApp.dataset.pacWhatsapp ?? 'consultaUbicacion';
      const mensaje =
        mensajesWhatsAppPacientes[claveMensaje] ?? mensajesWhatsAppPacientes.consultaUbicacion;
      abrirEnlaceWhatsApp(mensaje);
    });
  });
}

iniciarFormularioCitas();
iniciarAcordeonPacientes();
iniciarWhatsAppPacientes();
