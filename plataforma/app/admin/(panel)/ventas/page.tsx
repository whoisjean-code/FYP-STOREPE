"use client";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, Banknote, CheckCircle2, ChevronDown, Download, Landmark, Plus, Smartphone, X, Zap } from "lucide-react";
import { CentroAlertas } from "@/components/admin/CentroAlertas";
import { Boton, Campo, Cargando, Confirmar, Encabezado, KPI, Seccion, Tarjeta, mensajeError, useAvisos } from "@/components/admin/ui";
import { HistorialVentas } from "@/components/admin/HistorialVentas";
import { FILTRO_INICIAL, filtrarVentas, type FiltroHistorial } from "@/lib/historialVentas";
import { cargarConfig, cargarEscalas, cargarStock, cargarStockOperativo, sb } from "@/lib/consultas";
import { usePermissions } from "@/components/admin/Permisos";
import { ModalSolicitarCorreccion, PanelCorrecciones, ultimaPorVenta, useCorrecciones } from "@/components/admin/CorreccionesVentas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, hoyPeru, numero, pct, soles } from "@/lib/formato";
import { calcularVenta } from "@/lib/calculos";
import { OpcionesProductos, useFiltroMarca } from "@/components/admin/Marcas";
import { indiceMarcas, sugeridoDeProducto } from "@/lib/marcas";
import { exportarExcel } from "@/lib/exportar";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { reporteVentas } from "@/lib/pdf/reportes";
import { CANALES, MEDIOS_PAGO, type LoteCosto, type VentaDetalle } from "@/lib/tipos";

const PACK = "PACK4";
type Form = {
  id: string | null; fecha: string; cliente: string; canal: string; producto: string; presentacion: "UNIDAD" | "CAJA";
  cantidad: string; precio: string; precioManual: boolean; total: string; totalManual: boolean; medio_pago: string;
  estado_pago: "Pagado" | "Pendiente"; lote_id: string; vendedor: string; notas: string;
};
const nuevo = (): Form => ({
  id: null, fecha: hoyPeru(), cliente: "", canal: CANALES[0], producto: "", presentacion: "UNIDAD", cantidad: "1",
  precio: "", precioManual: false, total: "", totalManual: false, medio_pago: "Yape", estado_pago: "Pagado",
  lote_id: "", vendedor: "Farid", notas: "",
});

type Arqueo = { grupo_pago: string; monto: number; operaciones: number };
const GRUPOS = ["Yape / Plin", "Efectivo", "Transferencia BCP"];

const REGISTRAR = "/admin/ventas", HISTORIAL = "/admin/ventas?tab=historial";

export default function Ventas() {
  return <Suspense fallback={<Cargando />}><VentasConPestanas /></Suspense>;
}

function VentasConPestanas() {
  const router = useRouter();
  const enHistorial = useSearchParams().get("tab") === "historial";
  const avisar = useAvisos();
  const { can, perfil } = usePermissions();
  const verCostos = can("ventas", "costos");
  const auditoria = can("ventas", "auditoria");
  const puedeEditar = can("ventas", "editar");
  const puedeEliminar = can("ventas", "eliminar");
  // VENDEDOR no edita ventas: pide la corrección al administrador
  const puedeSolicitar = !puedeEditar && can("ventas", "crear");
  const { correcciones, recargarCorrecciones } = useCorrecciones();
  const [solicitar, setSolicitar] = useState<VentaDetalle | null>(null);
  const vendedorPorDefecto = perfil?.nombre_completo ?? "";
  const { datos, cargando, recargar } = useDatos(async () => {
    if (!verCostos) {
      // VENDEDOR: solo sus ventas, sin costos, ganancia ni reparto; arqueo del día
      const [ventas, stock, escalas, config, crm] = await Promise.all([
        sb().from("v_ventas_vendedor").select("*").order("fecha", { ascending: false }).order("created_at", { ascending: false }),
        cargarStockOperativo(), cargarEscalas(), cargarConfig(),
        sb().from("crm_clientes").select("id,nombre_negocio").order("nombre_negocio"),
      ]);
      const propias = req(ventas) as VentaDetalle[];
      const hoy = hoyPeru();
      const arqueo: Arqueo[] = GRUPOS.map((g) => {
        const del = propias.filter((v) => v.fecha === hoy && v.estado_pago === "Pagado" && v.grupo_pago === g);
        return { grupo_pago: g, monto: del.reduce((a, v) => a + Number(v.total_cobrado), 0), operaciones: del.length };
      });
      return {
        ventas: propias, stock, escalas, config, arqueo, dash: null,
        crm: req(crm) as { id: string; nombre_negocio: string }[],
        lotes: [] as { id: string; codigo_lote: string }[],
        costosLote: [] as Pick<LoteCosto, "lote_id" | "producto_id" | "costo_lata_puesto_pen">[],
      };
    }
    const [ventas, stock, escalas, config, arqueo, dash, crm, lotes, costosLote] = await Promise.all([
      sb().from("v_ventas_detalle").select("*").order("fecha", { ascending: false }).order("created_at", { ascending: false }),
      cargarStock(), cargarEscalas(), cargarConfig(),
      sb().from("v_arqueo").select("*"),
      sb().from("v_dashboard").select("cobrado,inversion_total,pct_recuperado,saldo_por_recuperar,por_cobrar").single(),
      sb().from("crm_clientes").select("id,nombre_negocio").order("nombre_negocio"),
      sb().from("lotes_compras").select("id,codigo_lote").order("fecha", { ascending: false }),
      sb().from("v_lote_costos").select("lote_id,producto_id,costo_lata_puesto_pen"),
    ]);
    return {
      ventas: req(ventas) as VentaDetalle[], stock, escalas, config,
      arqueo: req(arqueo) as Arqueo[],
      dash: req(dash) as { cobrado: number; inversion_total: number; pct_recuperado: number | null; saldo_por_recuperar: number; por_cobrar: number } | null,
      crm: req(crm) as { id: string; nombre_negocio: string }[],
      lotes: req(lotes) as { id: string; codigo_lote: string }[],
      costosLote: req(costosLote) as Pick<LoteCosto, "lote_id" | "producto_id" | "costo_lata_puesto_pen">[],
    };
  });
  const [f, setF] = useState<Form>(() => ({ ...nuevo(), vendedor: vendedorPorDefecto || "Farid" }));
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<VentaDetalle | null>(null);
  // Desde Chats WhatsApp: /admin/ventas?cliente=Nombre precarga el cliente
  useEffect(() => {
    const cliente = new URLSearchParams(window.location.search).get("cliente");
    if (cliente) setF((x) => ({ ...x, cliente }));
  }, []);
  // Volver al historial sin guardar descarta la edición: "Nueva venta" siempre empieza en blanco
  useEffect(() => {
    if (enHistorial) setF((x) => (x.id ? { ...nuevo(), vendedor: vendedorPorDefecto || "Farid" } : x));
  }, [enHistorial, vendedorPorDefecto]);
  const [filtro, setFiltro] = useState<FiltroHistorial>(FILTRO_INICIAL);
  const [masDatos, setMasDatos] = useState(false);

  const calc = useMemo(() => {
    if (!datos) return null;
    const { stock, escalas, config, costosLote } = datos;
    const pack = f.producto === PACK;
    const packProd = stock.filter((s) => s.activo && s.incluido_en_pack4);
    const prod = stock.find((s) => s.id === f.producto);
    const cant = Math.max(0, parseInt(f.cantidad, 10) || 0);
    const upc = prod?.unidades_por_caja ?? config.unidades_por_caja;
    const latas = pack ? cant * packProd.length : f.presentacion === "CAJA" ? cant * upc : cant;
    const sugerido = sugeridoDeProducto(prod, f.canal, pack, latas, escalas, upc);
    const precio = f.precioManual ? Number(f.precio) : sugerido ?? 0;
    const costoDe = (pid: string) => {
      const l = f.lote_id ? costosLote.find((c) => c.lote_id === f.lote_id && c.producto_id === pid) : null;
      return Number(l?.costo_lata_puesto_pen ?? stock.find((s) => s.id === pid)?.costo_promedio_lata ?? 0);
    };
    const costoLata = pack ? packProd.reduce((a, s) => a + costoDe(s.id), 0) / Math.max(1, packProd.length) : prod ? costoDe(prod.id) : 0;
    const r = calcularVenta(latas, precio, costoLata, config.porcentaje_inversor, f.totalManual ? Number(f.total) : null);
    // Stock disponible (al editar, se suma lo que ya tenía la venta original)
    const original = f.id ? datos.ventas.find((v) => v.id === f.id) : null;
    const faltantes = (pack ? packProd : prod ? [prod] : []).filter((s) => {
      const devuelve = original ? (original.es_pack_4 ? (original.cantidad_packs ?? 0) : original.producto_id === s.id ? original.cantidad_unidades : 0) : 0;
      return s.stock_actual + devuelve < (pack ? cant : latas);
    });
    return { pack, latas, precio, sugerido, costoLata, ...r, faltantes, packProd };
  }, [datos, f]);

  const { marcas, marca, setMarca, pasa } = useFiltroMarca(datos?.stock);
  const { deVenta } = useMemo(() => indiceMarcas(datos?.stock ?? []), [datos]);
  const filtradas = useMemo(() => filtrarVentas(datos?.ventas ?? [], filtro, hoyPeru()), [datos, filtro]);
  const lista = marca ? filtradas.filter((v) => pasa(deVenta(v))) : filtradas;

  if (cargando && !datos) return <Cargando />;
  if (!datos || !calc) return null;
  const { stock, config, arqueo, dash, crm, lotes } = datos;

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (!calc) return;
    if (!f.producto) return avisar("error", "Elige el producto o el Pack 4 Sabores.");
    if (calc.latas <= 0) return avisar("error", "La cantidad debe ser mayor a 0.");
    if (!f.precioManual && calc.sugerido == null) return avisar("error", "Este producto no tiene precio en el catálogo. Escribe el precio.");
    if (!(calc.precio >= 0)) return avisar("error", "Revisa el precio.");
    setGuardando(true);
    const cliente = f.cliente.trim();
    const crmId = crm.find((c) => c.nombre_negocio.toLowerCase() === cliente.toLowerCase())?.id ?? null;
    const fila = {
      fecha: f.fecha, cliente_nombre: cliente || null, crm_cliente_id: crmId,
      canal: calc.pack && f.canal !== "Feria / Evento" ? "Pack 4 Sabores" : f.canal,
      es_pack_4: calc.pack, producto_id: calc.pack ? null : f.producto,
      cantidad_packs: calc.pack ? parseInt(f.cantidad, 10) : null,
      cantidad_unidades: calc.latas, precio_unitario: calc.precio, total_cobrado: calc.total,
      medio_pago: f.medio_pago, estado_pago: f.estado_pago, lote_id: verCostos ? f.lote_id || null : null,
      vendedor: f.vendedor.trim() || null, notas: f.notas.trim() || null,
      ...(f.id ? {} : { pack_productos: null, costo_unitario: null }),
    };
    const r = f.id ? await sb().from("ventas").update(fila).eq("id", f.id) : await sb().from("ventas").insert(fila);
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    avisar("ok", f.id ? "Venta actualizada" : `Venta registrada: ${soles(calc.total)}`);
    // Tras corregir una venta vieja, la siguiente vuelve a ser de hoy
    setF({ ...nuevo(), canal: f.canal, medio_pago: f.medio_pago, vendedor: f.id ? vendedorPorDefecto || "Farid" : f.vendedor, fecha: f.id ? hoyPeru() : f.fecha });
    if (f.id) volverAlHistorial();
    recargar();
  }

  function editar(v: VentaDetalle) {
    const prod = stock.find((s) => s.id === v.producto_id);
    const esCaja = !v.es_pack_4 && prod && v.cantidad_unidades % prod.unidades_por_caja === 0 && v.cantidad_unidades >= prod.unidades_por_caja;
    setF({
      id: v.id, fecha: v.fecha, cliente: v.cliente_nombre ?? "", canal: v.canal, producto: v.es_pack_4 ? PACK : v.producto_id ?? "",
      presentacion: esCaja ? "CAJA" : "UNIDAD",
      cantidad: String(v.es_pack_4 ? v.cantidad_packs : esCaja ? v.cantidad_unidades / prod!.unidades_por_caja : v.cantidad_unidades),
      precio: String(v.precio_unitario), precioManual: true, total: String(v.total_cobrado), totalManual: true,
      medio_pago: v.medio_pago, estado_pago: v.estado_pago, lote_id: v.lote_id ?? "", vendedor: v.vendedor ?? "", notas: v.notas ?? "",
    });
    setMasDatos(true);
    router.push(REGISTRAR);
  }
  const volverAlHistorial = () => { setMasDatos(false); router.push(HISTORIAL); };
  const cancelarEdicion = () => { setF({ ...nuevo(), vendedor: vendedorPorDefecto || "Farid" }); volverAlHistorial(); };

  async function cambiarPago(v: VentaDetalle) {
    const { error } = await sb().from("ventas").update({ estado_pago: v.estado_pago === "Pagado" ? "Pendiente" : "Pagado" }).eq("id", v.id);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", v.estado_pago === "Pagado" ? "La venta quedó por cobrar" : "Venta pagada");
    await recargar();
  }

  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("ventas").delete().eq("id", borrar.id);
    setBorrar(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Venta eliminada; el stock se devolvió");
    recargar();
  }

  const correccionDe = ultimaPorVenta(correcciones);
  const iconos: Record<string, React.ReactNode> = {
    "Yape / Plin": <Smartphone className="h-5 w-5" />, Efectivo: <Banknote className="h-5 w-5" />, "Transferencia BCP": <Landmark className="h-5 w-5" />,
  };
  const pctRec = Math.min(100, Number(dash?.pct_recuperado ?? 0));

  const modales = (
    <>
      <ModalSolicitarCorreccion venta={solicitar} onCerrar={() => setSolicitar(null)} onEnviada={recargarCorrecciones} />
      <Confirmar abierto={!!borrar} titulo="Eliminar venta" onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se eliminará la venta de <b>{borrar?.producto}</b> del {fecha(borrar?.fecha)} por <b>{soles(borrar?.total_cobrado)}</b>. Las latas vuelven al stock.</>} />
    </>
  );

  if (enHistorial) return (
    <>
      <Encabezado titulo="Historial de ventas" descripcion="Toca una venta para ver su detalle." acciones={<>
        <Link href={REGISTRAR} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-tinta px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Nueva venta
        </Link>
        <Boton variante="secundario" onClick={() => exportarExcel("Ventas_FYP", [{ nombre: "Ventas", filas: lista.map((v) => ({
          Fecha: v.fecha, Cliente: v.cliente_nombre, Canal: v.canal, Marca: deVenta(v), Producto: v.producto, Packs: v.cantidad_packs, Latas: v.cantidad_unidades,
          "Precio unit.": v.precio_unitario, "Total cobrado": v.total_cobrado, "Medio de pago": v.medio_pago, Estado: v.estado_pago,
          ...(verCostos ? {
            "Costo unit.": v.costo_unitario, "Costo aplicado": v.costo_aplicado, "Ganancia libre": v.ganancia,
            [`${config.porcentaje_inversor}% Inversor`]: v.parte_inversor, [`${config.porcentaje_gestor}% Gestor FYP`]: v.parte_gestor,
            Lote: v.codigo_lote } : {}),
          Vendedor: v.vendedor, ...(auditoria ? { "Registrado por": v.registrado_por_nombre } : {}), Notas: v.notas })) }])}>
          <Download className="h-4 w-4" /> Excel
        </Boton>
        <BotonPdf nombre={verCostos ? "Reporte_ventas" : "Mis_ventas"} generar={() => reporteVentas(lista, {
          verCostos, marcaDe: deVenta, titulo: verCostos ? "Reporte de ventas" : "Mis ventas", arqueo: dash ? undefined : arqueo })} />
      </>} />
      {puedeEditar && <PanelCorrecciones className="mb-5" correcciones={correcciones} ventas={datos.ventas} onEditar={editar} onCambio={recargarCorrecciones} />}
      <HistorialVentas todas={datos.ventas} ventas={filtradas} lista={lista} filtro={filtro} onFiltro={setFiltro} marcas={marcas} marca={marca} onMarca={setMarca} marcaDe={deVenta}
        correccionDe={correccionDe} verCostos={verCostos} verRegistro={auditoria} pctInversor={config.porcentaje_inversor} pctGestor={config.porcentaje_gestor}
        onEditar={puedeEditar ? editar : undefined} onEliminar={puedeEliminar ? setBorrar : undefined}
        onCorregir={puedeSolicitar ? setSolicitar : undefined} onCambiarPago={puedeEditar ? cambiarPago : undefined} />
      {modales}
    </>
  );

  return (
    <>
      <Encabezado titulo={f.id ? "Editar venta" : "Nueva venta"} descripcion={f.id ? "Guarda los cambios para volver al historial." : verCostos ? "El costo, la ganancia y el reparto se calculan solos." : "Registra la venta y revisa tu caja del día."} acciones={f.id
        ? <Boton variante="secundario" onClick={cancelarEdicion}><X className="h-4 w-4" /> Cancelar edición</Boton>
        : <>
          <Link href="/admin/ventas/rapida" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-tinta px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            <Zap className="h-4 w-4 text-amber-300" /> Venta rápida
          </Link>
        {!dash && <BotonPdf nombre="Arqueo_del_dia" etiqueta="Arqueo del día" generar={() => reporteVentas(datos.ventas.filter((v) => v.fecha === hoyPeru()), {
          verCostos: false, marcaDe: deVenta, titulo: "Arqueo de caja del día", subtitulo: `Día ${fecha(hoyPeru())}`, arqueo })} />}
        </>} />
      {!can("resumen", "ver") && <CentroAlertas />}
      {puedeEditar && !f.id && <PanelCorrecciones className="mb-5" correcciones={correcciones} ventas={datos.ventas} onEditar={editar} onCambio={recargarCorrecciones} />}

      <Tarjeta>
        <form onSubmit={guardar} className="grid grid-cols-2 items-start gap-x-3 gap-y-4 md:gap-4 md:grid-cols-4">
          <Campo etiqueta="Producto" className="col-span-2 md:col-span-1">
            <select required className="campo" value={f.producto} onChange={(e) => {
              const producto = e.target.value;
              setF((x) => ({ ...x, producto, precioManual: false, totalManual: false,
                canal: producto === PACK && x.canal !== "Feria / Evento" ? "Pack 4 Sabores" : producto !== PACK && x.canal === "Pack 4 Sabores" ? CANALES[0] : x.canal }));
            }}>
              <option value="">Elige…</option>
              <option value={PACK}>🎁 Pack 4 Sabores (1 de c/u)</option>
              <OpcionesProductos productos={stock.filter((s) => s.activo)} texto={(s) => `${s.nombre} — ${s.stock_actual} en stock`} />
            </select>
          </Campo>
          {!calc.pack && (
            <Campo etiqueta="Vender por">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
                {(["UNIDAD", "CAJA"] as const).map((p) => (
                  <button type="button" key={p} onClick={() => setF((x) => ({ ...x, presentacion: p, precioManual: false, totalManual: false }))}
                    className={`rounded-md py-1.5 text-sm font-semibold ${f.presentacion === p ? "bg-white shadow" : "text-slate-500"}`}>
                    {p === "UNIDAD" ? "Unidad" : "Caja"}
                  </button>
                ))}
              </div>
            </Campo>
          )}
          <Campo etiqueta={calc.pack ? "Cantidad de packs" : f.presentacion === "CAJA" ? "Cantidad de cajas" : "Cantidad de latas"} ayuda={calc.pack || f.presentacion === "CAJA" ? `Son ${numero(calc.latas)} latas` : undefined} className={calc.pack ? "col-span-2 md:col-span-1" : ""}>
            <input type="number" min={1} required className="campo" value={f.cantidad} onChange={(e) => setF((x) => ({ ...x, cantidad: e.target.value, totalManual: false }))} />
          </Campo>
          <Campo etiqueta="Cliente">
            <input className="campo" list="clientes-crm" value={f.cliente} onChange={(e) => set("cliente", e.target.value)} placeholder="Público" />
            <datalist id="clientes-crm">{crm.map((c) => <option key={c.id} value={c.nombre_negocio} />)}</datalist>
          </Campo>
          <Campo etiqueta="Fecha"><input type="date" required className="campo" value={f.fecha} onChange={(e) => set("fecha", e.target.value)} /></Campo>
          <Campo etiqueta="Precio por lata (S/)" ayuda={calc.sugerido != null ? <>Sugerido: {soles(calc.sugerido)} {f.precioManual && <button type="button" className="font-semibold text-sky-700 underline" onClick={() => setF((x) => ({ ...x, precioManual: false, totalManual: false }))}>usar</button>}</> : f.producto ? "Sin precio en el catálogo: escríbelo" : undefined}>
            <input type="number" step="0.01" min={0} className="campo" value={f.precioManual ? f.precio : calc.precio || ""}
              onChange={(e) => setF((x) => ({ ...x, precio: e.target.value, precioManual: true, totalManual: false }))} />
          </Campo>
          <Campo etiqueta="Total cobrado (S/)" ayuda={f.totalManual ? <button type="button" className="font-semibold text-sky-700 underline" onClick={() => set("totalManual", false)}>recalcular</button> : "Se calcula solo"}>
            <input type="number" step="0.01" min={0} className="campo font-semibold" value={f.totalManual ? f.total : calc.total}
              onChange={(e) => setF((x) => ({ ...x, total: e.target.value, totalManual: true }))} />
          </Campo>
          <Campo etiqueta="Medio de pago">
            <select className="campo" value={f.medio_pago} onChange={(e) => set("medio_pago", e.target.value)}>{MEDIOS_PAGO.map((m) => <option key={m}>{m}</option>)}</select>
          </Campo>
          <Campo etiqueta="¿Ya pagó?">
            <select className="campo" value={f.estado_pago} onChange={(e) => set("estado_pago", e.target.value as Form["estado_pago"])}><option value="Pagado">Pagado</option><option value="Pendiente">Por cobrar</option></select>
          </Campo>
          <Campo etiqueta="Dónde se vendió" className="col-span-2 md:col-span-1">
            <select className="campo" value={f.canal} onChange={(e) => {
              const canal = e.target.value;
              setF((x) => ({ ...x, canal, precioManual: false, totalManual: false, producto: canal === "Pack 4 Sabores" ? PACK : x.producto === PACK ? "" : x.producto }));
            }}>
              {CANALES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Campo>
          <button type="button" aria-expanded={masDatos} onClick={() => setMasDatos(!masDatos)}
            className="col-span-2 flex min-h-11 items-center gap-2 text-left text-sm font-semibold text-slate-700 hover:text-slate-950 md:col-span-4">
            <ChevronDown className={`h-4 w-4 transition-transform ${masDatos ? "rotate-180" : ""}`} /> {verCostos ? "Vendedor, lote y notas" : "Vendedor y notas"}
          </button>
          {masDatos && <>
          <Campo etiqueta="Vendedor"><input className="campo" value={f.vendedor} onChange={(e) => set("vendedor", e.target.value)} /></Campo>
          {verCostos && (
            <Campo etiqueta="Lote (costo)" ayuda="Vacío = costo promedio">
              <select className="campo" value={f.lote_id} onChange={(e) => set("lote_id", e.target.value)}>
                <option value="">Promedio de lotes</option>
                {lotes.map((l) => <option key={l.id} value={l.id}>{l.codigo_lote}</option>)}
              </select>
            </Campo>
          )}
          <Campo etiqueta="Notas" className="col-span-2"><input className="campo" value={f.notas} onChange={(e) => set("notas", e.target.value)} /></Campo>
          </>}

          <div className="col-span-2 rounded-xl bg-niebla p-4 md:col-span-4">
            <div className={`grid gap-3 text-sm ${verCostos ? "grid-cols-2 sm:grid-cols-5" : "grid-cols-2"}`}>
              {(verCostos ? [
                ["Total cobrado", soles(calc.total), "text-marino"],
                [`Costo (${soles(calc.costoLata)} por lata)`, soles(calc.costo), "text-slate-600"],
                ["Ganancia", soles(calc.ganancia), calc.ganancia >= 0 ? "text-emerald-700" : "text-rose-700"],
                [`${numero(config.porcentaje_inversor)}% inversor`, soles(calc.inversor), "text-slate-700"],
                [`${numero(config.porcentaje_gestor)}% FYP CORP`, soles(calc.gestor), "text-slate-700"],
              ] : [
                ["Total cobrado", soles(calc.total), "text-marino"],
                ["Latas", numero(calc.latas), "text-slate-700"],
              ]).map(([k, v, c]) => (
                <div key={k}><p className="text-xs text-slate-500">{k}</p><p className={`font-display text-xl font-extrabold tabular-nums ${c}`}>{v}</p></div>
              ))}
            </div>
            {calc.pack && <p className="mt-3 text-xs text-slate-600">Se descontará {f.cantidad || 0} lata(s) de cada sabor: {calc.packProd.map((s) => s.nombre_corto ?? s.nombre).join(", ")}.</p>}
            {calc.faltantes.length > 0 && (
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-amber-700">
                <AlertTriangle className="h-4 w-4" /> Stock insuficiente de {calc.faltantes.map((s) => `${s.nombre_corto ?? s.nombre} (${s.stock_actual})`).join(", ")}. Puedes registrarla igual.
              </p>
            )}
          </div>
          <div className="col-span-2 md:col-span-4">
            <Boton type="submit" cargando={guardando} variante="exito" className="w-full py-3 text-base md:w-auto md:px-10">
              <CheckCircle2 className="h-5 w-5" /> {f.id ? "Guardar cambios" : "Registrar venta"}
            </Boton>
          </div>
        </form>
      </Tarjeta>

      {!f.id && (
        <Seccion titulo={dash ? "Cobrado hasta hoy" : "Tu caja de hoy"}>
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {arqueo.map((a) => (
          <KPI key={a.grupo_pago} etiqueta={dash ? a.grupo_pago : `${a.grupo_pago} · hoy`} icono={iconos[a.grupo_pago]} valor={soles(a.monto)} detalle={`${a.operaciones} operaciones cobradas`} />
        ))}
        {dash ? (
          <KPI etiqueta="Meta: recuperar inversión" tono={pctRec >= 100 ? "exito" : "normal"} valor={pct(dash.pct_recuperado ?? 0)}
            detalle={`${soles(dash.cobrado)} de ${soles(dash.inversion_total)} · por cobrar ${soles(dash.por_cobrar)}`}>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${pctRec}%` }} /></div>
          </KPI>
        ) : (
          <KPI etiqueta="Arqueo del día" tono="exito" valor={soles(arqueo.reduce((a, x) => a + x.monto, 0))}
            detalle={`${arqueo.reduce((a, x) => a + x.operaciones, 0)} ventas cobradas hoy`} />
        )}
      </div>
        </Seccion>
      )}
      {modales}
    </>
  );
}
