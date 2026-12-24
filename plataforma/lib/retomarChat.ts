// Retomar un chat de WhatsApp cuando ya pasaron 24 h desde el último mensaje del cliente.
// Funciones puras (sirven en el navegador y en el servidor), probadas en tests/retomarChat.test.ts
import type { DefinicionPlantilla } from "./whatsapp/plantillas.ts";

// WhatsApp da 24 h; diez minutos de margen para que la ventana no se cierre mientras se envía
export const VENTANA_MS = 24 * 3600_000 - 10 * 60_000;

/** Sin variables: el nombre del perfil de WhatsApp puede faltar o ser un apodo. Pregunta por interés, así que Meta la cobra como marketing. */
export const PLANTILLA_RETOMAR: DefinicionPlantilla = {
  nombre: "retomar_conversacion", idioma: "es", categoria: "MARKETING",
  cuerpo: "¡Hola! 👋 Te saluda FYP CORP. ¿Sigues interesado en tu pedido? Responde este mensaje y te ayudamos.",
  ejemplos: {},
};

type MensajeChat = { direccion: "ENTRANTE" | "SALIENTE"; contenido: string | null; created_at: string };

/** ¿Se puede escribir texto libre? Solo si el cliente escribió dentro de la ventana. */
export const ventanaAbierta = (mensajes: MensajeChat[], ahora: number) =>
  mensajes.some((m) => m.direccion === "ENTRANTE" && ahora - Date.parse(m.created_at) < VENTANA_MS);

/** ¿Ya se le mandó la plantilla en las últimas 24 h? Evita cobrar e insistir dos veces. */
export const yaRetomado = (mensajes: MensajeChat[], ahora: number) =>
  mensajes.some((m) => m.direccion === "SALIENTE" && m.contenido === PLANTILLA_RETOMAR.cuerpo && ahora - Date.parse(m.created_at) < 24 * 3600_000);

export const AVISO_VENTANA = "Pasaron más de 24 horas desde el último mensaje del cliente. WhatsApp ya no permite escribirle texto libre: usa «Retomar conversación».";
export const esErrorVentana = (motivo: string) => /24[\s-]?h|131047|re-?engagement/i.test(motivo);

/** Pasa a español claro los rechazos conocidos de WhatsApp (llegan en inglés). */
export function motivoClaro(motivo: string | null | undefined): string {
  const m = motivo ?? "";
  if (esErrorVentana(m)) return AVISO_VENTANA;
  if (/131049|healthy ecosystem/i.test(m)) return "WhatsApp no entregó el mensaje porque este cliente ya recibió muchos mensajes promocionales. Inténtalo otro día.";
  if (/13200[01]|template.*(not (found|exist)|does not exist)/i.test(m)) return "Meta todavía no aprueba el mensaje para retomar conversaciones.";
  if (/131026|undeliverable/i.test(m)) return "WhatsApp no pudo entregar el mensaje. Revisa que el número tenga WhatsApp.";
  if (/131042|payment/i.test(m)) return "Falta un medio de pago válido en la cuenta de WhatsApp Business.";
  return `WhatsApp no aceptó el mensaje${m ? `. Detalle: ${m}` : ". Inténtalo otra vez en unos minutos."}`;
}
