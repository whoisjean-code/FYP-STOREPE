// Marcas, proveedores y pedidos a proveedores (sección Productos del panel).
// Funciones puras, probadas en tests/pedidosProveedor.test.ts
import { claveMarca, marcaDe, type ConMarca } from "./marcas.ts";
import { telefonoWhatsApp } from "./kapso.ts";

export type Proveedor = {
  id: string; nombre: string; contacto: string | null; whatsapp: string | null; ruc: string | null;
  dias_entrega: number; notas: string | null; activo: boolean;
};
export type FilaMarca = { id: string; nombre: string; pais: string | null; proveedor_id: string | null; notas: string | null };

export type EstadoPedido = "POR_ENVIAR" | "ENVIADO" | "CONFIRMADO" | "RECIBIDO" | "CANCELADO";
export type ItemPedido = { producto_id: string; sku: string; nombre: string; marca: string; cajas: number; unidades: number };
export type PedidoProveedor = {
  id: string; numero: string; proveedor_id: string | null; proveedor: string; items: ItemPedido[]; cajas: number;
  notas: string | null; estado: EstadoPedido; enviado_at: string | null; created_at: string;
  automatico?: boolean; // lo preparó el sistema al bajar el stock (migración 25)
};

export const ESTADOS: Record<EstadoPedido, { txt: string; color: string }> = {
  POR_ENVIAR: { txt: "Por enviar", color: "ambar" },
  ENVIADO: { txt: "Enviado", color: "azul" },
  CONFIRMADO: { txt: "Confirmado", color: "morado" },
  RECIBIDO: { txt: "Recibido", color: "verde" },
  CANCELADO: { txt: "Cancelado", color: "gris" },
};
/** Pedidos que todavía no llegan */
export const enCamino = (p: { estado: EstadoPedido }) => p.estado === "POR_ENVIAR" || p.estado === "ENVIADO" || p.estado === "CONFIRMADO";

// ---------- Marcas ----------

/** "POSSMEI (Taiwán)" → Taiwán */
export const paisDe = (fabricante: string | null | undefined) => fabricante?.match(/\(([^()]*)\)/)?.[1].trim() || null;
/** Texto que se guarda en productos.fabricante */
export const fabricanteDe = (m: { nombre: string; pais: string | null }) => m.nombre.trim() + (m.pais?.trim() ? ` (${m.pais.trim()})` : "");

export type MarcaPanel<P> = { clave: string; id: string | null; nombre: string; pais: string | null; proveedor_id: string | null; notas: string | null; productos: P[] };

/** Marcas de la tabla y, además, las que solo existen por sus productos (id null). */
export function unirMarcas<P extends ConMarca>(tabla: FilaMarca[], productos: P[]): MarcaPanel<P>[] {
  const m = new Map<string, MarcaPanel<P>>();
  for (const f of tabla) m.set(claveMarca(f.nombre), { ...f, clave: claveMarca(f.nombre), productos: [] });
  for (const p of productos) {
    const nombre = marcaDe(p), clave = claveMarca(nombre);
    const x = m.get(clave) ?? { clave, id: null, nombre, pais: paisDe(p.fabricante), proveedor_id: null, notas: null, productos: [] };
    x.productos.push(p);
    m.set(clave, x);
  }
  return [...m.values()].sort((a, b) => b.productos.length - a.productos.length || a.nombre.localeCompare(b.nombre, "es"));
}

// ---------- Cuánto pedir ----------

export type VentaReciente = { es_pack_4: boolean; producto_id: string | null; pack_productos: string[] | null; cantidad_unidades: number; cantidad_packs: number | null };

/** Unidades vendidas por producto. Un pack suma una unidad de cada sabor. */
export function vendidoPorProducto(ventas: VentaReciente[]): Map<string, number> {
  const m = new Map<string, number>();
  const sumar = (id: string, n: number) => m.set(id, (m.get(id) ?? 0) + (Number(n) || 0));
  for (const v of ventas) {
    if (v.es_pack_4) for (const id of v.pack_productos ?? []) sumar(id, v.cantidad_packs ?? 0);
    else if (v.producto_id) sumar(v.producto_id, v.cantidad_unidades);
  }
  return m;
}

/** Cajas pedidas que aún no llegan, por producto */
export function cajasEnCamino(pedidos: Pick<PedidoProveedor, "estado" | "items">[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const p of pedidos) if (enCamino(p)) for (const i of p.items) m.set(i.producto_id, (m.get(i.producto_id) ?? 0) + i.cajas);
  return m;
}

export const DIAS_VENTAS = 30;
const DIAS_COBERTURA = 30;

/**
 * La base repite esta regla en preparar_pedidos_proveedores() (migración 25): si cambias una, cambia la otra.
 * Cajas que conviene pedir. Se pide cuando lo que queda (más lo que ya viene) no alcanza para esperar
 * la entrega sin bajar del mínimo, y se pide para cubrir un mes de ventas. 0 = todavía alcanza.
 */
export function cajasSugeridas(d: { stock: number; minimo: number; vendido: number; enCamino: number; unidadesPorCaja: number; diasEntrega: number }): number {
  const caja = Math.max(1, d.unidadesPorCaja);
  const porDia = Math.max(0, d.vendido) / DIAS_VENTAS;
  const hay = Math.max(0, d.stock) + d.enCamino * caja;
  if (hay > d.minimo + porDia * d.diasEntrega) return 0;
  const meta = d.minimo + porDia * (d.diasEntrega + DIAS_COBERTURA);
  return Math.max(1, Math.ceil((meta - hay) / caja));
}

// ---------- WhatsApp ----------

/** PED-261222-204815 en hora de Perú */
export function numeroPedido(ahora = new Date()): string {
  const t = new Date(ahora.getTime() - 5 * 3600_000).toISOString().replace(/\D/g, "");
  return `PED-${t.slice(2, 8)}-${t.slice(8, 14)}`;
}

/** Abre el pedido ya listo para enviarlo por WhatsApp */
export const rutaPedido = (numero: string) => `/admin/productos?tab=pedidos&pedido=${encodeURIComponent(numero)}`;

const cajasTxt = (n: number) => `${n} ${n === 1 ? "caja" : "cajas"}`;

export function mensajePedido(p: { numero: string; items: ItemPedido[]; notas?: string | null }, contacto?: string | null): string {
  const marcas = [...new Set(p.items.map((i) => i.marca))];
  const lineas = marcas.flatMap((m) => [
    `*${m}*`,
    ...p.items.filter((i) => i.marca === m).map((i) => `• ${cajasTxt(i.cajas)} de ${i.nombre} (${i.sku})`),
    "",
  ]);
  const total = p.items.reduce((a, i) => a + i.cajas, 0);
  return [
    `Hola${contacto?.trim() ? ` ${contacto.trim()}` : ""}, soy de FYP CORP. Queremos hacer este pedido:`, "",
    ...lineas,
    `Total: ${cajasTxt(total)}`, `Pedido: ${p.numero}`,
    ...(p.notas?.trim() ? ["", p.notas.trim()] : []),
    "", "¿Nos confirmas stock, precio total y fecha de entrega? Gracias",
  ].join("\n");
}

/** Enlace que abre WhatsApp con el pedido escrito. Sin número, WhatsApp deja elegir el contacto. */
export const enlacePedido = (whatsapp: string | null | undefined, texto: string) =>
  `https://wa.me/${whatsapp ? telefonoWhatsApp(whatsapp) : ""}?text=${encodeURIComponent(texto)}`;
