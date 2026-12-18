import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { exigirAdmin } from "@/lib/supabase/sesion";
import { esRol, normalizarRol, type Rol } from "@/lib/permisos";

export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });
const BAN_INDEFINIDO = "876000h"; // ~100 años: la cuenta no puede volver a iniciar sesión

async function previo() {
  const a = await exigirAdmin();
  if ("error" in a) return { res: json({ error: a.error }, a.status) };
  if (!supabaseAdminConfigurado()) {
    return { res: json({ error: "Falta configurar SUPABASE_SERVICE_ROLE_KEY en Vercel (Settings → Environment Variables) y volver a desplegar." }, 500) };
  }
  return { perfil: a.perfil };
}

async function reemplazarLotes(usuarioId: string, lotes: string[]) {
  const sb = supabaseAdmin();
  const del = await sb.from("inversor_lotes").delete().eq("usuario_id", usuarioId);
  if (del.error) throw new Error(del.error.message);
  if (lotes.length) {
    const ins = await sb.from("inversor_lotes").insert(lotes.map((lote_id) => ({ usuario_id: usuarioId, lote_id })));
    if (ins.error) throw new Error(ins.error.message);
  }
}

async function reemplazarTiendas(usuarioId: string, tiendas: string[]) {
  const sb = supabaseAdmin();
  const del = await sb.from("distribuidor_clientes").delete().eq("usuario_id", usuarioId);
  if (del.error) throw new Error(del.error.message);
  if (tiendas.length) {
    const ins = await sb.from("distribuidor_clientes").insert(tiendas.map((crm_cliente_id) => ({ usuario_id: usuarioId, crm_cliente_id })));
    if (ins.error) throw new Error(ins.error.message);
  }
}

const listaUuid = (x: unknown): string[] =>
  Array.isArray(x) ? [...new Set(x.filter((v): v is string => typeof v === "string" && /^[0-9a-f-]{36}$/i.test(v)))] : [];

// GET: todos los correos de auth.users con su perfil (rol, estado) y lotes asignados
export async function GET() {
  const p = await previo();
  if (p.res) return p.res;
  const sb = supabaseAdmin();
  const usuarios: { id: string; email?: string; created_at: string; last_sign_in_at?: string | null }[] = [];
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await sb.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return json({ error: error.message }, 500);
    usuarios.push(...data.users);
    if (data.users.length < 200) break;
  }
  const [perfiles, asignaciones, lotes, asigTiendas, tiendas] = await Promise.all([
    sb.from("perfiles_usuarios").select("*"),
    sb.from("inversor_lotes").select("usuario_id,lote_id"),
    sb.from("lotes_compras").select("id,codigo_lote,fecha").order("fecha"),
    sb.from("distribuidor_clientes").select("usuario_id,crm_cliente_id"),
    sb.from("crm_clientes").select("id,nombre_negocio,distrito").order("nombre_negocio"),
  ]);
  if (perfiles.error || asignaciones.error || lotes.error) {
    return json({ error: (perfiles.error ?? asignaciones.error ?? lotes.error)!.message }, 500);
  }
  const porId = new Map((perfiles.data ?? []).map((x) => [x.id, x]));
  const filas = usuarios.map((u) => {
    const pf = porId.get(u.id);
    return {
      id: u.id,
      email: u.email ?? pf?.email ?? "",
      nombre_completo: pf?.nombre_completo ?? null,
      rol: normalizarRol(pf?.rol),
      activo: pf?.activo ?? false,
      tiene_perfil: Boolean(pf),
      creado: u.created_at,
      ultimo_acceso: u.last_sign_in_at ?? null,
      lotes: (asignaciones.data ?? []).filter((a) => a.usuario_id === u.id).map((a) => a.lote_id),
      // Si la migración 9 aún no está aplicada, la tabla no existe y la lista queda vacía.
      tiendas: (asigTiendas.data ?? []).filter((a) => a.usuario_id === u.id).map((a) => a.crm_cliente_id),
    };
  }).sort((a, b) => Number(b.tiene_perfil) - Number(a.tiene_perfil) || a.email.localeCompare(b.email));
  return json({ usuarios: filas, lotes: lotes.data, tiendas: tiendas.data ?? [], yo: p.perfil!.id });
}

// POST: registra un nuevo usuario (sin cerrar la sesión del admin)
export async function POST(req: NextRequest) {
  const p = await previo();
  if (p.res) return p.res;
  const b = await req.json().catch(() => ({}));
  const email = String(b.email ?? "").trim().toLowerCase();
  const password = String(b.password ?? "");
  const nombre_completo = String(b.nombre_completo ?? "").trim();
  const rol = b.rol as Rol;
  const lotes = rol === "INVERSOR" ? listaUuid(b.lotes) : [];
  const tiendas = rol === "DISTRIBUIDOR" ? listaUuid(b.tiendas) : [];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Correo no válido." }, 400);
  if (password.length < 8) return json({ error: "La contraseña temporal debe tener al menos 8 caracteres." }, 400);
  if (!nombre_completo) return json({ error: "Escribe el nombre completo." }, 400);
  if (!esRol(rol)) return json({ error: "Rol no válido." }, 400);

  const sb = supabaseAdmin();
  const { data, error } = await sb.auth.admin.createUser({
    email, password, email_confirm: true, user_metadata: { nombre_completo, rol },
  });
  if (error || !data.user) {
    const msg = error?.message ?? "No se pudo crear el usuario.";
    return json({ error: /already|registered|exists/i.test(msg)
      ? "Ese correo ya existe en Supabase Auth. Búscalo en la tabla y asígnale un rol." : msg }, 400);
  }
  const id = data.user.id;
  const ins = await sb.from("perfiles_usuarios").upsert({ id, email, nombre_completo, rol, activo: true });
  if (ins.error) {
    await sb.auth.admin.deleteUser(id); // no dejar un correo sin perfil
    return json({ error: ins.error.message }, 500);
  }
  try { await reemplazarLotes(id, lotes); await reemplazarTiendas(id, tiendas); } catch (e) { return json({ error: (e as Error).message }, 500); }
  return json({ ok: true, id });
}

// PATCH: cambiar rol / nombre, activar o suspender, reasignar lotes
export async function PATCH(req: NextRequest) {
  const p = await previo();
  if (p.res) return p.res;
  const yo = p.perfil!;
  const b = await req.json().catch(() => ({}));
  const id = String(b.id ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Usuario no válido." }, 400);
  if (b.rol !== undefined && !esRol(b.rol)) return json({ error: "Rol no válido." }, 400);
  if (id === yo.id && ((b.rol && b.rol !== "ADMIN") || b.activo === false)) {
    return json({ error: "No puedes quitarte el rol de administrador ni suspender tu propia cuenta." }, 400);
  }

  const sb = supabaseAdmin();
  const { data: u, error: eu } = await sb.auth.admin.getUserById(id);
  if (eu || !u.user) return json({ error: "Ese usuario no existe en Supabase Auth." }, 404);
  const { data: actual } = await sb.from("perfiles_usuarios").select("*").eq("id", id).maybeSingle();

  const rol: Rol = b.rol ?? normalizarRol(actual?.rol) ?? "VENDEDOR";
  const activo: boolean = typeof b.activo === "boolean" ? b.activo : actual?.activo ?? true;
  const nombre_completo: string = String(b.nombre_completo ?? actual?.nombre_completo ?? u.user.user_metadata?.nombre_completo ?? u.user.email?.split("@")[0] ?? "").trim();

  // No dejar el sistema sin ningún ADMIN activo
  if (actual?.rol === "ADMIN" && actual.activo && (rol !== "ADMIN" || !activo)) {
    const { count } = await sb.from("perfiles_usuarios").select("id", { count: "exact", head: true }).eq("rol", "ADMIN").eq("activo", true);
    if ((count ?? 0) <= 1) return json({ error: "Debe quedar al menos un administrador activo." }, 400);
  }

  const up = await sb.from("perfiles_usuarios").upsert({ id, email: (u.user.email ?? "").toLowerCase(), nombre_completo, rol, activo });
  if (up.error) return json({ error: up.error.message }, 500);

  try {
    if (rol !== "INVERSOR") await reemplazarLotes(id, []);
    else if (b.lotes !== undefined) await reemplazarLotes(id, listaUuid(b.lotes));
    if (rol !== "DISTRIBUIDOR") await reemplazarTiendas(id, []);
    else if (b.tiendas !== undefined) await reemplazarTiendas(id, listaUuid(b.tiendas));
  } catch (e) { return json({ error: (e as Error).message }, 500); }

  // Suspender también bloquea el inicio de sesión en Supabase Auth
  if (typeof b.activo === "boolean" || b.rol !== undefined) {
    const ban = await sb.auth.admin.updateUserById(id, {
      ban_duration: activo ? "none" : BAN_INDEFINIDO,
      user_metadata: { ...u.user.user_metadata, nombre_completo, rol },
    });
    if (ban.error) return json({ error: ban.error.message }, 500);
  }
  return json({ ok: true });
}

// DELETE ?id=...: borra el correo de Supabase Auth y su perfil (no se puede deshacer).
// No deja borrarte a ti mismo ni al último administrador activo, ni a un distribuidor
// con pedidos (se borrarían en cascada): a ese se le suspende para guardar el historial.
export async function DELETE(req: NextRequest) {
  const p = await previo();
  if (p.res) return p.res;
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Usuario no válido." }, 400);
  if (id === p.perfil!.id) return json({ error: "No puedes eliminar tu propia cuenta." }, 400);

  const sb = supabaseAdmin();
  const { data: u, error: eu } = await sb.auth.admin.getUserById(id);
  if (eu || !u.user) return json({ error: "Ese usuario ya no existe." }, 404);
  const { data: actual } = await sb.from("perfiles_usuarios").select("rol,activo").eq("id", id).maybeSingle();

  if (actual?.rol === "ADMIN" && actual.activo) {
    const { count } = await sb.from("perfiles_usuarios").select("id", { count: "exact", head: true }).eq("rol", "ADMIN").eq("activo", true);
    if ((count ?? 0) <= 1) return json({ error: "Debe quedar al menos un administrador activo." }, 400);
  }

  const pedidos = await sb.from("dist_pedidos").select("id", { count: "exact", head: true }).eq("usuario_id", id);
  if ((pedidos.count ?? 0) > 0) {
    return json({ error: `Tiene ${pedidos.count} pedido(s) de distribuidor; al eliminarlo se borrarían. Suspéndelo en su lugar para guardar el historial.` }, 409);
  }

  const { error } = await sb.auth.admin.deleteUser(id);
  if (error) {
    return json({ error: /database error/i.test(error.message)
      ? "No se pudo eliminar porque tiene registros vinculados en el sistema. Suspéndelo en su lugar."
      : error.message }, 500);
  }
  return json({ ok: true });
}
