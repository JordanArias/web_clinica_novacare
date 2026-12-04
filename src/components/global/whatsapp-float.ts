/**
 * Lógica del botón flotante global de WhatsApp.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP FLOTANTE
// ==========================================

const numeroWhatsAppFlotante = '59172945678';
const mensajeWhatsAppFlotante =
  'Hola NOVACARE Clínica Integral, necesito orientación médica o información para agendar una cita.';

function iniciarBotonWhatsAppFlotante(): void {
  const botonFlotante = document.querySelector<HTMLButtonElement>('[data-whatsapp-float]');
  if (!botonFlotante) return;

  botonFlotante.addEventListener('click', () => {
    const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppFlotante}?text=${encodeURIComponent(mensajeWhatsAppFlotante)}`;
    window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
  });
}

iniciarBotonWhatsAppFlotante();
