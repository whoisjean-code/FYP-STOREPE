"use client";
import { PiggyBank, TrendingUp, Wallet } from "lucide-react";
import { Cargando, Encabezado, Insignia, KPI, Tarjeta, Vacio } from "@/components/admin/ui";
import { Tabla } from "@/components/admin/Tabla";
import { GraficoRecuperacion } from "@/components/admin/graficos";
import { AvisoSoloLectura, usePermissions } from "@/components/admin/Permisos";
import { cargarConfig, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, numero, pct, soles } from "@/lib/formato";
import { FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { indiceMarcas, type ProductoConMarca } from "@/lib/marcas";
import type { LiquidacionLote } from "@/lib/tipos";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { reporteInversor } from "@/lib/pdf/reportes";

type VentaLote = {
  id: string; fecha: string; lote_id: string; codigo_lote: string; producto: string | null; canal: string;
  latas: number; total_cobrado: number; estado_pago: string;
};

// Resumen Ejecutivo simplificado para el INVERSOR: solo el avance de sus lotes.
export function ResumenInversor() {
  const { lotesAsignados } = usePermissions();
  const { datos, cargando, error } = useDatos(async () => {
    const [liq, cobros, config, ventas, productos] = await Promise.all([
      sb().from("v_liquidacion_lotes").select("*").order("fecha"),
      sb().from("v_cobros_lote").select("lote_id,fecha,cobrado").order("fecha"),
      cargarConfig(),
      sb().rpc("ventas_de_mis_lotes"),
      sb().from("productos").select("id,nombre,nombre_corto,marca,fabricante").order("orden"),
    ]);
    return {
      lotes: req(liq) as LiquidacionLote[],
      cobros: req(cobros) as { lote_id: string; fecha: string; cobrado: number }[],
      config, productos: (productos.data ?? []) as ProductoConMarca[],
      // Si la función aún no existe en la base, la sección simplemente no se muestra.
      ventas: ventas.error ? null : (ventas.data as VentaLote[]),
    };
  });

  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(datos?.productos);
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudo cargar el resumen: {error}</p>;
  const { lotes, cobros, config, ventas } = datos;
  const { deNombre } = indiceMarcas(datos.productos);
  const visibles = (ventas ?? []).filter((v) => pasa(deNombre(v.producto)));
  const total = (k: keyof LiquidacionLote) => lotes.reduce((a, l) => a + Number(l[k] ?? 0), 0);
  const inversion = total("inversion_integral_pen");
  const cobrado = total("cobrado");
  const pctRec = inversion ? Math.min(100, (100 * cobrado) / inversion) : 0;

  let acum = 0;
  const porFecha = new Map<string, number>();
  cobros.forEach((c) => porFecha.set(c.fecha, (porFecha.get(c.fecha) ?? 0) + Number(c.cobrado)));
  const curva = [{ fecha: "Inicio", cobrado: 0 },
    ...[...porFecha.entries()].sort(([a], [b]) => a.localeCompare(b))
      .map(([f, m]) => ({ fecha: fecha(f).slice(0, 5), cobrado: +(acum += m).toFixed(2) }))];

  return (
    <>
      <Encabezado titulo="Resumen de tu inversión"
        descripcion={`Avance de recuperación y ventas de ${lotesAsignados.map((l) => l.codigo_lote).join(", ") || "tus lotes"}. Se actualiza en vivo con cada venta.`}
        acciones={lotes.length > 0 && <BotonPdf nombre="Estado_de_mi_inversion" etiqueta="Estado de mi inversión (PDF)" variante="primario"
          generar={() => reporteInversor(lotes, ventas, { pctInversor: config.porcentaje_inversor, pctGestor: config.porcentaje_gestor })} />} />
      <AvisoSoloLectura modulo="resumen" texto="Solo lectura · solo ves los lotes que tienes asignados" />

      {lotes.length === 0 ? <Vacio>Aún no tienes lotes asignados. Pide al administrador que te asigne tu lote.</Vacio> : (
        <>
          <div className="kpis xl:grid-cols-4">
            <KPI etiqueta="Cobrado" icono={<Wallet className="h-5 w-5" />} tono="exito" valor={soles(cobrado)}
              detalle={`Vendido ${soles(total("ventas_total"))} · por cobrar ${soles(total("por_cobrar"))}`} />
            <KPI etiqueta="Inversión total" valor={soles(inversion)} detalle={`${numero(total("cajas"))} cajas · ${numero(total("latas"))} latas`} />
            <KPI etiqueta="Capital por devolver" icono={<PiggyBank className="h-5 w-5" />}
              tono={total("saldo_por_recuperar") > 0 ? "peligro" : "exito"} valor={soles(total("saldo_por_recuperar"))}>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pctRec}%` }} />
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-600">{pct(pctRec)} recuperado</p>
            </KPI>
            <KPI etiqueta={`Tu utilidad (${numero(config.porcentaje_inversor)}%)`} icono={<TrendingUp className="h-5 w-5" />}
              valor={soles(total("utilidad_inversor"))} detalle={`${numero(total("latas_vendidas"))} latas vendidas`} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
            <Tarjeta titulo="Avance de recuperación de capital">
              <GraficoRecuperacion datos={curva} meta={inversion} />
            </Tarjeta>
            <Tarjeta titulo="Detalle por lote" sinPadding>
              <Tabla>
                <table className="tabla">
                  <thead><tr><th>Lote</th><th className="num">Inversión</th><th className="num">Cobrado</th>
                    <th className="num">Por devolver</th><th className="num">Avance</th><th className="num">Latas vendidas</th>
                    <th className="num">Tu utilidad</th></tr></thead>
                  <tbody>
                    {lotes.map((l) => (
                      <tr key={l.id}>
                        <td><p className="font-semibold">{l.codigo_lote}</p><p className="text-xs text-slate-500">{fecha(l.fecha)}</p></td>
                        <td className="num">{soles(l.inversion_integral_pen)}</td>
                        <td className="num font-semibold text-emerald-700">{soles(l.cobrado)}</td>
                        <td className="num">{soles(l.saldo_por_recuperar)}</td>
                        <td className="num">{pct(l.pct_recuperado ?? 0)}</td>
                        <td className="num">{numero(l.latas_vendidas)} / {numero(l.latas)}</td>
                        <td className="num font-semibold">{soles(l.utilidad_inversor)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Tabla>
            </Tarjeta>
          </div>

          {ventas && (
            <Tarjeta className="mt-6" titulo={`Ventas de tus lotes (${visibles.length})`} sinPadding>
              <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} className="px-5 py-3" />
              {visibles.length === 0 ? <div className="p-5"><Vacio>Todavía no hay ventas registradas en tus lotes.</Vacio></div> : (
                <Tabla className="max-h-[480px] overflow-auto">
                  <table className="tabla">
                    <thead><tr><th>Fecha</th><th>Lote</th><th>Producto</th><th>Canal</th><th className="num">Latas</th>
                      <th className="num">Cobrado</th><th>Pago</th></tr></thead>
                    <tbody>
                      {visibles.map((v) => (
                        <tr key={v.id}>
                          <td>{fecha(v.fecha)}</td>
                          <td className="font-semibold">{v.codigo_lote}</td>
                          <td>{v.producto ?? "—"}{varias && <span className="block text-xs text-slate-500">{deNombre(v.producto)}</span>}</td>
                          <td className="text-xs">{v.canal}</td>
                          <td className="num">{numero(v.latas)}</td>
                          <td className="num font-semibold">{soles(v.total_cobrado)}</td>
                          <td><Insignia color={v.estado_pago === "Pagado" ? "verde" : "ambar"}>{v.estado_pago}</Insignia></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Tabla>
              )}
            </Tarjeta>
          )}
        </>
      )}
    </>
  );
}
