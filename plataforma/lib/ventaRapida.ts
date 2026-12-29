// Venta rápida (POS y Eventos): cálculos y cola local de envíos.
// Cada venta se guarda primero en el celular y luego se envía a Supabase, así no se pierde
// si en el evento se va la señal. Los id se crean aquí: reintentar nunca duplica una venta.
import { esMarcaEscalas } from "./asistente.ts";
import type { MedioPago } from "./mediosPago.ts";
import type { Escala } from "./tipos.ts";
export { agruparPorMarca, marcaDe, type GrupoMarca } from "./marcas.ts";

export const RUTA_VENTA_RAPIDA = "/admin/ventas/rapida";
/** POS: venta de todos los días, a precio de catálogo. Eventos: ferias, con nombre y precios propios. Cada modo tiene su caja. */
export type ModoVenta = "pos" | "eventos";
export const CANAL_MODO: Record<ModoVenta, string> = { pos: "Público Directo El Tambo", eventos: "Feria / Evento" };
/** "Transferencia BCP" es el único nombre de transferencia que admite la tabla ventas */
export const MEDIOS_RAPIDOS = ["Yape", "Plin", "Efectivo", "Transferencia BCP"] as const;
export type MedioRapido = (typeof MEDIOS_RAPIDOS)[number];
export const nombreMedio = (m: string) => (m === "Transferencia BCP" ? "Transferencia" : m);

/** Lo cargado en Medios de pago que sirve para cobrar por ese medio: activo, en soles y, si es banco, BCP */
export function cuentasDe<M extends Pick<MedioPago, "tipo" | "banco" | "moneda" | "activo">>(medio: MedioRapido, medios: M[]): M[] {
  const sirve = (m: M) => (medio === "Yape" ? m.tipo === "YAPE" : medio === "Plin" ? m.tipo === "PLIN"
    : medio === "Transferencia BCP" && m.tipo === "BANCO" && m.banco === "BCP" && m.moneda === "PEN");
  return medios.filter((m) => m.activo && sirve(m));
}

/** Desde cuántas latas de Popping Jacky (sabores a elección) se aplica el precio de pack */
export const LATAS_PACK = 4;
/** Tiempo para deshacer antes de que la venta se envíe */
export const MS_DESHACER = 6000;
export const EVENTO_COLA = "fyp:ventas-rapidas";

/** `unidad` y `pack` son de Popping Jacky; `otros`, los precios del día de los demás productos (por id) */
export type Precios = { unidad: number; pack: number; otros?: Record<string, number> };
export type ProductoRapido = {
  id: string; marca: string; fabricante?: string | null; precio_sugerido_unidad?: number | null;
};
/** `precio` falta solo en ventas guardadas antes de tener varias marcas: vale el de la venta */
export type ItemRapido = { id: string; producto_id: string; nombre: string; cantidad: number; precio?: number };
export type VentaRapida = {
  id: string; hora: string; fecha: string; items: ItemRapido[]; precio?: number; total: number;
  medio: MedioRapido; evento: string; vendedor: string;
  /** Falta en las ventas guardadas antes de separar los modos: son de Eventos */
  modo?: ModoVenta;
  /** Ya se intentó enviar: puede estar en la base aunque no haya llegado la respuesta */
  intentada?: boolean; error?: string;
};

const redondear = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function preciosDeEscalas(escalas: Pick<Escala, "codigo" | "precio_lata">[]): Precios {
  const p = (c: string) => escalas.find((e) => e.codigo === c)?.precio_lata;
  const unidad = Number(p("UNIDAD") ?? 0);
  return { unidad, pack: Number(p("PACK_MAS4") ?? unidad) };
}

/** Popping Jacky usa las escalas de precio; cualquier otra marca, el precio de cada producto */
export const usaEscalas = (p: Pick<ProductoRapido, "marca">) => esMarcaEscalas(p.marca);

/** Precio de un producto fuera de las escalas: el del día o el del catálogo. null = sin precio */
export function precioPropio(p: ProductoRapido, precios: Precios): number | null {
  const n = Number(precios.otros?.[p.id] ?? p.precio_sugerido_unidad ?? 0);
  return n > 0 ? n : null;
}

export type LineaCarrito<P> = { producto: P; cantidad: number; precio: number };

/** El precio de pack cuenta solo las latas de Popping Jacky: otros productos no lo activan ni lo reciben. */
export function calcularCarrito<P extends ProductoRapido>(carrito: Record<string, number>, productos: P[], precios: Precios) {
  const elegidos = productos.filter((p) => carrito[p.id] > 0);
  const latas = elegidos.filter(usaEscalas).reduce((a, p) => a + carrito[p.id], 0);
  const precioLata = latas >= LATAS_PACK ? precios.pack : precios.unidad;
  const lineas: LineaCarrito<P>[] = elegidos.map((p) => ({
    producto: p, cantidad: carrito[p.id], precio: usaEscalas(p) ? precioLata : precioPropio(p, precios) ?? 0,
  }));
  return {
    lineas, unidades: lineas.reduce((a, l) => a + l.cantidad, 0),
    total: redondear(lineas.reduce((a, l) => a + l.cantidad * l.precio, 0)),
  };
}

/** Cuántas unidades van a cada precio, en el orden del pedido */
export function porPrecio(lineas: { cantidad: number; precio: number }[]): { precio: number; cantidad: number }[] {
  const m = new Map<number, number>();
  for (const l of lineas) m.set(l.precio, (m.get(l.precio) ?? 0) + l.cantidad);
  return [...m].map(([precio, cantidad]) => ({ precio, cantidad }));
}

/** Billetes con los que podrían pagar, con su vuelto. El primero es el monto exacto. */
export function opcionesEfectivo(total: number): { paga: number; vuelto: number }[] {
  const billetes = [10, 20, 50, 100, 200].filter((b) => b > total).slice(0, 3);
  return [total, ...billetes].map((paga) => ({ paga, vuelto: redondear(paga - total) }));
}

const PERU_MS = 5 * 3600 * 1000;
const CORTE_MS = 6 * 3600 * 1000;
/**
 * Jornada del evento: va de 6 a. m. a 6 a. m. (hora de Perú), para que la caja
 * de un evento nocturno no se parta a medianoche.
 */
export function jornada(ahora = Date.now()): { dia: string; desde: string } {
  const dia = new Date(ahora - PERU_MS - CORTE_MS).toISOString().slice(0, 10);
  return { dia, desde: new Date(Date.parse(`${dia}T00:00:00Z`) + PERU_MS + CORTE_MS).toISOString() };
}

export const precioItem = (v: Pick<VentaRapida, "precio">, i: ItemRapido) => i.precio ?? v.precio ?? 0;

export const modoDe = (v: Pick<VentaRapida, "modo">): ModoVenta => v.modo ?? "eventos";

/** Filas para la tabla ventas: una por producto. El costo lo calcula la base. */
export function filasVenta(v: VentaRapida) {
  return v.items.map((i) => ({ ...i, precio: precioItem(v, i) })).map((i) => ({
    id: i.id, fecha: v.fecha, canal: CANAL_MODO[modoDe(v)], es_pack_4: false, producto_id: i.producto_id,
    cantidad_unidades: i.cantidad, precio_unitario: i.precio, total_cobrado: redondear(i.cantidad * i.precio),
    medio_pago: v.medio, estado_pago: "Pagado", vendedor: v.vendedor || null,
    notas: modoDe(v) === "pos" ? "Venta en POS" : v.evento ? `Evento: ${v.evento}` : "Venta rápida",
  }));
}

// ---------- Cola local ----------

type Almacen = Pick<Storage, "getItem" | "setItem">;
const claveCola = (usuario: string) => `fyp:ventas-rapidas:${usuario}`;

export function leerCola(usuario: string, almacen: Almacen = localStorage): VentaRapida[] {
  try {
    const x = JSON.parse(almacen.getItem(claveCola(usuario)) ?? "[]");
    return Array.isArray(x) ? x : [];
  } catch { return []; }
}

/** Lanza un error si el navegador no deja guardar: la venta no se debe dar por hecha. */
function escribirCola(usuario: string, cola: VentaRapida[], almacen: Almacen) {
  almacen.setItem(claveCola(usuario), JSON.stringify(cola));
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENTO_COLA));
}

export function encolar(usuario: string, v: VentaRapida, almacen: Almacen = localStorage) {
  escribirCola(usuario, [...leerCola(usuario, almacen), v], almacen);
}

/** Quita una venta que aún no se intentó enviar. false si ya es tarde. */
export function quitarDeCola(usuario: string, id: string, almacen: Almacen = localStorage): boolean {
  const cola = leerCola(usuario, almacen);
  const v = cola.find((x) => x.id === id);
  if (!v || v.intentada) return false;
  escribirCola(usuario, cola.filter((x) => x.id !== id), almacen);
  return true;
}

type Insertar = (filas: ReturnType<typeof filasVenta>) => PromiseLike<{ error: { code?: string; message: string } | null }>;
let enviando = false;

/** Envía las ventas pendientes en orden. `todo` no espera el tiempo para deshacer. Devuelve cuántas llegaron. */
export async function enviarCola(usuario: string, insertar: Insertar, todo = false, almacen: Almacen = localStorage): Promise<number> {
  if (enviando) return 0;
  enviando = true;
  let enviadas = 0;
  try {
    const listas = leerCola(usuario, almacen).filter((v) => todo || v.intentada || Date.now() - Date.parse(v.hora) >= MS_DESHACER);
    for (const { id } of listas) {
      const v = leerCola(usuario, almacen).find((x) => x.id === id);
      if (!v) continue; // la deshicieron mientras se enviaban otras
      const cambiar = (c: Partial<VentaRapida>) =>
        escribirCola(usuario, leerCola(usuario, almacen).map((x) => (x.id === id ? { ...x, ...c } : x)), almacen);
      if (!v.intentada) cambiar({ intentada: true });
      let error: { code?: string; message: string } | null;
      try { error = (await insertar(filasVenta(v))).error; } catch (e) { error = { message: String(e) }; }
      // 23505 = id repetido: la venta ya había llegado en un intento anterior
      if (!error || error.code === "23505") {
        escribirCola(usuario, leerCola(usuario, almacen).filter((x) => x.id !== id), almacen);
        enviadas++;
      } else if (v.error !== error.message) cambiar({ error: error.message });
    }
  } finally { enviando = false; }
  return enviadas;
}
