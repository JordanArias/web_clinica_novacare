/**
 * Lógica del Footer global.
 * Gestiona las acciones de WhatsApp propias del pie de página institucional.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP DEL FOOTER (SIN CONTACTO FIJO)
// ==========================================

const mensajesWhatsAppFooter: Record<string, string> = {
  contactoGeneral:
    'Hola NOVACARE Clínica Integral, deseo recibir información general sobre sus servicios y horarios de atención.',
  consultaAdmision:
    'Hola equipo de Admisión NOVACARE, quisiera consultar disponibilidad para programar una atención médica.',
};

function abrirWhatsAppFooter(claveMensaje: string): void {
  const mensaje = mensajesWhatsAppFooter[claveMensaje] ?? mensajesWhatsAppFooter.contactoGeneral;
  const enlaceWhatsApp = `https://api.whatsapp.com/send?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

// ==========================================
// CONFIGURACIÓN DE WHATSAPP BIZFLOW (CTA INFERIOR DEL FOOTER)
// ==========================================
// Para cambiar el destino del enlace "¿Quieres una web como esta? Contáctanos",
// edita únicamente los valores de "numero" y "mensaje" en el objeto siguiente.

interface ConfiguracionWhatsAppBizFlow {
  /** Número de WhatsApp con código de país (sin "+" ni espacios, ej: '59172945678'). */
  numero: string;
  /** Mensaje prellenado que verá el usuario al abrir el chat de WhatsApp. */
  mensaje: string;
}

const configuracionWhatsAppBizFlow: ConfiguracionWhatsAppBizFlow = {
  // <-- MODIFICAR AQUÍ el número de WhatsApp de BizFlow
  numero: '59157936336',
  // <-- MODIFICAR AQUÍ el mensaje predeterminado de WhatsApp
  mensaje:
    'Hola BizFlow, vi el sitio web de clínica y me gustaría cotizar su servicio de diseño y desarrollo de sitio web.',
};

/**
 * Función estructurada para generar el enlace de WhatsApp de BizFlow.
 * Limpia cualquier símbolo o espacio del número y codifica el mensaje para URL.
 */
function construirEnlaceWhatsAppBizFlow(config: ConfiguracionWhatsAppBizFlow): string {
  const numeroLimpio = config.numero.replace(/\D/g, '');
  const mensajeCodificado = encodeURIComponent(config.mensaje);
  return `https://wa.me/${numeroLimpio}?text=${mensajeCodificado}`;
}

/**
 * Asigna el enlace de WhatsApp generado al elemento [data-bizflow-whatsapp] del footer.
 */
function iniciarWhatsAppBizFlow(): void {
  const enlaceBizFlow = document.querySelector<HTMLAnchorElement>('[data-bizflow-whatsapp]');
  if (!enlaceBizFlow) return;

  enlaceBizFlow.href = construirEnlaceWhatsAppBizFlow(configuracionWhatsAppBizFlow);
}

// ==========================================
// INICIALIZACIÓN GENERAL DEL FOOTER
// ==========================================

function iniciarFooter(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>('[data-footer-whatsapp]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', () => {
      const claveMensaje = botonWhatsApp.dataset.footerWhatsapp ?? 'contactoGeneral';
      abrirWhatsAppFooter(claveMensaje);
    });
  });

  // Inicializa el enlace de WhatsApp de la franja BizFlow
  iniciarWhatsAppBizFlow();
}

iniciarFooter();
