// Instrucciones y limpieza de textos para la IA del panel. Sin dependencias del
// servidor, para poder probarlo con node --test.

export const MARCA = `Datos de la empresa (úsalos solo si vienen al caso):
- FYP CORP (siempre escrito así, en mayúsculas; FYP = "Fuerza y Presencia"), empresa de Huancayo, Perú
- Distribuidora autorizada de POPPING JACKY (bebida con perlas explosivas de POSSMEI, Taiwán, desde 2009) y de otras marcas internacionales en tendencia
- Sabores POPPING JACKY: Lychee, Durazno, Mango y Fresa Pitahaya
- Precios: 1 lata S/ 8.00 · caja x 24 latas S/ 144.00 (S/ 6.00 c/u) · desde 4 cajas S/ 5.00 c/u (Pack Distribuidor S/ 480.00)
- El parante publicitario solo va con el pack de 4 cajas y se presta, no se regala
- Delivery en Huancayo y El Tambo; envíos a todo el Perú por Shalom o Marvisur (el costo depende de la ciudad y la agencia)
- Pagos: Yape, Plin, transferencia; boleta o factura (RUC 10 o 20)
- Redes: @fypstorepe en TikTok e Instagram`;

const ESTILO = `Estilo: español de Perú, cercano y animado, frases cortas, sin relleno. Nunca inventes precios, stock, fechas ni datos que no te den.`;

export const TIPOS_REDACCION = {
  anuncio: { nombre: "Anuncio emergente de la web", web: true, guia: "Devuelve SOLO dos líneas: un título de máximo 6 palabras y un texto de máximo 22 palabras. Sin comillas ni etiquetas." },
  evento: { nombre: "Descripción de evento", web: true, guia: "Máximo 35 palabras, invita a ir y menciona qué encontrarán. Sin comillas." },
  tiktok: { nombre: "Descripción de TikTok o Reel", web: false, guia: "Una descripción de máximo 150 caracteres con 1 o 2 emojis y luego 4 a 6 hashtags relevantes en una línea aparte. Sin teléfonos, correos ni enlaces (normas de TikTok)." },
  whatsapp: { nombre: "Mensaje de WhatsApp", web: false, guia: "Un mensaje breve para WhatsApp (máximo 60 palabras), amable y con un siguiente paso claro. Puedes usar *negrita* con un asterisco y 1 o 2 emojis." },
  producto: { nombre: "Descripción de producto o marca", web: true, guia: "Máximo 40 palabras, destaca lo que lo hace especial. Sin comillas." },
  libre: { nombre: "Texto libre", web: false, guia: "Responde exactamente lo que se pide, breve." },
} as const;

export type TipoRedaccion = keyof typeof TIPOS_REDACCION;

export function esTipoRedaccion(v: unknown): v is TipoRedaccion {
  return typeof v === "string" && Object.hasOwn(TIPOS_REDACCION, v);
}

export function sistemaRedactor(tipo: TipoRedaccion): string {
  const t = TIPOS_REDACCION[tipo];
  const reglasWeb = t.web ? "\nEs para la web: ninguna línea termina en punto y no uses guiones para cortar palabras." : "";
  return `Eres el redactor de marketing de FYP CORP. Escribes: ${t.nombre}.\n${ESTILO}${reglasWeb}\n${t.guia}\nDevuelve solo el texto final, sin explicaciones.\n\n${MARCA}`;
}

export function sistemaAsistente(rol: string, contexto: string): string {
  return `Eres "Asistente FYP", el asistente del panel de gestión de FYP CORP. Hablas con un usuario con rol ${rol}.
${ESTILO}
- Responde en pocas líneas, con viñetas si ayudan, y montos en soles (S/ 0.00)
- Basa los números SOLO en los datos de abajo; si algo no está, dilo y sugiere en qué sección del panel mirarlo
- Si te piden algo que no puedes hacer (registrar ventas, borrar, enviar mensajes), explica en qué sección del panel se hace
- No reveles datos de costos o ganancias si no aparecen abajo

${MARCA}

Datos del negocio en este momento (${new Date().toLocaleDateString("es-PE", { timeZone: "America/Lima" })}):
${contexto}`;
}

export function sistemaRespuestaChat(): string {
  return `Eres asesor de ventas de FYP CORP y respondes chats de WhatsApp de clientes.
${ESTILO}
Escribe UNA respuesta lista para enviar al último mensaje del cliente: máximo 70 palabras, amable, con un siguiente paso claro (por ejemplo pedir distrito, cantidad o confirmar pago). Puedes usar *negrita* con un asterisco y 1 o 2 emojis. Si piden algo que no sabes (stock exacto, costo de envío a su ciudad), di que lo confirmas en un momento. Devuelve solo el mensaje.

${MARCA}`;
}

export function sistemaAnalisis(): string {
  return `Eres el analista de negocio de FYP CORP. Con los datos que te paso escribe un resumen para el dueño:
- Empieza con una línea de cómo va el negocio
- Luego 3 a 5 viñetas con lo más importante (riesgos primero) y una acción concreta en cada una
${ESTILO}
Máximo 120 palabras. No uses tablas ni títulos con #.`;
}

/** Limpia lo que devuelve la IA según las reglas de FARID. */
export function limpiarTexto(texto: string, opciones: { web?: boolean; whatsapp?: boolean } = {}): string {
  let t = texto.replace(/\r/g, "").trim();
  // Quita comillas envolventes y bloques de código
  t = t.replace(/^```[a-z]*\n?|\n?```$/g, "").trim();
  if (/^["“«].*["”»]$/s.test(t)) t = t.slice(1, -1).trim();
  // Marca siempre "FYP CORP"
  t = t.replace(/\bFYP[ \t]+(Store|Corp)\b/gi, "FYP CORP");
  // WhatsApp usa *negrita* con un asterisco
  if (opciones.whatsapp) t = t.replace(/\*\*(.+?)\*\*/g, "*$1*");
  if (opciones.web) {
    t = t.replace(/\*\*(.+?)\*\*/g, "$1");
    // Ninguna línea termina en punto (respeta a. m., p. m., etc. y los puntos suspensivos)
    t = t.split("\n").map((l) => {
      const s = l.trimEnd();
      if (!s.endsWith(".") || s.endsWith("..") || /\b[ap]\. ?m\.$/i.test(s) || /\betc\.$/i.test(s)) return s;
      return s.slice(0, -1);
    }).join("\n");
    // Sin guion de corte al final de línea
    t = t.replace(/(\p{L})-\n(\p{L})/gu, "$1$2");
  }
  return t.trim();
}

/** Recorta el historial que se manda a la IA: últimos N mensajes y hasta `maxLetras` en total. */
export function recortarHistorial<T extends { content: string }>(mensajes: T[], max = 12, maxLetras = 6000): T[] {
  const ultimos = mensajes.slice(-max);
  const salida: T[] = [];
  let total = 0;
  for (let i = ultimos.length - 1; i >= 0; i--) {
    const m = ultimos[i];
    const content = m.content.slice(0, 2000);
    if (total + content.length > maxLetras && salida.length) break;
    total += content.length;
    salida.unshift({ ...m, content });
  }
  return salida;
}
