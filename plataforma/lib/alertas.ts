// Alertas automáticas del panel: revisan los datos y dicen qué atender primero.
// Funciones puras: las usa el Centro de alertas (navegador) y el resumen diario (cron).

import { avanceMeta } from "./meta.ts";
import { rutaPedido } from "./pedidosProveedor.ts";

export type NivelAlerta = "alta" | "media" | "info";

export type Alerta = {
  id: string;
  nivel: NivelAlerta;
  titulo: string;
  detalle: string;
  href: string;
  accion: string;
};

export type DatosAlertas = {
  stock?: { nombre: string; stock_actual: number; stock_minimo: number; activo: boolean; unidades_por_caja?: number }[];
  packsArmables?: number;
  pedidosPorEnviar?: { numero: string; proveedor: string; cajas: number }[];
  cuelloBotella?: string | null;
  meta?: { meta: number; vendido: number };
  vencimientos?: { codigo_lote: string; producto: string; dias: number; stock_actual: number }[];
  cobranzas?: { cliente: string; total: number; dias: number }[];
  pedidosDist?: { numero: number | string; estado: string; created_at: string }[];
  chats?: { nombre: string; no_leidos: number; ultimo_mensaje_at: string | null }[];
  pendientesAprobacion?: number;
  eventos?: { titulo: string; fecha: string }[];
  ahora?: Date;
};

const soles = (n: number) => `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;
const lista = (xs: string[], max = 3) => (xs.length <= max ? xs.join(", ") : `${xs.slice(0, max).join(", ")} y ${xs.length - max} más`);

const ORDEN: Record<NivelAlerta, number> = { alta: 0, media: 1, info: 2 };

export function calcularAlertas(d: DatosAlertas): Alerta[] {
  const ahora = d.ahora ?? new Date();
  const horas = (iso: string) => (ahora.getTime() - new Date(iso).getTime()) / 3_600_000;
  const out: Alerta[] = [];

  // Pedidos a proveedores ya preparados: solo falta enviarlos
  const porEnviar = d.pedidosPorEnviar ?? [];
  if (porEnviar.length) {
    const uno = porEnviar.length === 1 ? porEnviar[0] : null;
    out.push({ id: "pedido-proveedor", nivel: "alta", titulo: uno ? "Pedido a proveedor listo para enviar" : `${porEnviar.length} pedidos a proveedores listos para enviar`,
      detalle: lista(porEnviar.map((p) => `${p.proveedor}: ${plural(p.cajas, "caja", "cajas")}`)),
      href: uno ? rutaPedido(uno.numero) : "/admin/productos?tab=pedidos", accion: "Enviar por WhatsApp" });
  }

  // Stock
  const activos = (d.stock ?? []).filter((s) => s.activo);
  const agotados = activos.filter((s) => s.stock_actual <= 0);
  const bajos = activos.filter((s) => s.stock_actual > 0 && s.stock_actual <= Math.max(s.stock_minimo, 0));
  if (agotados.length) {
    out.push({ id: "stock-agotado", nivel: "alta", titulo: `${plural(agotados.length, "producto agotado", "productos agotados")}`,
      detalle: `Sin stock: ${lista(agotados.map((s) => s.nombre))}. Pídelo a tu proveedor o desactívalo en la web`, href: "/admin/productos?tab=pedidos", accion: "Pedir por WhatsApp" });
  }
  if (bajos.length) {
    out.push({ id: "stock-bajo", nivel: "media", titulo: `Stock bajo en ${plural(bajos.length, "producto", "productos")}`,
      detalle: bajos.map((s) => `${s.nombre}: ${s.stock_actual} u.`).slice(0, 4).join(" · "), href: "/admin/inventario", accion: "Ver inventario" });
  }
  if (d.packsArmables != null && d.packsArmables < 12 && activos.length) {
    out.push({ id: "packs", nivel: d.packsArmables === 0 ? "alta" : "media", titulo: `Solo alcanzan ${plural(d.packsArmables, "pack", "packs")} de 4 sabores`,
      detalle: d.cuelloBotella ? `El sabor que limita es ${d.cuelloBotella}` : "Revisa el sabor con menos stock", href: "/admin/inventario", accion: "Ver stock" });
  }

  // Vencimientos por lote (solo productos que aún tienen stock)
  const venc = (d.vencimientos ?? []).filter((v) => v.stock_actual > 0);
  const vencidos = venc.filter((v) => v.dias < 0);
  const porVencer = venc.filter((v) => v.dias >= 0 && v.dias <= 30);
  const etiqueta = (v: { producto: string; codigo_lote: string }) => `${v.producto} (${v.codigo_lote})`;
  if (vencidos.length) {
    out.push({ id: "vencidos", nivel: "alta", titulo: `${plural(vencidos.length, "lote vencido", "lotes vencidos")} con stock`,
      detalle: `${lista(vencidos.map(etiqueta))}. Retíralos de la venta y regístralos como merma`, href: "/admin/inventario", accion: "Registrar merma" });
  }
  if (porVencer.length) {
    const pronto = Math.min(...porVencer.map((v) => v.dias));
    out.push({ id: "por-vencer", nivel: pronto <= 15 ? "alta" : "media",
      titulo: `${plural(porVencer.length, "lote vence", "lotes vencen")} en los próximos 30 días`,
      detalle: `${porVencer.slice(0, 3).map((v) => `${etiqueta(v)} en ${plural(v.dias, "día", "días")}`).join(" · ")}. Dales salida primero con promociones o degustaciones`,
      href: "/admin/compras", accion: "Ver lotes" });
  }

  // Meta de ventas del mes
  const av = d.meta ? avanceMeta(d.meta.meta, d.meta.vendido, ahora) : null;
  if (av?.cumplida) {
    out.push({ id: "meta-cumplida", nivel: "info", titulo: "Meta del mes cumplida 🎉",
      detalle: `Vendiste ${soles(av.vendido)} de ${soles(av.meta)}`, href: "/admin/ventas?tab=historial", accion: "Ver ventas" });
  } else if (av?.atrasada) {
    out.push({ id: "meta-atrasada", nivel: "media", titulo: `Vas al ${Math.round(av.pct)}% de la meta del mes`,
      detalle: `Llevas ${soles(av.vendido)} de ${soles(av.meta)} y ya pasó el ${Math.round(av.pctMes)}% del mes. Para llegar faltan ${soles(av.falta)}, unos ${soles(av.porDia)} por día`,
      href: "/admin/ventas?tab=historial", accion: "Ver ventas" });
  }

  // Cobranzas
  const cobr = d.cobranzas ?? [];
  const vencidas = cobr.filter((c) => c.dias >= 7);
  if (vencidas.length) {
    const total = vencidas.reduce((a, c) => a + Number(c.total), 0);
    out.push({ id: "cobranzas", nivel: vencidas.some((c) => c.dias >= 15) ? "alta" : "media",
      titulo: `${soles(total)} por cobrar hace más de una semana`,
      detalle: `${plural(vencidas.length, "venta", "ventas")} pendientes: ${lista([...new Set(vencidas.map((c) => c.cliente))])}`,
      href: "/admin/crm?tab=cobranzas", accion: "Enviar recordatorios" });
  } else if (cobr.length) {
    const total = cobr.reduce((a, c) => a + Number(c.total), 0);
    out.push({ id: "cobranzas-recientes", nivel: "info", titulo: `${soles(total)} por cobrar`,
      detalle: `${plural(cobr.length, "venta reciente", "ventas recientes")} aún sin pagar`, href: "/admin/crm?tab=cobranzas", accion: "Ver cobranzas" });
  }

  // Pedidos de distribuidores
  const ped = d.pedidosDist ?? [];
  const sinAtender = ped.filter((p) => p.estado === "RECIBIDO");
  const atrasados = ped.filter((p) => p.estado === "PREPARACION" && horas(p.created_at) > 72);
  if (sinAtender.length) {
    const viejos = sinAtender.filter((p) => horas(p.created_at) > 24).length;
    out.push({ id: "pedidos-nuevos", nivel: viejos ? "alta" : "media",
      titulo: `${plural(sinAtender.length, "pedido de distribuidor", "pedidos de distribuidores")} sin atender`,
      detalle: viejos ? `${viejos} con más de 24 h esperando` : `N.º ${lista(sinAtender.map((p) => String(p.numero)))}`,
      href: "/admin/distribuidor?tab=pedidos", accion: "Atender pedidos" });
  }
  if (atrasados.length) {
    out.push({ id: "pedidos-atrasados", nivel: "media", titulo: `${plural(atrasados.length, "pedido lleva", "pedidos llevan")} más de 3 días en preparación`,
      detalle: `N.º ${lista(atrasados.map((p) => String(p.numero)))}`, href: "/admin/distribuidor?tab=pedidos", accion: "Revisar envío" });
  }

  // Chats de WhatsApp
  const chats = (d.chats ?? []).filter((c) => c.no_leidos > 0);
  if (chats.length) {
    const esperando = chats.filter((c) => c.ultimo_mensaje_at && horas(c.ultimo_mensaje_at) > 2);
    out.push({ id: "chats", nivel: esperando.length ? "alta" : "media",
      titulo: `${plural(chats.length, "chat de WhatsApp", "chats de WhatsApp")} sin leer`,
      detalle: esperando.length ? `${lista(esperando.map((c) => c.nombre))} esperan respuesta hace más de 2 h` : lista(chats.map((c) => c.nombre)),
      href: "/admin/chats", accion: "Responder" });
  }

  // Aprobaciones de contenido web
  if (d.pendientesAprobacion) {
    out.push({ id: "aprobaciones", nivel: "info", titulo: `${plural(d.pendientesAprobacion, "cambio web espera", "cambios web esperan")} tu aprobación`,
      detalle: "Videos, puntos de venta o eventos editados por Marketing", href: "/admin/videos", accion: "Revisar" });
  }

  // Eventos próximos (7 días)
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate()).getTime();
  const proximos = (d.eventos ?? []).filter((e) => {
    const [a, m, dd] = e.fecha.slice(0, 10).split("-").map(Number);
    const dias = (new Date(a, m - 1, dd).getTime() - hoy) / 86_400_000;
    return dias >= 0 && dias <= 7;
  });
  if (proximos.length) {
    out.push({ id: "eventos", nivel: "info", titulo: `${plural(proximos.length, "evento", "eventos")} esta semana`,
      detalle: `${lista(proximos.map((e) => e.titulo))}. Prepara stock, parante y material`, href: "/admin/eventos", accion: "Ver eventos" });
  }

  return out.sort((a, b) => ORDEN[a.nivel] - ORDEN[b.nivel]);
}

/** Texto plano de las alertas, para la IA y para el resumen diario. */
export function alertasComoTexto(alertas: Alerta[]): string {
  if (!alertas.length) return "Sin alertas: todo en orden";
  return alertas.map((a) => `- [${a.nivel}] ${a.titulo}: ${a.detalle}`).join("\n");
}
