// Contenido de cada reporte PDF del panel (qué columnas y totales lleva). Son funciones
// puras: reciben los datos ya cargados y devuelven el ReportePdf que dibuja reporte.ts.
import { claveMarca, marcaDe, marcasDe, sumarPorMarca } from "../marcas.ts";
import { diferenciaDe, efectivoDe, esCajaPos, type CierreCaja } from "../cierreCaja.ts";
import { fecha, fechaHora, numero, pct, soles } from "../formato.ts";
import type { Dashboard, EventoWeb, LiquidacionLote, VentaDetalle } from "../tipos.ts";
import { nombreMedio } from "../ventaRapida.ts";
import type { ReportePdf, SeccionPdf } from "./reporte.ts";

const sumar = <T,>(xs: T[], f: (x: T) => number) => xs.reduce((a, x) => a + Number(f(x) ?? 0), 0);
const latas = (v: Pick<VentaDetalle, "cantidad_unidades">) => Number(v.cantidad_unidades ?? 0);

/** Rango de fechas de una lista, para el subtítulo: "Del 01/12/2026 al 18/12/2026". */
export function rangoFechas(fechas: string[]): string {
  const f = fechas.filter(Boolean).map((x) => x.slice(0, 10)).sort();
  if (!f.length) return "Sin registros";
  return f[0] === f[f.length - 1] ? `Del ${fecha(f[0])}` : `Del ${fecha(f[0])} al ${fecha(f[f.length - 1])}`;
}

export type ArqueoPdf = { grupo_pago: string; monto: number; operaciones: number };

/** Ventas & Caja. Con verCostos agrega costo, ganancia y reparto (solo ADMIN). */
export function reporteVentas(ventas: VentaDetalle[], o: { verCostos: boolean; marcaDe?: (v: VentaDetalle) => string; arqueo?: ArqueoPdf[]; titulo?: string; subtitulo?: string }): ReportePdf {
  const cobrado = sumar(ventas.filter((v) => v.estado_pago === "Pagado"), (v) => v.total_cobrado);
  const pendiente = sumar(ventas.filter((v) => v.estado_pago !== "Pagado"), (v) => v.total_cobrado);
  const secciones: SeccionPdf[] = [];
  if (o.arqueo?.length) {
    secciones.push({
      titulo: "Arqueo de caja",
      columnas: [{ titulo: "Medio de pago", ancho: 3 }, { titulo: "Operaciones", alinear: "der" }, { titulo: "Monto", alinear: "der" }],
      filas: o.arqueo.map((a) => [a.grupo_pago, numero(a.operaciones), soles(a.monto)]),
      total: ["Total", numero(sumar(o.arqueo, (a) => a.operaciones)), soles(sumar(o.arqueo, (a) => a.monto))],
    });
  }
  const marcas = o.marcaDe ? sumarPorMarca(ventas, o.marcaDe, (v) => v.total_cobrado) : [];
  if (o.marcaDe && marcas.length > 1) {
    const de = (clave: string) => ventas.filter((v) => claveMarca(o.marcaDe!(v)) === clave);
    secciones.push({
      titulo: "Ventas por marca",
      columnas: [{ titulo: "Marca", ancho: 3 }, { titulo: "Ventas", alinear: "der" }, { titulo: "Unidades", alinear: "der" }, { titulo: "Total", alinear: "der" },
        ...(o.verCostos ? [{ titulo: "Ganancia", alinear: "der" as const }] : [])],
      filas: marcas.map((m) => [m.marca, numero(m.filas), numero(sumar(de(m.clave), latas)), soles(m.total),
        ...(o.verCostos ? [soles(sumar(de(m.clave), (v) => v.ganancia))] : [])]),
      total: ["Total", numero(ventas.length), numero(sumar(ventas, latas)), soles(sumar(ventas, (v) => v.total_cobrado)),
        ...(o.verCostos ? [soles(sumar(ventas, (v) => v.ganancia))] : [])],
    });
  }
  const base = [
    { titulo: "Fecha", ancho: 1.1 }, { titulo: "Cliente", ancho: 2 }, { titulo: "Producto", ancho: 2 }, { titulo: "Canal", ancho: 1.4 },
    { titulo: "Latas", alinear: "der" as const, ancho: 0.8 }, { titulo: "Total", alinear: "der" as const, ancho: 1.2 }, { titulo: "Pago", ancho: 1.2 }, { titulo: "Estado", ancho: 1 },
  ];
  const costos = [{ titulo: "Costo", alinear: "der" as const, ancho: 1.1 }, { titulo: "Ganancia", alinear: "der" as const, ancho: 1.1 }];
  secciones.push({
    titulo: `Detalle de ventas (${ventas.length})`,
    columnas: o.verCostos ? [...base, ...costos] : base,
    filas: ventas.map((v) => [
      fecha(v.fecha), v.cliente_nombre || "Público", marcas.length > 1 ? `${v.producto} (${o.marcaDe!(v)})` : v.producto, v.canal, numero(latas(v)), soles(v.total_cobrado), v.medio_pago, v.estado_pago,
      ...(o.verCostos ? [soles(v.costo_aplicado), soles(v.ganancia)] : []),
    ]),
    total: ["Total", "", "", "", numero(sumar(ventas, latas)), soles(sumar(ventas, (v) => v.total_cobrado)), "", "",
      ...(o.verCostos ? [soles(sumar(ventas, (v) => v.costo_aplicado)), soles(sumar(ventas, (v) => v.ganancia))] : [])],
    vacio: "No hay ventas en este periodo",
  });
  return {
    titulo: o.titulo ?? "Reporte de ventas",
    subtitulo: o.subtitulo ?? rangoFechas(ventas.map((v) => v.fecha)),
    resumen: [
      { etiqueta: "Ventas", valor: numero(ventas.length) },
      { etiqueta: "Latas", valor: numero(sumar(ventas, latas)) },
      { etiqueta: "Cobrado", valor: soles(cobrado) },
      { etiqueta: "Por cobrar", valor: soles(pendiente) },
      ...(o.verCostos ? [{ etiqueta: "Ganancia", valor: soles(sumar(ventas, (v) => v.ganancia)) }] : []),
    ],
    secciones,
  };
}

/** Cierre de caja de un evento: totales por medio, conteo del efectivo y el detalle de sus ventas. */
export function reporteCierre(c: CierreCaja, ventas: VentaDetalle[], marcaDe?: (v: VentaDetalle) => string): ReportePdf {
  const rep = reporteVentas(ventas, {
    verCostos: false, marcaDe, titulo: esCajaPos(c) ? "Cierre de caja POS" : "Cierre de caja",
    subtitulo: `${c.evento ? `${c.evento} · ` : ""}Cerrada el ${fechaHora(c.cerrado_at)}${c.cerrado_nombre ? ` por ${c.cerrado_nombre}` : ""}`,
    arqueo: c.por_medio.map((m) => ({ grupo_pago: nombreMedio(m.medio), monto: Number(m.monto), operaciones: m.operaciones })),
  });
  const dif = diferenciaDe(c), efectivo = efectivoDe(c.por_medio);
  const conteo: SeccionPdf = {
    titulo: "Conteo de efectivo",
    columnas: [{ titulo: "Concepto", ancho: 3 }, { titulo: "Monto", alinear: "der" }],
    filas: [["Sencillo inicial", soles(c.fondo)], ["Ventas en efectivo", soles(efectivo)], ["Debe haber", soles(Number(c.fondo) + efectivo)],
      ["Efectivo contado", c.efectivo_contado === null ? "No se contó" : soles(c.efectivo_contado)]],
    ...(dif === null ? {} : { total: [dif === 0 ? "Cuadra" : dif > 0 ? "Sobra" : "Falta", soles(Math.abs(dif))] }),
  };
  const i = c.por_medio.length ? 1 : 0;
  return { ...rep, secciones: [...rep.secciones.slice(0, i), conteo, ...rep.secciones.slice(i)] };
}

/** Liquidación por lote para el inversor y el ADMIN. */
export function reporteLiquidacion(lotes: LiquidacionLote[], o: { pctInversor: number; pctGestor: number; titulo?: string }): ReportePdf {
  const invertido = sumar(lotes, (l) => l.inversion_integral_pen);
  const recuperado = Math.min(sumar(lotes, (l) => l.cobrado), invertido);
  return {
    titulo: o.titulo ?? "Liquidación de inversión",
    subtitulo: `Lotes: ${lotes.map((l) => l.codigo_lote).join(", ") || "sin lotes"}`,
    resumen: [
      { etiqueta: "Capital invertido", valor: soles(invertido) },
      { etiqueta: "Recuperado", valor: `${soles(recuperado)} (${invertido ? pct((100 * recuperado) / invertido) : "0%"})` },
      { etiqueta: "Utilidad acumulada", valor: soles(sumar(lotes, (l) => l.utilidad_neta)) },
      { etiqueta: `${numero(o.pctInversor)}% Inversor`, valor: soles(sumar(lotes, (l) => l.utilidad_inversor)) },
      { etiqueta: `${numero(o.pctGestor)}% FYP CORP`, valor: soles(sumar(lotes, (l) => l.utilidad_gestor)) },
    ],
    secciones: [{
      titulo: "Detalle por lote",
      columnas: [
        { titulo: "Lote", ancho: 1.3 }, { titulo: "Fecha", ancho: 1 }, { titulo: "Inversión", alinear: "der" }, { titulo: "Cobrado", alinear: "der" },
        { titulo: "Por devolver", alinear: "der" }, { titulo: "Avance", alinear: "der", ancho: 0.8 }, { titulo: "Latas vendidas", alinear: "der" },
        { titulo: "Utilidad inversor", alinear: "der" },
      ],
      filas: lotes.map((l) => [l.codigo_lote, fecha(l.fecha), soles(l.inversion_integral_pen), soles(l.cobrado), soles(l.saldo_por_recuperar),
        pct(l.pct_recuperado ?? 0), `${numero(l.latas_vendidas)} / ${numero(l.latas)}`, soles(l.utilidad_inversor)]),
      total: ["Total", "", soles(invertido), soles(sumar(lotes, (l) => l.cobrado)), soles(sumar(lotes, (l) => l.saldo_por_recuperar)), "",
        `${numero(sumar(lotes, (l) => l.latas_vendidas))} / ${numero(sumar(lotes, (l) => l.latas))}`, soles(sumar(lotes, (l) => l.utilidad_inversor))],
      vacio: "Aún no hay lotes asignados",
    }],
  };
}

export type VentaLotePdf = { fecha: string; codigo_lote: string; producto: string | null; canal: string; latas: number; total_cobrado: number; estado_pago: string };

/** Estado de la inversión del INVERSOR: liquidación + ventas de sus lotes. */
export function reporteInversor(lotes: LiquidacionLote[], ventas: VentaLotePdf[] | null, o: { pctInversor: number; pctGestor: number }): ReportePdf {
  const rep = reporteLiquidacion(lotes, { ...o, titulo: "Estado de mi inversión" });
  if (ventas) rep.secciones.push({
    titulo: `Ventas de mis lotes (${ventas.length})`,
    columnas: [{ titulo: "Fecha" }, { titulo: "Lote" }, { titulo: "Producto", ancho: 2 }, { titulo: "Canal", ancho: 1.5 },
      { titulo: "Latas", alinear: "der" }, { titulo: "Cobrado", alinear: "der" }, { titulo: "Pago" }],
    filas: ventas.map((v) => [fecha(v.fecha), v.codigo_lote, v.producto, v.canal, numero(v.latas), soles(v.total_cobrado), v.estado_pago]),
    total: ["Total", "", "", "", numero(sumar(ventas, (v) => v.latas)), soles(sumar(ventas, (v) => v.total_cobrado)), ""],
    vacio: "Todavía no hay ventas en tus lotes",
  });
  return rep;
}

export type PedidoDistPdf = { numero: number; fecha: string; tienda: string; detalle: string; total: number; estado: string; envio: string };

/** Historial de pedidos del DISTRIBUIDOR. */
export function reportePedidosDist(pedidos: PedidoDistPdf[], o: { distribuidor?: string; titulo?: string } = {}): ReportePdf {
  return {
    titulo: o.titulo ?? "Historial de pedidos",
    subtitulo: [o.distribuidor, rangoFechas(pedidos.map((p) => p.fecha))].filter(Boolean).join(" · "),
    resumen: [
      { etiqueta: "Pedidos", valor: numero(pedidos.length) },
      { etiqueta: "Comprado", valor: soles(sumar(pedidos, (p) => p.total)) },
      { etiqueta: "En camino", valor: numero(pedidos.filter((p) => /prepar|enviad|recibid/i.test(p.estado)).length) },
    ],
    secciones: [{
      columnas: [{ titulo: "N.º", ancho: 1 }, { titulo: "Fecha", ancho: 1 }, { titulo: "Tienda", ancho: 1.6 }, { titulo: "Detalle", ancho: 3 },
        { titulo: "Total", alinear: "der", ancho: 1.1 }, { titulo: "Estado", ancho: 1.2 }, { titulo: "Envío", ancho: 1.4 }],
      filas: pedidos.map((p) => [`D-${String(p.numero).padStart(5, "0")}`, fecha(p.fecha), p.tienda, p.detalle, soles(p.total), p.estado, p.envio]),
      total: ["Total", "", "", "", soles(sumar(pedidos, (p) => p.total)), "", ""],
      vacio: "Aún no hay pedidos",
    }],
  };
}

/** Calendario de eventos (próximos y pasados). */
export function reporteEventos(eventos: EventoWeb[], hoy: string): ReportePdf {
  const fin = (e: EventoWeb) => e.fecha_fin || e.fecha;
  const proximos = eventos.filter((e) => fin(e) >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const pasados = eventos.filter((e) => fin(e) < hoy).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const columnas = [{ titulo: "Fecha", ancho: 1.6 }, { titulo: "Evento", ancho: 2.4 }, { titulo: "Tipo", ancho: 1.2 }, { titulo: "Lugar", ancho: 2.2 },
    { titulo: "Horario", ancho: 1.4 }, { titulo: "Web", ancho: 0.8 }];
  const fila = (e: EventoWeb) => [e.fecha_fin && e.fecha_fin !== e.fecha ? `${fecha(e.fecha)} al ${fecha(e.fecha_fin)}` : fecha(e.fecha),
    e.nombre, e.tipo, [e.lugar, e.ciudad].filter(Boolean).join(", "), e.hora, e.activo ? "Visible" : "Oculto"];
  return {
    titulo: "Calendario de eventos",
    subtitulo: "Ferias, activaciones y degustaciones",
    resumen: [{ etiqueta: "Próximos", valor: numero(proximos.length) }, { etiqueta: "Realizados", valor: numero(pasados.length) }],
    secciones: [
      { titulo: "Próximos eventos", columnas, filas: proximos.map(fila), vacio: "No hay fechas próximas" },
      ...(pasados.length ? [{ titulo: "Eventos realizados", columnas, filas: pasados.map(fila) }] : []),
    ],
  };
}

export type PuntoVentaPdf = { nombre: string; departamento: string | null; provincia: string | null; distrito: string | null; direccion: string | null; horario: string | null; activo: boolean };

/** Puntos de venta publicados en la web. */
export function reportePuntosVenta(puntos: PuntoVentaPdf[]): ReportePdf {
  const visibles = puntos.filter((p) => p.activo);
  const deptos = new Set(visibles.map((p) => p.departamento).filter(Boolean));
  const orden = (p: PuntoVentaPdf) => [p.departamento, p.provincia, p.distrito, p.nombre].map((x) => x ?? "").join("|");
  return {
    titulo: "Puntos de venta",
    subtitulo: "Dónde encontrar nuestras marcas",
    resumen: [{ etiqueta: "Visibles en la web", valor: numero(visibles.length) }, { etiqueta: "Departamentos", valor: numero(deptos.size) }, { etiqueta: "Total registrados", valor: numero(puntos.length) }],
    secciones: [{
      columnas: [{ titulo: "Punto de venta", ancho: 2.2 }, { titulo: "Ubicación", ancho: 2.4 }, { titulo: "Dirección", ancho: 2.4 }, { titulo: "Horario", ancho: 1.6 }, { titulo: "Web", ancho: 0.8 }],
      filas: [...puntos].sort((a, b) => orden(a).localeCompare(orden(b)))
        .map((p) => [p.nombre, [p.distrito, p.provincia, p.departamento].filter(Boolean).join(", "), p.direccion, p.horario, p.activo ? "Visible" : "Oculto"]),
      vacio: "Aún no hay puntos de venta",
    }],
  };
}

export type CobranzaPdf = { cliente: string; ventas: { fecha: string; total: number }[]; total: number; dias: number; whatsapp: string | null };

/** Cobranzas pendientes por cliente. */
export function reporteCobranzas(grupos: CobranzaPdf[]): ReportePdf {
  const total = sumar(grupos, (g) => g.total);
  const vencidos = grupos.filter((g) => g.dias > 7);
  return {
    titulo: "Cobranzas pendientes",
    subtitulo: "Ventas por cobrar agrupadas por cliente",
    resumen: [
      { etiqueta: "Por cobrar", valor: soles(total) },
      { etiqueta: "Clientes con saldo", valor: numero(grupos.length) },
      { etiqueta: "Más de 7 días", valor: `${numero(vencidos.length)} · ${soles(sumar(vencidos, (g) => g.total))}` },
    ],
    secciones: [{
      columnas: [{ titulo: "Cliente", ancho: 2 }, { titulo: "Ventas pendientes", ancho: 3.2 }, { titulo: "Saldo", alinear: "der", ancho: 1.1 }, { titulo: "Días", alinear: "der", ancho: 0.7 }, { titulo: "WhatsApp", ancho: 1.3 }],
      filas: grupos.map((g) => [g.cliente, g.ventas.map((v) => `${fecha(v.fecha)} ${soles(v.total)}`).join(" | "), soles(g.total), numero(g.dias), g.whatsapp]),
      total: ["Total", "", soles(total), "", ""],
      vacio: "No hay cobranzas pendientes",
    }],
  };
}

export type StockPdf = { nombre: string; marca: string; fabricante?: string | null; stock_actual: number; cajas_equivalentes: number; estado: string; valor_stock_costo?: number; activo: boolean };
export type MensualPdf = { mes: string; ventas: number; costo: number; gastos: number; utilidad: number };

/** Resumen ejecutivo del ADMIN: indicadores, stock por producto y resultados por mes. */
export function reporteResumen(dash: Dashboard, stock: StockPdf[], mensual: MensualPdf[]): ReportePdf {
  const variasMarcas = marcasDe(stock.filter((s) => s.activo)).length > 1;
  return {
    titulo: "Resumen ejecutivo",
    subtitulo: "Indicadores del negocio calculados con ventas, compras, gastos y stock",
    resumen: [
      { etiqueta: "Vendido", valor: soles(dash.ventas_total) },
      { etiqueta: "Cobrado", valor: soles(dash.cobrado) },
      { etiqueta: "Por cobrar", valor: soles(dash.por_cobrar) },
      { etiqueta: "Utilidad neta", valor: soles(dash.utilidad_neta) },
      { etiqueta: "Stock", valor: `${numero(dash.stock_total_latas)} latas` },
      { etiqueta: "Recuperado", valor: pct(dash.pct_recuperado ?? 0) },
    ],
    secciones: [
      {
        titulo: "Indicadores",
        columnas: [{ titulo: "Indicador", ancho: 3 }, { titulo: "Valor", alinear: "der", ancho: 1.5 }],
        filas: [
          ["Inversión total", soles(dash.inversion_total)],
          ["Saldo por recuperar", soles(dash.saldo_por_recuperar)],
          ["Costo de lo vendido", soles(dash.costo_vendido)],
          ["Gastos operativos", soles(dash.gastos_operativos)],
          ["Utilidad del inversor", soles(dash.utilidad_inversor)],
          ["Utilidad FYP CORP", soles(dash.utilidad_gestor)],
          ["Latas vendidas", numero(dash.latas_vendidas)],
          ["Número de ventas", numero(dash.num_ventas)],
          ["Ticket promedio", soles(dash.num_ventas ? dash.ventas_total / dash.num_ventas : 0)],
          ["Packs de 4 sabores armables", numero(dash.packs_armables)],
          ["Valor del stock al costo", soles(dash.valor_stock_costo)],
        ],
      },
      {
        titulo: "Stock por producto",
        columnas: [{ titulo: "Producto", ancho: 3 }, { titulo: "Latas", alinear: "der" }, { titulo: "Cajas", alinear: "der" }, { titulo: "Estado", ancho: 1.3 }, { titulo: "Valor al costo", alinear: "der", ancho: 1.3 }],
        filas: stock.filter((s) => s.activo).map((s) => [variasMarcas ? `${s.nombre} (${marcaDe(s)})` : s.nombre, numero(s.stock_actual), numero(s.cajas_equivalentes, 2), s.estado, soles(s.valor_stock_costo ?? 0)]),
        total: ["Total", numero(sumar(stock.filter((s) => s.activo), (s) => s.stock_actual)), numero(sumar(stock.filter((s) => s.activo), (s) => s.cajas_equivalentes), 2), "", soles(sumar(stock.filter((s) => s.activo), (s) => s.valor_stock_costo ?? 0))],
      },
      {
        titulo: "Resultados por mes",
        columnas: [{ titulo: "Mes" }, { titulo: "Ventas", alinear: "der" }, { titulo: "Costo vendido", alinear: "der" }, { titulo: "Gastos", alinear: "der" }, { titulo: "Utilidad", alinear: "der" }],
        filas: mensual.map((m) => [m.mes, soles(m.ventas), soles(m.costo), soles(m.gastos), soles(m.utilidad)]),
        total: ["Total", soles(sumar(mensual, (m) => m.ventas)), soles(sumar(mensual, (m) => m.costo)), soles(sumar(mensual, (m) => m.gastos)), soles(sumar(mensual, (m) => m.utilidad))],
        vacio: "Sin movimientos",
      },
    ],
  };
}
