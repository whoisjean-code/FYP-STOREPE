"use client";
import { supabaseNavegador } from "./supabase/client";
import { req } from "./useDatos";
import { conFicha } from "./marcas";
import type { Configuracion, Escala, Producto, StockFila } from "./tipos";

export const sb = () => supabaseNavegador();

export async function cargarConfig(): Promise<Configuracion> {
  return req(await sb().from("configuracion_sistema").select("*").eq("id", 1).single()) as Configuracion;
}
export async function cargarEscalas(): Promise<Escala[]> {
  return req(await sb().from("escalas_precio").select("*").order("orden")) as Escala[];
}
export async function cargarProductos(): Promise<Producto[]> {
  return req(await sb().from("productos").select("*").order("orden").order("sku")) as Producto[];
}
/** Las vistas de stock no traen el fabricante ni los precios propios: se leen de productos */
async function conMarcas(stock: Parameters<typeof req>[0]): Promise<StockFila[]> {
  const filas = req(stock) as StockFila[];
  return conFicha(filas, await cargarProductos());
}
export async function cargarStock(): Promise<StockFila[]> {
  return conMarcas(await sb().from("v_stock_estado").select("*").order("orden").order("sku"));
}
/** Stock sin costos (roles que no ven costos, p. ej. VENDEDOR) */
export async function cargarStockOperativo(): Promise<StockFila[]> {
  const filas = await conMarcas(await sb().from("v_stock_operativo").select("*").order("orden").order("sku"));
  return filas.map((f) => ({ ...f, costo_promedio_lata: null, valor_stock_costo: 0 }));
}

/** Costo promedio por lata del stock (ponderado); si no hay stock, promedio simple */
export function costoPromedioStock(stock: StockFila[]): number {
  const conCosto = stock.filter((s) => s.activo && s.costo_promedio_lata != null);
  const latas = conCosto.reduce((a, s) => a + Math.max(0, s.stock_actual), 0);
  if (latas > 0) return conCosto.reduce((a, s) => a + Math.max(0, s.stock_actual) * Number(s.costo_promedio_lata), 0) / latas;
  return conCosto.length ? conCosto.reduce((a, s) => a + Number(s.costo_promedio_lata), 0) / conCosto.length : 0;
}
