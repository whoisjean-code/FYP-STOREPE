"use client";
// Venta rápida para eventos: tocar los sabores y luego el medio de pago. Nada más.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowLeft, CheckCircle2, ChevronDown, CloudOff, Minus, Pencil, RotateCcw, Trash2, X } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Modal, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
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
const COLOR_MEDIO: Record<MedioRapido, string> = { Yape: "#7c2bb0", Plin: "#007c9e", Efectivo: "#16804a" };
const tono = (medio: string) => COLOR_MEDIO[medio as MedioRapido] ?? "#64748b";
/** Parecidos a los billetes reales, para reconocerlos de un vistazo */
const COLOR_BILLETE: Record<number, string> = { 10: "#3c7a4c", 20: "#a3562a", 50: "#a03e58", 100: "#2f619f", 200: "#6d5c80" };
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
    setUltima({ id: v.id, texto: vuelto > 0 ? soles(total) : `${soles(total)} por ${medio}`, vuelto });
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

  const vacio = latas === 0;
  return (
    <div className="mx-auto max-w-5xl pb-64">
      <header className="mb-3">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-display text-2xl font-extrabold tracking-tight md:text-4xl">Venta rápida</h1>
          <a href="#caja" className="shrink-0 rounded-xl text-right">
            <span className="block font-display text-2xl font-extrabold tabular-nums md:text-4xl">{soles(totalHoy)}</span>
            <span className="inline-flex items-center gap-1 text-sm text-slate-600">Caja de hoy <ChevronDown className="h-4 w-4" /></span>
          </a>
        </div>
        <button type="button" onClick={() => setEditando({ evento, unidad: String(precios.unidad), pack: String(precios.pack) })}
          aria-label="Cambiar evento y precios" className="-mx-2 -mt-5 flex max-w-full items-center gap-2 rounded-xl px-2 py-1 text-left text-sm text-slate-600 transition hover:bg-white">
          <span className="min-w-0">
            <span className="block max-w-[13rem] truncate font-semibold text-slate-900 md:max-w-md">{evento || "Ponle nombre al evento"}</span>
            <span className="block">{soles(precios.unidad)} la lata, {soles(precios.pack)} desde {LATAS_PACK}</span>
          </span>
          <Pencil className="h-4 w-4 shrink-0 text-slate-500" />
        </button>
      </header>

      {sinEnviar.length > 0 && (
        <p className="mb-4 flex items-start gap-2 rounded-xl bg-amber-100 px-3 py-2.5 text-sm font-medium text-amber-950" role="status">
          <CloudOff className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{sinEnviar.length === 1 ? "1 venta guardada" : `${sinEnviar.length} ventas guardadas`} en este equipo, por enviar. Sigue vendiendo: se {sinEnviar.length === 1 ? "envía sola" : "envían solas"} al volver la señal.
            {falla && <> Detalle: {mensajeError({ message: falla.error })}</>}</span>
        </p>
      )}

      {/* Cada sabor es un bloque de su color: pálido en reposo, encendido al sumar */}
      <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-[1.75rem] md:grid-cols-4">
        {datos.stock.map((s) => {
          const n = carrito[s.id] ?? 0;
          const quedan = s.stock_actual - (pendientesPor[s.id] ?? 0) - n;
          const nombre = s.nombre_corto ?? s.nombre;
          return (
            <div key={s.id} className="relative h-40 md:h-80">
              <button type="button" onClick={() => cambiar(s.id, 1)} aria-label={`Agregar ${nombre}${n ? `, van ${n}` : ""}`}
                className={clsx("relative flex h-full w-full touch-manipulation select-none flex-col items-start overflow-hidden p-3 text-left md:p-5 transition-colors duration-150 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-tinta", n ? "text-white" : "text-tinta")}
                style={{ background: n ? `color-mix(in srgb, ${s.color_hex} 76%, black)` : `color-mix(in srgb, ${s.color_hex} 20%, white)` }}>
                <span className="block font-display text-xl font-extrabold leading-tight md:text-2xl">{nombre}</span>
                <span className="block text-sm">{quedan < 0 ? `Faltan ${-quedan}` : `Quedan ${numero(quedan)}`}</span>
                {s.imagen_url
                  ? <img src={s.imagen_url} alt="" draggable={false} className={clsx("absolute -bottom-3 right-4 h-32 origin-bottom object-contain transition-transform duration-200 md:right-8 md:h-60", n ? "scale-110" : "rotate-[7deg]")} />
                  : <span className="absolute bottom-0 right-4 h-28 w-14 rounded-t-2xl md:h-48 md:w-24" style={{ background: s.color_hex }} />}
                {n > 0 && <span key={n} className="sumar-lata mt-1 origin-left font-display text-4xl font-extrabold leading-none tabular-nums md:mt-4 md:text-7xl">{n}</span>}
              </button>
              {n > 0 && (
                <button type="button" onClick={() => cambiar(s.id, -1)} aria-label={`Quitar una de ${nombre}`}
                  className="absolute bottom-3 left-3 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full bg-white text-tinta transition active:scale-90"><Minus className="h-6 w-6" strokeWidth={2.5} /></button>
              )}
            </div>
          );
        })}
      </div>
      {datos.stock.length === 0 && <Vacio>No hay productos activos en el catálogo.</Vacio>}

      <section id="caja" className="mt-8 scroll-mt-24">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold">Caja de hoy</h2>
          {datos.ventas.length > 0 && <BotonPdf nombre="Cierre_evento" etiqueta="Cierre en PDF" generar={() => {
            if (cola.length) throw new Error("hay ventas por enviar. Espera a que lleguen y vuelve a intentar.");
            return reporteVentas(datos.ventas, {
              verCostos: false, titulo: "Cierre de caja del evento", subtitulo: `${evento ? `${evento} · ` : ""}${fecha(datos.dia)}`,
              arqueo: porMedio.map((m) => ({ grupo_pago: m.medio, monto: m.monto, operaciones: m.operaciones })) });
          }} />}
        </div>
        {resumidas.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">Aún no hay ventas. Toca un sabor y elige cómo te pagan.</p>
        ) : <>
          <div className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden>
            {porMedio.filter((m) => m.monto > 0).map((m) => <span key={m.medio} style={{ flexGrow: m.monto, background: tono(m.medio) }} />)}
          </div>
          <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
            {porMedio.map((m) => (
              <div key={m.medio}>
                <dt className="flex items-center gap-1.5 text-sm text-slate-600"><span className="h-2.5 w-2.5 rounded-full" style={{ background: tono(m.medio) }} />{m.medio}</dt>
                <dd className="font-display text-lg font-extrabold tabular-nums">{soles(m.monto)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-slate-600">{resumidas.length === 1 ? "1 venta" : `${resumidas.length} ventas`}, {latasHoy === 1 ? "1 lata" : `${numero(latasHoy)} latas`}</p>
          <ul className="mt-1 divide-y divide-slate-200">
            {resumidas.map((v) => (
              <li key={v.clave} className="flex min-h-14 items-center gap-3 py-2">
                <span className="h-9 w-1.5 shrink-0 rounded-full" style={{ background: tono(v.medio) }} aria-hidden />
                <span className="min-w-0 flex-1 font-medium">{v.detalle}
                  <span className="block text-sm font-normal text-slate-600">{v.medio}, {horaCorta(v.hora)}{v.cola && ", por enviar"}{!v.pagada && ", pendiente de pago"}</span>
                </span>
                <b className="shrink-0 font-display tabular-nums">{soles(v.total)}</b>
                {(v.cola ? !v.cola.intentada : puedeEliminar) && (
                  <button type="button" onClick={() => setBorrar(v)} aria-label={`Eliminar venta de ${soles(v.total)}`} className="-mr-2 rounded-xl p-3 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-5 w-5" /></button>
                )}
              </li>
            ))}
          </ul>
        </>}
        <Link href="/admin/ventas" className="mt-4 inline-block py-2 text-sm font-semibold text-slate-700 underline underline-offset-4 hover:text-slate-950">Ver todas las ventas</Link>
      </section>

      {/* Mostrador de cobro, siempre a la mano */}
      <div className="fixed inset-x-0 bottom-0 z-30 rounded-t-[1.75rem] bg-tinta px-4 pt-4 text-white lg:left-64"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
        <div className="mx-auto max-w-5xl">
          {ultima && (
            <div role="status" className="entrar-arriba mb-3 flex items-center gap-3 rounded-2xl bg-emerald-300 py-1.5 pl-3 pr-1.5 text-emerald-950">
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <span className="flex-1 text-sm font-semibold">Vendido {ultima.texto}{ultima.vuelto > 0 && <span className="block font-display text-xl font-extrabold leading-tight">Vuelto {soles(ultima.vuelto)}</span>}</span>
              <button type="button" onClick={deshacer} className="flex h-11 items-center gap-1.5 rounded-xl bg-emerald-950 px-3 text-sm font-semibold text-white"><RotateCcw className="h-4 w-4" /> Deshacer</button>
            </div>
          )}
          {vacio ? (
            <p className="py-2 text-center text-base font-medium text-slate-300">Toca un sabor para empezar</p>
          ) : <>
            <div className="mb-3 flex items-end justify-between gap-3">
              <p>
                <span className="block font-display text-4xl font-extrabold leading-none tabular-nums" aria-live="polite">{soles(total)}</span>
                <span className="mt-1.5 block text-sm text-slate-300">{latas} lata{latas > 1 ? "s" : ""} a {soles(precio)}</span>
              </p>
              <button type="button" onClick={efectivo ? () => setEfectivo(false) : vaciar} className="flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
                {efectivo ? <><ArrowLeft className="h-4 w-4" /> Otro pago</> : <><X className="h-4 w-4" /> Vaciar</>}
              </button>
            </div>
            {efectivo ? (
              <div className="entrar-arriba">
                <p className="mb-2 text-sm font-medium text-slate-300">¿Con cuánto paga?</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {opcionesEfectivo(total).map((o) => (
                    <button key={o.paga} type="button" onClick={() => vender("Efectivo", o.vuelto)}
                      className={clsx("h-16 touch-manipulation rounded-lg px-3 text-left transition active:scale-[.97]", o.vuelto ? "text-white" : "bg-white text-tinta")}
                      style={o.vuelto ? { background: COLOR_BILLETE[o.paga] } : undefined}>
                      <span className="block font-display text-xl font-extrabold leading-tight">{o.vuelto ? `S/ ${o.paga}` : "Exacto"}</span>
                      <span className="block text-sm">{o.vuelto ? `Vuelto ${soles(o.vuelto)}` : "Sin vuelto"}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {MEDIOS_RAPIDOS.map((m) => (
                  <button key={m} type="button" onClick={() => (m === "Efectivo" ? setEfectivo(true) : vender(m))}
                    className="h-16 touch-manipulation rounded-2xl font-display text-lg font-extrabold text-white transition active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{ background: COLOR_MEDIO[m] }}>
                    {m}
                  </button>
                ))}
              </div>
            )}
          </>}
        </div>
      </div>

      <Modal abierto={!!editando} onCerrar={() => setEditando(null)} titulo="Evento y precios" ancho="max-w-md">
        {editando && (
          <form onSubmit={guardarAjustes} className="grid grid-cols-2 gap-4 pb-2">
            <Campo etiqueta="Evento" className="col-span-2"><input className="campo" maxLength={80} value={editando.evento} placeholder="Ej. Feria universitaria" onChange={(e) => setEditando({ ...editando, evento: e.target.value })} /></Campo>
            <Campo etiqueta="1 lata (S/)"><input className="campo" type="number" inputMode="decimal" step="0.1" min="0.1" required value={editando.unidad} onChange={(e) => setEditando({ ...editando, unidad: e.target.value })} /></Campo>
            <Campo etiqueta={`Desde ${LATAS_PACK} (S/ c/u)`}><input className="campo" type="number" inputMode="decimal" step="0.1" min="0.1" required value={editando.pack} onChange={(e) => setEditando({ ...editando, pack: e.target.value })} /></Campo>
            <p className="col-span-2 text-sm text-slate-600">Estos precios valen solo hoy en este equipo.</p>
            <Boton type="submit" className="col-span-2 h-12 text-base">Guardar</Boton>
          </form>
        )}
      </Modal>

      <Confirmar abierto={!!borrar} titulo="Eliminar venta" onCancelar={() => setBorrar(null)} onConfirmar={eliminar} cargando={borrando}
        mensaje={<>Se eliminará la venta de <b>{borrar?.detalle}</b> por <b>{soles(borrar?.total)}</b>. Las latas vuelven al stock.</>} />
    </div>
  );
}
