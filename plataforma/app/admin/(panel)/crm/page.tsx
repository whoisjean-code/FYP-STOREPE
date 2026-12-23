"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Download, Globe, MessageCircle, Pencil, Plus, Trash2 } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Interruptor, KPI, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { Tabla } from "@/components/admin/Tabla";
import { sb } from "@/lib/consultas";
import { AvisoSoloLectura, usePermissions } from "@/components/admin/Permisos";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, linkWhatsApp, numero, soles } from "@/lib/formato";
import { exportarExcel } from "@/lib/exportar";
import { ClientesDirectos, CotizadorB2B } from "@/components/admin/ClientesExtra";
import { Cobranzas } from "@/components/admin/Cobranzas";
import { FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { indiceMarcas, type ProductoConMarca } from "@/lib/marcas";
import { RUTAS } from "@/lib/permisos";
import { ESTADOS_CRM, RUBROS, type CrmCliente, type CrmResumen } from "@/lib/tipos";

const CLASE_ESTADO: Record<string, string> = { Prospecto: "bg-slate-100 text-slate-700", "Muestra Entregada": "bg-sky-100 text-sky-800", "Cliente Activo": "bg-emerald-100 text-emerald-800", Inactivo: "bg-rose-100 text-rose-800" };
const vacio: Partial<CrmCliente> = { nombre_negocio: "", contacto_nombre: "", rubro: "Cafetería", distrito: "El Tambo", direccion: "", whatsapp: "",
  estado: "Prospecto", tiene_roll_screen: false, cantidad_volantes: 0, proximo_seguimiento: null, notas: "" };

function mensajeWhatsApp(c: CrmResumen) {
  const hola = `Hola${c.contacto_nombre ? ` ${c.contacto_nombre}` : ""}, te saluda FYP CORP (@fypstorepe).`;
  if (c.estado === "Muestra Entregada")
    return `${hola} ¿Qué tal les fue con la degustación de POPPING JACKY en ${c.nombre_negocio}? Nos encantaría saber qué sabores gustaron más y coordinar su primera caja para que ya lo tengan a la venta. 🧋`;
  if (c.estado === "Cliente Activo")
    return `${hola} Te escribimos para recordarte la reposición de POPPING JACKY en ${c.nombre_negocio}. Tenemos cajas disponibles en los 4 sabores: Lychee, Durazno, Mango y Fresa Pitahaya. ¿Cuántas cajas te separamos? 📦`;
  return `${hola} Somos distribuidora autorizada de POPPING JACKY en Junín, la bebida con perlas explosivas. Nos gustaría presentarla en ${c.nombre_negocio} y dejarles una muestra para degustar. ¿Cuándo podríamos visitarlos? ✨`;
}
function abrirWhatsApp(c: CrmResumen) {
  const num = (c.whatsapp ?? "").replace(/\D/g, "").replace(/^51(?=\d{9}$)/, "");
  return `https://wa.me/51${num}?text=${encodeURIComponent(mensajeWhatsApp(c))}`;
}

function diasDesde(iso: string | null) {
  if (!iso) return null;
  return Math.floor((Date.now() - new Date(`${iso.slice(0, 10)}T00:00:00-05:00`).getTime()) / 86400000);
}

function waPeru(n: string) { const d = n.replace(/\D/g, ""); return d.length === 9 ? `51${d}` : d; }

function CrmTiendas() {
  const avisar = useAvisos();
  const { can, rol } = usePermissions();
  const puedeCrear = can("crm", "crear");
  const puedeEditar = can("crm", "editar");
  const puedeEliminar = can("crm", "eliminar");
  const puedePublicar = rol === "ADMIN";
  const { datos: base, cargando, recargar } = useDatos(async () => {
    // Qué marcas compra cada tienda. Solo el ADMIN ve las ventas de todos los vendedores.
    const [clientes, productos, ventas] = await Promise.all([
      sb().from("v_crm_resumen").select("*").order("nombre_negocio"),
      sb().from("productos").select("id,nombre,nombre_corto,marca,fabricante").order("orden"),
      rol === "ADMIN" ? sb().from("v_ventas_detalle").select("crm_cliente_id,cliente_nombre,producto_id,es_pack_4") : null,
    ]);
    const fichas = (productos.data ?? []) as ProductoConMarca[];
    const { deVenta } = indiceMarcas(fichas);
    const compra = new Map<string, Set<string>>();
    for (const v of (ventas?.data ?? []) as { crm_cliente_id: string | null; cliente_nombre: string | null; producto_id: string | null; es_pack_4: boolean }[]) {
      // Igual que v_crm_resumen: por cliente vinculado o, si no hay, por nombre
      const k = v.crm_cliente_id ?? v.cliente_nombre?.trim().toLowerCase();
      if (k) compra.set(k, (compra.get(k) ?? new Set<string>()).add(deVenta(v)));
    }
    const clientesConMarcas = (req(clientes) as CrmResumen[]).map((c) => ({ ...c,
      marcas: [...new Set([...(compra.get(c.id) ?? []), ...(compra.get(c.nombre_negocio.trim().toLowerCase()) ?? [])])] }));
    return { clientes: clientesConMarcas, productos: ventas && !ventas.error ? fichas : [] };
  });
  const datos = base?.clientes;
  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(base?.productos);
  const [modal, setModal] = useState<{ abierto: boolean; c: CrmResumen | null }>({ abierto: false, c: null });
  const [f, setF] = useState<Partial<CrmCliente>>(vacio);
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<CrmResumen | null>(null);
  const [borrando, setBorrando] = useState(false);
  const [filtro, setFiltro] = useState({ estado: "", texto: "" });
  useEffect(() => { if (modal.abierto) setF(modal.c ?? vacio); }, [modal]);

  const filtrados = useMemo(() => (datos ?? []).filter((c) => (!filtro.estado || c.estado === filtro.estado) &&
    (!filtro.texto || `${c.nombre_negocio} ${c.distrito} ${c.rubro} ${c.contacto_nombre}`.toLowerCase().includes(filtro.texto.toLowerCase()))), [datos, filtro]);
  const lista = marca ? filtrados.filter((c) => c.marcas.some(pasa)) : filtrados;

  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setGuardando(true);
    const fila = { nombre_negocio: f.nombre_negocio!.trim(), contacto_nombre: f.contacto_nombre?.trim() || null, rubro: f.rubro || null,
      distrito: f.distrito?.trim() || null, direccion: f.direccion?.trim() || null, whatsapp: f.whatsapp?.replace(/[^\d+]/g, "") || null,
      estado: f.estado, tiene_roll_screen: Boolean(f.tiene_roll_screen), cantidad_volantes: Number(f.cantidad_volantes) || 0,
      proximo_seguimiento: f.proximo_seguimiento || null, notas: f.notas?.trim() || null };
    const r = modal.c ? await sb().from("crm_clientes").update(fila).eq("id", modal.c.id) : await sb().from("crm_clientes").insert(fila);
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    avisar("ok", "Cliente guardado");
    setModal({ abierto: false, c: null });
    recargar();
  }

  async function cambiarEstado(c: CrmResumen, estado: string) {
    const { error } = await sb().from("crm_clientes").update({ estado }).eq("id", c.id);
    if (error) return avisar("error", mensajeError(error));
    recargar();
  }

  async function sincronizar(c: CrmResumen) {
    const { error } = await sb().rpc("sincronizar_punto_venta", { p_crm: c.id });
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", c.punto_venta_id ? `${c.nombre_negocio}: datos actualizados en la web` : `${c.nombre_negocio} ya aparece en "¿Dónde encontrarnos?"`);
    recargar();
  }

  // Con ventas o cobranzas no se borra: se pasa a Inactivo y su historial queda completo.
  // La base aplica la misma regla (migración 28), por si se registró una venta mientras tanto.
  const conHistorial = (borrar?.num_compras ?? 0) > 0;
  const yaInactivo = conHistorial && borrar?.estado === "Inactivo";
  async function eliminar() {
    if (!borrar) return;
    if (yaInactivo) return setBorrar(null);
    setBorrando(true);
    const { data, error } = conHistorial
      ? await sb().from("crm_clientes").update({ estado: "Inactivo" }).eq("id", borrar.id).select("id")
      : await sb().from("crm_clientes").delete().eq("id", borrar.id).select("id");
    setBorrando(false);
    setBorrar(null);
    if (error) return avisar("error", mensajeError(error));
    // Sin permiso, la base no da error: solo no toca ninguna fila
    if (!data?.length) { avisar("error", `No se pudo ${conHistorial ? "cambiar" : "eliminar"} ${borrar.nombre_negocio}. Actualiza la página o pide permiso al administrador.`); return recargar(); }
    avisar("ok", conHistorial ? `${borrar.nombre_negocio} pasó a Inactivo` : `${borrar.nombre_negocio} eliminado`);
    recargar();
  }

  const cuenta = (e: string) => datos.filter((c) => c.estado === e).length;

  return (
    <>
      <Encabezado titulo="Tiendas" descripcion="Prospectos y clientes. Sus compras se suman solas desde tus ventas."
        acciones={<>
          <Boton variante="secundario" onClick={() => exportarExcel("CRM_Tiendas_FYP", [{ nombre: "CRM", filas: datos.map((c) => ({
            Negocio: c.nombre_negocio, Contacto: c.contacto_nombre, Rubro: c.rubro, Distrito: c.distrito, Dirección: c.direccion, WhatsApp: c.whatsapp,
            Estado: c.estado, ...(varias ? { "Marcas que compra": c.marcas.join(", ") } : {}), "Roll Screen": c.tiene_roll_screen ? "Sí" : "No", Volantes: c.cantidad_volantes, "Cajas compradas": c.cajas_compradas,
            "Total comprado S/": c.total_comprado, "Por cobrar S/": c.por_cobrar, "Última compra": c.ultima_compra, "Próximo seguimiento": c.proximo_seguimiento,
            "En la web": c.punto_venta_id ? (c.punto_venta_activo ? "Visible" : "Oculto") : "No", Notas: c.notas })) }])}>
            <Download className="h-4 w-4" /> Exportar</Boton>
          {puedeCrear && <Boton onClick={() => setModal({ abierto: true, c: null })}><Plus className="h-4 w-4" /> Nuevo negocio</Boton>}
        </>} />
      <AvisoSoloLectura modulo="crm" />

      <div className="kpis xl:grid-cols-4">
        {ESTADOS_CRM.map((e) => (
          <button key={e} onClick={() => setFiltro({ ...filtro, estado: filtro.estado === e ? "" : e })} className="text-left">
            <KPI etiqueta={e} valor={numero(cuenta(e))} tono={filtro.estado === e ? "alerta" : "normal"} detalle={filtro.estado === e ? "Filtrando, toca para quitar" : "Toca para filtrar"} />
          </button>
        ))}
      </div>

      <Tarjeta className="mt-6" titulo={`Directorio (${lista.length})`} sinPadding
        accion={<input className="campo sm:!w-56 sm:!py-1.5" placeholder="Buscar negocio, distrito…" value={filtro.texto} onChange={(e) => setFiltro({ ...filtro, texto: e.target.value })} />}>
        <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} className="px-5 py-3" />
        {lista.length === 0 ? <div className="p-5"><Vacio>No hay negocios con ese filtro.</Vacio></div> : (
          <Tabla id="tiendas">
            <table className="tabla">
              <thead><tr><th>Negocio</th><th data-detalle>Rubro / distrito</th><th>Contacto</th><th>Estado</th><th data-detalle>Material POP</th>
                {varias && <th data-detalle>Marcas que compra</th>}<th data-detalle className="num">Cajas</th><th className="num">Total comprado</th><th className="num">Por cobrar</th><th>Última compra</th><th data-detalle className="num">Días</th><th data-detalle>Seguimiento</th>{puedePublicar && <th data-detalle>Web</th>}{(puedeEditar || puedeEliminar) && <th />}</tr></thead>
              <tbody>
                {lista.map((c) => (
                  <tr key={c.id}>
                    <td><p className="font-semibold">{c.nombre_negocio}</p><p className="max-w-[220px] truncate text-xs text-slate-500">{c.direccion ?? "Sin dirección"}</p></td>
                    <td><p>{c.rubro ?? "—"}</p><p className="text-xs text-slate-500">{c.distrito ?? "—"}</p></td>
                    <td>
                      <p className="text-sm">{c.contacto_nombre ?? "—"}</p>
                      {c.whatsapp && <a href={linkWhatsApp(waPeru(c.whatsapp))} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"><MessageCircle className="h-3.5 w-3.5" />{c.whatsapp}</a>}
                    </td>
                    <td>
                      <select value={c.estado} onChange={(e) => cambiarEstado(c, e.target.value)} aria-label="Estado comercial" disabled={!puedeEditar}
                        className={`cursor-pointer rounded-full border-0 px-2 py-1 text-xs font-semibold ${CLASE_ESTADO[c.estado]}`}>
                        {ESTADOS_CRM.map((e) => <option key={e}>{e}</option>)}
                      </select>
                    </td>
                    <td className="text-xs">{c.tiene_roll_screen ? "Roll Screen ✓" : "—"}{c.cantidad_volantes ? ` · ${numero(c.cantidad_volantes)} volantes` : ""}</td>
                    {varias && <td className="text-xs">{c.marcas.join(", ") || "—"}</td>}
                    <td className="num">{numero(c.cajas_compradas, 2)}</td>
                    <td className="num font-semibold">{soles(c.total_comprado)}</td>
                    <td className={`num ${c.por_cobrar > 0 ? "font-semibold text-amber-700" : "text-slate-400"}`}>{soles(c.por_cobrar)}</td>
                    <td>{fecha(c.ultima_compra)}</td>
                    <td className="num">{(() => { const d = diasDesde(c.ultima_compra); return d === null ? "—" : d > 15
                      ? <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800" title="Toca reposición">{d} · Toca reposición</span> : d; })()}</td>
                    <td className={c.proximo_seguimiento && c.proximo_seguimiento <= new Date().toISOString().slice(0, 10) ? "font-semibold text-rose-700" : ""}>{fecha(c.proximo_seguimiento)}</td>
                    {puedePublicar && <td>
                      <Boton variante={c.punto_venta_id ? "secundario" : "fantasma"} className="!px-2 !py-1 text-xs" onClick={() => sincronizar(c)} title="Publicar o actualizar en ¿Dónde encontrarnos?">
                        <Globe className="h-3.5 w-3.5" /> {c.punto_venta_id ? (c.punto_venta_activo ? "Visible · sync" : "Oculto · sync") : "Publicar"}
                      </Boton>
                    </td>}
                    {(puedeEditar || puedeEliminar) && (
                      <td className="whitespace-nowrap">
                        {c.whatsapp && <a href={abrirWhatsApp(c)} target="_blank" rel="noopener" className="inline-flex rounded p-1.5 text-emerald-600 hover:bg-emerald-50" aria-label={`Escribir por WhatsApp a ${c.nombre_negocio}`} title="Escribir por WhatsApp"><MessageCircle className="h-4 w-4" /></a>}
                        {puedeEditar && <button onClick={() => setModal({ abierto: true, c })} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>}
                        {puedeEliminar && <button onClick={() => setBorrar(c)} className="rounded p-1.5 text-rose-600 hover:bg-rose-50" aria-label={`Eliminar ${c.nombre_negocio}`} title="Eliminar negocio"><Trash2 className="h-4 w-4" /></button>}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </Tabla>
        )}
      </Tarjeta>

      <Modal abierto={modal.abierto} onCerrar={() => setModal({ abierto: false, c: null })} titulo={modal.c ? `Editar ${modal.c.nombre_negocio}` : "Nuevo negocio"}
        pie={<><Boton variante="secundario" onClick={() => setModal({ abierto: false, c: null })}>Cancelar</Boton><Boton type="submit" form="form-crm" cargando={guardando}>Guardar</Boton></>}>
        <form id="form-crm" onSubmit={guardar} className="grid gap-3 sm:grid-cols-2">
          <Campo etiqueta="Nombre del negocio *" className="sm:col-span-2"><input required className="campo" value={f.nombre_negocio ?? ""} onChange={(e) => setF({ ...f, nombre_negocio: e.target.value })} /></Campo>
          <Campo etiqueta="Rubro"><select className="campo" value={f.rubro ?? ""} onChange={(e) => setF({ ...f, rubro: e.target.value })}>{RUBROS.map((r) => <option key={r}>{r}</option>)}</select></Campo>
          <Campo etiqueta="Distrito"><input className="campo" list="distritos" value={f.distrito ?? ""} onChange={(e) => setF({ ...f, distrito: e.target.value })} />
            <datalist id="distritos">{["El Tambo", "Huancayo", "Chilca", "Chupaca", "Pilcomayo", "Sapallanga", "Concepción", "Jauja", "Tarma", "La Oroya"].map((d) => <option key={d} value={d} />)}</datalist></Campo>
          <Campo etiqueta="Dirección" className="sm:col-span-2"><input className="campo" value={f.direccion ?? ""} onChange={(e) => setF({ ...f, direccion: e.target.value })} /></Campo>
          <Campo etiqueta="Persona de contacto"><input className="campo" value={f.contacto_nombre ?? ""} onChange={(e) => setF({ ...f, contacto_nombre: e.target.value })} /></Campo>
          <Campo etiqueta="WhatsApp"><input className="campo" inputMode="tel" value={f.whatsapp ?? ""} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} placeholder="9XX XXX XXX" /></Campo>
          <Campo etiqueta="Estado comercial"><select className="campo" value={f.estado} onChange={(e) => setF({ ...f, estado: e.target.value })}>{ESTADOS_CRM.map((e) => <option key={e}>{e}</option>)}</select></Campo>
          <Campo etiqueta="Próximo seguimiento"><input type="date" className="campo" value={f.proximo_seguimiento ?? ""} onChange={(e) => setF({ ...f, proximo_seguimiento: e.target.value })} /></Campo>
          <div className="flex items-end"><Interruptor activo={Boolean(f.tiene_roll_screen)} onChange={(v) => setF({ ...f, tiene_roll_screen: v })} etiqueta="Roll Screen entregado" /></div>
          <Campo etiqueta="Volantes entregados"><input type="number" min={0} className="campo" value={f.cantidad_volantes ?? 0} onChange={(e) => setF({ ...f, cantidad_volantes: Number(e.target.value) })} /></Campo>
          <Campo etiqueta="Notas" className="sm:col-span-2"><textarea rows={2} className="campo" value={f.notas ?? ""} onChange={(e) => setF({ ...f, notas: e.target.value })} /></Campo>
        </form>
      </Modal>
      <Confirmar abierto={!!borrar} titulo={conHistorial ? "Este negocio tiene ventas" : "Eliminar negocio"} cargando={borrando}
        textoConfirmar={yaInactivo ? "Entendido" : conHistorial ? "Pasar a Inactivo" : "Eliminar"} onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={conHistorial
          ? <><b>{borrar?.nombre_negocio}</b> tiene {numero(borrar?.num_compras ?? 0)} {borrar?.num_compras === 1 ? "venta" : "ventas"} por {soles(borrar?.total_comprado)}{(borrar?.por_cobrar ?? 0) > 0 && <> y <b>{soles(borrar?.por_cobrar)} por cobrar</b></>}. Para no perder ese historial no se elimina{yaInactivo ? "; ya está como Inactivo." : ", pero puedes pasarlo a Inactivo."}</>
          : <>¿Eliminar <b>{borrar?.nombre_negocio}</b>? Se borran sus datos de contacto y sus notas, y no se puede deshacer.{borrar?.punto_venta_id && " Su punto de venta en la web se mantiene."}</>} />
    </>
  );
}

const PESTANAS = [
  { id: "tiendas", txt: "Tiendas" },
  { id: "cobranzas", txt: "Cobranzas" },
  { id: "directos", txt: "Clientes Directos (B2C)" },
  { id: "cotizador", txt: "Cotizador" },
] as const;

export default function Crm() {
  return <Suspense fallback={<Cargando />}><CrmConPestanas /></Suspense>;
}

function CrmConPestanas() {
  const router = useRouter();
  const pedida = useSearchParams().get("tab");
  const { can } = usePermissions();
  const pestanas = PESTANAS.filter((t) => t.id !== "cobranzas" || can("crm", "crear"));
  const tab = pestanas.find((t) => t.id === pedida)?.id ?? "tiendas";
  // Enlace antiguo: los chats ahora tienen su propia página
  useEffect(() => { if (pedida === "chats") router.replace(RUTAS.chats); }, [pedida, router]);
  return (
    <>
      {tab === "tiendas" ? <CrmTiendas /> : tab === "cobranzas" ? <Cobranzas /> : tab === "directos" ? <ClientesDirectos /> : <CotizadorB2B />}
    </>
  );
}
