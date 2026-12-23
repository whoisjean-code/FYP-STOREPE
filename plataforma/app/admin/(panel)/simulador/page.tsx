"use client";
import { useEffect, useMemo, useState } from "react";
import { Download, RotateCcw, Save } from "lucide-react";
import { Boton, Campo, Cargando, Encabezado, Insignia, KPI, Tarjeta, mensajeError, useAvisos } from "@/components/admin/ui";
import { GraficoSimulacion } from "@/components/admin/graficos";
import { cargarConfig, cargarEscalas, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { numero, pct, soles } from "@/lib/formato";
import { matrizMargenes, simularMezcla } from "@/lib/calculos";
import { exportarExcel } from "@/lib/exportar";
import type { Dashboard, Escala, LiquidacionLote, LoteResumen } from "@/lib/tipos";
import { AvisoSoloLectura, usePermissions } from "@/components/admin/Permisos";

export default function Simulador() {
  const avisar = useAvisos();
  const { can, lotesAsignados } = usePermissions();
  const editable = can("simulador", "editar");
  const { datos, cargando, recargar } = useDatos(async () => {
    if (!editable) {
      // INVERSOR: solo sus lotes asignados (filtrados por la vista en Supabase)
      const [liq, escalas, config] = await Promise.all([
        sb().from("v_liquidacion_lotes").select("*").order("fecha", { ascending: false }), cargarEscalas(), cargarConfig(),
      ]);
      const filas = req(liq) as LiquidacionLote[];
      const s = (k: keyof LiquidacionLote) => filas.reduce((a, f) => a + Number(f[k] ?? 0), 0);
      const inversion = s("inversion_integral_pen");
      const dash = {
        cobrado: s("cobrado"), inversion_total: inversion, saldo_por_recuperar: s("saldo_por_recuperar"),
        pct_recuperado: inversion ? +(100 * s("cobrado") / inversion).toFixed(2) : 0,
        utilidad_inversor: s("utilidad_inversor"), utilidad_gestor: s("utilidad_gestor"),
      } as Dashboard;
      return { lotes: filas as unknown as LoteResumen[], escalas, config, dash };
    }
    const [lotes, escalas, config, dash] = await Promise.all([
      sb().from("v_lotes_resumen").select("*").order("fecha", { ascending: false }),
      cargarEscalas(), cargarConfig(), sb().from("v_dashboard").select("*").single(),
    ]);
    return { lotes: req(lotes) as LoteResumen[], escalas, config, dash: req(dash) as Dashboard };
  });
  const [loteId, setLoteId] = useState("");
  const [base, setBase] = useState<"integral" | "fisico">("integral");
  const [mezcla, setMezcla] = useState<Record<string, number>>({});
  const [precios, setPrecios] = useState<Escala[]>([]);
  const [guardando, setGuardando] = useState(false);
  useEffect(() => { if (datos) { setPrecios(datos.escalas); if (!loteId && datos.lotes[0]) setLoteId(datos.lotes[0].id); } }, [datos, loteId]);

  const lote = datos?.lotes.find((l) => l.id === loteId);
  const activos = precios.filter((e) => e.activo);
  const inversion = lote ? Number(base === "integral" ? lote.inversion_integral_pen : lote.nivel_a_pen) : 0;
  const upc = datos?.config.unidades_por_caja ?? 24;
  const costoLata = lote && lote.latas ? inversion / lote.latas : 0;
  const matriz = useMemo(() => matrizMargenes(activos, costoLata, inversion, upc), [activos, costoLata, inversion, upc]);
  const sim = useMemo(() => simularMezcla(activos, mezcla, lote?.cajas ?? 0, inversion, datos?.config.porcentaje_inversor ?? 20, upc),
    [activos, mezcla, lote, inversion, datos, upc]);

  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const { lotes, config, dash } = datos;

  async function guardarPrecios() {
    if (!editable) return;
    setGuardando(true);
    for (const e of precios) {
      const { error } = await sb().from("escalas_precio").update({ precio_lata: Number(e.precio_lata), nota: e.nota, activo: e.activo }).eq("id", e.id);
      if (error) { setGuardando(false); return avisar("error", mensajeError(error)); }
    }
    setGuardando(false);
    avisar("ok", "Matriz de precios guardada (también se actualiza en la web)");
    recargar();
  }

  function repartirTodo(codigo: string) {
    if (!lote) return;
    setMezcla({ [codigo]: lote.cajas });
  }

  return (
    <>
      <Encabezado titulo="Matriz de Precios & Simulador Inversor"
        descripcion="Márgenes por escala, punto de equilibrio y simulación de cuánto capital y utilidad recibe el inversor según cómo vendas las cajas del lote. Las escalas de precio son de Popping Jacky."
        acciones={<Boton variante="secundario" onClick={() => exportarExcel("Simulacion_Inversor_FYP", [
          { nombre: "Matriz de precios", filas: matriz.map((m) => ({ Escala: m.nombre, "Precio lata": m.precio_lata, "Precio venta": m.precio_venta,
            "Costo lata": m.costo_lata, "Ganancia lata": m.ganancia_lata, "Margen %": m.margen_pct, "Ganancia por caja": m.ganancia_caja,
            "Equilibrio (latas)": m.equilibrio_latas, "Equilibrio (cajas)": m.equilibrio_cajas })) },
          { nombre: "Simulación", filas: [...sim.detalle.map((d) => ({ Concepto: d.nombre, Cajas: d.cajas, Latas: d.latas, Monto: d.ingreso })),
            { Concepto: "INGRESOS", Cajas: sim.cajas_asignadas, Latas: sim.latas_vendidas, Monto: sim.ingresos },
            { Concepto: "Inversión del lote", Monto: sim.inversion }, { Concepto: "Capital devuelto al inversor", Monto: sim.capital_devuelto },
            { Concepto: "Utilidad", Monto: sim.utilidad }, { Concepto: `Inversor ${config.porcentaje_inversor}%`, Monto: sim.utilidad_inversor },
            { Concepto: `FYP CORP ${config.porcentaje_gestor}%`, Monto: sim.utilidad_gestor }, { Concepto: "Total para el inversor", Monto: sim.total_inversor }] },
        ])}><Download className="h-4 w-4" /> Exportar</Boton>} />
      <AvisoSoloLectura modulo="simulador" texto={`Solo lectura · ${lotesAsignados.map((l) => l.codigo_lote).join(", ") || "sin lotes asignados"} · puedes probar escenarios en el simulador de mezcla sin guardar`} />
      {!editable && lotes.length === 0 && (
        <p className="mb-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">Aún no tienes lotes asignados. Pide al administrador que te asigne tu lote.</p>
      )}

      <Tarjeta titulo={editable ? "Liquidación con el inversor al día de hoy (ventas reales)" : `Liquidación de tu inversión al día de hoy · ${lotes.map((l) => l.codigo_lote).join(", ")}`}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <KPI etiqueta="Cobrado" valor={soles(dash.cobrado)} />
          <KPI etiqueta="Inversión total" valor={soles(dash.inversion_total)} />
          <KPI etiqueta="Capital por devolver" tono={dash.saldo_por_recuperar > 0 ? "peligro" : "exito"} valor={soles(dash.saldo_por_recuperar)} detalle={`${pct(dash.pct_recuperado ?? 0)} recuperado`} />
          <KPI etiqueta={`Utilidad inversor (${numero(config.porcentaje_inversor)}%)`} valor={soles(dash.utilidad_inversor)} />
          <KPI etiqueta={`Utilidad FYP (${numero(config.porcentaje_gestor)}%)`} valor={soles(dash.utilidad_gestor)} />
        </div>
      </Tarjeta>

      <div className="mt-6 flex flex-wrap items-end gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <Campo etiqueta="Lote a simular">
          <select className="campo !w-auto" value={loteId} onChange={(e) => { setLoteId(e.target.value); setMezcla({}); }}>
            {lotes.map((l) => <option key={l.id} value={l.id}>{l.codigo_lote} · {l.cajas} cajas · {soles(l.inversion_integral_pen)}</option>)}
          </select>
        </Campo>
        <Campo etiqueta="Capital a devolver">
          <select className="campo !w-auto" value={base} onChange={(e) => setBase(e.target.value as typeof base)}>
            <option value="integral">Inversión integral (A + B + C)</option>
            <option value="fisico">Solo costo físico (A)</option>
          </select>
        </Campo>
        {lote && <p className="pb-2 text-sm text-slate-600">Inversión: <b>{soles(inversion)}</b> · costo por lata <b>{soles(costoLata, 4)}</b></p>}
      </div>

      <Tarjeta className="mt-6" titulo="Matriz de precios, márgenes y punto de equilibrio" sinPadding
        accion={editable && <><Boton variante="fantasma" onClick={() => setPrecios(datos.escalas)}><RotateCcw className="h-4 w-4" /> Deshacer</Boton>
          <Boton onClick={guardarPrecios} cargando={guardando}><Save className="h-4 w-4" /> Guardar precios</Boton></>}>
        <div className="overflow-x-auto">
          <table className="tabla">
            <thead><tr><th>Escala</th><th>Precio por lata</th><th className="num">Precio de venta</th><th className="num">Costo lata</th><th className="num">Ganancia lata</th>
              <th className="num">Margen</th><th className="num">Ganancia / caja</th><th className="num">Equilibrio</th><th>Nota (web)</th><th>Activa</th></tr></thead>
            <tbody>
              {precios.map((e) => {
                const m = matriz.find((x) => x.codigo === e.codigo);
                return (
                  <tr key={e.id} className={e.activo ? "" : "opacity-50"}>
                    <td><p className="font-semibold">{e.nombre}</p><p className="text-xs text-slate-500">{e.es_b2b ? "B2B" : "B2C"} · {e.latas_por_venta} lata(s)</p></td>
                    <td>{!editable ? <span className="font-semibold tabular-nums">{soles(e.precio_lata)}</span> : <input type="number" step="0.10" min="0" className="campo !w-24 !py-1.5" value={e.precio_lata}
                      onChange={(ev) => setPrecios(precios.map((x) => x.id === e.id ? { ...x, precio_lata: Number(ev.target.value) } : x))} />}</td>
                    <td className="num">{m ? soles(m.precio_venta) : "—"}</td>
                    <td className="num text-slate-500">{m ? soles(m.costo_lata, 4) : "—"}</td>
                    <td className={`num font-semibold ${m && m.ganancia_lata < 0 ? "text-rose-700" : "text-emerald-700"}`}>{m ? soles(m.ganancia_lata, 4) : "—"}</td>
                    <td className="num">{m ? <Insignia color={m.margen_pct < 10 ? "rojo" : m.margen_pct < 25 ? "ambar" : "verde"}>{pct(m.margen_pct)}</Insignia> : "—"}</td>
                    <td className="num">{m ? soles(m.ganancia_caja) : "—"}</td>
                    <td className="num text-xs">{m?.equilibrio_cajas != null ? `${numero(m.equilibrio_cajas, 1)} cj (${numero(m.equilibrio_latas)} latas)` : "—"}</td>
                    <td>{!editable ? <span className="text-xs text-slate-600">{e.nota ?? "—"}</span> : <input className="campo !w-56 !py-1.5" value={e.nota ?? ""} onChange={(ev) => setPrecios(precios.map((x) => x.id === e.id ? { ...x, nota: ev.target.value } : x))} />}</td>
                    <td><input type="checkbox" className="h-4 w-4 accent-marino" checked={e.activo} disabled={!editable} onChange={(ev) => setPrecios(precios.map((x) => x.id === e.id ? { ...x, activo: ev.target.checked } : x))} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="px-5 py-3 text-xs text-slate-500">Equilibrio = latas que hay que vender a ese precio para recuperar la inversión elegida del lote.</p>
      </Tarjeta>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Tarjeta titulo={`Simulador de mezcla de cajas · ${lote?.codigo_lote ?? ""}`}
          accion={<Boton variante="fantasma" onClick={() => setMezcla({})}><RotateCcw className="h-4 w-4" /> Limpiar</Boton>}>
          <div className="space-y-3">
            {activos.map((e) => {
              const d = sim.detalle.find((x) => x.codigo === e.codigo)!;
              return (
                <div key={e.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3 sm:flex-nowrap">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{e.nombre}</p>
                    <p className="text-xs text-slate-500">{soles(e.precio_lata)}/lata · {soles(e.precio_lata * upc)}/caja</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="h-8 w-8 rounded-lg border border-slate-300 font-bold" onClick={() => setMezcla({ ...mezcla, [e.codigo]: Math.max(0, (mezcla[e.codigo] ?? 0) - 1) })}>−</button>
                    <input type="number" min={0} step={0.5} className="campo !w-20 text-center" value={mezcla[e.codigo] ?? 0}
                      onChange={(ev) => setMezcla({ ...mezcla, [e.codigo]: Math.max(0, Number(ev.target.value)) })} aria-label={`Cajas ${e.nombre}`} />
                    <button className="h-8 w-8 rounded-lg border border-slate-300 font-bold" onClick={() => setMezcla({ ...mezcla, [e.codigo]: (mezcla[e.codigo] ?? 0) + 1 })}>+</button>
                  </div>
                  <button className="text-xs font-semibold text-sky-700 hover:underline" onClick={() => repartirTodo(e.codigo)}>todo aquí</button>
                  <p className="w-24 shrink-0 text-right text-sm font-semibold tabular-nums">{soles(d.ingreso)}</p>
                </div>
              );
            })}
          </div>
          <div className={`mt-4 rounded-xl p-3 text-sm font-semibold ${sim.cajas_libres < 0 ? "bg-rose-50 text-rose-700" : "bg-niebla text-slate-700"}`}>
            Asignadas {numero(sim.cajas_asignadas, 1)} de {numero(lote?.cajas ?? 0)} cajas
            {sim.cajas_libres < 0 ? ` — te pasaste por ${numero(-sim.cajas_libres, 1)} cajas` : ` — quedan ${numero(sim.cajas_libres, 1)} sin asignar`}
          </div>
        </Tarjeta>

        <Tarjeta titulo="Resultado de la simulación">
          <div className="grid grid-cols-2 gap-3">
            <KPI etiqueta="Ingresos" valor={soles(sim.ingresos)} detalle={`${numero(sim.latas_vendidas)} latas`} />
            <KPI etiqueta="Capital devuelto al inversor" tono={sim.capital_pendiente > 0 ? "alerta" : "exito"} valor={soles(sim.capital_devuelto)}
              detalle={sim.capital_pendiente > 0 ? `Faltan ${soles(sim.capital_pendiente)}` : "Capital recuperado al 100%"} />
            <KPI etiqueta={`Utilidad inversor (${numero(config.porcentaje_inversor)}%)`} valor={soles(sim.utilidad_inversor)} detalle={`Total inversor: ${soles(sim.total_inversor)}`} />
            <KPI etiqueta={`Libre FYP CORP (${numero(config.porcentaje_gestor)}%)`} tono="exito" valor={soles(sim.utilidad_gestor)} detalle={`Utilidad total ${soles(sim.utilidad)}`} />
          </div>
          <div className="mt-4">
            <GraficoSimulacion datos={[
              { nombre: "Ingresos", valor: sim.ingresos, color: "#0284C7" },
              { nombre: "Inversión del lote", valor: sim.inversion, color: "#94A3B8" },
              { nombre: "Capital devuelto", valor: sim.capital_devuelto, color: "#0F172A" },
              { nombre: `Inversor ${numero(config.porcentaje_inversor)}%`, valor: sim.utilidad_inversor, color: "#F97316" },
              { nombre: `FYP ${numero(config.porcentaje_gestor)}%`, valor: sim.utilidad_gestor, color: "#16A34A" },
            ]} />
          </div>
        </Tarjeta>
      </div>
    </>
  );
}
