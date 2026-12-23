import { NextResponse, type NextRequest } from "next/server";
import type { CierreCaja } from "@/lib/cierreCaja";
import { puede } from "@/lib/permisos";
import { enviarResumenCierre, leerConfigResumen } from "@/lib/resumenEventoEnvio";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { obtenerSesion } from "@/lib/supabase/sesion";
import { enviarWhatsApp } from "@/lib/whatsapp/enviar";

// Al cerrar la caja manda el resumen del evento al WhatsApp guardado en Configuración.
// { cierre_id }: envía el de ese cierre. { prueba: true }: mensaje de prueba (solo ADMIN).
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

export async function POST(req: NextRequest) {
  const { sb: sesion, user, perfil } = await obtenerSesion();
  if (!user) return json({ error: "Inicia sesión para continuar." }, 401);
  if (!perfil?.activo || !puede(perfil.rol, "ventas", "crear")) return json({ error: "No tienes permiso para esto." }, 403);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);
  const esAdmin = perfil.rol === "ADMIN";
  const cuerpo = (await req.json().catch(() => ({}))) as { cierre_id?: unknown; prueba?: unknown };

  if (cuerpo.prueba === true) {
    if (!esAdmin) return json({ error: "Solo un administrador puede probar el envío." }, 403);
    const cfg = await leerConfigResumen(supabaseAdmin());
    if (!cfg?.telefono) return json({ error: "Guarda primero tu número." }, 400);
    const r = await enviarWhatsApp(supabaseAdmin(), {
      telefono: cfg.telefono, texto: "Prueba de FYP CORP: aquí te llegará el resumen de cada evento al cerrar la caja", autor: "Asistente FYP", interno: true,
    });
    return r.ok ? json({ estado: "ENVIADO" }) : json({ estado: "FALLIDO", motivo: r.motivo, codigo: r.codigo });
  }

  const id = typeof cuerpo.cierre_id === "string" ? cuerpo.cierre_id : "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Falta el cierre de caja." }, 400);
  // Con la sesión, no con service_role: la base decide si esta persona puede ver ese cierre
  const { data: cierre } = await sesion.from("cierres_caja").select("*").eq("id", id).maybeSingle();
  if (!cierre) return json({ error: "Cierre de caja no encontrado." }, 404);

  const r = await enviarResumenCierre(supabaseAdmin(), cierre as CierreCaja);
  return json(esAdmin ? r : { ok: true });
}
