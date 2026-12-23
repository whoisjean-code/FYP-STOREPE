import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { demasiadosIntentos, ipDeSolicitud, limitador, REGLAS } from "@/lib/seguridad/limite";
import { eventoDeMensaje, extraerMensajes, mismoTelefono, type MensajeKapso } from "@/lib/kapso";
import { esResumenEvento } from "@/lib/resumenEvento";

// Webhook de Kapso: recibe los mensajes de WhatsApp y los guarda en la bandeja del panel.
// URL para Kapso: https://www.fypstore.online/api/webhooks/kapso?secret=KAPSO_WEBHOOK_SECRET
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

function secretoValido(req: NextRequest): boolean {
  const esperado = process.env.KAPSO_WEBHOOK_SECRET;
  if (!esperado) return false;
  const recibido = req.nextUrl.searchParams.get("secret") ?? req.headers.get("x-kapso-secret") ?? "";
  const a = Buffer.from(recibido);
  const b = Buffer.from(esperado);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function buscarClienteCrm(sb: SupabaseClient, telefono: string): Promise<string | null> {
  const { data } = await sb.from("crm_clientes").select("id,whatsapp").not("whatsapp", "is", null);
  return data?.find((c) => mismoTelefono(c.whatsapp, telefono))?.id ?? null;
}

async function guardar(sb: SupabaseClient, m: MensajeKapso) {
  const { data: previa, error: e1 } = await sb.from("kapso_conversaciones")
    .select("id,no_leidos,crm_cliente_id,nombre_contacto").eq("telefono", m.telefono).maybeSingle();
  if (e1) throw new Error(e1.message);

  let conv = previa;
  if (!conv) {
    const { data, error } = await sb.from("kapso_conversaciones").upsert({
      telefono: m.telefono, nombre_contacto: m.nombreContacto, kapso_conversation_id: m.kapsoConversationId,
      phone_number_id: m.phoneNumberId, crm_cliente_id: await buscarClienteCrm(sb, m.telefono),
    }, { onConflict: "telefono" }).select("id,no_leidos,crm_cliente_id,nombre_contacto").single();
    if (error) throw new Error(error.message);
    conv = data;
  }

  const ins = await sb.from("kapso_mensajes").upsert({
    conversacion_id: conv.id, external_message_id: m.kapsoMessageId, direccion: m.direccion,
    origen: m.direccion === "ENTRANTE" ? "CLIENTE" : "BOT_KAPSO", contenido: m.contenido, created_at: m.fecha,
  }, { onConflict: "external_message_id", ignoreDuplicates: true }).select("id");
  if (ins.error) throw new Error(ins.error.message);
  if (!ins.data?.length) return; // reintento de Kapso: el mensaje ya estaba guardado

  const cambios: Record<string, unknown> = { ultimo_mensaje: m.contenido, ultimo_mensaje_at: m.fecha };
  if (m.direccion === "ENTRANTE") cambios.no_leidos = (conv.no_leidos ?? 0) + 1;
  if (m.nombreContacto && !conv.nombre_contacto) cambios.nombre_contacto = m.nombreContacto;
  if (m.phoneNumberId) cambios.phone_number_id = m.phoneNumberId;
  if (m.kapsoConversationId) cambios.kapso_conversation_id = m.kapsoConversationId;
  if (!conv.crm_cliente_id) {
    const crm = await buscarClienteCrm(sb, m.telefono);
    if (crm) cambios.crm_cliente_id = crm;
  }
  const { error } = await sb.from("kapso_conversaciones").update(cambios).eq("id", conv.id);
  if (error) throw new Error(error.message);
}

export async function POST(req: NextRequest) {
  // Límite por IP: pocos intentos con secreto incorrecto y un tope amplio para el tráfico normal.
  const ip = ipDeSolicitud(req.headers);
  const malos = limitador.estado(`webhook-malo:${ip}`, REGLAS.credencialMala);
  if (!malos.permitido) return demasiadosIntentos(malos);
  if (!secretoValido(req)) {
    limitador.intentar(`webhook-malo:${ip}`, REGLAS.credencialMala);
    return json({ error: "No autorizado" }, 401);
  }
  const trafico = limitador.intentar(`webhook:${ip}`, REGLAS.webhook);
  if (!trafico.permitido) return demasiadosIntentos(trafico);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);

  const evento = req.headers.get("x-webhook-event");
  if (!eventoDeMensaje(evento)) return json({ ok: true, ignorado: evento });

  let cuerpo: unknown;
  try { cuerpo = await req.json(); } catch { return json({ error: "JSON inválido" }, 400); }

  // El resumen de eventos lleva la ganancia: no se guarda en Chats, que también leen los vendedores
  const mensajes = extraerMensajes(cuerpo, evento).filter((m) => m.direccion === "ENTRANTE" || !esResumenEvento(m.contenido));
  const sb = supabaseAdmin();
  try {
    for (const m of mensajes) await guardar(sb, m);
  } catch (e) {
    console.error("[kapso webhook]", e);
    return json({ error: "No se pudo guardar el mensaje" }, 500);
  }
  return json({ ok: true, guardados: mensajes.length });
}
