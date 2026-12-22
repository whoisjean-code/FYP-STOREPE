import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { mismoOrigen, pareceBot, texto, validarRegistro } from "@/lib/registroNegocio";
import { turnstileValido } from "@/lib/seguridad/turnstile";
import { demasiadosIntentos, ipDeSolicitud, limitador, REGLAS } from "@/lib/seguridad/limite";

// Formulario "Para negocios" de la web pública (index.html → #b2bForm).
// Guarda la solicitud en el CRM (crm_clientes, estado "Prospecto") para que no se pierda
// aunque la persona no llegue a enviar el mensaje de WhatsApp. La campana del panel avisa
// sola gracias al trigger trg_global_notif_crm_clientes.
//   POST /api/registro-negocio  { negocio, rubro, ruc?, departamento, provincia, distrito, contacto, whatsapp, interes, acepta, sitio?, ms?, turnstile? }
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) =>
  NextResponse.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  if (!mismoOrigen(req.headers)) return json({ error: "Origen no permitido" }, 403);
  const ip = ipDeSolicitud(req.headers);
  const lim = limitador.intentar(`registro:${ip}`, REGLAS.registroNegocio);
  if (!lim.permitido) return demasiadosIntentos(lim);

  let cuerpo: Record<string, unknown>;
  try {
    cuerpo = await req.json();
  } catch {
    return json({ error: "Solicitud no válida" }, 400);
  }
  if (!cuerpo || typeof cuerpo !== "object") return json({ error: "Solicitud no válida" }, 400);
  // Campo trampa lleno o envío instantáneo: se responde "ok" para no dar pistas al bot.
  if (pareceBot(cuerpo)) return json({ ok: true });

  const r = validarRegistro(cuerpo);
  if (typeof r === "string") return json({ error: r }, 400);
  if (!(await turnstileValido(texto(cuerpo.turnstile, 3000), ip))) return json({ error: "Verificación antispam no válida" }, 403);
  if (!supabaseAdminConfigurado()) return json({ error: "CRM no configurado" }, 503);

  const fecha = new Date().toLocaleString("es-PE", { timeZone: "America/Lima", dateStyle: "short", timeStyle: "short" });
  const nota = [
    `Registro web ${fecha}`,
    "Aceptó la Política de Privacidad",
    `Alianza: ${r.interes || "Punto de venta"}`,
    r.ruc ? `RUC: ${r.ruc}` : "",
    `Ubicación: ${r.distrito}, ${r.provincia}, ${r.departamento}`,
  ].filter(Boolean).join(" · ");

  const sb = supabaseAdmin();
  const { data: existe, error: errBusca } = await sb.from("crm_clientes")
    .select("id,notas").ilike("nombre_negocio", r.negocio).limit(1).maybeSingle();
  if (errBusca) return json({ error: "No se pudo guardar" }, 500);

  if (existe) {
    // Ya estaba en el CRM: no tocamos su estado ni sus datos, solo sumamos la nota.
    const notas = [existe.notas, nota].filter(Boolean).join("\n").slice(-4000);
    const { error } = await sb.from("crm_clientes").update({ notas }).eq("id", existe.id);
    if (error) return json({ error: "No se pudo guardar" }, 500);
    return json({ ok: true, nuevo: false });
  }

  const { error } = await sb.from("crm_clientes").insert({
    nombre_negocio: r.negocio,
    contacto_nombre: r.contacto || null,
    rubro: r.rubro,
    distrito: `${r.distrito} (${r.provincia}, ${r.departamento})`.slice(0, 200),
    whatsapp: `51${r.whatsapp}`,
    estado: "Prospecto",
    proximo_seguimiento: new Date(Date.now() - 5 * 3600_000).toISOString().slice(0, 10),
    notas: nota,
  });
  if (error) return json({ error: "No se pudo guardar" }, 500);
  return json({ ok: true, nuevo: true });
}
