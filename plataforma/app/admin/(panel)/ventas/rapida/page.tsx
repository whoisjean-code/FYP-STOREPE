"use client";
// Venta rápida para eventos: tocar los sabores y luego el medio de pago. Nada más.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowLeft, Banknote, CheckCircle2, CloudOff, Minus, Pencil, RotateCcw, Smartphone, Trash2, X } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { usePermissions } from "@/components/admin/Permisos";
import { cargarEscalas, cargarStockOperativo, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, hoyPeru, numero, soles } from "@/lib/formato";
import { reporteVentas } from "@/lib/pdf/reportes";
import type { EventoWeb, VentaDetalle } from "@/lib/tipos";
import {
  calcularCarrito, CANAL_EVENTO, encolar, EVENTO_COLA, jornada, LATAS_PACK, leerCola, MEDIOS_RAPIDOS, MS_DESHACER,
  opcionesEfectivo, preciosDeEscalas, quitarDeCola, type MedioRapido, type Precios, type VentaRapida,
} from "@/lib/ventaRapida";

type VentaFila = VentaDetalle & { created_at: string };
type Ajustes = { dia: string; evento: string; precios: Precios | null };
type Resumida = { clave: string; hora: string; detalle: string; medio: string; total: number; latas: number; ids: string[]; pagada: boolean; cola?: VentaRapida };

const CLAVE_AJUSTES = "fyp:venta-rapida:ajustes";
const COLOR_MEDIO: Record<MedioRapido, string> = {
  Yape: "bg-violet-700 hover:bg-violet-800", Plin: "bg-cyan-700 hover:bg-cyan-800", Efectivo: "bg-emerald-700 hover:bg-emerald-800",
};
const horaCorta = (iso: string) => new Date(iso).toLocaleTimeString("es-PE", { hour: "numeric", minute: "2-digit", timeZone: "America/Lima" });

function leerAjustes(dia: string): Ajustes | null {
  try {
    const a = JSON.parse(localStorage.getItem(CLAVE_AJUSTES) ?? "null") as Ajustes | null;
    return a?.dia === dia ? a : null; // los precios especiales solo valen para la jornada
  } catch { return null; }
}

export default function VentaRapidaPagina() {
  const avisar = useAvisos();
  const { perfil, can } = usePermissions();
  const usuario = perfil?.id ?? "";
  const puedeEliminar = can("ventas", "eliminar");
  const { datos, cargando, error, recargar } = useDatos(async () => {
    const j = jornada();
    const [stock, escalas, ventas, eventos] = await Promise.all([
      cargarStockOperativo(), cargarEscalas(),
      sb().from(can("ventas", "costos") ? "v_ventas_detalle" : "v_ventas_vendedor").select("*")
        .eq("canal", CANAL_EVENTO).gte("fecha", j.dia).gte("created_at", j.desde).order("created_at", { ascending: false }),
      sb().from("eventos_web").select("*").eq("activo", true).lte("fecha", j.dia).order("fecha", { ascending: false }),
    ]);
    const evento = (req(eventos) as EventoWeb[]).find((e) => (e.fecha_fin ?? e.fecha) >= j.dia)?.nombre ?? "";
    return { dia: j.dia, stock: stock.filter((s) => s.activo), precios: preciosDeEscalas(escalas), ventas: req(ventas) as VentaFila[], evento };
  });

  const [ajustes, setAjustes] = useState<Ajustes | null>(null);
  const [editando, setEditando] = useState<{ evento: string; unidad: string; pack: string } | null>(null);
  const [carrito, setCarrito] = useState<Record<string, number>>({});
  const [efectivo, setEfectivo] = useState(false);
  const [ultima, setUltima] = useState<{ id: string; texto: string; vuelto: number } | null>(null);
  const [cola, setCola] = useState<VentaRapida[]>([]);
  const [borrar, setBorrar] = useState<Resumida | null>(null);
  const [borrando, setBorrando] = useState(false);

  // Cola local: al enviarse una venta se vuelven a leer stock y ventas
  const anterior = useRef<VentaRapida[]>([]);
  const deshechas = useRef(new Set<string>());
  // Ya enviadas pero aún no leídas de la base: siguen contando en la caja
  const [enviadas, setEnviadas] = useState<VentaRapida[]>([]);
  const leer = useCallback(() => {
    if (!usuario) return;
    const c = leerCola(usuario);
    setCola(c);
    const nuevas = anterior.current.filter((v) => !deshechas.current.has(v.id) && !c.some((x) => x.id === v.id));
    anterior.current = c;
    if (nuevas.length) {
      setEnviadas((e) => [...e, ...nuevas]);
      recargar();
    }
  }, [usuario, recargar]);
  useEffect(() => {
    leer();
    window.addEventListener(EVENTO_COLA, leer);
    return () => window.removeEventListener(EVENTO_COLA, leer);
  }, [leer]);
  useEffect(() => {
    const enBase = new Set(datos?.ventas.map((v) => v.id));
    setEnviadas((e) => e.filter((v) => !v.items.some((i) => enBase.has(i.id))));
  }, [datos]);
  useEffect(() => { setAjustes(leerAjustes(jornada().dia)); }, []);
  useEffect(() => {
    if (!ultima) return;
    const t = setTimeout(() => setUltima(null), MS_DESHACER);
    return () => clearTimeout(t);
  }, [ultima]);

  const [ahora, setAhora] = useState(0);
  const hayCola = cola.length > 0;
  useEffect(() => {
    if (!hayCola) return;
    const t = setInterval(() => setAhora(Date.now()), 2000);
    return () => clearInterval(t);
  }, [hayCola]);

  const precios = ajustes?.precios ?? datos?.precios ?? { unidad: 0, pack: 0 };
  const evento = ajustes?.evento ?? datos?.evento ?? "";
  const { latas, precio, total } = calcularCarrito(carrito, precios);

  const { resumidas, porMedio, totalHoy, latasHoy, pendientesPor } = useMemo(() => {
    const desde = datos ? jornada().desde : "";
    const enBase = new Set((datos?.ventas ?? []).map((v) => v.id));
    const enCola = new Set(cola.map((v) => v.id));
    const sinLeer = [...enviadas.filter((v) => !enCola.has(v.id)), ...cola].filter((v) => !v.items.some((i) => enBase.has(i.id)));
    const locales = sinLeer.filter((v) => v.hora >= desde);
    const lista: Resumida[] = locales.map((v) => ({
      clave: v.id, hora: v.hora, medio: v.medio, total: v.total, latas: v.items.reduce((a, i) => a + i.cantidad, 0),
      detalle: v.items.map((i) => `${i.cantidad} ${i.nombre}`).join(", "), ids: v.items.map((i) => i.id), pagada: true, cola: enCola.has(v.id) ? v : undefined,
    })).reverse();
    // Los sabores de una misma venta se guardan juntos: comparten created_at
    const grupos = new Map<string, Resumida>();
    for (const v of datos?.ventas ?? []) {
      const nombre = datos?.stock.find((s) => s.id === v.producto_id)?.nombre_corto ?? v.producto;
      const parte = `${v.es_pack_4 ? v.cantidad_packs : v.cantidad_unidades} ${nombre}`;
      const g = grupos.get(v.created_at);
      if (g) {
        g.detalle += `, ${parte}`; g.total += Number(v.total_cobrado); g.latas += v.cantidad_unidades; g.ids.push(v.id);
      } else grupos.set(v.created_at, { clave: v.id, hora: v.created_at, medio: v.medio_pago, total: Number(v.total_cobrado), latas: v.cantidad_unidades, detalle: parte, ids: [v.id], pagada: v.estado_pago === "Pagado" });
    }
    lista.push(...grupos.values());
    const pagadas = lista.filter((v) => v.pagada);
    const medios = [...new Set<string>([...MEDIOS_RAPIDOS, ...pagadas.map((v) => v.medio)])];
    const pend: Record<string, number> = {};
    for (const v of sinLeer) for (const i of v.items) pend[i.producto_id] = (pend[i.producto_id] ?? 0) + i.cantidad;
    return {
      resumidas: lista, porMedio: medios.map((medio) => {
        const del = pagadas.filter((v) => v.medio === medio);
        return { medio, monto: del.reduce((a, v) => a + v.total, 0), operaciones: del.length };
      }),
      totalHoy: pagadas.reduce((a, v) => a + v.total, 0), latasHoy: lista.reduce((a, v) => a + v.latas, 0), pendientesPor: pend,
    };
  }, [datos, cola, enviadas]);

  if (cargando && !datos) return <Cargando />;
  if (!datos) return (
    <div className="text-center">
      <p className="mb-4 text-rose-600">No se pudo cargar la venta rápida: {error}</p>
      <Boton onClick={recargar}>Reintentar</Boton>
    </div>
  );

  const cambiar = (id: string, n: number) => setCarrito((c) => {
    const cant = Math.max(0, Math.min(999, (c[id] ?? 0) + n));
    const { [id]: _, ...resto } = c;
    return cant ? { ...resto, [id]: cant } : resto;
  });
  const vaciar = () => { setCarrito({}); setEfectivo(false); };

  function vender(medio: MedioRapido, vuelto = 0) {
    if (!latas || !usuario) return;
    if (!(precio > 0)) return avisar("error", "Falta el precio. Tócalo arriba para ponerlo.");
    const items = datos!.stock.filter((s) => carrito[s.id]).map((s) => ({
      id: crypto.randomUUID(), producto_id: s.id, nombre: s.nombre_corto ?? s.nombre, cantidad: carrito[s.id],
    }));
    const v: VentaRapida = {
      id: crypto.randomUUID(), hora: new Date().toISOString(), fecha: hoyPeru(), items, precio, total, medio,
      evento: evento.trim(), vendedor: perfil?.nombre_completo ?? "",
    };
    try { encolar(usuario, v); } catch { return avisar("error", "Este navegador no deja guardar la venta. Regístrala en Ventas & Caja."); }
    setUltima({ id: v.id, texto: `${soles(total)} · ${medio}`, vuelto });
    vaciar();
    navigator.vibrate?.(40);
  }

  function quitar(id: string) {
    deshechas.current.add(id);
    const ok = quitarDeCola(usuario, id);
    if (!ok) deshechas.current.delete(id);
    return ok;
  }

  function deshacer() {
    if (!ultima) return;
    const v = cola.find((x) => x.id === ultima.id);
    const ok = quitar(ultima.id);
    setUltima(null);
    if (!ok) return avisar("error", puedeEliminar ? "La venta ya se envió. Bórrala en la lista de abajo." : "La venta ya se envió. Pide la corrección en Ventas.");
    if (v && !latas) setCarrito(Object.fromEntries(v.items.map((i) => [i.producto_id, i.cantidad])));
  }

  async function eliminar() {
    if (!borrar) return;
    if (borrar.cola) {
      if (!quitar(borrar.clave)) avisar("error", "La venta se está enviando. Espera unos segundos.");
      return setBorrar(null);
    }
    setBorrando(true);
    const { error: e } = await sb().from("ventas").delete().in("id", borrar.ids);
    setBorrando(false);
    setBorrar(null);
    if (e) return avisar("error", mensajeError(e));
    avisar("ok", "Venta eliminada; el stock se devolvió");
    recargar();
  }

  function guardarAjustes(e: React.FormEvent) {
    e.preventDefault();
    if (!editando) return;
    const unidad = Number(editando.unidad), pack = Number(editando.pack);
    if (!(unidad > 0) || !(pack > 0)) return avisar("error", "Los precios deben ser mayores a 0.");
    const a: Ajustes = { dia: jornada().dia, evento: editando.evento.trim(), precios: { unidad, pack } };
    try { localStorage.setItem(CLAVE_AJUSTES, JSON.stringify(a)); } catch { /* vale solo hasta cerrar la página */ }
    setAjustes(a);
    setEditando(null);
  }

  // Sin señal no hay ni intento: cuenta como atrasada si pasó el tiempo normal de envío
  const sinEnviar = cola.filter((v) => v.intentada || ahora - Date.parse(v.hora) > MS_DESHACER + 4000);
  const falla = sinEnviar.find((v) => v.error && !/fetch|network|load failed/i.test(v.error));

  return (
    <div className="mx-auto max-w-5xl pb-56">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Venta rápida</h1>
          <button type="button" onClick={() => setEditando({ evento, unidad: String(precios.unidad), pack: String(precios.pack) })}
            className="mt-1 flex max-w-full flex-wrap items-center gap-x-2 py-1 text-left text-sm text-slate-600 hover:text-slate-900">
            <b className="truncate text-slate-800">{evento || "Poner nombre del evento"}</b>
            <span>{soles(precios.unidad)} c/u · desde {LATAS_PACK}, {soles(precios.pack)} c/u</span>
            <Pencil className="h-3.5 w-3.5 shrink-0" aria-label="Cambiar evento y precios" />
          </button>
        </div>
        <Link href="/admin/ventas" className="flex shrink-0 items-center gap-1 rounded-xl px-2 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">
          <ArrowLeft className="h-4 w-4" /> Ventas
        </Link>
      </div>

      {editando && (
        <Tarjeta className="mb-4">
          <form onSubmit={guardarAjustes} className="grid grid-cols-2 gap-3 md:grid-cols-4 md:items-end">
            <Campo etiqueta="Evento" className="col-span-2"><input className="campo" maxLength={80} value={editando.evento} placeholder="Ej. Feria universitaria" onChange={(e) => setEditando({ ...editando, evento: e.target.value })} /></Campo>
            <Campo etiqueta="1 lata (S/)"><input className="campo" type="number" inputMode="decimal" step="0.1" min="0.1" required value={editando.unidad} onChange={(e) => setEditando({ ...editando, unidad: e.target.value })} /></Campo>
            <Campo etiqueta={`Desde ${LATAS_PACK} (S/ c/u)`}><input className="campo" type="number" inputMode="decimal" step="0.1" min="0.1" required value={editando.pack} onChange={(e) => setEditando({ ...editando, pack: e.target.value })} /></Campo>
            <div className="col-span-2 flex items-center gap-2 md:col-span-4">
              <Boton type="submit">Guardar</Boton>
              <Boton type="button" variante="fantasma" onClick={() => setEditando(null)}>Cancelar</Boton>
              <span className="text-xs text-slate-500">Estos precios valen solo hoy en este equipo</span>
            </div>
          </form>
        </Tarjeta>
      )}

      {sinEnviar.length > 0 && (
        <p className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900" role="status">
          <CloudOff className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{sinEnviar.length === 1 ? "1 venta guardada" : `${sinEnviar.length} ventas guardadas`} en este equipo, por enviar. Sigue vendiendo: se {sinEnviar.length === 1 ? "envía sola" : "envían solas"} al volver la señal.
            {falla && <> Detalle: {mensajeError({ message: falla.error })}</>}</span>
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {datos.stock.map((s) => {
          const n = carrito[s.id] ?? 0;
          const quedan = s.stock_actual - (pendientesPor[s.id] ?? 0) - n;
          const nombre = s.nombre_corto ?? s.nombre;
          return (
            <div key={s.id} className="relative">
              <button type="button" onClick={() => cambiar(s.id, 1)} aria-label={`Agregar ${nombre}${n ? `, van ${n}` : ""}`}
                className={clsx("flex w-full touch-manipulation select-none flex-col items-center rounded-2xl border-2 bg-white px-3 pb-2.5 pt-3 shadow-sm transition active:scale-[.97] md:pb-3 md:pt-4", !n && "border-slate-200")}
                style={n ? { borderColor: s.color_hex } : undefined}>
                {s.imagen_url ? <img src={s.imagen_url} alt="" draggable={false} className="h-20 object-contain md:h-36" />
                  : <span className="h-20 w-12 rounded-xl md:h-36 md:w-16" style={{ background: s.color_hex }} />}
                <span className="mt-1.5 font-display text-lg font-extrabold leading-tight">{nombre}</span>
                <span className={clsx("text-xs", quedan < 0 ? "font-semibold text-rose-700" : "text-slate-500")}>
                  {quedan < 0 ? `Sobrepasa el stock por ${-quedan}` : `Quedan ${numero(quedan)}`}
                </span>
              </button>
              {n > 0 && <>
                <span className="pointer-events-none absolute right-2 top-2 flex h-10 min-w-10 items-center justify-center rounded-full px-2 font-display text-xl font-extrabold text-white tabular-nums" style={{ background: s.color_hex }}>{n}</span>
                <button type="button" onClick={() => cambiar(s.id, -1)} aria-label={`Quitar una de ${nombre}`}
                  className="absolute left-2 top-2 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm active:scale-95"><Minus className="h-5 w-5" /></button>
              </>}
            </div>
          );
        })}
      </div>
      {datos.stock.length === 0 && <Vacio>No hay productos activos en el catálogo.</Vacio>}

      <Tarjeta className="mt-6" sinPadding titulo={`Caja de hoy: ${soles(totalHoy)}`} accion={datos.ventas.length > 0 &&
        <BotonPdf nombre="Cierre_evento" etiqueta="Cierre" generar={() => {
          if (cola.length) throw new Error("hay ventas por enviar. Espera a que lleguen y vuelve a intentar.");
          return reporteVentas(datos.ventas, {
            verCostos: false, titulo: "Cierre de caja del evento", subtitulo: `${evento ? `${evento} · ` : ""}${fecha(datos.dia)}`,
            arqueo: porMedio.map((m) => ({ grupo_pago: m.medio, monto: m.monto, operaciones: m.operaciones })) });
        }} />}>
        <div className="grid grid-cols-3 gap-2 px-5 py-4 text-sm">
          {porMedio.map((m) => (
            <div key={m.medio}><p className="text-xs text-slate-500">{m.medio}</p><p className="font-display text-lg font-extrabold tabular-nums">{soles(m.monto)}</p></div>
          ))}
        </div>
        <p className="border-t border-slate-100 px-5 py-2 text-xs text-slate-500">{resumidas.length} venta(s) · {numero(latasHoy)} lata(s)</p>
        {resumidas.length > 0 && (
          <ul className="divide-y divide-slate-100 border-t border-slate-100">
            {resumidas.map((v) => (
              <li key={v.clave} className="flex items-center gap-3 px-5 py-2 text-sm">
                <span className="w-20 shrink-0 text-xs text-slate-500">{horaCorta(v.hora)}</span>
                <span className="min-w-0 flex-1">{v.detalle}<span className="block text-xs text-slate-500">{v.medio}{v.cola && " · por enviar"}{!v.pagada && " · pendiente de pago"}</span></span>
                <b className="shrink-0 tabular-nums">{soles(v.total)}</b>
                {(v.cola ? !v.cola.intentada : puedeEliminar) && (
                  <button type="button" onClick={() => setBorrar(v)} aria-label={`Eliminar venta de ${soles(v.total)}`} className="-mr-2 rounded-lg p-3 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Tarjeta>

      {/* Barra de cobro, siempre a la mano */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white px-4 pt-3 shadow-[0_-8px_24px_-12px_rgb(15_23_42/.25)] lg:left-64"
        style={{ paddingBottom: "max(.75rem, env(safe-area-inset-bottom))" }}>
        <div className="mx-auto max-w-5xl">
          {ultima && (
            <div role="status" className="mb-3 flex items-center gap-2 rounded-xl bg-emerald-50 py-1 pl-3 pr-1 text-sm font-semibold text-emerald-900">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <span className="flex-1">Vendido {ultima.texto}{ultima.vuelto > 0 && <span className="block text-base font-extrabold">Vuelto {soles(ultima.vuelto)}</span>}</span>
              <button type="button" onClick={deshacer} className="flex items-center gap-1 rounded-lg px-3 py-2.5 hover:bg-emerald-100"><RotateCcw className="h-4 w-4" /> Deshacer</button>
            </div>
          )}
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-3xl font-extrabold leading-none tabular-nums" aria-live="polite">{soles(total)}</p>
              <p className="mt-1 text-xs text-slate-500">{latas ? `${latas} lata${latas > 1 ? "s" : ""} a ${soles(precio)}` : "Toca los sabores que te piden"}</p>
            </div>
            {latas > 0 && <button type="button" onClick={efectivo ? () => setEfectivo(false) : vaciar} className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
              {efectivo ? <><ArrowLeft className="h-4 w-4" /> Otro pago</> : <><X className="h-4 w-4" /> Vaciar</>}
            </button>}
          </div>
          {efectivo && latas > 0 ? (
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">¿Con cuánto paga?</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {opcionesEfectivo(total).map((o) => (
                  <button key={o.paga} type="button" onClick={() => vender("Efectivo", o.vuelto)}
                    className="touch-manipulation rounded-xl bg-emerald-700 px-2 py-2.5 text-white transition hover:bg-emerald-800 active:scale-[.97]">
                    <span className="block font-display text-lg font-extrabold leading-tight">{o.vuelto ? `S/ ${o.paga}` : "Exacto"}</span>
                    <span className="block text-xs">{o.vuelto ? `Vuelto ${soles(o.vuelto)}` : "Sin vuelto"}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {MEDIOS_RAPIDOS.map((m) => (
                <button key={m} type="button" disabled={!latas} onClick={() => (m === "Efectivo" ? setEfectivo(true) : vender(m))}
                  className={clsx("flex h-14 touch-manipulation items-center justify-center gap-1.5 rounded-xl font-display text-base font-extrabold transition active:scale-[.97] disabled:bg-slate-100 disabled:text-slate-400", latas > 0 && "text-white", latas > 0 && COLOR_MEDIO[m])}>
                  {m === "Efectivo" ? <Banknote className="h-5 w-5" /> : <Smartphone className="h-5 w-5" />} {m}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <Confirmar abierto={!!borrar} titulo="Eliminar venta" onCancelar={() => setBorrar(null)} onConfirmar={eliminar} cargando={borrando}
        mensaje={<>Se eliminará la venta de <b>{borrar?.detalle}</b> por <b>{soles(borrar?.total)}</b>. Las latas vuelven al stock.</>} />
    </div>
  );
}
