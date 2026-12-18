"use client";
import { useMemo, useState } from "react";
import { Check, KeyRound, Mail, Pencil, Plus, RefreshCw, Shuffle, Trash2, UserPlus } from "lucide-react";
import clsx from "clsx";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Interruptor, KPI, Modal, Tarjeta, Vacio, useAvisos } from "@/components/admin/ui";
import { COLOR_ROL } from "@/components/admin/BarraLateral";
import { useDatos } from "@/lib/useDatos";
import { fecha } from "@/lib/formato";
import {
  DESCRIPCION_ROL, MATRIZ, MODULOS, NOMBRES_MODULO, NOMBRES_ROL, ROLES, soloLectura, type Rol,
} from "@/lib/permisos";

type Usuario = {
  id: string; email: string; nombre_completo: string | null; rol: Rol | null; activo: boolean; tiene_perfil: boolean;
  creado: string; ultimo_acceso: string | null; lotes: string[]; tiendas: string[];
};
type Tienda = { id: string; nombre_negocio: string; distrito: string | null };
type Lote = { id: string; codigo_lote: string; fecha: string };
type Form = { id: string | null; nombre_completo: string; email: string; password: string; rol: Rol; lotes: string[]; tiendas: string[] };

async function api<T>(url: string, metodo = "GET", cuerpo?: unknown): Promise<T> {
  const r = await fetch(url, {
    method: metodo, headers: cuerpo ? { "Content-Type": "application/json" } : undefined,
    body: cuerpo ? JSON.stringify(cuerpo) : undefined, cache: "no-store",
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? `Error ${r.status}`);
  return j as T;
}

function claveTemporal() {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const a = crypto.getRandomValues(new Uint32Array(10));
  return "Fyp-" + Array.from(a, (n) => c[n % c.length]).join("");
}

const vacio = (): Form => ({ id: null, nombre_completo: "", email: "", password: claveTemporal(), rol: "VENDEDOR", lotes: [], tiendas: [] });

export default function Usuarios() {
  const avisar = useAvisos();
  const { datos, cargando, error, recargar } = useDatos(() =>
    api<{ usuarios: Usuario[]; lotes: Lote[]; tiendas: Tienda[]; yo: string }>("/api/admin/users"));
  const [modal, setModal] = useState<"nuevo" | "editar" | null>(null);
  const [f, setF] = useState<Form>(vacio);
  const [guardando, setGuardando] = useState(false);
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [reset, setReset] = useState<Usuario | null>(null);
  const [borrar, setBorrar] = useState<Usuario | null>(null);
  const [filtro, setFiltro] = useState("");

  const lista = useMemo(() => (datos?.usuarios ?? []).filter((u) =>
    !filtro || `${u.nombre_completo} ${u.email} ${u.rol}`.toLowerCase().includes(filtro.toLowerCase())), [datos, filtro]);

  if (cargando && !datos) return <Cargando />;
  if (error || !datos) {
    return (
      <>
        <Encabezado titulo="Usuarios & Permisos" />
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">No se pudo cargar la lista de usuarios: {error}</p>
      </>
    );
  }
  const { usuarios, lotes, tiendas, yo } = datos;
  const codigo = new Map(lotes.map((l) => [l.id, l.codigo_lote]));
  const nombreTienda = new Map(tiendas.map((t) => [t.id, t.nombre_negocio]));
  const cuenta = (r: Rol) => usuarios.filter((u) => u.rol === r && u.activo).length;

  function abrirNuevo() { setF(vacio()); setModal("nuevo"); }
  function abrirEditar(u: Usuario) {
    setF({ id: u.id, nombre_completo: u.nombre_completo ?? u.email.split("@")[0], email: u.email, password: "", rol: u.rol ?? "VENDEDOR", lotes: u.lotes, tiendas: u.tiendas ?? [] });
    setModal("editar");
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (f.rol === "INVERSOR" && f.lotes.length === 0) return avisar("error", "Elige al menos un lote para el inversor.");
    if (f.rol === "DISTRIBUIDOR" && f.tiendas.length === 0) return avisar("error", "Elige al menos una tienda para el distribuidor.");
    setGuardando(true);
    try {
      if (modal === "nuevo") {
        await api("/api/admin/users", "POST", { nombre_completo: f.nombre_completo, email: f.email, password: f.password, rol: f.rol, lotes: f.lotes, tiendas: f.tiendas });
        avisar("ok", `Usuario creado. Comparte con ${f.email} su contraseña temporal.`);
      } else {
        const u = usuarios.find((x) => x.id === f.id);
        await api("/api/admin/users", "PATCH", {
          id: f.id, nombre_completo: f.nombre_completo, rol: f.rol, lotes: f.lotes, tiendas: f.tiendas,
          ...(u && !u.tiene_perfil ? { activo: true } : {}),
        });
        avisar("ok", "Permisos actualizados");
      }
      setModal(null);
      recargar();
    } catch (err) {
      avisar("error", (err as Error).message);
    } finally {
      setGuardando(false);
    }
  }

  async function alternar(u: Usuario, activo: boolean) {
    setOcupado(u.id);
    try {
      await api("/api/admin/users", "PATCH", { id: u.id, activo });
      avisar("ok", activo ? `${u.email} reactivado` : `${u.email} suspendido: ya no puede entrar al panel`);
      recargar();
    } catch (err) { avisar("error", (err as Error).message); }
    finally { setOcupado(null); }
  }

  async function eliminar() {
    if (!borrar) return;
    setOcupado(borrar.id);
    try {
      await api(`/api/admin/users?id=${encodeURIComponent(borrar.id)}`, "DELETE");
      avisar("ok", `${borrar.email} eliminado`);
      recargar();
    } catch (err) { avisar("error", (err as Error).message); }
    finally { setOcupado(null); setBorrar(null); }
  }

  async function enviarReset() {
    if (!reset) return;
    setOcupado(reset.id);
    try {
      await api("/api/admin/users/recuperar", "POST", { email: reset.email });
      avisar("ok", `Correo de restablecimiento enviado a ${reset.email}`);
    } catch (err) { avisar("error", (err as Error).message); }
    finally { setOcupado(null); setReset(null); }
  }

  return (
    <>
      <Encabezado titulo="Usuarios & Permisos"
        descripcion="Correos con acceso al panel (Supabase Auth). Asigna un rol, suspende cuentas y elige qué lotes ve cada inversor y qué tiendas cada distribuidor."
        acciones={<>
          <Boton variante="secundario" onClick={recargar}><RefreshCw className="h-4 w-4" /> Actualizar</Boton>
          <Boton onClick={abrirNuevo}><Plus className="h-4 w-4" /> Registrar Nuevo Usuario</Boton>
        </>} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {ROLES.map((r) => <KPI key={r} etiqueta={NOMBRES_ROL[r]} valor={cuenta(r)} detalle={DESCRIPCION_ROL[r]} />)}
      </div>

      <Tarjeta className="mt-6" titulo={`Gestión de correos (${lista.length})`} sinPadding
        accion={<input className="campo !w-56 !py-1.5" placeholder="Buscar nombre o correo…" value={filtro} onChange={(e) => setFiltro(e.target.value)} />}>
        {lista.length === 0 ? <div className="p-5"><Vacio>No hay usuarios con ese filtro.</Vacio></div> : (
          <div className="overflow-x-auto">
            <table className="tabla">
              <thead><tr><th>Nombre completo</th><th>Correo</th><th>Rol</th><th>Lotes / tiendas</th><th>Estado</th><th>Último acceso</th><th /></tr></thead>
              <tbody>
                {lista.map((u) => (
                  <tr key={u.id} className={u.tiene_perfil && !u.activo ? "opacity-60" : ""}>
                    <td className="font-semibold">{u.nombre_completo ?? <span className="font-normal text-slate-400">—</span>}{u.id === yo && <span className="ml-2 text-xs font-normal text-slate-400">(tú)</span>}</td>
                    <td>{u.email}</td>
                    <td>
                      {u.rol
                        ? <span className={clsx("inline-block rounded-full px-2 py-0.5 text-xs font-semibold", COLOR_ROL[u.rol])}>{NOMBRES_ROL[u.rol]}</span>
                        : <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">Sin rol</span>}
                    </td>
                    <td className="text-xs">
                      {u.rol === "INVERSOR"
                        ? (u.lotes.length ? u.lotes.map((l) => codigo.get(l) ?? "?").join(", ") : <span className="text-amber-700">Sin lotes</span>)
                        : u.rol === "DISTRIBUIDOR"
                          ? (u.tiendas.length ? u.tiendas.map((t) => nombreTienda.get(t) ?? "?").join(", ") : <span className="text-amber-700">Sin tiendas</span>)
                          : <span className="text-slate-400">—</span>}
                    </td>
                    <td>
                      {u.tiene_perfil ? (
                        <Interruptor activo={u.activo} deshabilitado={u.id === yo || ocupado === u.id}
                          onChange={(a) => alternar(u, a)} etiqueta={u.activo ? "Activo" : "Suspendido"} />
                      ) : <span className="text-xs text-slate-400">Sin acceso</span>}
                    </td>
                    <td className="text-xs text-slate-500">{u.ultimo_acceso ? fecha(u.ultimo_acceso.slice(0, 10)) : "Nunca"}</td>
                    <td className="whitespace-nowrap">
                      {u.tiene_perfil ? (
                        <button onClick={() => abrirEditar(u)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar rol" title="Editar rol y lotes"><Pencil className="h-4 w-4" /></button>
                      ) : (
                        <Boton variante="secundario" className="!px-2 !py-1 text-xs" onClick={() => abrirEditar(u)}><UserPlus className="h-3.5 w-3.5" /> Asignar rol</Boton>
                      )}
                      <button onClick={() => setReset(u)} disabled={ocupado === u.id} className="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-40"
                        aria-label="Enviar correo para restablecer contraseña" title="Enviar correo para restablecer contraseña"><KeyRound className="h-4 w-4" /></button>
                      {u.id !== yo && (
                        <button onClick={() => setBorrar(u)} disabled={ocupado === u.id} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40"
                          aria-label="Eliminar usuario" title="Eliminar usuario"><Trash2 className="h-4 w-4" /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Tarjeta>

      <Tarjeta className="mt-6" titulo="Matriz de permisos por rol" sinPadding>
        <div className="overflow-x-auto">
          <table className="tabla">
            <thead><tr><th>Módulo</th>{ROLES.map((r) => <th key={r}>{NOMBRES_ROL[r]}</th>)}</tr></thead>
            <tbody>
              {MODULOS.map((m) => (
                <tr key={m}>
                  <td className="font-medium">{NOMBRES_MODULO[m]}</td>
                  {ROLES.map((r) => <td key={r} className="text-xs"><NivelAcceso rol={r} modulo={m} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Tarjeta>

      <Modal abierto={modal !== null} onCerrar={() => setModal(null)} ancho="max-w-3xl"
        titulo={modal === "nuevo" ? "Registrar nuevo usuario" : `Permisos de ${f.email}`}
        pie={<><Boton variante="secundario" onClick={() => setModal(null)}>Cancelar</Boton>
          <Boton type="submit" form="form-usuario" cargando={guardando}>{modal === "nuevo" ? "Crear usuario" : "Guardar cambios"}</Boton></>}>
        <form id="form-usuario" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre completo *"><input required className="campo" value={f.nombre_completo} onChange={(e) => setF({ ...f, nombre_completo: e.target.value })} /></Campo>
          <Campo etiqueta="Correo electrónico *">
            <input required type="email" className="campo" value={f.email} disabled={modal === "editar"} onChange={(e) => setF({ ...f, email: e.target.value })} />
          </Campo>
          {modal === "nuevo" && (
            <Campo etiqueta="Contraseña temporal *" className="sm:col-span-2" ayuda="Compártela por un canal privado; la persona puede cambiarla con el correo de restablecimiento.">
              <div className="flex gap-2">
                <input required minLength={8} className="campo font-mono" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
                <Boton type="button" variante="secundario" onClick={() => setF({ ...f, password: claveTemporal() })} title="Generar otra"><Shuffle className="h-4 w-4" /></Boton>
              </div>
            </Campo>
          )}
          <div className="sm:col-span-2">
            <span className="etiqueta">Rol *</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {ROLES.map((r) => {
                const sel = f.rol === r;
                const mods = MODULOS.filter((m) => MATRIZ[r][m]?.includes("ver"));
                return (
                  <button type="button" key={r} onClick={() => setF({ ...f, rol: r, lotes: r === "INVERSOR" ? f.lotes : [], tiendas: r === "DISTRIBUIDOR" ? f.tiendas : [] })}
                    disabled={modal === "editar" && f.id === yo && r !== "ADMIN"}
                    className={clsx("rounded-xl border p-3 text-left transition disabled:cursor-not-allowed disabled:opacity-40",
                      sel ? "border-marino ring-2 ring-marino/15" : "border-slate-200 hover:border-slate-300")}>
                    <div className="flex items-center justify-between">
                      <span className={clsx("rounded-full px-2 py-0.5 text-xs font-semibold", COLOR_ROL[r])}>{NOMBRES_ROL[r]}</span>
                      {sel && <Check className="h-4 w-4 text-marino" />}
                    </div>
                    <p className="mt-2 text-xs text-slate-600">{DESCRIPCION_ROL[r]}</p>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                      {mods.map((m) => `${NOMBRES_MODULO[m]}${soloLectura(r, m) ? " (lectura)" : ""}`).join(" · ")}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
          {f.rol === "INVERSOR" && (
            <div className="sm:col-span-2">
              <span className="etiqueta">Lotes asignados *</span>
              {lotes.length === 0 ? <p className="text-sm text-slate-500">Aún no hay lotes registrados en Compras &amp; Costos.</p> : (
                <div className="flex flex-wrap gap-2">
                  {lotes.map((l) => {
                    const on = f.lotes.includes(l.id);
                    return (
                      <button type="button" key={l.id}
                        onClick={() => setF({ ...f, lotes: on ? f.lotes.filter((x) => x !== l.id) : [...f.lotes, l.id] })}
                        className={clsx("inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm font-semibold transition",
                          on ? "border-marino bg-marino text-white" : "border-slate-300 bg-white text-slate-600 hover:border-slate-400")}>
                        {on && <Check className="h-3.5 w-3.5" />}{l.codigo_lote}
                      </button>
                    );
                  })}
                </div>
              )}
              <p className="mt-2 text-xs text-slate-500">El inversor solo verá estos lotes en el Simulador y en su Resumen, en modo solo lectura.</p>
            </div>
          )}
          {f.rol === "DISTRIBUIDOR" && (
            <div className="sm:col-span-2">
              <span className="etiqueta">Tiendas asignadas *</span>
              {tiendas.length === 0 ? <p className="text-sm text-slate-500">Aún no hay tiendas en el CRM.</p> : (
                <div className="flex max-h-56 flex-wrap gap-2 overflow-y-auto">
                  {tiendas.map((t) => {
                    const on = f.tiendas.includes(t.id);
                    return (
                      <button type="button" key={t.id} title={t.distrito ?? undefined}
                        onClick={() => setF({ ...f, tiendas: on ? f.tiendas.filter((x) => x !== t.id) : [...f.tiendas, t.id] })}
                        className={clsx("inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm font-semibold transition",
                          on ? "border-marino bg-marino text-white" : "border-slate-300 bg-white text-slate-600 hover:border-slate-400")}>
                        {on && <Check className="h-3.5 w-3.5" />}{t.nombre_negocio}
                      </button>
                    );
                  })}
                </div>
              )}
              <p className="mt-2 text-xs text-slate-500">El distribuidor solo verá estas tiendas y sus pedidos, sin costos internos.</p>
            </div>
          )}
        </form>
      </Modal>

      <Confirmar abierto={!!reset} titulo="Restablecer contraseña" textoConfirmar="Enviar correo" cargando={ocupado === reset?.id}
        onCancelar={() => setReset(null)} onConfirmar={enviarReset}
        mensaje={<span className="inline-flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" />Se enviará a <b>{reset?.email}</b> un enlace para crear una nueva contraseña.</span>} />
      <Confirmar abierto={!!borrar} titulo="Eliminar usuario" textoConfirmar="Eliminar" cargando={ocupado === borrar?.id}
        onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se borrará <b>{borrar?.nombre_completo ?? borrar?.email}</b> ({borrar?.email}) y ya no podrá entrar al panel. <b>No se puede deshacer.</b> Sus ventas registradas se conservan. Si solo quieres quitarle el acceso por un tiempo, usa el interruptor <b>Suspendido</b>.</>} />
    </>
  );
}

function NivelAcceso({ rol, modulo }: { rol: Rol; modulo: (typeof MODULOS)[number] }) {
  const acc = MATRIZ[rol][modulo] ?? [];
  if (!acc.includes("ver")) return <span className="text-slate-300">Bloqueado</span>;
  if (rol === "ADMIN") return <span className="font-semibold text-emerald-700">Total</span>;
  if (soloLectura(rol, modulo)) return <span className="font-semibold text-amber-700">Solo lectura</span>;
  const txt = [acc.includes("crear") && "crear", acc.includes("editar") && "editar", acc.includes("eliminar") && "eliminar"].filter(Boolean).join(" · ");
  return <span className="font-semibold text-sky-700">Ver · {txt}</span>;
}
