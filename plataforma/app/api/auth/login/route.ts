import { NextResponse, type NextRequest } from "next/server";
import { supabaseConfigurado, supabaseServidor } from "@/lib/supabase/server";
import { demasiadosIntentos, ipDeSolicitud, limitador, REGLAS } from "@/lib/seguridad/limite";

// Login del panel /admin con límite de intentos.
//   POST { email, password } → deja la sesión de Supabase en cookies.
// Máximo 5 intentos fallidos por correo+IP y 20 por IP cada 15 minutos.
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) =>
  NextResponse.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

const MENSAJE_LIMITE = "Demasiados intentos fallidos. Espera unos minutos antes de volver a intentar.";

export async function POST(req: NextRequest) {
  if (!supabaseConfigurado()) return json({ error: "Falta conectar Supabase en el servidor." }, 500);

  const cuerpo = (await req.json().catch(() => ({}))) as { email?: unknown; password?: unknown };
  const email = typeof cuerpo.email === "string" ? cuerpo.email.trim().toLowerCase().slice(0, 254) : "";
  const password = typeof cuerpo.password === "string" ? cuerpo.password.slice(0, 200) : "";
  if (!email || !password) return json({ error: "Escribe tu correo y contraseña." }, 400);

  const ip = ipDeSolicitud(req.headers);
  const claveCorreo = `login:${ip}:${email}`;
  const claveIp = `login:${ip}`;

  // Se revisa antes de llamar a Supabase: si ya está bloqueado, ni se intenta.
  for (const [clave, regla] of [[claveCorreo, REGLAS.loginCorreo], [claveIp, REGLAS.loginIp]] as const) {
    const e = limitador.estado(clave, regla);
    if (!e.permitido) return demasiadosIntentos(e, MENSAJE_LIMITE);
  }

  const sb = await supabaseServidor();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    const a = limitador.intentar(claveCorreo, REGLAS.loginCorreo);
    const b = limitador.intentar(claveIp, REGLAS.loginIp);
    if (!a.permitido || !b.permitido) return demasiadosIntentos(a.permitido ? b : a, MENSAJE_LIMITE);
    // Supabase también tiene su propio límite; se respeta.
    if (error.status === 429) return json({ error: MENSAJE_LIMITE }, 429);
    if (/banned/i.test(error.message)) return json({ error: "Tu cuenta está suspendida. Habla con el administrador de FYP Store." }, 403);
    // Mismo mensaje para correo inexistente o clave mala: no se revela qué cuentas existen.
    return json({ error: "Correo o contraseña incorrectos.", intentos_restantes: Math.min(a.restantes, b.restantes) }, 401);
  }

  limitador.reiniciar(claveCorreo);
  return json({ ok: true });
}
