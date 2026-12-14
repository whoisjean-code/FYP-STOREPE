import { normalizarRol, type LoteAsignado, type PerfilUsuario } from "@/lib/permisos";
import { supabaseServidor } from "./server";

/** Usuario conectado + su perfil (rol, activo) + lotes asignados si es INVERSOR. */
export async function obtenerSesion() {
  const sb = await supabaseServidor();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { sb, user: null, perfil: null, lotes: [] as LoteAsignado[] };
  const { data } = await sb.from("perfiles_usuarios")
    .select("id,email,nombre_completo,rol,activo").eq("id", user.id).maybeSingle();
  const rol = normalizarRol(data?.rol);
  const perfil = data && rol ? ({ ...data, rol } as PerfilUsuario) : null;
  let lotes: LoteAsignado[] = [];
  if (perfil?.rol === "INVERSOR" && perfil.activo) {
    const r = await sb.from("v_mis_lotes").select("id,codigo_lote").order("fecha");
    lotes = (r.data ?? []) as LoteAsignado[];
  }
  return { sb, user, perfil, lotes };
}

/** Para Route Handlers: exige un ADMIN activo. Devuelve el perfil o un error HTTP. */
export async function exigirAdmin(): Promise<{ perfil: PerfilUsuario } | { error: string; status: number }> {
  const { user, perfil } = await obtenerSesion();
  if (!user) return { error: "Inicia sesión para continuar.", status: 401 };
  if (!perfil || perfil.rol !== "ADMIN" || !perfil.activo) {
    return { error: "Solo un administrador activo puede gestionar usuarios.", status: 403 };
  }
  return { perfil };
}
