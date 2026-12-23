// Respuestas de las herramientas nuevas del asistente de WhatsApp:
//   · cotizar_envio   → /api/bot/envio     (costo referencial por ciudad y agencia)
//   · ver_catalogo    → /api/bot/catalogo  (marcas, precios y disponibilidad en vivo)
// Funciones puras, sin Next ni Supabase (las prueban tests/asistente.test.ts).
import { cotizarEnvio, NOMBRE_AGENCIA, type PedidoEnvio, type TarifaEnvio } from "./envios.ts";

const soles = (n: number) => `S/ ${n.toFixed(2)}`;

/** Minúsculas, sin tildes ni espacios de más: "Cusco " = "cusco", "Ica" = "ICA". */
export const normalizar = (s: unknown) =>
  typeof s === "string" ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim() : "";

/** Latas o cajas que pide el cliente → tamaño del envío (hasta 12 latas va como media caja). */
export function pedidoDesde(latas: unknown, cajas: unknown): PedidoEnvio {
  const c = Math.floor(Number(cajas));
  if (Number.isFinite(c) && c > 0) return { tipo: "cajas", cajas: Math.min(c, 50) };
  const l = Math.floor(Number(latas));
  if (Number.isFinite(l) && l > 0 && l <= 12) return { tipo: "media" };
  if (Number.isFinite(l) && l > 12) return { tipo: "cajas", cajas: Math.min(Math.ceil(l / 24), 50) };
  return { tipo: "cajas", cajas: 1 };
}

export type RespuestaEnvio = {
  encontrado: boolean;
  ciudad: string | null;
  opciones: { agencia: string; total: number; tiempo: string | null; referencial: boolean }[];
  mensaje: string;
};

export function cotizarEnvioBot(tarifas: TarifaEnvio[], ciudadPedida: unknown, pedido: PedidoEnvio, agenciaPedida?: unknown): RespuestaEnvio {
  const ciudad = normalizar(ciudadPedida);
  const agencia = normalizar(agenciaPedida);
  if (!ciudad) return { encontrado: false, ciudad: null, opciones: [], mensaje: "¿A qué ciudad te lo enviamos?" };

  const activas = tarifas.filter((t) => t.activo);
  // Coincidencia exacta por ciudad; si no hay, por departamento (p. ej. "Cusco" ciudad o región).
  let filas = activas.filter((t) => normalizar(t.ciudad) === ciudad);
  if (!filas.length) filas = activas.filter((t) => normalizar(t.departamento) === ciudad);
  if (agencia) filas = filas.filter((t) => normalizar(t.agencia) === agencia || normalizar(NOMBRE_AGENCIA[t.agencia]) === agencia);

  const opciones = filas.flatMap((t) => {
    const c = cotizarEnvio(t, pedido);
    return c.ok ? [{ agencia: NOMBRE_AGENCIA[t.agencia] ?? t.agencia, total: c.total, tiempo: t.tiempo, referencial: t.referencial }] : [];
  }).sort((a, b) => a.total - b.total);

  const nombre = filas[0]?.ciudad ?? (typeof ciudadPedida === "string" ? ciudadPedida.trim() : "");
  if (!opciones.length) {
    return { encontrado: false, ciudad: nombre || null, opciones: [],
      mensaje: `Aún no tengo una tarifa para ${nombre || "esa ciudad"}. Un asesor te confirma el costo del envío 🙌` };
  }
  const tam = pedido.tipo === "media" ? "hasta 12 latas" : `${pedido.cajas} ${pedido.cajas === 1 ? "caja" : "cajas"} de 24`;
  const lineas = opciones.map((o) => `• ${o.agencia}: *${soles(o.total)}*${o.tiempo ? ` (${o.tiempo})` : ""}`);
  const referencial = opciones.some((o) => o.referencial);
  return {
    encontrado: true, ciudad: nombre, opciones,
    mensaje: [`Envío a ${nombre} (${tam}), de agencia a agencia:`, ...lineas,
      referencial ? "Es un costo referencial: el asesor te confirma el monto final antes de pagar." : "El asesor te confirma el despacho antes de pagar."].join("\n"),
  };
}

// ---------------------------------------------------------------------------
// Catálogo en vivo
// ---------------------------------------------------------------------------

export type ProductoCatalogo = {
  id: string; nombre: string; nombre_corto: string | null; marca: string; presentacion: string | null;
  activo: boolean; orden: number; unidades_por_caja: number; precio_sugerido_unidad: number | null;
};
export type EscalaCatalogo = { codigo: string; nombre: string; precio_lata: number; latas_por_venta: number; nota: string | null; activo: boolean; orden: number };

export type RespuestaCatalogo = {
  marcas: { marca: string; productos: { nombre: string; presentacion: string | null; disponible: boolean; precio_unidad: number | null }[]; escalas: { nombre: string; precio_lata: number; desde_latas: number; nota: string | null }[] }[];
  mensaje: string;
};

// Las escalas de precio (unidad, pack, caja, volumen, distribuidor) son de POPPING JACKY.
const MARCA_ESCALAS = "popping jacky";
export const esMarcaEscalas = (marca: string) => normalizar(marca) === MARCA_ESCALAS;

/** `stock`: id de producto → latas disponibles (null si no se pudo leer: se muestra todo como disponible).
 *  Al cliente solo se le dice si hay o no, nunca la cantidad. */
export function catalogoBot(productos: ProductoCatalogo[], stock: Map<string, number> | null, escalas: EscalaCatalogo[], marcaPedida?: unknown): RespuestaCatalogo {
  const filtro = normalizar(marcaPedida);
  const activos = productos.filter((p) => p.activo && (!filtro || normalizar(p.marca).includes(filtro)))
    .sort((a, b) => a.orden - b.orden || a.nombre.localeCompare(b.nombre));
  const escalasPj = escalas.filter((e) => e.activo).sort((a, b) => a.orden - b.orden);
  const unidadPj = escalasPj.find((e) => e.latas_por_venta === 1)?.precio_lata ?? null;

  const porMarca = new Map<string, RespuestaCatalogo["marcas"][number]>();
  for (const p of activos) {
    const esPj = esMarcaEscalas(p.marca);
    const m = porMarca.get(p.marca) ?? { marca: p.marca, productos: [],
      escalas: esPj ? escalasPj.map((e) => ({ nombre: e.nombre, precio_lata: Number(e.precio_lata), desde_latas: e.latas_por_venta, nota: e.nota })) : [] };
    m.productos.push({
      nombre: p.nombre_corto || p.nombre,
      presentacion: p.presentacion,
      disponible: stock ? (stock.get(p.id) ?? 0) > 0 : true,
      precio_unidad: p.precio_sugerido_unidad != null ? Number(p.precio_sugerido_unidad) : (esPj ? unidadPj : null),
    });
    porMarca.set(p.marca, m);
  }
  const marcas = [...porMarca.values()];
  if (!marcas.length) {
    return { marcas, mensaje: filtro ? "No encuentro esa marca en el catálogo. Escribe 0 para ver el menú" : "Ahora no puedo mostrar el catálogo. Un asesor te ayuda 🙌" };
  }

  const bloques = marcas.map((m) => {
    const prods = m.productos.map((p) => `• ${p.nombre}${p.precio_unidad != null ? ` · *${soles(p.precio_unidad)}*` : ""}${p.disponible ? "" : " (agotado)"}`);
    const esc = m.escalas.filter((e) => e.desde_latas > 1).slice(0, 4).map((e) => `  ${e.nombre}: *${soles(e.precio_lata)}* c/u`);
    return [`*${m.marca}*`, ...prods, ...(esc.length ? ["Por volumen:", ...esc] : [])].join("\n");
  });
  return { marcas, mensaje: bloques.join("\n\n") };
}
