import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { exigirAdmin } from "@/lib/supabase/sesion";
import { demasiadosIntentos, limitador, REGLAS } from "@/lib/seguridad/limite";

export const dynamic = "force-dynamic";

// POST { email }: envía el correo de restablecimiento de contraseña
// (supabase.auth.resetPasswordForEmail). El enlace abre /restablecer-clave.
export async function POST(req: NextRequest) {
  const a = await exigirAdmin();
  if ("error" in a) return NextResponse.json({ error: a.error }, { status: a.status });
  const { email } = await req.json().catch(() => ({ email: "" }));
  const correo = String(email ?? "").trim().toLowerCase();
  if (!correo) return NextResponse.json({ error: "Falta el correo." }, { status: 400 });
  const limite = limitador.intentar(`recuperar:${a.perfil.id}`, REGLAS.recuperarClave);
  if (!limite.permitido) return demasiadosIntentos(limite, "Enviaste muchos correos de restablecimiento. Espera unos minutos.");

  // Cliente sin sesión y con flujo "implicit": el enlace funciona en el
  // dispositivo del usuario aunque lo haya pedido el administrador.
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false, flowType: "implicit" },
  });
  const origen = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || req.nextUrl.origin;
  const { error } = await sb.auth.resetPasswordForEmail(correo, { redirectTo: `${origen}/restablecer-clave` });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
