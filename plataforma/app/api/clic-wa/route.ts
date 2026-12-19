import { type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { limpiarClic } from "@/lib/clicsWa";
import { ipDeSolicitud, limitador, REGLAS } from "@/lib/seguridad/limite";

// Clic en un botón de WhatsApp de la web pública (app.js lo manda con sendBeacon).
//   POST /api/clic-wa  { pagina: "inicio" | "popping-jacky", seccion, tipo }
// Siempre responde 204: la web no espera respuesta y un error no debe molestar al visitante.
export const dynamic = "force-dynamic";

const vacio = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  const ip = ipDeSolicitud(req.headers);
  if (!limitador.intentar(`clicwa:${ip}`, REGLAS.clicWa).permitido) return vacio();

  let cuerpo: unknown;
  try {
    cuerpo = JSON.parse(await req.text());
  } catch {
    return vacio();
  }
  const clic = limpiarClic(cuerpo);
  if (!clic || !supabaseAdminConfigurado()) return vacio();

  try {
    await supabaseAdmin().from("web_clics_wa").insert(clic);
  } catch {
    // Sin tabla (migración 18 pendiente) o Supabase caído: se ignora.
  }
  return vacio();
}
