// Utilidades puras para la integración con Kapso (WhatsApp).
// Sin dependencias de Next ni Supabase para poder probarlas con node --test.

export type MensajeKapso = {
  telefono: string;              // solo dígitos
  direccion: "entrante" | "saliente";
  contenido: string;
  tipo: string;
  kapsoMessageId: string | null;
  kapsoConversationId: string | null;
  phoneNumberId: string | null;
  nombreContacto: string | null;
  fecha: string;                 // ISO
};

type Obj = Record<string, unknown>;
const obj = (x: unknown): Obj => (x && typeof x === "object" && !Array.isArray(x) ? (x as Obj) : {});
const txt = (x: unknown): string | null => (typeof x === "string" && x.trim() ? x.trim() : typeof x === "number" ? String(x) : null);

export function soloDigitos(n: string | null | undefined): string {
  return (n ?? "").replace(/\D/g, "");
}

/** Últimos 9 dígitos (número móvil peruano sin el 51). */
export function ultimos9(n: string | null | undefined): string {
  return soloDigitos(n).slice(-9);
}

/** ¿Dos teléfonos son el mismo número? Compara los últimos 9 dígitos. */
export function mismoTelefono(a: string | null | undefined, b: string | null | undefined): boolean {
  const x = ultimos9(a);
  return x.length === 9 && x === ultimos9(b);
}

/** Número para la API de WhatsApp: 9 dígitos peruanos → 51XXXXXXXXX. */
export function telefonoWhatsApp(n: string): string {
  const d = soloDigitos(n);
  return d.length === 9 ? `51${d}` : d;
}

/** Eventos de Kapso que traen mensajes nuevos. Los de estado (entregado, leído…) se ignoran. */
export function eventoDeMensaje(evento: string | null): boolean {
  if (!evento) return true;
  return evento === "whatsapp.message.received" || evento === "whatsapp.message.sent";
}

function contenidoDe(m: Obj): string {
  const tipo = txt(m.type) ?? "text";
  const texto = txt(obj(m.text).body) ?? txt(obj(m.kapso).content);
  if (texto) return texto;
  const caption = txt(obj(m[tipo]).caption);
  if (caption) return caption;
  const nombres: Record<string, string> = {
    image: "📷 Imagen", audio: "🎤 Audio", video: "🎬 Video", document: "📄 Documento",
    sticker: "Sticker", location: "📍 Ubicación", contacts: "👤 Contacto",
  };
  return nombres[tipo] ?? `[${tipo}]`;
}

function fechaDe(m: Obj): string {
  const ts = Number(m.timestamp);
  return Number.isFinite(ts) && ts > 0 ? new Date(ts * 1000).toISOString() : new Date().toISOString();
}

/** Convierte el cuerpo del webhook (simple o en lote) en mensajes normalizados. */
export function extraerMensajes(cuerpo: unknown, evento: string | null = null): MensajeKapso[] {
  const raiz = obj(cuerpo);
  const items: unknown[] = Array.isArray(raiz.data) ? raiz.data : raiz.data && typeof raiz.data === "object" ? [raiz.data] : [raiz];
  const salida: MensajeKapso[] = [];
  for (const it of items) {
    const item = obj(it);
    const m = obj(item.message);
    const conv = obj(item.conversation);
    const kapso = obj(m.kapso);
    const dirKapso = txt(kapso.direction);
    const saliente = dirKapso ? dirKapso === "outbound" : evento === "whatsapp.message.sent";
    const telefono = soloDigitos(
      (saliente ? txt(m.to) : txt(m.from)) ?? txt(conv.phone_number) ?? txt(item.phone_number) ?? "",
    );
    if (!telefono || Object.keys(m).length === 0) continue;
    salida.push({
      telefono,
      direccion: saliente ? "saliente" : "entrante",
      contenido: contenidoDe(m),
      tipo: txt(m.type) ?? "text",
      kapsoMessageId: txt(m.id),
      kapsoConversationId: txt(conv.id),
      phoneNumberId: txt(item.phone_number_id) ?? txt(conv.phone_number_id),
      nombreContacto: txt(conv.contact_name) ?? txt(obj(item.contact).name) ?? txt(obj(m.profile).name),
      fecha: fechaDe(m),
    });
  }
  return salida;
}
