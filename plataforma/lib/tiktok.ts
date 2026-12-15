// Videos de TikTok: Marketing los prepara y el administrador los aprueba
// antes de programarlos o publicarlos. Se guardan en videos_web con
// ubicacion = 'TIKTOK' y estos datos en la columna jsonb "tiktok".
// Funciones puras: se usan en el panel y en las pruebas.

export const AUDIOS = {
  VOZ_PROPIA: "Voz propia / locución original",
  MUSICA_COMERCIAL: "Biblioteca de Música Comercial de TikTok",
  ORIGINAL: "Música original creada por nosotros",
  SIN_AUDIO: "Sin música (solo sonido ambiente)",
} as const;
export type TipoAudio = keyof typeof AUDIOS;

/** Reglas de FARID para TikTok: se marcan a mano antes de enviar a aprobación. */
export const REGLAS = {
  audio: "El audio es voz propia, música original o de la Biblioteca de Música Comercial (nada con derechos).",
  marca_agua: "Sin marcas de agua de otras apps (CapCut, Instagram, etc.) ni resubidas sin edición propia.",
  contacto: "Sin QR, teléfonos, correos ni enlaces en pantalla.",
  precios: "Sin precios, costos ni cifras de ganancia en el video.",
} as const;
export type Regla = keyof typeof REGLAS;

export type EstadoTikTok = "BORRADOR" | "PROGRAMADO" | "PUBLICADO";

export type DatosTikTok = {
  audio_tipo?: TipoAudio;
  audio_detalle?: string;
  hashtags?: string;
  fecha_propuesta?: string | null; // ISO, la que sugiere Marketing
  checklist?: Partial<Record<Regla, boolean>>;
  estado?: EstadoTikTok;          // solo lo cambia el ADMIN (trigger en Supabase)
  enlace_publicado?: string | null;
  nota_admin?: string | null;      // cambios que pide el ADMIN
};

export const LIMITE_DESCRIPCION = 2200;

/** Avisos automáticos sobre el texto (título, descripción, hashtags). */
export function revisarTexto(texto: string): string[] {
  const t = texto ?? "";
  const avisos: string[] = [];
  if (/\+?\d[\d\s().-]{7,}\d/.test(t)) avisos.push("Parece que hay un número de teléfono.");
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(t)) avisos.push("Parece que hay un correo.");
  if (/https?:\/\/|www\.|\.(com|pe|online|net|org)\b|\blink\b|\benlace\b/i.test(t)) avisos.push("Parece que hay un enlace o se menciona un link (los videos no llevan enlaces; mejor “escríbenos por mensaje”).");
  if (/\bS\/\s?\d|\bsoles?\b|\bprecio|\bcuesta\b|\bganancia/i.test(t)) avisos.push("Parece que se mencionan precios o ganancias (TikTok puede borrar el video).");
  return avisos;
}

/** Normaliza los hashtags: “#a #b” sin repetidos. */
export function limpiarHashtags(texto: string): string {
  const unicos = new Map<string, string>();
  for (const crudo of (texto ?? "").split(/[\s,]+/)) {
    const h = crudo.replace(/^#+/, "").replace(/[^\p{L}\p{N}_]/gu, "");
    if (h && !unicos.has(h.toLowerCase())) unicos.set(h.toLowerCase(), h);
  }
  return [...unicos.values()].map((h) => `#${h}`).join(" ");
}

/** Lo que falta para poder enviar a aprobación. Vacío = listo. */
export function faltantes(v: { titulo: string; descripcion: string | null; thumbnail_url: string | null; video_url: string; tiktok?: DatosTikTok | null }): string[] {
  const d = v.tiktok ?? {};
  const f: string[] = [];
  if (!v.video_url) f.push("el video");
  if (!v.titulo?.trim()) f.push("el título");
  if (!v.descripcion?.trim()) f.push("la descripción");
  if ((v.descripcion ?? "").length > LIMITE_DESCRIPCION) f.push(`una descripción de máximo ${LIMITE_DESCRIPCION} caracteres`);
  if (!v.thumbnail_url) f.push("la portada");
  if (!d.audio_tipo) f.push("el tipo de audio");
  if (d.audio_tipo === "MUSICA_COMERCIAL" && !d.audio_detalle?.trim()) f.push("el nombre de la canción");
  for (const r of Object.keys(REGLAS) as Regla[]) if (!d.checklist?.[r]) f.push(`marcar la regla “${REGLAS[r].split(" (")[0].replace(/\.$/, "")}”`);
  return f;
}

export type Situacion = "CAMBIOS" | "PENDIENTE" | "APROBADO" | "PROGRAMADO" | "PUBLICADO";

/** En qué paso está el video, para la etiqueta y el filtro del panel. */
export function situacion(v: { aprobado?: boolean; tiktok?: DatosTikTok | null }): Situacion {
  const d = v.tiktok ?? {};
  if (d.estado === "PUBLICADO") return "PUBLICADO";
  if (v.aprobado === false) return d.nota_admin ? "CAMBIOS" : "PENDIENTE";
  if (d.estado === "PROGRAMADO") return "PROGRAMADO";
  return "APROBADO";
}

export const SITUACIONES: Record<Situacion, { texto: string; color: string }> = {
  CAMBIOS: { texto: "Cambios pedidos", color: "bg-rose-100 text-rose-800" },
  PENDIENTE: { texto: "Pendiente de aprobación", color: "bg-amber-100 text-amber-800" },
  APROBADO: { texto: "Aprobado · listo para programar", color: "bg-emerald-100 text-emerald-800" },
  PROGRAMADO: { texto: "Programado", color: "bg-sky-100 text-sky-800" },
  PUBLICADO: { texto: "Publicado", color: "bg-slate-200 text-slate-700" },
};

/** Texto para copiar y pegar en TikTok: descripción + hashtags. */
export function textoParaTikTok(descripcion: string | null, hashtags?: string): string {
  return [descripcion?.trim(), limpiarHashtags(hashtags ?? "")].filter(Boolean).join("\n\n");
}
