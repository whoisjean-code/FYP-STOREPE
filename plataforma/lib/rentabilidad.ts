// Rentabilidad por marca y por producto (sabor), con las ventas reales del sistema.
// La marca es la que se muestra en todo el panel (POSSMEI); ver lib/marcas.ts.
// Función pura: la usa Finanzas → Rentabilidad y sus pruebas.

import { indiceMarcas } from "./marcas.ts";

export type VentaRentable = {
  es_pack_4: boolean;
  producto_id: string | null;
  producto: string;
  cantidad_unidades: number;
  total_cobrado: number;
  costo_aplicado: number;
};

export type ProductoMarca = { id: string; marca: string | null; fabricante?: string | null; nombre: string; nombre_corto?: string | null };

export type FilaRentabilidad = {
  clave: string;
  nombre: string;
  marca: string;
  latas: number;
  ingresos: number;
  costo: number;
  utilidad: number;
  /** Utilidad / ingresos × 100; null si no hubo ingresos. */
  margen: number | null;
};

const nuevaFila = (clave: string, nombre: string, marca: string): FilaRentabilidad =>
  ({ clave, nombre, marca, latas: 0, ingresos: 0, costo: 0, utilidad: 0, margen: null });

export function rentabilidadPorMarca(ventas: VentaRentable[], productos: ProductoMarca[]) {
  const info = new Map(productos.map((p) => [p.id, p]));
  const { deVenta } = indiceMarcas(productos);
  const marcas = new Map<string, FilaRentabilidad>();
  const items = new Map<string, FilaRentabilidad>();

  for (const v of ventas) {
    const p = v.producto_id ? info.get(v.producto_id) : undefined;
    const marca = deVenta(v);
    const claveItem = v.es_pack_4 ? "pack4" : (v.producto_id ?? `sin:${v.producto}`);
    const nombreItem = v.es_pack_4 ? "Pack 4 Sabores" : (p?.nombre_corto || p?.nombre || v.producto || "Sin producto");
    const ingresos = Number(v.total_cobrado) || 0;
    const costo = Number(v.costo_aplicado) || 0;
    const latas = Number(v.cantidad_unidades) || 0;
    for (const [mapa, clave, nombre] of [[marcas, marca, marca], [items, claveItem, nombreItem]] as const) {
      const f = mapa.get(clave) ?? nuevaFila(clave, nombre, marca);
      f.latas += latas; f.ingresos += ingresos; f.costo += costo; f.utilidad += ingresos - costo;
      mapa.set(clave, f);
    }
  }

  const cerrar = (m: Map<string, FilaRentabilidad>) => [...m.values()]
    .map((f) => ({ ...f, margen: f.ingresos ? (100 * f.utilidad) / f.ingresos : null }))
    .sort((a, b) => b.utilidad - a.utilidad || b.ingresos - a.ingresos);

  return { marcas: cerrar(marcas), productos: cerrar(items) };
}
