import { NextResponse, type NextRequest } from "next/server";
import type { CierreCaja } from "@/lib/cierreCaja";
import { puede } from "@/lib/permisos";
import { motivoClaro, PLANTILLA_RESUMEN } from "@/lib/resumenEvento";
import { enviarResumenCierre, leerConfigResumen } from "@/lib/resumenEventoEnvio";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { exigirAdmin, obtenerSesion } from "@/lib/supabase/sesion";
import { enviarWhatsApp } from "@/lib/whatsapp/enviar";
import { crearPlantilla, estadoPlantilla } from "@/lib/whatsapp/plantillas";

// Al cerrar la caja manda el resumen del evento al WhatsApp guardado en Configuración.
// POST { cierre_id }: envía el de ese cierre. POST { accion } y GET: plantilla de Meta y prueba (solo ADMIN).
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

export async function GET() {
  const a = await exigirAdmin();
  if ("error" in a) return json({ error: a.error }, a.status);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);
  return json(await estadoPlantilla(supabaseAdmin(), PLANTILLA_RESUMEN));
}

export async function POST(req: NextRequest) {
  const { sb: sesion, user, perfil } = await obtenerSesion();
  if (!user) return json({ error: "Inicia sesión para continuar." }, 401);
  if (!perfil?.activo || !puede(perfil.rol, "ventas", "crear")) return json({ error: "No tienes permiso para esto." }, 403);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);
  const esAdmin = perfil.rol === "ADMIN";
  const cuerpo = (await req.json().catch(() => ({}))) as { cierre_id?: unknown; accion?: unknown };

  if (cuerpo.accion !== undefined) {
    if (!esAdmin) return json({ error: "Solo un administrador puede configurar el resumen." }, 403);
    const sb = supabaseAdmin();
    if (cuerpo.accion === "crear_plantilla") {
      const r = await crearPlantilla(sb, PLANTILLA_RESUMEN);
      return r.ok ? json(r) : json({ error: `Meta no aceptó la plantilla: ${r.motivo}` }, 502);
    }
    if (cuerpo.accion !== "prueba") return json({ error: "Acción no válida." }, 400);
    const cfg = await leerConfigResumen(sb);
    if (!cfg?.telefono) return json({ error: "Guarda primero tu número." }, 400);
    const r = await enviarWhatsApp(sb, {
      telefono: cfg.telefono, texto: "Prueba de FYP CORP: aquí te llegará el resumen de cada evento al cerrar la caja", autor: "Asistente FYP", interno: true,
      plantilla: { nombre: PLANTILLA_RESUMEN.nombre, idioma: PLANTILLA_RESUMEN.idioma, parametros: PLANTILLA_RESUMEN.ejemplos },
    });
    if (r.ok) return json({ ok: true });
    // Solo si Meta la rechaza importa en qué quedó la plantilla
    const estado = r.codigo === "RECHAZADO" ? (await estadoPlantilla(sb, PLANTILLA_RESUMEN)).estado : undefined;
    return json({ error: motivoClaro(r.motivo, estado) }, 502);
  }

  const id = typeof cuerpo.cierre_id === "string" ? cuerpo.cierre_id : "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Falta el cierre de caja." }, 400);
  // Con la sesión, no con service_role: la base decide si esta persona puede ver ese cierre
  const { data: cierre } = await sesion.from("cierres_caja").select("*").eq("id", id).maybeSingle();
  if (!cierre) return json({ error: "Cierre de caja no encontrado." }, 404);

  const r = await enviarResumenCierre(supabaseAdmin(), cierre as CierreCaja);
  return json(esAdmin ? r : { ok: true });
}
