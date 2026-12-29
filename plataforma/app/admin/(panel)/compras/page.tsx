"use client";
import { useState } from "react";
import { AlertTriangle, Download, Eye, Pencil, Plus, Trash2, TrendingDown, TrendingUp } from "lucide-react";
import { Boton, Cargando, Confirmar, Encabezado, Insignia, KPI, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { Tabla } from "@/components/admin/Tabla";
import { ModalLote } from "@/components/admin/ModalLote";
import { ModalGasto } from "@/components/admin/ModalGasto";
import { cargarConfig, cargarProductos, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, numero, pct, soles, usd } from "@/lib/formato";
import { exportarExcel } from "@/lib/exportar";
import { EtiquetaMarca, FiltroMarca, useFiltroMarca, useMarcaContenido } from "@/components/admin/Marcas";
import { indiceMarcas } from "@/lib/marcas";
import { TIPOS_COSTO, type Gasto, type Lote, type LoteCosto, type LoteResumen } from "@/lib/tipos";

const UMBRAL_ALERTA = 10; // % de variación que dispara alerta

export default function Compras() {
  const avisar = useAvisos();
  const { datos, cargando, recargar } = useDatos(async () => {
    const [lotes, costos, gastos, productos, config] = await Promise.all([
      sb().from("v_lotes_resumen").select("*").order("fecha", { ascending: false }),
      sb().from("v_lote_costos").select("*").order("sku"),
      sb().from("gastos_operativos").select("*").order("fecha", { ascending: false }),
      cargarProductos(), cargarConfig(),
    ]);
    return { lotes: req(lotes) as LoteResumen[], costos: req(costos) as LoteCosto[], gastos: req(gastos) as Gasto[], productos, config };
  });
  const [sel, setSel] = useState<string | null>(null);
  const [modalLote, setModalLote] = useState<{ abierto: boolean; lote: Lote | null }>({ abierto: false, lote: null });
  const [modalGasto, setModalGasto] = useState<{ abierto: boolean; gasto: Gasto | null }>({ abierto: false, gasto: null });
  const [borrarLote, setBorrarLote] = useState<LoteResumen | null>(null);
  const [borrarGasto, setBorrarGasto] = useState<Gasto | null>(null);
  const [filtroNivel, setFiltroNivel] = useState<string>("");

  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(datos?.productos);
  const marcaGasto = useMarcaContenido("gastos_operativos");
  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const { costos, gastos, productos, config } = datos;
  const { deVenta: marcaCosto } = indiceMarcas(productos);
  const marcasLote = (id: string) => [...new Set(costos.filter((c) => c.lote_id === id).map(marcaCosto))];
  // Con una marca elegida: los lotes que la traen y, en el detalle, solo sus productos
  const lotes = marca ? datos.lotes.filter((l) => marcasLote(l.id).some(pasa)) : datos.lotes;
  const loteSel = lotes.find((l) => l.id === (sel ?? lotes[0]?.id));
  const detalle = costos.filter((c) => c.lote_id === loteSel?.id && pasa(marcaCosto(c)));
  const codigoLote = new Map(datos.lotes.map((l) => [l.id, l.codigo_lote]));
  const nivel = (t: Gasto["tipo_costo"], campo: "monto_real" | "monto_presupuestado") =>
    gastos.filter((g) => g.tipo_costo === t).reduce((s, g) => s + Number(g[campo]), 0);
  const totalA = datos.lotes.reduce((s, l) => s + Number(l.nivel_a_pen), 0) + gastos.filter((g) => g.tipo_costo === "FISICO" && !g.lote_id).reduce((s, g) => s + Number(g.monto_real), 0);
  const gastosFiltrados = gastos.filter((g) => (!filtroNivel || g.tipo_costo === filtroNivel) && marcaGasto.pasa(g));

  async function eliminarLote() {
    if (!borrarLote) return;
    const { error } = await sb().from("lotes_compras").delete().eq("id", borrarLote.id);
    setBorrarLote(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Lote eliminado");
    setSel(null);
    recargar();
  }
  async function eliminarGasto() {
    if (!borrarGasto) return;
    const { error } = await sb().from("gastos_operativos").delete().eq("id", borrarGasto.id);
    setBorrarGasto(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Gasto eliminado");
    recargar();
  }

  function exportar() {
    exportarExcel("Compras_Costos_FYP", [
      { nombre: "Lotes", filas: lotes.map((l) => ({ Lote: l.codigo_lote, Fecha: l.fecha, Marcas: marcasLote(l.id).join(", "), Proveedor: l.proveedor, Factura: l.factura_ref,
        Cajas: l.cajas, Latas: l.latas, "Total US$": l.total_usd, "T.C.": l.tipo_cambio, "Mercadería S/": l.mercaderia_pen, "Flete S/": l.flete_total_pen,
        Transportista: l.transportista, "Nivel A (físico)": l.nivel_a_pen, "Nivel B (recurrente)": l.nivel_b_pen, "Nivel C (único)": l.nivel_c_pen,
        "Inversión integral": l.inversion_integral_pen, "Costo lata físico": l.costo_lata_fisico, "Costo lata integral": l.costo_lata_integral })) },
      { nombre: "Costos por SKU", filas: costos.filter((c) => pasa(marcaCosto(c))).map((c) => ({ Lote: c.codigo_lote, Marca: marcaCosto(c), SKU: c.sku, Producto: c.producto, Cajas: c.cajas, Latas: c.latas,
        "US$ caja (c/IGV)": c.costo_caja_usd, "US$ caja base": c.costo_caja_usd_base, "Total US$": c.total_usd, "Mercadería S/": c.mercaderia_pen,
        "Flete prorrateado": c.flete_prorrateado_pen, "Costo físico": c.costo_fisico_pen, "Costo caja puesto Huancayo": c.costo_caja_puesto_pen,
        "Costo lata puesto Huancayo": c.costo_lata_puesto_pen })) },
      { nombre: "Gastos", filas: gastos.map((g) => ({ Fecha: g.fecha, Concepto: g.concepto, ...(marcaGasto.activa ? { Marca: g.marca ?? "General" } : {}), Categoría: g.categoria, Nivel: TIPOS_COSTO[g.tipo_costo],
        Lote: g.lote_id ? codigoLote.get(g.lote_id) : "", Presupuestado: g.monto_presupuestado, Real: g.monto_real, "Medio de pago": g.medio_pago,
        Comprobante: g.comprobante, Notas: g.notas })) },
    ]);
  }

  const Var = ({ v }: { v: number | null }) => v == null ? <span className="text-slate-400">—</span> : (
    <span className={`inline-flex items-center gap-1 font-semibold ${Math.abs(v) >= UMBRAL_ALERTA ? "text-rose-700" : v > 0 ? "text-amber-700" : "text-emerald-700"}`}>
      {v > 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}{v > 0 ? "+" : ""}{pct(v)}
      {Math.abs(v) >= UMBRAL_ALERTA && <AlertTriangle className="h-3.5 w-3.5" />}
    </span>
  );

  return (
    <>
      <Encabezado titulo="Compras y costos" descripcion="Lo que compraste, lo que gastaste y cuánto te cuesta cada lata."
        acciones={<>
          <Boton variante="secundario" onClick={exportar}><Download className="h-4 w-4" /> Exportar</Boton>
          <Boton variante="secundario" onClick={() => setModalGasto({ abierto: true, gasto: null })}><Plus className="h-4 w-4" /> Gasto</Boton>
          <Boton onClick={() => setModalLote({ abierto: true, lote: null })}><Plus className="h-4 w-4" /> Registrar compra</Boton>
        </>} />

      <div className="kpis xl:grid-cols-4">
        <KPI etiqueta="Productos y flete" valor={soles(totalA)} detalle="Nivel A, costo de la mercadería" />
        <KPI etiqueta="Gastos de operación" valor={soles(nivel("RECURRENTE", "monto_real"))} detalle={`Nivel B, previsto ${soles(nivel("RECURRENTE", "monto_presupuestado"))}`} />
        <KPI etiqueta="Gastos únicos" valor={soles(nivel("UNICO", "monto_real"))} detalle={`Nivel C, previsto ${soles(nivel("UNICO", "monto_presupuestado"))}`} />
        <KPI etiqueta="Total invertido" tono="alerta" valor={soles(totalA + nivel("RECURRENTE", "monto_real") + nivel("UNICO", "monto_real"))} detalle={`Suma de todo, en ${datos.lotes.length} ${datos.lotes.length === 1 ? "lote" : "lotes"}`} />
      </div>

      <FiltroMarca marcas={marcas} valor={marca} onChange={(m) => { setMarca(m); setSel(null); }} className="mt-6" />
      <Tarjeta className={varias ? "mt-4" : "mt-6"} titulo="Lotes de compra" sinPadding>
        {lotes.length === 0 ? <div className="p-5"><Vacio>{marca ? "Aún no registras compras de esta marca." : "Aún no registras compras."}</Vacio></div> : (
          <Tabla id="lotes">
            <table className="tabla">
              <thead><tr><th>Lote</th><th>Fecha</th><th>Proveedor / factura</th><th className="num">Cajas</th><th data-detalle className="num">Total US$</th><th data-detalle className="num">T.C.</th>
                <th data-detalle className="num">Mercadería S/</th><th data-detalle className="num">Flete</th><th className="num">Productos y flete</th><th className="num">Costo por lata</th>
                <th data-detalle className="num">Gastos de operación</th><th data-detalle className="num">Gastos únicos</th><th className="num">Total invertido</th><th data-detalle className="num">Costo por lata con gastos</th><th /></tr></thead>
              <tbody>
                {lotes.map((l) => (
                  <tr key={l.id} className={l.id === loteSel?.id ? "bg-sky-50" : ""}>
                    <td className="font-semibold">{l.codigo_lote}{varias && <span className="block text-xs font-normal text-slate-500">{marcasLote(l.id).join(", ")}</span>}</td>
                    <td>{fecha(l.fecha)}</td>
                    <td><p className="max-w-[220px] truncate">{l.proveedor}</p><p className="text-xs text-slate-500">{l.factura_ref}{l.transportista ? ` · ${l.transportista}` : ""}</p></td>
                    <td className="num">{numero(l.cajas)}</td>
                    <td className="num">{usd(l.total_usd)}</td>
                    <td className="num">{numero(l.tipo_cambio, 3)}</td>
                    <td className="num">{soles(l.mercaderia_pen)}</td>
                    <td className="num">{soles(Number(l.flete_total_pen) + Number(l.otros_fisicos_pen))}</td>
                    <td className="num font-semibold">{soles(l.nivel_a_pen)}</td>
                    <td className="num font-bold">{soles(l.costo_lata_fisico, 4)}</td>
                    <td className="num">{soles(l.nivel_b_pen)}</td>
                    <td className="num">{soles(l.nivel_c_pen)}</td>
                    <td className="num font-semibold">{soles(l.inversion_integral_pen)}</td>
                    <td className="num">{soles(l.costo_lata_integral, 4)}</td>
                    <td className="whitespace-nowrap">
                      <button onClick={() => setSel(l.id)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Ver detalle"><Eye className="h-4 w-4" /></button>
                      <button onClick={() => setModalLote({ abierto: true, lote: l })} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => setBorrarLote(l)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tabla>
        )}
      </Tarjeta>

      {loteSel && (
        <Tarjeta className="mt-6" titulo={`Costo por producto del ${loteSel.codigo_lote}`} sinPadding>
          <Tabla id="costos-lote">
            <table className="tabla">
              <thead><tr><th>Producto</th><th className="num">Cajas</th><th data-detalle className="num">Latas</th><th data-detalle className="num">US$ por caja con IGV</th><th data-detalle className="num">US$ por caja sin IGV</th>
                <th data-detalle className="num">Total US$</th><th data-detalle className="num">Mercadería S/</th><th data-detalle className="num">Flete</th><th className="num">Costo total</th>
                <th className="num">Por caja</th><th className="num">Por lata</th></tr></thead>
              <tbody>
                {detalle.map((c) => (
                  <tr key={c.detalle_id}>
                    <td><span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color_hex }} /><span>{c.sku} · {c.producto}{varias && !marca && <span className="block text-xs text-slate-500">{marcaCosto(c)}</span>}</span></span></td>
                    <td className="num">{c.cajas}</td><td className="num">{c.latas}</td>
                    <td className="num">{usd(c.costo_caja_usd)}</td><td className="num text-slate-500">{usd(c.costo_caja_usd_base)}</td>
                    <td className="num">{usd(c.total_usd)}</td><td className="num">{soles(c.mercaderia_pen)}</td>
                    <td className="num">{soles(c.flete_prorrateado_pen)}</td><td className="num">{soles(c.costo_fisico_pen)}</td>
                    <td className="num font-semibold">{soles(c.costo_caja_puesto_pen)}</td><td className="num font-bold">{soles(c.costo_lata_puesto_pen, 4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tabla>
        </Tarjeta>
      )}

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Tarjeta titulo="Gastos operativos" sinPadding accion={
          <select className="campo sm:!w-auto sm:!py-1.5" value={filtroNivel} onChange={(e) => setFiltroNivel(e.target.value)}>
            <option value="">Todos los tipos</option>
            {Object.entries(TIPOS_COSTO).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>}>
          <FiltroMarca marcas={marcaGasto.marcas} valor={marcaGasto.marca} onChange={marcaGasto.setMarca} className="px-5 py-3" />
          {gastosFiltrados.length === 0 ? <div className="p-5"><Vacio>Sin gastos.</Vacio></div> : (
            <Tabla id="gastos" className="max-h-[480px] overflow-auto">
              <table className="tabla">
                <thead><tr><th>Fecha</th><th data-titulo>Concepto</th><th>Tipo</th><th data-detalle>Lote</th><th data-detalle className="num">Previsto</th><th className="num">Real</th><th /></tr></thead>
                <tbody>
                  {gastosFiltrados.map((g) => (
                    <tr key={g.id}>
                      <td>{fecha(g.fecha)}</td>
                      <td><p className="font-medium">{g.concepto} <EtiquetaMarca control={marcaGasto} fila={g} /></p><p className="text-xs text-slate-500">{g.categoria}</p></td>
                      <td><Insignia color={g.tipo_costo === "FISICO" ? "azul" : g.tipo_costo === "RECURRENTE" ? "morado" : "ambar"}>{g.tipo_costo === "FISICO" ? "Producto" : g.tipo_costo === "RECURRENTE" ? "Operación" : "Único"}</Insignia></td>
                      <td className="text-xs">{g.lote_id ? codigoLote.get(g.lote_id) : "General"}</td>
                      <td className="num text-slate-500">{soles(g.monto_presupuestado)}</td>
                      <td className={`num font-semibold ${Number(g.monto_real) === 0 ? "text-amber-600" : ""}`}>{soles(g.monto_real)}</td>
                      <td className="whitespace-nowrap">
                        <button onClick={() => setModalGasto({ abierto: true, gasto: g })} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => setBorrarGasto(g)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Tabla>
          )}
        </Tarjeta>

        <Tarjeta titulo="Comparación entre lotes" sinPadding>
          {lotes.length < 2 ? (
            <div className="p-5"><Vacio>Con 2 o más lotes verás aquí la variación del precio por caja en US$ y del flete, con alertas si cambian más de {UMBRAL_ALERTA}%.</Vacio></div>
          ) : (
            <Tabla>
              <table className="tabla">
                <thead><tr><th>Lote</th><th className="num">US$/caja</th><th className="num">Var.</th><th className="num">Flete/caja</th><th className="num">Var.</th></tr></thead>
                <tbody>
                  {[...lotes].reverse().map((l) => (
                    <tr key={l.id}>
                      <td><p className="font-semibold">{l.codigo_lote}</p><p className="text-xs text-slate-500">{l.lote_anterior ? `vs ${l.lote_anterior}` : "Base"}</p></td>
                      <td className="num">{usd(l.precio_caja_usd_prom)}</td><td className="num"><Var v={l.var_precio_caja_pct} /></td>
                      <td className="num">{soles(l.flete_por_caja_pen)}</td><td className="num"><Var v={l.var_flete_pct} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Tabla>
          )}
        </Tarjeta>
      </div>

      <ModalLote abierto={modalLote.abierto} lote={modalLote.lote} productos={productos} tipoCambio={config.tipo_cambio_actual} igv={config.igv}
        onCerrar={() => setModalLote({ abierto: false, lote: null })} onGuardado={recargar} />
      <ModalGasto abierto={modalGasto.abierto} gasto={modalGasto.gasto} lotes={datos.lotes} marca={marcaGasto} onCerrar={() => setModalGasto({ abierto: false, gasto: null })} onGuardado={recargar} />
      <Confirmar abierto={!!borrarLote} titulo="Eliminar lote" onCancelar={() => setBorrarLote(null)} onConfirmar={eliminarLote}
        mensaje={<>Se borrará <b>{borrarLote?.codigo_lote}</b> con su detalle; el stock bajará {numero(borrarLote?.latas)} latas. Las ventas ya registradas conservan su costo.</>} />
      <Confirmar abierto={!!borrarGasto} titulo="Eliminar gasto" onCancelar={() => setBorrarGasto(null)} onConfirmar={eliminarGasto}
        mensaje={<>Se borrará el gasto <b>{borrarGasto?.concepto}</b>.</>} />
    </>
  );
}
