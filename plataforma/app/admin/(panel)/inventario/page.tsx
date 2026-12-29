"use client";
import { Fragment, useState } from "react";
import { Download, Pencil, Plus, Trash2 } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Insignia, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { Tabla } from "@/components/admin/Tabla";
import { ModalProducto } from "@/components/admin/ModalProducto";
import { cargarProductos, cargarStock, cargarStockOperativo, sb } from "@/lib/consultas";
import { AvisoSoloLectura, usePermissions } from "@/components/admin/Permisos";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, hoyPeru, numero, soles } from "@/lib/formato";
import { exportarExcel } from "@/lib/exportar";
import { FiltroMarca, OpcionesProductos, useFiltroMarca } from "@/components/admin/Marcas";
import { agruparPorMarca, lineaDe, marcaDe, productosDe } from "@/lib/marcas";
import type { AjusteStock, Producto, StockFila } from "@/lib/tipos";

const TIPOS = { DEGUSTACION: "Degustación", MERMA: "Merma / lata dañada", AJUSTE: "Ajuste de conteo" } as const;

const ESTADOS: Record<string, string> = { OK: "Bien", "STOCK BAJO": "Poco stock", AGOTADO: "Agotado" };

export default function Inventario() {
  const avisar = useAvisos();
  const { can } = usePermissions();
  const verCostos = can("inventario", "costos");
  const auditoria = can("inventario", "auditoria");
  const puedeEditar = can("inventario", "editar");
  const puedeEliminar = can("inventario", "eliminar");
  const { datos, cargando, recargar } = useDatos(async () => {
    const [stock, productos, ajustes] = await Promise.all([
      verCostos ? cargarStock() : cargarStockOperativo(), cargarProductos(),
      sb().from("ajustes_stock").select(auditoria ? "*, registrado:perfiles_usuarios(nombre_completo)" : "*").order("fecha", { ascending: false }).order("created_at", { ascending: false }).limit(200),
    ]);
    return { stock, productos, ajustes: req(ajustes) as unknown as AjusteStock[] };
  });
  const [modal, setModal] = useState<{ abierto: boolean; producto: Producto | null }>({ abierto: false, producto: null });
  const [form, setForm] = useState({ fecha: hoyPeru(), producto_id: "", tipo: "DEGUSTACION" as AjusteStock["tipo"], sentido: "-1", cantidad: "", motivo: "" });
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<AjusteStock | null>(null);

  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(datos?.stock);
  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const { productos } = datos;
  const stock = datos.stock.filter((s) => pasa(marcaDe(s)));
  const marcaPorId = new Map(datos.stock.map((s) => [s.id, marcaDe(s)]));
  const ajustes = datos.ajustes.filter((a) => pasa(marcaPorId.get(a.producto_id) ?? ""));
  const nombre = new Map(productos.map((p) => [p.id, p]));
  const tipos = puedeEditar ? TIPOS : { DEGUSTACION: "Degustación / entrega de muestra" };
  const tot = (k: keyof StockFila, de = stock) => de.reduce((s, x) => s + Number(x[k] ?? 0), 0);

  async function registrarAjuste(e: React.FormEvent) {
    e.preventDefault();
    const n = Math.abs(parseInt(form.cantidad, 10));
    if (!form.producto_id || !n) return avisar("error", "Elige el producto y la cantidad de latas.");
    const tipo = puedeEditar ? form.tipo : "DEGUSTACION";
    const cantidad = tipo === "AJUSTE" ? n * Number(form.sentido) : -n;
    setGuardando(true);
    const { error } = await sb().from("ajustes_stock").insert({
      fecha: form.fecha, producto_id: form.producto_id, tipo, cantidad, motivo: form.motivo.trim() || null,
    });
    setGuardando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Movimiento registrado");
    setForm({ ...form, cantidad: "", motivo: "" });
    recargar();
  }

  async function eliminarAjuste() {
    if (!borrar) return;
    const { error } = await sb().from("ajustes_stock").delete().eq("id", borrar.id);
    setBorrar(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Movimiento eliminado");
    recargar();
  }

  function exportar() {
    exportarExcel("Inventario_FYP", [
      { nombre: "Stock", filas: stock.map((s) => ({
        SKU: s.sku, Producto: s.nombre, Marca: marcaDe(s), Línea: lineaDe(s), "Stock inicial": s.stock_inicial, "Entradas por lotes": s.entradas_lotes,
        "Salidas ventas unidad/caja": s.salidas_individuales, "Salidas ventas pack": s.salidas_pack, Degustaciones: s.degustaciones,
        Mermas: s.mermas, Ajustes: s.ajustes, "Stock actual": s.stock_actual, "Cajas equivalentes": s.cajas_equivalentes,
        Estado: s.estado, ...(verCostos ? { "Costo prom. lata": s.costo_promedio_lata, "Valor stock al costo": s.valor_stock_costo } : {}) })) },
      { nombre: "Movimientos", filas: ajustes.map((a) => ({
        Fecha: a.fecha, Producto: nombre.get(a.producto_id)?.nombre, Marca: marcaPorId.get(a.producto_id), Tipo: TIPOS[a.tipo], Latas: a.cantidad, Motivo: a.motivo,
        ...(auditoria ? { "Registrado por": a.registrado?.nombre_completo ?? "" } : {}) })) },
    ]);
  }

  return (
    <>
      <Encabezado titulo="Inventario"
        descripcion="El stock baja solo con cada venta, degustación o merma."
        acciones={<>
          <Boton variante="secundario" onClick={exportar}><Download className="h-4 w-4" /> Exportar</Boton>
          {can("inventario", "crear") && puedeEditar && <Boton onClick={() => setModal({ abierto: true, producto: null })}><Plus className="h-4 w-4" /> Nuevo producto</Boton>}
        </>} />
      <AvisoSoloLectura modulo="inventario" texto="Stock en solo lectura · puedes registrar degustaciones y entregas de muestras" />

      <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} />
      <Tarjeta titulo="Stock por producto" sinPadding>
        <Tabla id="inventario">
          <table className="tabla">
            <thead><tr>
              <th>Producto</th><th data-detalle className="num">Stock inicial</th><th data-detalle className="num">Compras</th><th data-detalle className="num">Ventas</th>
              <th data-detalle className="num">Ventas en pack</th><th data-detalle className="num">Degustaciones</th><th data-detalle className="num">Mermas</th><th data-detalle className="num">Ajustes</th>
              <th className="num">Stock actual</th><th data-detalle className="num">Cajas</th><th>Estado</th>
              {verCostos && <><th data-detalle className="num">Costo por lata</th><th className="num">Valor al costo</th></>}{puedeEditar && <th />}
            </tr></thead>
            <tbody>
              {agruparPorMarca(stock).map((g) => (
                <Fragment key={g.clave}>
                {varias && !marca && (
                  <tr className="bg-slate-50 font-semibold">
                    <td>{g.marca} <span className="text-xs font-normal text-slate-500">{productosDe(g).length} {productosDe(g).length === 1 ? "producto" : "productos"}</span></td>
                    {Array.from({ length: 7 }, (_, i) => <td key={i} />)}<td className="num">{numero(tot("stock_actual", productosDe(g)))}</td>
                    <td className="num">{numero(tot("cajas_equivalentes", productosDe(g)), 2)}</td><td />
                    {verCostos && <><td /><td className="num">{soles(tot("valor_stock_costo", productosDe(g)))}</td></>}{puedeEditar && <td />}
                  </tr>
                )}
                {productosDe(g).map((s) => (
                <tr key={s.id} className={s.activo ? "" : "opacity-50"}>
                  <td>
                    <div className="flex items-center gap-3">
                      {s.imagen_url ? <img src={s.imagen_url} alt="" className="h-10 w-8 object-contain" /> : <span className="h-8 w-8 rounded" style={{ background: s.color_hex }} />}
                      <div>
                        <p className="font-semibold">{s.nombre}</p>
                        <p className="text-xs text-slate-500">{s.sku}{lineaDe(s) && ` · ${lineaDe(s)}`}{s.incluido_en_pack4 ? " · Pack 4" : ""}{!s.activo ? " · inactivo" : ""}</p>
                      </div>
                    </div>
                  </td>
                  <td className="num">{numero(s.stock_inicial)}</td>
                  <td className="num text-emerald-700">+{numero(s.entradas_lotes)}</td>
                  <td className="num text-rose-700">−{numero(s.salidas_individuales)}</td>
                  <td className="num text-rose-700">−{numero(s.salidas_pack)}</td>
                  <td className="num">{numero(s.degustaciones)}</td>
                  <td className="num">{numero(s.mermas)}</td>
                  <td className="num">{s.ajustes > 0 ? "+" : ""}{numero(s.ajustes)}</td>
                  <td className="num text-base font-bold">{numero(s.stock_actual)}</td>
                  <td className="num">{numero(s.cajas_equivalentes, 2)}</td>
                  <td><Insignia color={s.estado === "OK" ? "verde" : s.estado === "AGOTADO" ? "rojo" : "ambar"}>{ESTADOS[s.estado] ?? s.estado}</Insignia></td>
                  {verCostos && <>
                    <td className="num">{s.costo_promedio_lata != null ? soles(s.costo_promedio_lata, 4) : "—"}</td>
                    <td className="num">{soles(s.valor_stock_costo)}</td>
                  </>}
                  {puedeEditar && (
                    <td>
                      <button className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar producto"
                        onClick={() => setModal({ abierto: true, producto: nombre.get(s.id) ?? null })}><Pencil className="h-4 w-4" /></button>
                    </td>
                  )}
                </tr>
                ))}
                </Fragment>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 font-semibold">
                <td className="px-3 py-2">Total</td>
                <td className="num px-3">{numero(tot("stock_inicial"))}</td><td className="num px-3">{numero(tot("entradas_lotes"))}</td>
                <td className="num px-3">{numero(tot("salidas_individuales"))}</td><td className="num px-3">{numero(tot("salidas_pack"))}</td>
                <td className="num px-3">{numero(tot("degustaciones"))}</td><td className="num px-3">{numero(tot("mermas"))}</td>
                <td className="num px-3">{numero(tot("ajustes"))}</td><td className="num px-3">{numero(tot("stock_actual"))}</td>
                <td className="num px-3">{numero(tot("cajas_equivalentes"), 2)}</td><td />
                {verCostos && <><td /><td className="num px-3">{soles(tot("valor_stock_costo"))}</td></>}{puedeEditar && <td />}
              </tr>
            </tfoot>
          </table>
        </Tabla>
      </Tarjeta>

      <div className="mt-6 grid gap-6 xl:grid-cols-[380px_1fr]">
        <Tarjeta titulo={puedeEditar ? "Registrar movimiento" : "Registrar degustación o entrega de muestra"}>
          <form onSubmit={registrarAjuste} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Campo etiqueta="Fecha"><input type="date" className="campo" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} /></Campo>
              <Campo etiqueta="Tipo">
                <select className="campo" value={puedeEditar ? form.tipo : "DEGUSTACION"} onChange={(e) => setForm({ ...form, tipo: e.target.value as AjusteStock["tipo"] })}>
                  {Object.entries(tipos).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </Campo>
            </div>
            <Campo etiqueta="Producto">
              <select required className="campo" value={form.producto_id} onChange={(e) => setForm({ ...form, producto_id: e.target.value })}>
                <option value="">Elige…</option>
                <OpcionesProductos productos={datos.stock.filter((p) => p.activo && (p.id === form.producto_id || pasa(marcaDe(p))))} texto={(p) => p.nombre} />
              </select>
            </Campo>
            <div className="grid grid-cols-2 gap-3">
              {puedeEditar && form.tipo === "AJUSTE" && (
                <Campo etiqueta="Sentido">
                  <select className="campo" value={form.sentido} onChange={(e) => setForm({ ...form, sentido: e.target.value })}>
                    <option value="1">➕ Entra stock</option><option value="-1">➖ Sale stock</option>
                  </select>
                </Campo>
              )}
              <Campo etiqueta="Latas"><input required type="number" min={1} className="campo" value={form.cantidad} onChange={(e) => setForm({ ...form, cantidad: e.target.value })} /></Campo>
            </div>
            <Campo etiqueta="Motivo"><input className="campo" value={form.motivo} onChange={(e) => setForm({ ...form, motivo: e.target.value })} placeholder="Ej. degustación en feria UTP" /></Campo>
            <Boton type="submit" cargando={guardando} className="w-full">Registrar movimiento</Boton>
          </form>
        </Tarjeta>

        <Tarjeta titulo="Movimientos" sinPadding>
          {ajustes.length === 0 ? <div className="p-5"><Vacio>Sin movimientos todavía.</Vacio></div> : (
            <Tabla className="max-h-[420px] overflow-auto">
              <table className="tabla">
                <thead><tr><th>Fecha</th><th data-titulo>Producto</th><th>Tipo</th><th className="num">Latas</th><th>Motivo</th>{auditoria && <th>Registrado por</th>}{puedeEliminar && <th />}</tr></thead>
                <tbody>
                  {ajustes.map((a) => (
                    <tr key={a.id}>
                      <td>{fecha(a.fecha)}</td>
                      <td><span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: nombre.get(a.producto_id)?.color_hex }} /><span>{nombre.get(a.producto_id)?.nombre_corto ?? nombre.get(a.producto_id)?.nombre}{varias && !marca && <span className="block text-xs text-slate-500">{marcaPorId.get(a.producto_id)}</span>}</span></span></td>
                      <td>{TIPOS[a.tipo]}</td>
                      <td className={`num font-semibold ${a.cantidad > 0 ? "text-emerald-700" : "text-rose-700"}`}>{a.cantidad > 0 ? "+" : ""}{a.cantidad}</td>
                      <td className="max-w-[220px] truncate">{a.motivo}</td>
                      {auditoria && <td className="text-xs text-slate-500">{a.registrado?.nombre_completo ? a.registrado.nombre_completo : "—"}</td>}
                      {puedeEliminar && <td><button onClick={() => setBorrar(a)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button></td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Tabla>
          )}
        </Tarjeta>
      </div>

      <ModalProducto abierto={modal.abierto} producto={modal.producto} productos={productos} onCerrar={() => setModal({ abierto: false, producto: null })} onGuardado={recargar} />
      <Confirmar abierto={!!borrar} titulo="Eliminar movimiento" onCancelar={() => setBorrar(null)} onConfirmar={eliminarAjuste}
        mensaje={<>Se deshará este movimiento de <b>{borrar?.cantidad}</b> latas y el stock se recalculará.</>} />
    </>
  );
}
