"use client";
// Venta rápida para eventos: tocar los productos (por marca) y luego el medio de pago.
// Los medios y sus QR salen de Medios de pago.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { CalendarDays, CheckCircle2, ChevronDown, CloudOff, LockKeyhole, Minus, Pencil, RotateCcw, Store, Trash2, X } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Modal, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { conQr, leerMedios } from "@/components/admin/pagos/cargar";
import type { MedioConQr } from "@/components/admin/pagos/piezas";
import { COLOR_MEDIO, ICONO_MEDIO, PantallaCobro } from "@/components/admin/pagos/PantallaCobro";
import { CajasCerradas } from "@/components/admin/caja/CajasCerradas";
import { CerrarCaja } from "@/components/admin/caja/CerrarCaja";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { usePermissions } from "@/components/admin/Permisos";
import { cargarEscalas, cargarStockOperativo, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, hoyPeru, numero, soles } from "@/lib/formato";
import { DIAS_CAJA_ABIERTA, eventoDeVentas, faltaMigracion } from "@/lib/cierreCaja";
import { reporteVentas } from "@/lib/pdf/reportes";
import type { EventoWeb, Producto, VentaDetalle } from "@/lib/tipos";
import {
  agruparPorMarca, calcularCarrito, CANAL_MODO, encolar, EVENTO_COLA, jornada, LATAS_PACK, leerCola, marcaDe, MEDIOS_RAPIDOS, modoDe,
  MS_DESHACER, nombreMedio, porPrecio, precioItem, precioPropio, preciosDeEscalas, quitarDeCola, usaEscalas, type MedioRapido, type ModoVenta, type Precios, type VentaRapida,
} from "@/lib/ventaRapida";

type VentaFila = VentaDetalle & { created_at: string };
type Ajustes = { dia: string; evento: string; precios: Precios | null };
type Resumida = { clave: string; hora: string; detalle: string; medio: string; total: number; latas: number; ids: string[]; pagada: boolean; cola?: VentaRapida };

const CLAVE_MODO = "fyp:venta-rapida:modo";
const MODOS = [{ id: "pos", nombre: "POS", icono: Store }, { id: "eventos", nombre: "Eventos", icono: CalendarDays }] as const;
/** Cada modo guarda sus precios del día: los de una feria no pasan al POS */
const claveAjustes = (m: ModoVenta) => (m === "pos" ? "fyp:venta-rapida:ajustes:pos" : "fyp:venta-rapida:ajustes");
const tono = (medio: string) => COLOR_MEDIO[medio as MedioRapido] ?? "#64748b";
/** Hora, con el día si la venta no es de esta jornada */
const horaCorta = (iso: string) => {
  const hora = new Date(iso).toLocaleTimeString("es-PE", { hour: "numeric", minute: "2-digit", timeZone: "America/Lima" });
  return iso >= jornada().desde ? hora : `${new Date(iso).toLocaleDateString("es-PE", { weekday: "short", day: "numeric", timeZone: "America/Lima" })}, ${hora}`;
};

function leerAjustes(dia: string, modo: ModoVenta): Ajustes | null {
  try {
    const a = JSON.parse(localStorage.getItem(claveAjustes(modo)) ?? "null") as Ajustes | null;
    return a?.dia === dia ? a : null; // los precios especiales solo valen para la jornada
  } catch { return null; }
}

export default function VentaRapidaPagina() {
  const avisar = useAvisos();
  const { perfil, can } = usePermissions();
  const usuario = perfil?.id ?? "";
  const puedeEliminar = can("ventas", "eliminar");
  const { datos: base, cargando, error, recargar } = useDatos(async () => {
    const j = jornada();
    const antes = new Date(Date.parse(j.desde) - DIAS_CAJA_ABIERTA * 864e5).toISOString();
    const [cerradas, canal] = await Promise.all([
      sb().rpc("ventas_cerradas", { p_desde: antes }), sb().from("cierres_caja").select("canal").limit(1),
    ]);
    // Sin la migración 24 no se puede cerrar: la caja es la de la jornada, como antes
    const activo = !faltaMigracion(cerradas.error);
    // 42703: falta la columna de la migración 31. El POS vende igual, pero su caja no se puede cerrar
    const porModo = activo && canal.error?.code !== "42703";
    const yaCerradas = new Set(activo ? req(cerradas) as string[] : []);
    const desde = activo ? antes : j.desde;
    const [stock, escalas, ventas, eventos, fichas] = await Promise.all([
      cargarStockOperativo(), cargarEscalas(),
      sb().from(can("ventas", "costos") ? "v_ventas_detalle" : "v_ventas_vendedor").select("*")
        .in("canal", Object.values(CANAL_MODO)).gte("fecha", activo ? antes.slice(0, 10) : j.dia).gte("created_at", desde).order("created_at", { ascending: false }),
      sb().from("eventos_web").select("*").eq("activo", true).lte("fecha", j.dia).order("fecha", { ascending: false }),
      sb().from("productos").select("id, fabricante, presentacion, precio_sugerido_unidad").eq("activo", true),
    ]);
    const ficha = new Map((req(fichas) as Pick<Producto, "id" | "fabricante" | "presentacion" | "precio_sugerido_unidad">[]).map((f) => [f.id, f]));
    const evento = (req(eventos) as EventoWeb[]).find((e) => (e.fecha_fin ?? e.fecha) >= j.dia)?.nombre ?? "";
    const abiertas = (req(ventas) as VentaFila[]).filter((v) => !yaCerradas.has(v.id));
    return { dia: j.dia, desde, desdeHoy: j.desde, activo, porModo, yaCerradas, stock: stock.filter((s) => s.activo).map((s) => ({ ...s, ...ficha.get(s.id) })), precios: preciosDeEscalas(escalas), ventas: abiertas, evento };
  });

  const [modo, setModo] = useState<ModoVenta>("eventos");
  // Se leen los dos modos juntos: cambiar entre ellos es inmediato, también sin señal
  const datos = useMemo(() => {
    if (!base) return null;
    const activo = modo === "pos" ? base.porModo : base.activo;
    const desde = activo ? base.desde : base.desdeHoy;
    return { ...base, activo, desde, ventas: base.ventas.filter((v) => v.canal === CANAL_MODO[modo] && v.created_at >= desde && (activo || v.fecha >= base.dia)) };
  }, [base, modo]);

  // Lo cargado en Medios de pago se lee una vez al entrar; los QR quedan en memoria por si se va la señal
  const medios = useDatos(leerMedios);
  const [cuentas, setCuentas] = useState<MedioConQr[]>([]);
  const [cobro, setCobro] = useState<MedioRapido | null>(null);
  useEffect(() => {
    let vigente = true;
    const utiles = (medios.datos ?? []).filter((m) => m.activo);
    setCuentas(utiles.map((m) => ({ ...m, qr: null, qrFallo: false })));
    for (const m of utiles) {
      if (m.qr_path) conQr(m).catch(() => ({ ...m, qr: null, qrFallo: true }))
        .then((x) => vigente && setCuentas((l) => l.map((c) => (c.id === x.id ? x : c))));
    }
    return () => { vigente = false; };
  }, [medios.datos]);

  const [ajustes, setAjustes] = useState<Ajustes | null>(null);
  const [editando, setEditando] = useState<{ evento: string; unidad: string; pack: string; otros: Record<string, string>; foco?: string } | null>(null);
  const [filtro, setFiltro] = useState("");
  const [carrito, setCarrito] = useState<Record<string, number>>({});
  const [ultima, setUltima] = useState<{ id: string; texto: string; vuelto: number } | null>(null);
  const [cola, setCola] = useState<VentaRapida[]>([]);
  const [borrar, setBorrar] = useState<Resumida | null>(null);
  const [borrando, setBorrando] = useState(false);
  const [cerrando, setCerrando] = useState(false);
  const [cierres, setCierres] = useState(0); // cambia al cerrar o reabrir: la lista de cierres se vuelve a leer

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
    const enBase = new Set([...(base?.ventas.map((v) => v.id) ?? []), ...(base?.yaCerradas ?? [])]);
    setEnviadas((e) => e.filter((v) => !v.items.some((i) => enBase.has(i.id))));
  }, [base]);
  useEffect(() => {
    let m: ModoVenta = "eventos";
    try { if (localStorage.getItem(CLAVE_MODO) === "pos") m = "pos"; } catch { /* sin almacenamiento */ }
    setModo(m);
    setAjustes(leerAjustes(jornada().dia, m));
  }, []);
  function cambiarModo(m: ModoVenta) {
    try { localStorage.setItem(CLAVE_MODO, m); } catch { /* vale hasta salir de la página */ }
    setModo(m);
    setAjustes(leerAjustes(jornada().dia, m));
  }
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
  const evento = modo === "pos" ? "" : ajustes?.evento ?? datos?.evento ?? "";
  const { lineas, unidades, total } = calcularCarrito(carrito, datos?.stock ?? [], precios);
  const grupos = useMemo(() => agruparPorMarca(datos?.stock ?? []), [datos]);
  const variasMarcas = grupos.length > 1;
  const visibles = grupos.some((g) => g.clave === filtro) ? grupos.filter((g) => g.clave === filtro) : grupos;
  const otros = (datos?.stock ?? []).filter((s) => !usaEscalas(s));
  const conEscalas = otros.length < (datos?.stock.length ?? 0);
  // "latas" si todos esos productos vienen en lata; si no, "unidades"
  const cuantas = (n: number, de = datos?.stock ?? []) => (de.every((s) => /lata/i.test(s.presentacion ?? "lata"))
    ? `${numero(n)} ${n === 1 ? "lata" : "latas"}` : `${numero(n)} ${n === 1 ? "unidad" : "unidades"}`);

  const { resumidas, porMedio, porMarca, totalHoy, unidadesHoy, pendientesPor } = useMemo(() => {
    const desde = datos?.desde ?? "";
    const enBase = new Set([...(base?.ventas ?? []).map((v) => v.id), ...(base?.yaCerradas ?? [])]);
    const enCola = new Set(cola.map((v) => v.id));
    const sinLeer = [...enviadas.filter((v) => !enCola.has(v.id)), ...cola].filter((v) => !v.items.some((i) => enBase.has(i.id)));
    const locales = sinLeer.filter((v) => modoDe(v) === modo && v.hora >= desde);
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
    const marcas = new Map<string, number>();
    const sumar = (producto: string | null, monto: number) => {
      const s = datos?.stock.find((x) => x.id === producto);
      const m = s ? marcaDe(s) : "Otros";
      marcas.set(m, (marcas.get(m) ?? 0) + monto);
    };
    for (const v of locales) for (const i of v.items) sumar(i.producto_id, i.cantidad * precioItem(v, i));
    for (const v of datos?.ventas ?? []) if (v.estado_pago === "Pagado") sumar(v.producto_id, Number(v.total_cobrado));
    const pend: Record<string, number> = {};
    for (const v of sinLeer) for (const i of v.items) pend[i.producto_id] = (pend[i.producto_id] ?? 0) + i.cantidad;
    return {
      resumidas: lista, porMedio: medios.map((medio) => {
        const del = pagadas.filter((v) => v.medio === medio);
        return { medio, monto: del.reduce((a, v) => a + v.total, 0), operaciones: del.length };
      }),
      totalHoy: pagadas.reduce((a, v) => a + v.total, 0), porMarca: [...marcas].sort((a, b) => b[1] - a[1]), unidadesHoy: lista.reduce((a, v) => a + v.latas, 0), pendientesPor: pend,
    };
  }, [base, datos, modo, cola, enviadas]);

  if ((cargando && !datos) || (medios.cargando && !medios.datos)) return <Cargando />;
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
  const vaciar = () => { setCarrito({}); setCobro(null); };

  function vender(medio: MedioRapido, vuelto = 0) {
    if (!unidades || !usuario) return;
    if (lineas.some((l) => !(l.precio > 0))) return avisar("error", "Falta un precio. Tócalo arriba para ponerlo.");
    const items = lineas.map(({ producto: s, cantidad, precio }) => ({
      id: crypto.randomUUID(), producto_id: s.id, nombre: s.nombre_corto ?? s.nombre, cantidad, precio,
    }));
    const v: VentaRapida = {
      id: crypto.randomUUID(), hora: new Date().toISOString(), fecha: hoyPeru(), items, total, medio,
      modo, evento: evento.trim(), vendedor: perfil?.nombre_completo ?? "",
    };
    try { encolar(usuario, v); } catch { return avisar("error", "Este navegador no deja guardar la venta. Regístrala en Ventas y caja."); }
    setUltima({ id: v.id, texto: vuelto > 0 ? soles(total) : `${soles(total)} por ${nombreMedio(medio)}`, vuelto });
    vaciar();
    navigator.vibrate?.(40);
  }

  function cobrarCon(medio: MedioRapido) {
    if (lineas.some((l) => !(l.precio > 0))) return avisar("error", "Falta un precio. Tócalo arriba para ponerlo.");
    setCobro(medio);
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
    if (v && !unidades) setCarrito(Object.fromEntries(v.items.map((i) => [i.producto_id, i.cantidad])));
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

  const abrirAjustes = (foco?: string) => setEditando({
    evento, unidad: String(precios.unidad), pack: String(precios.pack), foco,
    otros: Object.fromEntries(otros.map((s) => [s.id, String(precioPropio(s, precios) ?? "")])),
  });

  function guardarAjustes(e: React.FormEvent) {
    e.preventDefault();
    if (!editando) return;
    const unidad = Number(editando.unidad), pack = Number(editando.pack);
    if (conEscalas && (!(unidad > 0) || !(pack > 0))) return avisar("error", "Los precios deben ser mayores a 0.");
    // Vacío = vuelve al precio del catálogo
    const delDia = Object.fromEntries(Object.entries(editando.otros).map(([id, p]) => [id, Number(p)] as const).filter(([, p]) => p > 0));
    const a: Ajustes = { dia: jornada().dia, evento: editando.evento.trim(), precios: { unidad, pack, otros: delDia } };
    try { localStorage.setItem(claveAjustes(modo), JSON.stringify(a)); } catch { /* vale solo hasta cerrar la página */ }
    setAjustes(a);
    setEditando(null);
  }

  // Sin señal no hay ni intento: cuenta como atrasada si pasó el tiempo normal de envío
  const sinEnviar = cola.filter((v) => v.intentada || ahora - Date.parse(v.hora) > MS_DESHACER + 4000);
  const falla = sinEnviar.find((v) => v.error && !/fetch|network|load failed/i.test(v.error));

  const vacio = unidades === 0;
  const tituloCaja = modo === "pos" ? "Caja POS" : "Caja del evento";
  const abrirCierre = () => {
    if (!datos.activo) return avisar("error", `Falta un paso para activar el cierre de caja: aplicar la migración ${modo === "pos" ? 31 : 24} en Supabase.`);
    if (!resumidas.length) return avisar("error", "Aún no hay ventas por cerrar.");
    setUltima(null);
    setCerrando(true);
  };
  const marcaVenta = (v: VentaDetalle) => { const s = datos.stock.find((x) => x.id === v.producto_id); return s ? marcaDe(s) : "Otros"; };
  const desglose = porPrecio(lineas);
  return (
    <div className="mx-auto max-w-5xl pb-64">
      <header className="mb-3">
        <div role="group" aria-label="Modo de venta" className="relative mb-4 grid grid-cols-2 rounded-2xl bg-slate-200 p-1 md:max-w-sm">
          <span aria-hidden className={clsx("absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/2)] rounded-xl bg-tinta transition-transform duration-300 ease-out motion-reduce:transition-none", modo === "eventos" && "translate-x-full")} />
          {MODOS.map(({ id, nombre, icono: Icono }) => (
            <button key={id} type="button" aria-pressed={modo === id} onClick={() => cambiarModo(id)}
              className={clsx("relative flex h-12 touch-manipulation items-center justify-center gap-2 rounded-xl font-display text-base font-extrabold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta", modo === id ? "text-white" : "text-slate-600")}>
              <Icono className={clsx("h-5 w-5", modo === id && "text-oro")} aria-hidden /> {nombre}
            </button>
          ))}
        </div>
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-display text-2xl font-extrabold tracking-tight md:text-4xl">Venta rápida</h1>
          <a href="#caja" className="shrink-0 rounded-xl text-right">
            <span className="block font-display text-2xl font-extrabold tabular-nums md:text-4xl">{soles(totalHoy)}</span>
            <span className="inline-flex items-center gap-1 text-sm text-slate-600">{tituloCaja} <ChevronDown className="h-4 w-4" /></span>
          </a>
        </div>
        <button type="button" onClick={() => abrirAjustes()}
          aria-label={modo === "pos" ? "Cambiar precios" : "Cambiar evento y precios"} className="-mx-2 -mt-5 flex max-w-full items-center gap-2 rounded-xl px-2 py-1 text-left text-sm text-slate-600 transition hover:bg-white">
          <span className="min-w-0">
            <span className="block max-w-[13rem] truncate font-semibold text-slate-900 md:max-w-md">{modo === "pos" ? "Precios de hoy" : evento || "Ponle nombre al evento"}</span>
            {conEscalas && <span className="block">{otros.length > 0 && "Popping Jacky "}{soles(precios.unidad)} la lata, {soles(precios.pack)} desde {LATAS_PACK}</span>}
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

      {variasMarcas && (
        <div role="group" aria-label="Filtrar por marca" className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 py-1">
          {[{ clave: "", marca: "Todas" }, ...grupos].map((g) => {
            const activa = g.clave === (visibles.length === grupos.length ? "" : filtro);
            return (
              <button key={g.clave} type="button" aria-pressed={activa} onClick={() => setFiltro(g.clave)}
                className={clsx("h-11 shrink-0 touch-manipulation rounded-full px-5 text-sm font-bold transition-colors", activa ? "bg-tinta text-white" : "bg-white text-slate-700 hover:bg-slate-200")}>{g.marca}</button>
            );
          })}
        </div>
      )}

      {visibles.map((g) => (
        <section key={g.clave} aria-label={g.marca} className="mb-6">
          {g.lineas.map((l, i) => (
            <div key={l.nombre} className={clsx(i > 0 && "mt-4")}>
              <h2 className="mb-2 flex items-baseline gap-2">
                {i === 0 && <span className="font-display text-lg font-extrabold">{g.marca}</span>}
                {l.nombre && <span className="text-sm text-slate-600">{l.nombre}</span>}
              </h2>
              {/* Cada producto es un bloque de su color: pálido en reposo, encendido al sumar */}
              <div className="flex flex-wrap gap-1.5 overflow-hidden rounded-[1.75rem]">
                {l.productos.map((s) => {
                  const n = carrito[s.id] ?? 0;
                  const quedan = s.stock_actual - (pendientesPor[s.id] ?? 0) - n;
                  const nombre = s.nombre_corto ?? s.nombre;
                  const propio = usaEscalas(s) ? null : precioPropio(s, precios);
                  const sinPrecio = !usaEscalas(s) && propio === null;
                  const stock = quedan < 0 ? `Faltan ${-quedan}` : `Quedan ${numero(quedan)}`;
                  return (
                    <div key={s.id} className={clsx("relative h-40 min-w-0 grow basis-[40%] md:basis-[22%]", variasMarcas ? "md:h-56" : "md:h-80")}>
                      <button type="button" onClick={() => (sinPrecio ? abrirAjustes(s.id) : cambiar(s.id, 1))}
                        aria-label={sinPrecio ? `Poner precio a ${nombre}` : `Agregar ${nombre}${n ? `, van ${n}` : ""}`}
                        className={clsx("relative flex h-full w-full touch-manipulation select-none flex-col items-start overflow-hidden p-3 text-left md:p-5 transition-colors duration-150 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-tinta", n ? "text-white" : "text-tinta")}
                        style={{ background: n ? `color-mix(in srgb, ${s.color_hex} 76%, black)` : `color-mix(in srgb, ${s.color_hex} 20%, white)` }}>
                        {s.imagen_url
                          ? <img src={s.imagen_url} alt="" draggable={false} className={clsx("absolute -bottom-3 right-4 h-32 origin-bottom object-contain transition-transform duration-200 md:right-8", variasMarcas ? "md:h-44" : "md:h-60", n ? "scale-110" : "rotate-[7deg]")} />
                          : <span className={clsx("absolute bottom-0 right-4 h-20 w-14 rounded-t-2xl md:w-24", variasMarcas ? "md:h-28" : "md:h-48")} style={{ background: s.color_hex }} />}
                        <span className={clsx("relative font-display text-xl font-extrabold leading-tight md:text-2xl", n ? "line-clamp-1" : "line-clamp-2")}>{nombre}</span>
                        <span className="relative block text-sm">{sinPrecio ? <b className="underline underline-offset-4">Ponle precio</b> : propio ? <><b>{soles(propio)}</b><span className="ml-2">{stock}</span></> : stock}</span>
                        {n > 0 && <span key={n} className={clsx("sumar-lata relative mt-1 origin-left font-display text-4xl font-extrabold leading-none tabular-nums", variasMarcas ? "md:mt-2 md:text-5xl" : "md:mt-4 md:text-7xl")}>{n}</span>}
                      </button>
                      {n > 0 && (
                        <button type="button" onClick={() => cambiar(s.id, -1)} aria-label={`Quitar una unidad de ${nombre}`}
                          className="absolute bottom-3 left-3 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full bg-white text-tinta transition active:scale-90"><Minus className="h-6 w-6" strokeWidth={2.5} /></button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      ))}
      {datos.stock.length === 0 && <Vacio>No hay productos activos en el catálogo.</Vacio>}

      <section id="caja" className="mt-8 scroll-mt-24">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold">{tituloCaja}</h2>
          {!datos.activo && datos.ventas.length > 0 && <BotonPdf nombre={modo === "pos" ? "Cierre_POS" : "Cierre_evento"} etiqueta="Cierre en PDF" generar={() => {
            if (cola.length) throw new Error("hay ventas por enviar. Espera a que lleguen y vuelve a intentar.");
            return reporteVentas(datos.ventas, {
              verCostos: false, titulo: modo === "pos" ? "Cierre de caja POS" : "Cierre de caja del evento", subtitulo: `${evento ? `${evento} · ` : ""}${fecha(datos.dia)}`,
              arqueo: porMedio.map((m) => ({ grupo_pago: m.medio, monto: m.monto, operaciones: m.operaciones })) });
          }} />}
        </div>
        {resumidas.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">Aún no hay ventas. Toca un producto y elige cómo te pagan.</p>
        ) : <>
          <div className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden>
            {porMedio.filter((m) => m.monto > 0).map((m) => <span key={m.medio} style={{ flexGrow: m.monto, background: tono(m.medio) }} />)}
          </div>
          <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
            {porMedio.map((m) => (
              <div key={m.medio}>
                <dt className="flex items-center gap-1.5 text-sm text-slate-600"><span className="h-2.5 w-2.5 rounded-full" style={{ background: tono(m.medio) }} />{nombreMedio(m.medio)}</dt>
                <dd className="font-display text-lg font-extrabold tabular-nums">{soles(m.monto)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-slate-600">{resumidas.length === 1 ? "1 venta" : `${resumidas.length} ventas`}, {cuantas(unidadesHoy)}</p>
          {variasMarcas && <p className="text-sm text-slate-600">{porMarca.map(([m, monto], i) => <span key={m}>{i > 0 && ", "}{m} <b className="tabular-nums text-slate-900">{soles(monto)}</b></span>)}</p>}
          <ul className="mt-1 divide-y divide-slate-200">
            {resumidas.map((v) => (
              <li key={v.clave} className="flex min-h-14 items-center gap-3 py-2">
                <span className="h-9 w-1.5 shrink-0 rounded-full" style={{ background: tono(v.medio) }} aria-hidden />
                <span className="min-w-0 flex-1 font-medium">{v.detalle}
                  <span className="block text-sm font-normal text-slate-600">{nombreMedio(v.medio)}, {horaCorta(v.hora)}{v.cola && ", por enviar"}{!v.pagada && ", pendiente de pago"}</span>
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

      {datos.activo && <CajasCerradas key={modo} modo={modo} porModo={datos.porModo} version={cierres} puedeReabrir={puedeEliminar} vista={can("ventas", "costos") ? "v_ventas_detalle" : "v_ventas_vendedor"}
        marcaDe={marcaVenta} onReabierta={() => { setCierres((n) => n + 1); recargar(); }} />}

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
            <div className="flex items-center justify-between gap-3">
              <p className="text-base font-medium text-slate-300">Toca un producto para empezar</p>
              <button type="button" onClick={abrirCierre} className="flex h-14 shrink-0 touch-manipulation items-center gap-2 rounded-2xl bg-oro px-4 font-display text-base font-extrabold text-tinta transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><LockKeyhole className="h-5 w-5" aria-hidden /> Cerrar caja</button>
            </div>
          ) : <>
            <div className="mb-3 flex items-end justify-between gap-3">
              <p>
                <span className="block font-display text-4xl font-extrabold leading-none tabular-nums" aria-live="polite">{soles(total)}</span>
                <span className="mt-1.5 block text-sm text-slate-300">{desglose.length === 1 ? `${cuantas(unidades, lineas.map((l) => l.producto))} a ${soles(desglose[0].precio)}` : desglose.map((d) => `${d.cantidad} a ${soles(d.precio)}`).join(" + ")}</span>
              </p>
              <button type="button" onClick={vaciar} className="flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
                <X className="h-4 w-4" /> Vaciar
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
              {MEDIOS_RAPIDOS.map((m) => {
                const Icono = ICONO_MEDIO[m];
                return (
                  <button key={m} type="button" onClick={() => cobrarCon(m)} style={{ background: COLOR_MEDIO[m] }}
                    className="flex h-[4.5rem] touch-manipulation flex-col items-center justify-center gap-1.5 rounded-2xl text-[11px] font-bold tracking-tight text-white transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base">
                    <Icono className="h-6 w-6" aria-hidden /> {nombreMedio(m)}
                  </button>
                );
              })}
            </div>
          </>}
        </div>
      </div>

      {cobro && !vacio && (
        <PantallaCobro medio={cobro} total={total} cuentas={cuentas} fallo={!!medios.error} puedeConfigurar={can("medios_pago", "editar")}
          onCambiar={setCobro} onCerrar={() => setCobro(null)} onPagado={vender} />
      )}

      {cerrando && (
        <CerrarCaja modo={modo} evento={eventoDeVentas(datos.ventas) || evento} ventas={datos.ventas} porMedio={porMedio} total={totalHoy} operaciones={resumidas.length} unidades={cuantas(unidadesHoy)}
          porEnviar={[...cola, ...enviadas].filter((v) => modoDe(v) === modo).length} marcaDe={marcaVenta} onRecargar={recargar} onCerrar={() => setCerrando(false)}
          onCerrada={() => {
            // El próximo evento empieza sin el nombre ni los precios especiales de este
            try { localStorage.removeItem(claveAjustes(modo)); } catch { /* sin almacenamiento */ }
            setAjustes(null);
            setCierres((n) => n + 1);
            recargar();
          }} />
      )}

      <Modal abierto={!!editando} onCerrar={() => setEditando(null)} titulo={modo === "pos" ? "Precios de hoy" : "Evento y precios"} ancho="max-w-md">
        {editando && (
          <form onSubmit={guardarAjustes} className="grid grid-cols-2 gap-4 pb-2">
            {modo === "eventos" && <Campo etiqueta="Evento" className="col-span-2"><input className="campo" maxLength={80} value={editando.evento} placeholder="Ej. Feria universitaria" onChange={(e) => setEditando({ ...editando, evento: e.target.value })} /></Campo>}
            {conEscalas && <>
            {otros.length > 0 && <h3 className="col-span-2 -mb-2 font-display font-extrabold">Popping Jacky</h3>}
            <Campo etiqueta="1 lata (S/)"><input className="campo" type="number" inputMode="decimal" step="0.1" min="0.1" required value={editando.unidad} onChange={(e) => setEditando({ ...editando, unidad: e.target.value })} /></Campo>
            <Campo etiqueta={`Desde ${LATAS_PACK} (S/ c/u)`}><input className="campo" type="number" inputMode="decimal" step="0.1" min="0.1" required value={editando.pack} onChange={(e) => setEditando({ ...editando, pack: e.target.value })} /></Campo>
            </>}
            {agruparPorMarca(otros).map((g) => (
              <fieldset key={g.clave} className="col-span-2">
                <legend className="font-display font-extrabold">{g.marca}</legend>
                {g.lineas.flatMap((l) => l.productos).map((s) => (
                  <label key={s.id} className="mt-2 flex items-center gap-3 text-sm font-medium">
                    <span className="min-w-0 flex-1">{s.nombre_corto ?? s.nombre}</span>
                    <span className="text-slate-600">S/</span>
                    <input className="campo !w-24" type="number" inputMode="decimal" step="0.1" min="0.1" autoFocus={editando.foco === s.id} value={editando.otros[s.id] ?? ""}
                      onChange={(e) => setEditando({ ...editando, otros: { ...editando.otros, [s.id]: e.target.value } })} />
                  </label>
                ))}
              </fieldset>
            ))}
            <p className="col-span-2 text-sm text-slate-600">Estos precios valen solo hoy, en este equipo y en {modo === "pos" ? "POS" : "Eventos"}.</p>
            <Boton type="submit" className="col-span-2 h-12 text-base">Guardar</Boton>
          </form>
        )}
      </Modal>

      <Confirmar abierto={!!borrar} titulo="Eliminar venta" onCancelar={() => setBorrar(null)} onConfirmar={eliminar} cargando={borrando}
        mensaje={<>Se eliminará la venta de <b>{borrar?.detalle}</b> por <b>{soles(borrar?.total)}</b>. El stock se devuelve.</>} />
    </div>
  );
}
