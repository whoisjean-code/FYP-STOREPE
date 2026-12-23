import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { exigirAdmin } from "@/lib/supabase/sesion";
import { cargarCobranza } from "@/lib/cobranzaServidor";
import { PLANTILLA_COBRANZA, type EstadoCobranzaAuto } from "@/lib/cobranzaAuto";
import { telefonoPeru } from "@/lib/cobranzas";
import { enviarWhatsApp } from "@/lib/whatsapp/enviar";
import { crearPlantilla, estadoPlantilla } from "@/lib/whatsapp/plantillas";

// Estado de los recordatorios automáticos y su plantilla en Meta (solo ADMIN).
// Las reglas se guardan desde el panel con RLS; aquí no se envía nada a clientes.
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

export async function GET() {
  const a = await exigirAdmin();
  if ("error" in a) return json({ error: a.error }, a.status);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en Vercel." }, 500);
  const sb = supabaseAdmin();
  try {
    const [cobranza, plantilla] = await Promise.all([cargarCobranza(sb), estadoPlantilla(sb, PLANTILLA_COBRANZA)]);
    return json({ ...cobranza, plantilla, cuerpo: PLANTILLA_COBRANZA.cuerpo, cron: Boolean(process.env.CRON_SECRET) } satisfies EstadoCobranzaAuto);
  } catch (e) {
    console.error("[cobranza automática]", e);
    return json({ error: "No se pudo leer la configuración. ¿Ya se aplicó la migración 26?" }, 500);
  }
}

export async function POST(req: NextRequest) {
  const a = await exigirAdmin();
  if ("error" in a) return json({ error: a.error }, a.status);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en Vercel." }, 500);
  const cuerpo = (await req.json().catch(() => ({}))) as { accion?: unknown; telefono?: unknown };
  const sb = supabaseAdmin();

  if (cuerpo.accion === "crear_plantilla") {
    const r = await crearPlantilla(sb, PLANTILLA_COBRANZA);
    return r.ok ? json(r) : json({ error: `Meta no aceptó la plantilla: ${r.motivo}` }, 502);
  }
  if (cuerpo.accion === "prueba") {
    const telefono = telefonoPeru(typeof cuerpo.telefono === "string" ? cuerpo.telefono : "");
    if (!telefono) return json({ error: "Escribe un celular válido." }, 400);
    const r = await enviarWhatsApp(sb, {
      telefono, autor: a.perfil.nombre_completo ?? "Prueba", interno: true,
      plantilla: { nombre: PLANTILLA_COBRANZA.nombre, idioma: PLANTILLA_COBRANZA.idioma, parametros: PLANTILLA_COBRANZA.ejemplos },
    });
    return r.ok ? json({ ok: true }) : json({ error: `No salió la prueba: ${r.motivo}` }, 502);
  }
  return json({ error: "Acción no válida." }, 400);
}
