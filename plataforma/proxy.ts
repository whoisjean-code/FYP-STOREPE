import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { normalizarRol, puedeVerRuta, RUTA_INICIAL } from "@/lib/permisos";

// Next.js 16 usa "proxy.ts" (antes middleware.ts). Corre en cada ruta /admin/*:
//  1. renueva la sesión de Supabase,
//  2. exige sesión (menos en /admin/login),
//  3. lee rol y estado en public.perfiles_usuarios,
//  4. cierra la sesión si la cuenta está suspendida o no tiene perfil,
//  5. redirige a la ruta inicial del rol si entra a un módulo no permitido.
export async function proxy(request: NextRequest) {
  let respuesta = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return respuesta;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (lista) => {
        lista.forEach(({ name, value }) => request.cookies.set(name, value));
        respuesta = NextResponse.next({ request });
        lista.forEach(({ name, value, options }) => respuesta.cookies.set(name, value, options));
      },
    },
  });

  const ruta = request.nextUrl.pathname;
  const enLogin = ruta.startsWith("/admin/login");
  const ir = (destino: string, error?: string) => {
    const u = request.nextUrl.clone();
    u.pathname = destino;
    u.search = error ? `?error=${error}` : "";
    const r = NextResponse.redirect(u);
    respuesta.cookies.getAll().forEach((c) => r.cookies.set(c));
    return r;
  };

  const { data } = await supabase.auth.getUser();
  if (!data.user) return enLogin ? respuesta : ir("/admin/login");

  const { data: perfil } = await supabase.from("perfiles_usuarios")
    .select("rol,activo").eq("id", data.user.id).maybeSingle();

  const rol = normalizarRol(perfil?.rol);
  if (!perfil || !rol || perfil.activo === false) {
    // Cuenta suspendida o sin rol asignado: se cierra la sesión.
    await supabase.auth.signOut();
    const motivo = perfil?.activo === false ? "cuenta_suspendida" : "sin_permisos";
    return enLogin && request.nextUrl.searchParams.get("error") === motivo ? respuesta : ir("/admin/login", motivo);
  }

  const inicio = RUTA_INICIAL[rol];
  if (enLogin) return ir(inicio);
  if (!puedeVerRuta(rol, ruta)) return ir(inicio);
  return respuesta;
}

export const config = { matcher: ["/admin/:path*"] };
