"use client";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Boxes, Coins, Download, Package, PiggyBank, TrendingUp, Wallet } from "lucide-react";
import { Boton, Campo, Cargando, Encabezado, KPI, Tarjeta, mensajeError, useAvisos } from "@/components/admin/ui";
import { GraficoEscalas, GraficoMensual, GraficoRecuperacion } from "@/components/admin/graficos";
import { cargarConfig, cargarEscalas, cargarStock, costoPromedioStock, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, hoyPeru, numero, pct, soles } from "@/lib/formato";
import { avanceMeta } from "@/lib/meta";
import { exportarExcel } from "@/lib/exportar";
import type { Configuracion, Dashboard } from "@/lib/tipos";
import { usePermissions } from "@/components/admin/Permisos";
import { ResumenInversor } from "@/components/admin/ResumenInversor";
import { CentroAlertas } from "@/components/admin/CentroAlertas";
import { ClicsWhatsapp } from "@/components/admin/ClicsWhatsapp";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { claveMarca, indiceMarcas, marcaDe, sumarPorMarca } from "@/lib/marcas";
import { esMarcaEscalas } from "@/lib/asistente";
import { rentabilidadPorMarca, type VentaRentable } from "@/lib/rentabilidad";
import { reporteResumen } from "@/lib/pdf/reportes";

const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Set", "Oct", "Nov", "Dic"];

export default function Resumen() {
  const { rol } = usePermissions();
  return rol === "INVERSOR" ? <ResumenInversor /> : <ResumenCompleto />;
}

function ResumenCompleto() {
  const avisar = useAvisos();
  const { rol } = usePermissions();
  const { datos, cargando, error, recargar } = useDatos(async () => {
    const [dash, stock, config, escalas, mensual, cobros, ventas] = await Promise.all([
      sb().from("v_dashboard").select("*").single(),
      cargarStock(),
      cargarConfig(),
      cargarEscalas(),
      sb().from("v_reporte_mensual").select("*"),
      sb().from("ventas").select("fecha,total_cobrado").eq("estado_pago", "Pagado").order("fecha"),
      sb().from("v_ventas_detalle").select("es_pack_4,producto_id,producto,cantidad_unidades,total_cobrado,costo_aplicado"),
    ]);
    return {
      dash: req(dash) as Dashboard, stock, config, escalas,
      mensual: req(mensual) as { mes: string; ventas: number; costo_vendido: number; gastos: number; compras: number; latas: number }[],
      cobros: req(cobros) as { fecha: string; total_cobrado: number }[],
      ventas: req(ventas) as VentaRentable[],
    };
  });

  const [param, setParam] = useState<Configuracion | null>(null);
  const [guardando, setGuardando] = useState(false);
  useEffect(() => { if (datos) setParam(datos.config); }, [datos]);

  const costoLata = useMemo(() => (datos ? costoPromedioStock(datos.stock) : 0), [datos]);
  // Las escalas de precio son de Popping Jacky: se comparan con su propio costo
  const costoEscalas = useMemo(() => (datos ? costoPromedioStock(datos.stock.filter((s) => esMarcaEscalas(s.marca))) : 0), [datos]);
  const activos = useMemo(() => datos?.stock.filter((s) => s.activo), [datos]);
  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(activos);

  if (cargando && !datos) return <Cargando />;
  if (error || !datos || !param) return <p className="text-rose-600">No se pudo cargar el resumen: {error}</p>;
  const { dash, stock, escalas, mensual, cobros, config, ventas } = datos;
  const upc = param.unidades_por_caja;

  const porEscala = escalas.filter((e) => e.activo).map((e) => ({
    nombre: e.nombre,
    ingreso: +(e.precio_lata * upc).toFixed(2),
    costo: +(costoEscalas * upc).toFixed(2),
    ganancia: +((e.precio_lata - costoEscalas) * upc).toFixed(2),
  }));

  let acum = 0;
  const recuperacion = [{ fecha: "Inicio", cobrado: 0 }, ...cobros.map((c) => ({ fecha: fecha(c.fecha).slice(0, 5), cobrado: +(acum += Number(c.total_cobrado)).toFixed(2) }))];

  const mensualGraf = mensual.map((m) => {
    const [a, mm] = m.mes.split("-");
    return {
      mes: `${MESES[Number(mm) - 1]} ${a.slice(2)}`, ventas: Number(m.ventas), costo: Number(m.costo_vendido),
      gastos: Number(m.gastos), utilidad: +(Number(m.ventas) - Number(m.costo_vendido) - Number(m.gastos)).toFixed(2),
    };
  });

  // Simulación con el precio elegido sobre el stock actual
  const ingresoSim = dash.stock_total_latas * param.precio_simulado;
  const costoSim = dash.stock_total_latas * costoLata;
  const recuperaSim = dash.cobrado + ingresoSim >= dash.inversion_total;

  const vendidoPorMarca = new Map(rentabilidadPorMarca(ventas, stock).marcas.map((m) => [claveMarca(m.nombre), m]));
  const porMarca = sumarPorMarca(activos ?? [], marcaDe, (s) => s.stock_actual).map((m) => ({
    ...m, valor: (activos ?? []).filter((s) => claveMarca(marcaDe(s)) === m.clave).reduce((a, s) => a + Number(s.valor_stock_costo), 0),
    venta: vendidoPorMarca.get(m.clave),
  })).sort((a, b) => (b.venta?.ingresos ?? 0) - (a.venta?.ingresos ?? 0));

  const packProductos = stock.filter((s) => s.activo && s.incluido_en_pack4);
  const minPack = packProductos.length ? Math.min(...packProductos.map((s) => s.stock_actual)) : 0;
  const pctRec = Math.min(100, Number(dash.pct_recuperado ?? 0));

  async function guardarParametros() {
    if (!param) return;
    setGuardando(true);
    const { error } = await sb().from("configuracion_sistema").update({
      tipo_cambio_actual: param.tipo_cambio_actual,
      unidades_por_caja: param.unidades_por_caja,
      porcentaje_inversor: param.porcentaje_inversor,
      porcentaje_gestor: +(100 - param.porcentaje_inversor).toFixed(2),
      precio_simulado: param.precio_simulado,
      whatsapp_oficial: param.whatsapp_oficial.replace(/\D/g, ""),
    }).eq("id", 1);
    setGuardando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Parámetros guardados");
    recargar();
  }

  async function exportarTodo() {
    const [ventas, compras, gastos, crm] = await Promise.all([
      sb().from("v_ventas_detalle").select("*").order("fecha"),
      sb().from("v_lote_costos").select("*").order("fecha"),
      sb().from("gastos_operativos").select("*").order("fecha"),
      sb().from("v_crm_resumen").select("*").order("nombre_negocio"),
    ]);
    const { deVenta } = indiceMarcas(stock);
    exportarExcel("FYP_CORP_reporte", [
      { nombre: "Resumen", filas: Object.entries(dash).map(([k, v]) => ({ Indicador: k, Valor: v })) },
      { nombre: "Stock", filas: stock.map((s) => ({ SKU: s.sku, Producto: s.nombre, Marca: marcaDe(s), "Stock inicial": s.stock_inicial, Entradas: s.entradas_lotes,
        "Ventas unidad": s.salidas_individuales, "Ventas pack": s.salidas_pack, Degustaciones: s.degustaciones, Mermas: s.mermas,
        Ajustes: s.ajustes, "Stock actual": s.stock_actual, Cajas: s.cajas_equivalentes, Estado: s.estado,
        "Costo lata": s.costo_promedio_lata, "Valor al costo": s.valor_stock_costo })) },
      { nombre: "Ventas", filas: ((ventas.data ?? []) as (VentaRentable & Record<string, unknown>)[]).map((v) => ({ ...v, marca: deVenta(v) })) },
      { nombre: "Compras", filas: (compras.data ?? []) as Record<string, unknown>[] },
      { nombre: "Gastos", filas: (gastos.data ?? []) as Record<string, unknown>[] },
      { nombre: "CRM", filas: (crm.data ?? []) as Record<string, unknown>[] },
      { nombre: "Mensual", filas: mensualGraf },
    ]);
  }

  return (
    <>
      <Encabezado
        titulo="Resumen Ejecutivo"
        descripcion="Todo se calcula en vivo con tus ventas, compras, gastos y ajustes de stock."
        acciones={<><Boton variante="secundario" onClick={exportarTodo}><Download className="h-4 w-4" /> Exportar todo a Excel</Boton>
          <BotonPdf nombre="Resumen_ejecutivo" etiqueta="Reporte PDF" variante="primario" generar={() => reporteResumen(dash, stock, mensualGraf)} /></>}
      />

      <CentroAlertas />

      <MetaDelMes meta={Number(config.meta_ventas_mes ?? 0)} mensual={mensual} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KPI etiqueta="Stock disponible" icono={<Boxes className="h-5 w-5" />}
          valor={`${numero(dash.stock_total_latas)} latas`} detalle={`${numero(dash.stock_total_cajas, 2)} cajas equivalentes · ${soles(dash.valor_stock_costo)} al costo`} />
        <KPI etiqueta="Packs de 4 sabores armables hoy" icono={<Package className="h-5 w-5" />}
          tono={dash.packs_armables < 12 ? "alerta" : "normal"}
          valor={numero(dash.packs_armables)}
          detalle={dash.cuello_botella ? <span className="inline-flex items-center gap-1 font-semibold text-amber-700"><AlertTriangle className="h-3.5 w-3.5" /> Cuello de botella: {dash.cuello_botella}</span> : "—"} />
        <KPI etiqueta="Cobrado en caja" icono={<Wallet className="h-5 w-5" />} tono="exito"
          valor={soles(dash.cobrado)} detalle={`Vendido ${soles(dash.ventas_total)} · por cobrar ${soles(dash.por_cobrar)}`} />
        <KPI etiqueta="Saldo por recuperar" icono={<PiggyBank className="h-5 w-5" />}
          tono={dash.saldo_por_recuperar > 0 ? "peligro" : "exito"}
          valor={soles(dash.saldo_por_recuperar)} detalle={`Inversión total ${soles(dash.inversion_total)}`}>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pctRec}%` }} />
          </div>
          <p className="mt-1 text-xs font-semibold text-slate-600">{pct(dash.pct_recuperado ?? 0)} recuperado</p>
        </KPI>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KPI etiqueta="Utilidad neta acumulada" icono={<TrendingUp className="h-5 w-5" />} tono={dash.utilidad_neta >= 0 ? "normal" : "peligro"}
          valor={soles(dash.utilidad_neta)} detalle={`Ventas − costo vendido (${soles(dash.costo_vendido)}) − gastos (${soles(dash.gastos_operativos)})`} />
        <KPI etiqueta={`Inversor (${numero(config.porcentaje_inversor)}%)`} icono={<Coins className="h-5 w-5" />} valor={soles(dash.utilidad_inversor)} detalle="Su parte de la utilidad" />
        <KPI etiqueta={`Gestor FYP (${numero(config.porcentaje_gestor)}%)`} icono={<Coins className="h-5 w-5" />} valor={soles(dash.utilidad_gestor)} detalle="Tu parte de la utilidad" />
        <KPI etiqueta="Latas vendidas" valor={numero(dash.latas_vendidas)} detalle={`${numero(dash.num_ventas)} ventas · ticket promedio ${soles(dash.num_ventas ? dash.ventas_total / dash.num_ventas : 0)}`} />
      </div>

      {varias && (
        <Tarjeta titulo="Por marca" className="mt-6" sinPadding>
          <div className="overflow-x-auto"><table className="tabla">
            <thead><tr><th>Marca</th><th className="num">Productos</th><th className="num">Stock</th><th className="num">Valor al costo</th><th className="num">Vendido</th><th className="num">Utilidad</th></tr></thead>
            <tbody>{porMarca.map((m) => (
              <tr key={m.clave}>
                <td className="font-semibold">{m.marca}</td><td className="num">{m.filas}</td><td className="num">{numero(m.total)}</td><td className="num">{soles(m.valor)}</td>
                <td className="num font-semibold">{soles(m.venta?.ingresos ?? 0)}</td><td className="num">{soles(m.venta?.utilidad ?? 0)}</td>
              </tr>
            ))}</tbody>
          </table></div>
        </Tarjeta>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Tarjeta titulo="Stock por producto" className="xl:col-span-1">
          <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} />
          <ul className="space-y-3">
            {stock.filter((s) => s.activo && pasa(marcaDe(s))).map((s) => {
              const cuello = s.incluido_en_pack4 && s.stock_actual === minPack;
              const max = Math.max(...stock.map((x) => x.stock_actual), 1);
              return (
                <li key={s.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium">
                      <span className="h-3 w-3 rounded-full" style={{ background: s.color_hex }} />
                      <span>{s.nombre_corto ?? s.nombre}{varias && !marca && <span className="block text-xs font-normal text-slate-500">{marcaDe(s)}</span>}</span>
                      {cuello && <span className="rounded bg-amber-100 px-1.5 text-[10px] font-bold uppercase text-amber-800">limita packs</span>}
                    </span>
                    <span className="tabular-nums font-semibold">{numero(s.stock_actual)} <span className="font-normal text-slate-400">({numero(s.cajas_equivalentes, 2)} cj)</span></span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full" style={{ width: `${Math.max(0, (s.stock_actual / max) * 100)}%`, background: s.color_hex }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Tarjeta>

        <Tarjeta titulo="Parámetros globales" className="xl:col-span-2"
          accion={<Boton onClick={guardarParametros} cargando={guardando}>Guardar parámetros</Boton>}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Campo etiqueta="Tipo de cambio (S/ por US$)">
              <input type="number" step="0.001" min="0" className="campo" value={param.tipo_cambio_actual}
                onChange={(e) => setParam({ ...param, tipo_cambio_actual: Number(e.target.value) })} />
            </Campo>
            <Campo etiqueta="Unidades por caja">
              <input type="number" min="1" className="campo" value={param.unidades_por_caja}
                onChange={(e) => setParam({ ...param, unidades_por_caja: Number(e.target.value) })} />
            </Campo>
            <Campo etiqueta="% Inversor" ayuda={`Gestor FYP: ${numero(100 - param.porcentaje_inversor, 2)}%`}>
              <input type="number" min="0" max="100" step="0.5" className="campo" value={param.porcentaje_inversor}
                onChange={(e) => setParam({ ...param, porcentaje_inversor: Math.min(100, Math.max(0, Number(e.target.value))) })} />
            </Campo>
            <Campo etiqueta="WhatsApp oficial (web)">
              <input className="campo" value={param.whatsapp_oficial}
                onChange={(e) => setParam({ ...param, whatsapp_oficial: e.target.value })} />
            </Campo>
          </div>
          <div className="mt-5 rounded-xl bg-niebla p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="etiqueta !mb-0">Precio simulado por lata</span>
              <span className="font-display text-2xl font-extrabold">{soles(param.precio_simulado)}</span>
            </div>
            <input type="range" min={5} max={8} step={0.5} value={param.precio_simulado} className="mt-2 w-full accent-marino"
              onChange={(e) => setParam({ ...param, precio_simulado: Number(e.target.value) })} />
            <div className="mt-1 flex justify-between text-xs text-slate-400"><span>S/ 5.00</span><span>S/ 8.00</span></div>
            <p className="mt-3 text-sm text-slate-600">
              Si vendes las <b>{numero(dash.stock_total_latas)}</b> latas en stock a {soles(param.precio_simulado)}: ingresas <b>{soles(ingresoSim)}</b>,
              ganas <b>{soles(ingresoSim - costoSim)}</b> sobre su costo y{" "}
              {recuperaSim
                ? <b className="text-emerald-700">recuperas toda la inversión (sobran {soles(dash.cobrado + ingresoSim - dash.inversion_total)})</b>
                : <b className="text-rose-700">aún faltarían {soles(dash.inversion_total - dash.cobrado - ingresoSim)} para recuperar la inversión</b>}.
            </p>
          </div>
        </Tarjeta>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Tarjeta titulo={`Ingresos vs. costos por escala de precio${varias ? " de Popping Jacky" : ""} (por caja de ${upc}, costo ${soles(costoEscalas)}/lata)`}>
          <GraficoEscalas datos={porEscala} />
        </Tarjeta>
        <Tarjeta titulo="Avance de recuperación de capital">
          <GraficoRecuperacion datos={recuperacion} meta={Number(dash.inversion_total)} />
        </Tarjeta>
      </div>

      {rol === "ADMIN" && <ClicsWhatsapp className="mt-6" />}

      <Tarjeta titulo="Reporte mensual" className="mt-6">
        {mensualGraf.length ? <GraficoMensual datos={mensualGraf} /> : <p className="text-sm text-slate-500">Aún no hay movimientos.</p>}
      </Tarjeta>
    </>
  );
}

// Avance de la meta de ventas del mes (Configuración → Meta de ventas del mes, migración 19).
function MetaDelMes({ meta, mensual }: { meta: number; mensual: { mes: string; ventas: number }[] }) {
  const hoy = hoyPeru();
  const vendido = Number(mensual.find((m) => m.mes.slice(0, 7) === hoy.slice(0, 7))?.ventas ?? 0);
  const [a, m, d] = hoy.split("-").map(Number);
  const av = avanceMeta(meta, vendido, new Date(a, m - 1, d));
  if (!av) return null;
  const color = av.cumplida ? "bg-emerald-500" : av.atrasada ? "bg-amber-500" : "bg-oro";
  return (
    <Tarjeta titulo="Meta de ventas del mes" className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <p className="text-2xl font-bold">{soles(av.vendido)} <span className="text-base font-normal text-slate-500">de {soles(av.meta)}</span></p>
        <p className="text-sm font-semibold text-slate-600">{pct(av.pct)} · pasó el {pct(av.pctMes)} del mes</p>
      </div>
      <div className="relative mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${Math.min(100, av.pct)}%` }} />
        <div className="absolute inset-y-0 w-0.5 bg-slate-500" style={{ left: `${Math.min(100, av.pctMes)}%` }} title="Donde deberías ir hoy" />
      </div>
      <p className="mt-2 text-sm text-slate-600">
        {av.cumplida ? "Meta cumplida 🎉" : `Faltan ${soles(av.falta)}: unos ${soles(av.porDia)} por día en los ${av.diasRestantes} días que quedan · a este ritmo cierras en ${soles(av.proyeccion)}`}
      </p>
    </Tarjeta>
  );
}
