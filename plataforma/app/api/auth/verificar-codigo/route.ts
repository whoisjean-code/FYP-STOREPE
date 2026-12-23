import { NextResponse, type NextRequest } from "next/server";
import { supabaseConfigurado, supabaseServidor } from "@/lib/supabase/server";
import { demasiadosIntentos, ipDeSolicitud, limitador, REGLAS } from "@/lib/seguridad/limite";
import { codigoCompleto, correoValido, limpiarCodigo, limpiarCorreo } from "@/lib/recuperarClave";

// POST { email, codigo }: comprueba el código del correo y deja la sesión en cookies,
// con la que la pantalla de ingreso guarda la contraseña nueva.
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) =>
  NextResponse.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

const MENSAJE_LIMITE = "Demasiados códigos equivocados. Espera unos minutos.";

export async function POST(req: NextRequest) {
  if (!supabaseConfigurado()) return json({ error: "Falta conectar Supabase en el servidor." }, 500);

  const cuerpo = (await req.json().catch(() => null)) as { email?: unknown; codigo?: unknown } | null;
  const email = limpiarCorreo(cuerpo?.email);
  const codigo = limpiarCodigo(cuerpo?.codigo);
  if (!correoValido(email)) return json({ error: "Escribe un correo válido." }, 400);
  if (!codigoCompleto(codigo)) return json({ error: "Escribe el código completo." }, 400);

  const ip = ipDeSolicitud(req.headers);
  const limites = [
    [`codigo-malo:${ip}:${email}`, REGLAS.codigoMalo],
    [`codigo-malo-ip:${ip}`, REGLAS.codigoMaloIp],
    [`codigo-malo-correo:${email}`, REGLAS.codigoMaloCorreo],
  ] as const;
  // El intento se cuenta antes de llamar a Supabase: así no se saltan el límite con pedidos simultáneos.
  const bloqueado = limites.map(([clave, regla]) => limitador.intentar(clave, regla)).find((r) => !r.permitido);
  if (bloqueado) return demasiadosIntentos(bloqueado, MENSAJE_LIMITE);

  const sb = await supabaseServidor();
  const { error } = await sb.auth.verifyOtp({ email, token: codigo, type: "recovery" });
  if (error) {
    if (error.status === 429) return json({ error: MENSAJE_LIMITE }, 429);
    if (/banned/i.test(`${error.code} ${error.message}`)) {
      return json({ error: "Tu cuenta está suspendida. Habla con el administrador de FYP CORP." }, 403);
    }
    if (!error.status || error.status >= 500) return json({ error: "No se pudo revisar el código. Inténtalo de nuevo." }, 502);
    return json({ error: "El código no es correcto o ya venció." }, 401);
  }

  limitador.reiniciar(limites[0][0]);
  limitador.reiniciar(limites[2][0]);
  return json({ ok: true });
}
