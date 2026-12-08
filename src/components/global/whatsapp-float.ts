/**
 * Lógica del botón flotante global de WhatsApp.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP FLOTANTE (SIN CONTACTO FIJO)
// ==========================================

const mensajeWhatsAppFlotante =
  'Hola NOVACARE Clínica Integral, necesito orientación médica o información para agendar una cita.';

function iniciarBotonWhatsAppFlotante(): void {
  const botonFlotante = document.querySelector<HTMLButtonElement>('[data-whatsapp-float]');
  if (!botonFlotante) return;

  botonFlotante.addEventListener('click', () => {
    const enlaceWhatsApp = `https://api.whatsapp.com/send?text=${encodeURIComponent(mensajeWhatsAppFlotante)}`;
    window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
  });
}

iniciarBotonWhatsAppFlotante();
