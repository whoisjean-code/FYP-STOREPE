"use client";
// Datos de la sección Productos. Se cargan una vez y los usan sus cuatro opciones.
import { cargarConfig, cargarProductos, cargarStock, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { claveMarca, marcaDe } from "@/lib/marcas";
import {
  cajasEnCamino, cajasSugeridas, DIAS_VENTAS, unirMarcas, vendidoPorProducto,
  type FilaMarca, type MarcaPanel, type PedidoProveedor, type Proveedor, type VentaReciente,
} from "@/lib/pedidosProveedor";
import type { Producto, StockFila } from "@/lib/tipos";

/** ¿La tabla no existe todavía? (falta la migración 22) */
const sinTabla = (e: { code?: string } | null) => e?.code === "PGRST205" || e?.code === "42P01";
const POR_PAGINA = 1000; // la API devuelve como máximo 1000 filas por consulta

async function ventasRecientes(): Promise<VentaReciente[]> {
  const desde = new Date(Date.now() - 5 * 3600_000 - DIAS_VENTAS * 86_400_000).toISOString().slice(0, 10);
  const todas: VentaReciente[] = [];
  for (let i = 0; ; i += POR_PAGINA) {
    const filas = req(await sb().from("ventas").select("es_pack_4,producto_id,pack_productos,cantidad_unidades,cantidad_packs")
      .gte("fecha", desde).order("id").range(i, i + POR_PAGINA - 1)) as VentaReciente[];
    todas.push(...filas);
    if (filas.length < POR_PAGINA) return todas;
  }
}

/** Un producto con lo que hace falta saber para pedirlo */
export type ParaPedir = { producto: Producto; stock: number; porDia: number; enCamino: number; sugerido: number };
export type DatosProductos = NonNullable<ReturnType<typeof useProductos>["datos"]>;

export function useProductos() {
  return useDatos(async () => {
    const [productos, stock, config, ventas, marcas, proveedores, pedidos] = await Promise.all([
      cargarProductos(), cargarStock(), cargarConfig(), ventasRecientes(),
      sb().from("marcas").select("*").order("nombre"),
      sb().from("proveedores").select("*").order("nombre"),
      sb().from("pedidos_proveedores").select("*").order("created_at", { ascending: false }).limit(200),
    ]);
    const activado = ![marcas, proveedores, pedidos].some((r) => sinTabla(r.error));
    const filas = <T,>(r: Parameters<typeof req>[0]) => (activado ? (req(r) as T[]) : []);
    const listaPedidos = filas<PedidoProveedor>(pedidos);
    const listaMarcas: MarcaPanel<Producto>[] = unirMarcas(filas<FilaMarca>(marcas), productos);
    const listaProveedores = filas<Proveedor>(proveedores);
    const stockDe = new Map<string, StockFila>(stock.map((s) => [s.id, s]));
    const vendido = vendidoPorProducto(ventas), viene = cajasEnCamino(listaPedidos);

    /** Productos activos que vende un proveedor, con las cajas que conviene pedir */
    const paraPedir = (p: Proveedor): ParaPedir[] => {
      const suyas = new Set(listaMarcas.filter((m) => m.proveedor_id === p.id).map((m) => m.clave));
      return productos.filter((x) => x.activo && suyas.has(claveMarca(marcaDe(x)))).map((producto) => {
        const s = stockDe.get(producto.id);
        const datos = { stock: s?.stock_actual ?? 0, minimo: s?.stock_minimo ?? config.stock_minimo_default, vendido: vendido.get(producto.id) ?? 0,
          enCamino: viene.get(producto.id) ?? 0, unidadesPorCaja: producto.unidades_por_caja, diasEntrega: p.dias_entrega };
        return { producto, stock: datos.stock, porDia: datos.vendido / DIAS_VENTAS, enCamino: datos.enCamino, sugerido: cajasSugeridas(datos) };
      });
    };
    return { activado, productos, config, stockDe, marcas: listaMarcas, proveedores: listaProveedores, pedidos: listaPedidos, paraPedir };
  });
}
