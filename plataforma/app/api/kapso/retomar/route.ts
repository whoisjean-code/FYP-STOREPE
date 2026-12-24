import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { obtenerSesion } from "@/lib/supabase/sesion";
import { puede, type PerfilUsuario } from "@/lib/permisos";
import { motivoClaro, PLANTILLA_RETOMAR, yaRetomado } from "@/lib/retomarChat";
import { enviarWhatsApp } from "@/lib/whatsapp/enviar";
import { crearPlantilla, estadoPlantilla } from "@/lib/whatsapp/plantillas";

// Retoma un chat cuando pasaron 24 h: envía la plantilla aprobada por Meta (ADMIN y VENDEDOR).
// GET: estado de la plantilla. POST { conversacion_id }: la envía. POST { accion: "crear_plantilla" }: la manda a revisión (solo ADMIN).
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

async function autorizar(): Promise<{ perfil: PerfilUsuario } | { fallo: NextResponse }> {
  const { user, perfil } = await obtenerSesion();
  if (!user) return { fallo: json({ error: "Inicia sesión para continuar." }, 401) };
  if (!perfil?.activo || !puede(perfil.rol, "chats", "crear")) {
    return { fallo: json({ error: "Solo administradores y vendedores pueden responder chats." }, 403) };
  }
  if (!supabaseAdminConfigurado()) return { fallo: json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en Vercel." }, 500) };
  return { perfil };
}

export async function GET() {
  const a = await autorizar();
  if ("fallo" in a) return a.fallo;
  return json(await estadoPlantilla(supabaseAdmin(), PLANTILLA_RETOMAR));
}

export async function POST(req: NextRequest) {
  const a = await autorizar();
  if ("fallo" in a) return a.fallo;
  const cuerpo = (await req.json().catch(() => ({}))) as { accion?: unknown; conversacion_id?: unknown };
  const sb = supabaseAdmin();

  if (cuerpo.accion === "crear_plantilla") {
    if (a.perfil.rol !== "ADMIN") return json({ error: "Solo un administrador puede enviar el mensaje a Meta." }, 403);
    const r = await crearPlantilla(sb, PLANTILLA_RETOMAR);
    return r.ok ? json(r) : json({ error: `Meta no aceptó el mensaje: ${r.motivo}` }, 502);
  }

  const convId = typeof cuerpo.conversacion_id === "string" ? cuerpo.conversacion_id : "";
  if (!/^[0-9a-f-]{36}$/i.test(convId)) return json({ error: "Conversación no válida." }, 400);
  const { data: conv } = await sb.from("kapso_conversaciones").select("id,telefono").eq("id", convId).maybeSingle();
  if (!conv) return json({ error: "Conversación no encontrada." }, 404);

  // Cada envío se cobra: no se repite si otro asesor ya lo mandó hoy
  const { data: previos, error } = await sb.from("kapso_mensajes").select("direccion,contenido,created_at")
    .eq("conversacion_id", conv.id).eq("contenido", PLANTILLA_RETOMAR.cuerpo).order("created_at", { ascending: false }).limit(1);
  if (error) return json({ error: "No se pudo revisar el chat. Inténtalo otra vez." }, 500);
  if (yaRetomado(previos ?? [], Date.now())) return json({ error: "Ya se le escribió en las últimas 24 horas. Espera su respuesta." }, 409);

  const r = await enviarWhatsApp(sb, {
    telefono: conv.telefono, autor: a.perfil.nombre_completo ?? "Equipo FYP CORP", contenido: PLANTILLA_RETOMAR.cuerpo,
    plantilla: { nombre: PLANTILLA_RETOMAR.nombre, idioma: PLANTILLA_RETOMAR.idioma, parametros: {} },
  });
  if (!r.ok) return json({ error: r.codigo === "RECHAZADO" ? motivoClaro(r.motivo) : r.motivo }, 502);

  const { data: mensaje } = r.mensajeId
    ? await sb.from("kapso_mensajes").select("*").eq("external_message_id", r.mensajeId).maybeSingle() : { data: null };
  return json({ ok: true, mensaje });
}
