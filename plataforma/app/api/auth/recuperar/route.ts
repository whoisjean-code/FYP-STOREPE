import { after, NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseConfigurado } from "@/lib/supabase/server";
import { demasiadosIntentos, ipDeSolicitud, limitador, REGLAS } from "@/lib/seguridad/limite";
import { correoValido, limpiarCorreo } from "@/lib/recuperarClave";

// "¿Olvidaste tu contraseña?" del login: POST { email } → Supabase manda el código al correo.
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) =>
  NextResponse.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  if (!supabaseConfigurado()) return json({ error: "Falta conectar Supabase en el servidor." }, 500);

  const cuerpo = (await req.json().catch(() => null)) as { email?: unknown } | null;
  const email = limpiarCorreo(cuerpo?.email);
  if (!correoValido(email)) return json({ error: "Escribe un correo válido." }, 400);

  const ip = ipDeSolicitud(req.headers);
  const porCorreo = limitador.intentar(`codigo:${ip}:${email}`, REGLAS.pedirCodigoCorreo);
  const porIp = limitador.intentar(`codigo:${ip}`, REGLAS.pedirCodigoIp);
  if (!porCorreo.permitido || !porIp.permitido) {
    return demasiadosIntentos(porCorreo.permitido ? porIp : porCorreo, "Pediste muchos códigos. Espera unos minutos.");
  }

  const origen = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || req.nextUrl.origin;
  // Se responde antes de enviar: ni el mensaje ni la demora revelan qué correos tienen cuenta.
  after(async () => {
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false, flowType: "implicit" },
    });
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origen}/restablecer-clave` });
    // Sin el correo de la persona en los registros.
    if (error) console.error("[recuperar-clave] No se envió el código:", error.status, error.code);
  });
  return json({ ok: true });
}
