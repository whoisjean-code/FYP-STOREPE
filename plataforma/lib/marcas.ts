// Clasificación por marca de todo el panel. La marca que se muestra es el fabricante sin el país
// ("POSSMEI (Taiwán)" → POSSMEI) y `productos.marca` es su línea (Popping Jacky).
// Funciones puras, probadas en tests/marcas.test.ts
import { esMarcaEscalas } from "./asistente.ts";
import { precioSugerido, type EscalaBasica } from "./calculos.ts";

export type ConMarca = { marca: string | null; fabricante?: string | null };
export type Marca = { clave: string; marca: string };
export const SIN_MARCA = "Sin marca";

export const claveMarca = (t: string) => t.trim().toLowerCase();
const legible = (t: string) => (t === t.toUpperCase() ? t.toLowerCase().replace(/(^|\s)\S/g, (l) => l.toUpperCase()) : t);

/** Marca que se muestra. Sin fabricante, vale la línea. */
export const marcaDe = (p: ConMarca) =>
  p.fabricante?.replace(/\s*\(.*$/, "").trim() || p.marca?.trim() || SIN_MARCA;

/** Línea dentro de la marca ("Popping Jacky"). Vacía si repite el nombre de la marca. */
export const lineaDe = (p: ConMarca) => {
  const l = p.marca?.trim() ?? "";
  return claveMarca(l) === claveMarca(marcaDe(p)) ? "" : legible(l);
};

/** "POSSMEI · Popping Jacky" */
export const marcaCompleta = (p: ConMarca) => [marcaDe(p), lineaDe(p)].filter(Boolean).join(" · ");

/** Marcas distintas, en el orden en que aparecen */
export function marcasDe(productos: ConMarca[]): Marca[] {
  const m = new Map<string, Marca>();
  for (const p of productos) {
    const marca = marcaDe(p), clave = claveMarca(marca);
    if (!m.has(clave)) m.set(clave, { clave, marca });
  }
  return [...m.values()];
}

export type GrupoMarca<P> = Marca & { lineas: { nombre: string; productos: P[] }[] };

/** Marca (POSSMEI) y, dentro, sus líneas (Popping Jacky). */
export function agruparPorMarca<P extends ConMarca>(productos: P[]): GrupoMarca<P>[] {
  const grupos = new Map<string, GrupoMarca<P>>();
  for (const p of productos) {
    const marca = marcaDe(p), clave = claveMarca(marca);
    const g = grupos.get(clave) ?? { clave, marca, lineas: [] };
    grupos.set(clave, g);
    const nombre = lineaDe(p);
    const l = g.lineas.find((x) => claveMarca(x.nombre) === claveMarca(nombre));
    if (l) l.productos.push(p); else g.lineas.push({ nombre, productos: [p] });
  }
  return [...grupos.values()];
}
export const productosDe = <P>(g: GrupoMarca<P>) => g.lineas.flatMap((l) => l.productos);

type Ficha = ConMarca & { id: string; precio_sugerido_unidad?: number | null; precio_distribuidor_caja?: number | null };

/**
 * Agrega fabricante y precios propios a filas que solo traen `marca` (vistas de stock, catálogo del
 * distribuidor). Si a un producto le falta el fabricante, toma el de otro de la misma línea.
 */
export function conFicha<T extends { id: string; marca: string }>(filas: T[], productos: Ficha[]) {
  const porId = new Map(productos.map((p) => [p.id, p]));
  const porLinea = new Map(productos.filter((p) => p.fabricante && p.marca).map((p) => [claveMarca(p.marca!), p.fabricante!]));
  return filas.map((f) => {
    const p = porId.get(f.id);
    return { ...f, fabricante: p?.fabricante || porLinea.get(claveMarca(f.marca)) || null,
      precio_sugerido_unidad: p?.precio_sugerido_unidad ?? null, precio_distribuidor_caja: p?.precio_distribuidor_caja ?? null };
  });
}

export type ProductoConMarca = ConMarca & { id: string; nombre: string; nombre_corto?: string | null };
type VentaDeProducto = { es_pack_4?: boolean; producto_id?: string | null };

/** Busca la marca de una venta por su producto. El Pack 4 Sabores es de Popping Jacky. */
export function indiceMarcas(productos: ProductoConMarca[]) {
  const porId = new Map(productos.map((p) => [p.id, p]));
  const pack = productos.find((p) => p.marca && esMarcaEscalas(p.marca)) ?? { marca: "POPPING JACKY" };
  const deVenta = (v: VentaDeProducto): string => {
    if (v.es_pack_4) return marcaDe(pack);
    const p = v.producto_id ? porId.get(v.producto_id) : undefined;
    return p ? marcaDe(p) : SIN_MARCA;
  };
  /** Para datos que solo traen el nombre. Si dos marcas usan el mismo nombre no se adivina. */
  const deNombre = (nombre: string | null | undefined): string => {
    const n = claveMarca(nombre ?? "");
    if (n.startsWith("pack 4 sabores")) return marcaDe(pack);
    const halladas = marcasDe(productos.filter((p) => claveMarca(p.nombre) === n || claveMarca(p.nombre_corto ?? "") === n));
    return n && halladas.length === 1 ? halladas[0].marca : SIN_MARCA;
  };
  return { deVenta, deNombre };
}

/** Suma de un valor por marca, de mayor a menor */
export function sumarPorMarca<T>(filas: T[], marca: (f: T) => string, valor: (f: T) => number): (Marca & { total: number; filas: number })[] {
  const m = new Map<string, Marca & { total: number; filas: number }>();
  for (const f of filas) {
    const nombre = marca(f), clave = claveMarca(nombre);
    const x = m.get(clave) ?? { clave, marca: nombre, total: 0, filas: 0 };
    x.total += Number(valor(f)) || 0; x.filas++;
    m.set(clave, x);
  }
  return [...m.values()].sort((a, b) => b.total - a.total);
}

/**
 * Precio por unidad sugerido. Las escalas son solo de Popping Jacky; los demás productos usan su precio
 * de distribuidor (canal mayorista) o su precio al público. null = hay que escribirlo.
 */
export function sugeridoDeProducto(
  producto: { marca: string; precio_sugerido_unidad?: number | null; precio_distribuidor_caja?: number | null } | undefined,
  canal: string, esPack4: boolean, latas: number, escalas: EscalaBasica[], unidadesPorCaja = 24,
): number | null {
  if (esPack4 || !producto || esMarcaEscalas(producto.marca)) return precioSugerido(canal, esPack4, latas, escalas, unidadesPorCaja);
  const caja = Number(producto.precio_distribuidor_caja ?? 0), unidad = Number(producto.precio_sugerido_unidad ?? 0);
  if (canal === "Tienda Aliada / Mayorista") return caja > 0 ? Math.round((caja / unidadesPorCaja) * 100) / 100 : null;
  return unidad > 0 ? unidad : null;
}
