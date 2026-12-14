import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { obtenerSesion } from "@/lib/supabase/sesion";
import { telefonoWhatsApp } from "@/lib/kapso";
import { puede } from "@/lib/permisos";

// Envía una respuesta de WhatsApp por Kapso desde la bandeja del panel (solo ADMIN y VENDEDOR).
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

export async function POST(req: NextRequest) {
  const { user, perfil } = await obtenerSesion();
  if (!user) return json({ error: "Inicia sesión para continuar." }, 401);
  if (!perfil?.activo || !puede(perfil.rol, "chats", "crear")) {
    return json({ error: "Solo administradores y vendedores pueden responder chats." }, 403);
  }
  const apiKey = process.env.KAPSO_API_KEY;
  if (!apiKey || !supabaseAdminConfigurado()) {
    return json({ error: "Faltan KAPSO_API_KEY o SUPABASE_SERVICE_ROLE_KEY en Vercel." }, 500);
  }

  const cuerpo = (await req.json().catch(() => ({}))) as { conversacion_id?: unknown; texto?: unknown };
  const texto = typeof cuerpo.texto === "string" ? cuerpo.texto.trim() : "";
  const convId = typeof cuerpo.conversacion_id === "string" ? cuerpo.conversacion_id : "";
  if (!texto || !/^[0-9a-f-]{36}$/i.test(convId)) return json({ error: "Escribe un mensaje." }, 400);
  if (texto.length > 4096) return json({ error: "El mensaje es muy largo (máximo 4096 caracteres)." }, 400);

  const sb = supabaseAdmin();
  const { data: conv } = await sb.from("kapso_conversaciones").select("id,telefono,phone_number_id").eq("id", convId).maybeSingle();
  if (!conv) return json({ error: "Conversación no encontrada." }, 404);
  const phoneNumberId = conv.phone_number_id ?? process.env.KAPSO_PHONE_NUMBER_ID;
  if (!phoneNumberId) return json({ error: "Este chat no tiene número de WhatsApp Business asociado todavía." }, 400);

  const base = (process.env.KAPSO_API_URL || "https://api.kapso.ai").replace(/\/+$/, "");
  const r = await fetch(`${base}/meta/whatsapp/v24.0/${encodeURIComponent(phoneNumberId)}/messages`, {
    method: "POST",
    // Solo X-API-Key: Kapso toma "Authorization: Bearer" como token de Meta y responde "Invalid credentials".
    headers: { "Content-Type": "application/json", "X-API-Key": apiKey },
    body: JSON.stringify({
      messaging_product: "whatsapp", recipient_type: "individual",
      to: telefonoWhatsApp(conv.telefono), type: "text", text: { body: texto },
    }),
  });
  const resp = (await r.json().catch(() => ({}))) as { messages?: { id?: string }[]; error?: { message?: string } | string };
  if (!r.ok) {
    const detalle = typeof resp.error === "string" ? resp.error : resp.error?.message;
    return json({ error: `Kapso rechazó el envío${detalle ? `: ${detalle}` : ""}. Si pasaron más de 24 h desde el último mensaje del cliente, WhatsApp solo permite plantillas.` }, 502);
  }

  const ahora = new Date().toISOString();
  const { data: mensaje, error } = await sb.from("kapso_mensajes").insert({
    conversacion_id: conv.id, external_message_id: resp.messages?.[0]?.id ?? null, direccion: "SALIENTE", origen: "ASESOR_ERP",
    contenido: texto, enviado_por: perfil.nombre_completo, created_at: ahora,
  }).select("*").single();
  if (error) return json({ error: `Enviado, pero no se pudo guardar: ${error.message}` }, 500);
  await sb.from("kapso_conversaciones").update({ ultimo_mensaje: texto, ultimo_mensaje_at: ahora, no_leidos: 0 }).eq("id", conv.id);

  return json({ ok: true, mensaje });
}
