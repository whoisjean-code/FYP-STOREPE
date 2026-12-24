// Envío de WhatsApp desde el servidor por la API de Kapso (cron y avisos automáticos).
// SOLO en el servidor: usa KAPSO_API_KEY. `sb` debe ser supabaseAdmin().
//
// WhatsApp solo acepta texto libre si el cliente escribió en las últimas 24 h; fuera de
// esa ventana exige una plantilla aprobada por Meta.
import type { SupabaseClient } from "@supabase/supabase-js";
import { telefonoWhatsApp } from "../kapso.ts";
import { VENTANA_MS } from "../retomarChat.ts";

export type PlantillaWhatsApp = { nombre: string; idioma: string; parametros: Record<string, string> };
export type EnvioWhatsApp = {
  telefono: string;
  /** Se usa si la ventana de 24 h está abierta */
  texto?: string;
  /** Se usa si la ventana está cerrada o no hay texto. Parámetros con nombre (NAMED) */
  plantilla?: PlantillaWhatsApp;
  /** Cómo se guarda la plantilla en Chats si no hay `texto` */
  contenido?: string;
  /** Quién envía, como se verá en Chats */
  autor: string;
  /** true: no se guarda en Chats (los vendedores leen esa bandeja) */
  interno?: boolean;
};
export type ResultadoEnvio =
  | { ok: true; via: "TEXTO" | "PLANTILLA"; mensajeId: string | null } // aceptado por WhatsApp, no necesariamente entregado
  | { ok: false; codigo: "CONFIG" | "TELEFONO" | "SIN_VENTANA" | "RECHAZADO" | "RED"; motivo: string };

export const urlKapso = () => (process.env.KAPSO_API_URL || "https://api.kapso.ai").replace(/\/+$/, "");

/** Llama a Kapso. No lanza: un corte de red también vuelve como { ok: false }. */
export async function llamarKapso<T>(ruta: string, cuerpo?: unknown): Promise<{ ok: true; datos: T } | { ok: false; red: boolean; motivo: string }> {
  try {
    const r = await fetch(`${urlKapso()}${ruta}`, {
      method: cuerpo === undefined ? "GET" : "POST",
      // Solo X-API-Key: Kapso toma "Authorization: Bearer" como token de Meta
      headers: { "Content-Type": "application/json", "X-API-Key": process.env.KAPSO_API_KEY ?? "" },
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const datos = (await r.json().catch(() => ({}))) as { error?: { message?: string; error_user_msg?: string } | string };
    if (r.ok) return { ok: true, datos: datos as T };
    const e = datos.error;
    return { ok: false, red: false, motivo: (typeof e === "string" ? e : e?.error_user_msg ?? e?.message) || `error ${r.status}` };
  } catch {
    return { ok: false, red: true, motivo: "Kapso no respondió" };
  }
}

/** Número de WhatsApp Business de FYP CORP: el configurado o el del chat más reciente. */
export async function numeroEmisor(sb: SupabaseClient): Promise<string | null> {
  if (process.env.KAPSO_PHONE_NUMBER_ID) return process.env.KAPSO_PHONE_NUMBER_ID;
  const { data } = await sb.from("kapso_conversaciones").select("phone_number_id")
    .not("phone_number_id", "is", null).order("ultimo_mensaje_at", { ascending: false }).limit(1).maybeSingle();
  return data?.phone_number_id ?? null;
}

/** Meta rechaza parámetros vacíos, con saltos de línea o con más de 4 espacios seguidos. */
export const limpiarParametro = (v: string) => v.replace(/\s+/g, " ").trim() || "-";

export async function enviarWhatsApp(sb: SupabaseClient, envio: EnvioWhatsApp): Promise<ResultadoEnvio> {
  try {
    if (!process.env.KAPSO_API_KEY) return { ok: false, codigo: "CONFIG", motivo: "Falta KAPSO_API_KEY en Vercel" };
    const telefono = telefonoWhatsApp(envio.telefono);
    if (!/^\d{10,15}$/.test(telefono)) return { ok: false, codigo: "TELEFONO", motivo: "El número de WhatsApp no es válido" };

    const { data: conv } = await sb.from("kapso_conversaciones").select("id,phone_number_id").eq("telefono", telefono).maybeSingle();
    const emisor: string | null = conv?.phone_number_id ?? await numeroEmisor(sb);
    if (!emisor) return { ok: false, codigo: "CONFIG", motivo: "No hay un número de WhatsApp Business conectado" };

    let abierta = false;
    if (envio.texto && conv) {
      const { data } = await sb.from("kapso_mensajes").select("id").eq("conversacion_id", conv.id).eq("direccion", "ENTRANTE")
        .gte("created_at", new Date(Date.now() - VENTANA_MS).toISOString()).limit(1);
      abierta = Boolean(data?.length);
    }
    const via = envio.texto && abierta ? "TEXTO" : "PLANTILLA";
    if (via === "PLANTILLA" && !envio.plantilla) {
      return { ok: false, codigo: "SIN_VENTANA", motivo: "Pasaron más de 24 h desde su último mensaje y WhatsApp exige una plantilla aprobada" };
    }

    const p = envio.plantilla;
    const parametros = Object.entries(p?.parametros ?? {}).map(([nombre, valor]) => ({ type: "text", parameter_name: nombre, text: limpiarParametro(valor) }));
    const r = await llamarKapso<{ messages?: { id?: string }[] }>(`/meta/whatsapp/v24.0/${encodeURIComponent(emisor)}/messages`, {
      messaging_product: "whatsapp", recipient_type: "individual", to: telefono,
      ...(via === "TEXTO"
        ? { type: "text", text: { body: envio.texto } }
        : { type: "template", template: { name: p!.nombre, language: { code: p!.idioma }, ...(parametros.length ? { components: [{ type: "body", parameters: parametros }] } : {}) } }),
    });
    if (!r.ok) return { ok: false, codigo: r.red ? "RED" : "RECHAZADO", motivo: r.motivo };

    const mensajeId = r.datos.messages?.[0]?.id ?? null;
    if (!envio.interno) {
      // Ya salió: si no se puede guardar en Chats, el envío sigue siendo válido
      try {
        await guardarEnChats(sb, { telefono, emisor, mensajeId, autor: envio.autor, contenido: envio.texto ?? envio.contenido ?? `Plantilla ${p!.nombre}: ${Object.values(p!.parametros).join(" · ")}` });
      } catch (e) { console.error("[whatsapp] enviado, pero no se guardó en Chats", e); }
    }
    return { ok: true, via, mensajeId };
  } catch (e) {
    console.error("[whatsapp]", e);
    return { ok: false, codigo: "RED", motivo: "No se pudo completar el envío" };
  }
}

async function guardarEnChats(sb: SupabaseClient, m: { telefono: string; emisor: string; mensajeId: string | null; autor: string; contenido: string }) {
  const ahora = new Date().toISOString();
  const { data: conv, error } = await sb.from("kapso_conversaciones")
    .upsert({ telefono: m.telefono, phone_number_id: m.emisor, ultimo_mensaje: m.contenido, ultimo_mensaje_at: ahora }, { onConflict: "telefono" })
    .select("id").single();
  if (error) throw new Error(error.message);
  // upsert: el webhook puede haber guardado antes este mismo mensaje como si fuera del bot
  const { error: e2 } = await sb.from("kapso_mensajes").upsert({
    conversacion_id: conv.id, external_message_id: m.mensajeId, direccion: "SALIENTE", origen: "ASESOR_ERP",
    contenido: m.contenido, enviado_por: m.autor, created_at: ahora,
  }, { onConflict: "external_message_id" });
  if (e2) throw new Error(e2.message);
}
