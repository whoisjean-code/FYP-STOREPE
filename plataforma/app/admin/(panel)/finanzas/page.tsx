"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Copy } from "lucide-react";
import clsx from "clsx";
import { Boton, Cargando, Encabezado, KPI, Tarjeta, Vacio, useAvisos } from "@/components/admin/ui";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { reporteLiquidacion } from "@/lib/pdf/reportes";
import { cargarConfig, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, pct, soles } from "@/lib/formato";
import { usePermissions } from "@/components/admin/Permisos";
import { TIPOS_COSTO, type Configuracion, type Gasto, type LiquidacionLote, type VentaDetalle } from "@/lib/tipos";
import Simulador from "../simulador/page";
import { FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { claveMarca, indiceMarcas, marcasDe, sumarPorMarca } from "@/lib/marcas";
import { rentabilidadPorMarca, type FilaRentabilidad, type ProductoMarca } from "@/lib/rentabilidad";

type Tab = "caja" | "rentabilidad" | "simulador" | "liquidacion";
const TABS: { id: Tab; txt: string; soloAdmin?: boolean }[] = [
  { id: "caja", txt: "Flujo de Caja", soloAdmin: true },
  { id: "rentabilidad", txt: "Rentabilidad" },
  { id: "simulador", txt: "Simulador Inversor" },
  { id: "liquidacion", txt: "Liquidación" },
];
const MEDIOS = ["Yape", "Plin", "Efectivo", "Transferencia"];
const TIPOS: Gasto["tipo_costo"][] = ["FISICO", "RECURRENTE", "UNICO"];
const suma = <T,>(xs: T[], f: (x: T) => number) => xs.reduce((a, x) => a + Number(f(x) ?? 0), 0);

export default function Finanzas() {
  return <Suspense fallback={<Cargando />}><Contenido /></Suspense>;
}

function Contenido() {
  const { can } = usePermissions();
  const admin = can("simulador", "editar");
  const pedida = useSearchParams().get("tab") as Tab | null;
  const visibles = TABS.filter((t) => admin || !t.soloAdmin);
  const tab = visibles.find((t) => t.id === pedida)?.id ?? visibles[0].id;

  return (
    <div>
      <Encabezado titulo="Finanzas" descripcion={admin ? "Caja, rentabilidad y liquidación con los datos reales del sistema." : "Rentabilidad y liquidación de tus lotes asignados (solo lectura)."} />
      <div className="mb-6 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
        {visibles.map((t) => (
          <Link key={t.id} href={`/admin/finanzas?tab=${t.id}`}
            className={clsx("rounded-lg px-4 py-2 text-sm font-semibold transition", tab === t.id ? "bg-marino text-white" : "text-slate-600 hover:bg-slate-100")}>
            {t.txt}
          </Link>
        ))}
      </div>
      {tab === "simulador" ? <Simulador /> : <Datos tab={tab} admin={admin} />}
    </div>
  );
}

function Datos({ tab, admin }: { tab: Tab; admin: boolean }) {
  const { datos, cargando } = useDatos(async () => {
    const [lotes, config, fichas] = await Promise.all([
      sb().from("v_liquidacion_lotes").select("*").order("fecha", { ascending: false }), cargarConfig(),
      sb().from("productos").select("id,marca,fabricante,nombre,nombre_corto").order("orden"),
    ]);
    const productos = (fichas.data ?? []) as ProductoMarca[];
    if (!admin) return { lotes: req(lotes) as LiquidacionLote[], config, ventas: [] as VentaDetalle[], gastos: [] as Gasto[], productos };
    const [ventas, gastos] = await Promise.all([
      sb().from("v_ventas_detalle").select("*"), sb().from("gastos_operativos").select("*"),
    ]);
    return { lotes: req(lotes) as LiquidacionLote[], config, ventas: req(ventas) as VentaDetalle[], gastos: req(gastos) as Gasto[], productos };
  });
  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  if (tab === "caja") return <FlujoCaja {...datos} />;
  if (tab === "rentabilidad") return <Rentabilidad {...datos} admin={admin} />;
  return <Liquidacion lotes={datos.lotes} config={datos.config} variasMarcas={marcasDe(datos.productos).length > 1} />;
}

function FlujoCaja({ ventas, gastos, lotes, productos }: { ventas: VentaDetalle[]; gastos: Gasto[]; lotes: LiquidacionLote[]; productos: ProductoMarca[] }) {
  const cobradas = ventas.filter((v) => v.estado_pago === "Pagado");
  const ingresos = suma(cobradas, (v) => v.total_cobrado);
  const pendiente = suma(ventas.filter((v) => v.estado_pago !== "Pagado"), (v) => v.total_cobrado);
  const mercaderia = suma(lotes, (l) => l.nivel_a_pen);
  const porTipo = Object.fromEntries(TIPOS.map((t) => [t, suma(gastos.filter((g) => g.tipo_costo === t), (g) => g.monto_real)])) as Record<string, number>;
  const egresos = mercaderia + suma(TIPOS, (t) => porTipo[t]);
  const saldo = ingresos - egresos;
  const porMarca = sumarPorMarca(cobradas, indiceMarcas(productos).deVenta, (v) => v.total_cobrado);
  const otrosMedios = cobradas.filter((v) => !MEDIOS.includes(v.medio_pago));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <KPI etiqueta="Ingresos reales" valor={soles(ingresos)} tono="exito" detalle={`${cobradas.length} ventas cobradas · ${soles(pendiente)} por cobrar`} />
        <KPI etiqueta="Egresos reales" valor={soles(egresos)} tono="alerta" detalle="Mercadería + gastos operativos" />
        <KPI etiqueta="Saldo neto real en caja" valor={soles(saldo)} tono={saldo >= 0 ? "exito" : "peligro"} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Tarjeta titulo="Egresos por tipo de costo">
          <Filas filas={[["Mercadería de lotes (compras)", mercaderia], ...TIPOS.map((t) => [TIPOS_COSTO[t] ?? t, porTipo[t]] as [string, number])]} total={egresos} />
        </Tarjeta>
        <Tarjeta titulo="Ingresos cobrados por medio de pago">
          <Filas filas={[...MEDIOS.map((m) => [m, suma(cobradas.filter((v) => v.medio_pago === m), (v) => v.total_cobrado)] as [string, number]),
            ...(otrosMedios.length ? [["Otros", suma(otrosMedios, (v) => v.total_cobrado)] as [string, number]] : [])]} total={ingresos} />
        </Tarjeta>
        {marcasDe(productos).length > 1 && (
          <Tarjeta titulo="Ingresos cobrados por marca">
            <Filas filas={porMarca.map((m) => [m.marca, m.total] as [string, number])} total={ingresos} />
          </Tarjeta>
        )}
      </div>
    </div>
  );
}

function Filas({ filas, total }: { filas: [string, number][]; total: number }) {
  return (
    <table className="tabla">
      <tbody>
        {filas.map(([k, v]) => (
          <tr key={k}><td>{k}</td><td className="num">{soles(v)}</td><td className="num text-xs text-slate-500">{total ? pct((100 * v) / total) : "—"}</td></tr>
        ))}
        <tr className="font-semibold"><td>Total</td><td className="num">{soles(total)}</td><td /></tr>
      </tbody>
    </table>
  );
}

function Rentabilidad({ ventas, lotes, productos, admin }: { ventas: VentaDetalle[]; lotes: LiquidacionLote[]; productos: ProductoMarca[]; admin: boolean }) {
  const { marcas, marca, setMarca, pasa } = useFiltroMarca(productos);
  const { deVenta } = indiceMarcas(productos);
  const visibles = ventas.filter((v) => pasa(deVenta(v)));
  // La tabla por marca siempre compara todas
  const porMarca = { marcas: rentabilidadPorMarca(ventas, productos).marcas, productos: rentabilidadPorMarca(visibles, productos).productos };
  const canales = [...new Set(visibles.map((v) => v.canal))].map((c) => {
    const vs = visibles.filter((v) => v.canal === c);
    return { c, n: vs.length, ingresos: suma(vs, (v) => v.total_cobrado), costo: suma(vs, (v) => v.costo_aplicado), utilidad: suma(vs, (v) => v.ganancia) };
  }).sort((a, b) => b.ingresos - a.ingresos);

  return (
    <div className="space-y-6">
      {admin && <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} className="" />}
      {admin && (
        <Tarjeta titulo="Por canal de venta" sinPadding>
          {canales.length === 0 ? <Vacio>Aún no hay ventas.</Vacio> : (
            <div className="overflow-x-auto"><table className="tabla">
              <thead><tr><th>Canal</th><th className="num">Ventas</th><th className="num">Ingresos</th><th className="num">Costo</th><th className="num">Utilidad</th><th className="num">Margen</th></tr></thead>
              <tbody>{canales.map((r) => (
                <tr key={r.c}><td className="font-semibold">{r.c}</td><td className="num">{r.n}</td><td className="num">{soles(r.ingresos)}</td><td className="num">{soles(r.costo)}</td>
                  <td className="num font-semibold">{soles(r.utilidad)}</td><td className="num">{r.ingresos ? pct((100 * r.utilidad) / r.ingresos) : "—"}</td></tr>
              ))}</tbody>
            </table></div>
          )}
        </Tarjeta>
      )}
      {admin && (
        <div className="grid gap-6 xl:grid-cols-2">
          <TablaRentabilidad titulo="Por marca" filas={porMarca.marcas} resaltada={marca} />
          <TablaRentabilidad titulo="Por sabor o producto" filas={porMarca.productos} conMarca />
        </div>
      )}
      <Tarjeta titulo="Por lote" sinPadding>
        {lotes.length === 0 ? <Vacio>No hay lotes {admin ? "registrados" : "asignados"}.</Vacio> : (
          <div className="overflow-x-auto"><table className="tabla">
            <thead><tr><th>Lote</th><th>Fecha</th><th className="num">Ingresos</th><th className="num">Costo vendido</th><th className="num">Utilidad neta real</th><th className="num">Recuperado</th></tr></thead>
            <tbody>{lotes.map((l) => (
              <tr key={l.id}><td className="font-semibold">{l.codigo_lote}</td><td>{fecha(l.fecha)}</td><td className="num">{soles(l.ventas_total)}</td>
                <td className="num">{soles(l.costo_vendido)}</td><td className="num font-semibold">{soles(l.utilidad_neta)}</td><td className="num">{pct(l.pct_recuperado)}</td></tr>
            ))}</tbody>
          </table></div>
        )}
      </Tarjeta>
    </div>
  );
}

// Ordenada por utilidad: lo de arriba es lo que más conviene volver a comprar.
function TablaRentabilidad({ titulo, filas, conMarca, resaltada }: { titulo: string; filas: FilaRentabilidad[]; conMarca?: boolean; resaltada?: string }) {
  return (
    <Tarjeta titulo={titulo} sinPadding>
      {filas.length === 0 ? <Vacio>Aún no hay ventas.</Vacio> : (
        <div className="overflow-x-auto"><table className="tabla">
          <thead><tr><th>{conMarca ? "Producto" : "Marca"}</th><th className="num">Latas</th><th className="num">Ingresos</th><th className="num">Costo</th><th className="num">Utilidad</th><th className="num">Margen</th></tr></thead>
          <tbody>{filas.map((r) => (
            <tr key={r.clave} className={resaltada && claveMarca(r.nombre) === resaltada ? "bg-amber-50" : ""}>
              <td className="font-semibold">{r.nombre}{conMarca && <span className="block text-xs font-normal text-slate-500">{r.marca}</span>}</td>
              <td className="num">{r.latas}</td><td className="num">{soles(r.ingresos)}</td><td className="num">{soles(r.costo)}</td>
              <td className="num font-semibold">{soles(r.utilidad)}</td><td className="num">{r.margen == null ? "—" : pct(r.margen)}</td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </Tarjeta>
  );
}

function Liquidacion({ lotes, config, variasMarcas }: { lotes: LiquidacionLote[]; config: Configuracion; variasMarcas: boolean }) {
  const avisar = useAvisos();
  const invertido = suma(lotes, (l) => l.inversion_integral_pen);
  const recuperado = Math.min(suma(lotes, (l) => l.cobrado), invertido);
  const utilidad = suma(lotes, (l) => l.utilidad_neta);
  const inversor = suma(lotes, (l) => l.utilidad_inversor);
  const gestor = suma(lotes, (l) => l.utilidad_gestor);
  const pi = config.porcentaje_inversor, pg = config.porcentaje_gestor;

  const texto = [
    variasMarcas ? "*Liquidación FYP CORP (@fypstorepe)*" : "*Liquidación POPPING JACKY · FYP CORP (@fypstorepe)*",
    `Lotes: ${lotes.map((l) => l.codigo_lote).join(", ") || "—"}`,
    "",
    `Capital invertido: ${soles(invertido)}`,
    `Capital recuperado: ${soles(recuperado)} (${invertido ? pct((100 * recuperado) / invertido) : "0%"})`,
    `Utilidad acumulada: ${soles(utilidad)}`,
    `${pi}% Inversor: ${soles(inversor)}`,
    `${pg}% FYP CORP: ${soles(gestor)}`,
  ].join("\n");

  async function copiar() {
    try { await navigator.clipboard.writeText(texto); avisar("ok", "Liquidación copiada. Pégala en WhatsApp."); }
    catch { avisar("error", "No se pudo copiar. Selecciona el texto y cópialo a mano."); }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="grid gap-4 sm:grid-cols-2">
        <KPI etiqueta="Capital invertido" valor={soles(invertido)} />
        <KPI etiqueta="Capital recuperado" valor={soles(recuperado)} detalle={invertido ? `${pct((100 * recuperado) / invertido)} de la inversión` : undefined} />
        <KPI etiqueta="Utilidad acumulada" valor={soles(utilidad)} tono={utilidad >= 0 ? "exito" : "peligro"} />
        <KPI etiqueta="Por recuperar" valor={soles(Math.max(invertido - recuperado, 0))} />
        <KPI etiqueta={`${pi}% Inversor`} valor={soles(inversor)} tono="exito" />
        <KPI etiqueta={`${pg}% FYP CORP`} valor={soles(gestor)} />
      </div>
      <Tarjeta titulo="Mensaje de liquidación" accion={<div className="flex flex-wrap gap-2">
        <BotonPdf nombre="Liquidacion" generar={() => reporteLiquidacion(lotes, { pctInversor: pi, pctGestor: pg })} />
        <Boton onClick={copiar} className="!bg-emerald-600 hover:!bg-emerald-700"><Copy className="h-4 w-4" /> Copiar Liquidación WhatsApp</Boton>
      </div>}>
        <pre className="whitespace-pre-wrap rounded-lg bg-niebla p-4 text-sm">{texto}</pre>
      </Tarjeta>
    </div>
  );
}
