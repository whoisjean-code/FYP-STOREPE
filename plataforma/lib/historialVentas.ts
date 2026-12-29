// Historial de ventas: periodos, filtros y agrupación por día.
// Funciones puras, probadas en tests/historialVentas.test.ts
import type { VentaDetalle } from "./tipos.ts";

export const PERIODOS = [
  { id: "hoy", txt: "Hoy" }, { id: "7", txt: "7 días" }, { id: "30", txt: "30 días" }, { id: "todo", txt: "Todo" }, { id: "fechas", txt: "Fechas" },
] as const;
export type Periodo = (typeof PERIODOS)[number]["id"];

export type FiltroHistorial = { periodo: Periodo; desde: string; hasta: string; canal: string; medio: string; estado: string; texto: string };
export const FILTRO_INICIAL: FiltroHistorial = { periodo: "30", desde: "", hasta: "", canal: "", medio: "", estado: "", texto: "" };

const DIA = 86400000;
const restarDias = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) - n * DIA).toISOString().slice(0, 10);

/** Primer y último día que se muestran. Vacío = sin límite. Los días cuentan hoy: "7 días" es hoy y los 6 anteriores. */
export function rangoDe(f: Pick<FiltroHistorial, "periodo" | "desde" | "hasta">, hoy: string): { desde: string; hasta: string } {
  if (f.periodo === "hoy") return { desde: hoy, hasta: hoy };
  if (f.periodo === "7" || f.periodo === "30") return { desde: restarDias(hoy, Number(f.periodo) - 1), hasta: "" };
  if (f.periodo === "fechas") return { desde: f.desde, hasta: f.hasta };
  return { desde: "", hasta: "" };
}

const normal = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function filtrarVentas<V extends VentaDetalle>(ventas: V[], f: FiltroHistorial, hoy: string): V[] {
  const { desde, hasta } = rangoDe(f, hoy);
  const q = normal(f.texto.trim());
  return ventas.filter((v) => {
    const dia = v.fecha.slice(0, 10);
    return (!desde || dia >= desde) && (!hasta || dia <= hasta) && (!f.canal || v.canal === f.canal) && (!f.medio || v.medio_pago === f.medio) &&
      (!f.estado || v.estado_pago === f.estado) &&
      (!q || normal(`${v.cliente_nombre ?? "Público"} ${nombreVenta(v)} ${v.producto ?? ""} ${v.notas ?? ""}`).includes(q));
  });
}

/** Filtros del botón "Filtros" que están puestos */
export const filtrosPuestos = (f: FiltroHistorial) => [f.canal, f.medio, f.estado].filter(Boolean).length;

export const nombreVenta = (v: Pick<VentaDetalle, "es_pack_4" | "producto">) => (v.es_pack_4 ? "Pack 4 Sabores" : v.producto);
export const cantidadVenta = (v: Pick<VentaDetalle, "es_pack_4" | "cantidad_packs" | "cantidad_unidades">) => {
  const n = Number(v.es_pack_4 ? v.cantidad_packs ?? 0 : v.cantidad_unidades), txt = v.es_pack_4 ? "pack" : "lata";
  return `${n.toLocaleString("es-PE")} ${txt}${n === 1 ? "" : "s"}`;
};

export type ResumenVentas = { ventas: number; latas: number; vendido: number; porCobrar: number; ganancia: number };
export function resumirVentas(ventas: VentaDetalle[]): ResumenVentas {
  const r = { ventas: ventas.length, latas: 0, vendido: 0, porCobrar: 0, ganancia: 0 };
  for (const v of ventas) {
    r.latas += Number(v.cantidad_unidades ?? 0);
    r.vendido += Number(v.total_cobrado ?? 0);
    r.ganancia += Number(v.ganancia ?? 0);
    if (v.estado_pago !== "Pagado") r.porCobrar += Number(v.total_cobrado ?? 0);
  }
  return r;
}

const SEMANA = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"];

/** "Hoy, 28 de diciembre", "Ayer, 27 de diciembre", "Sábado, 26 de diciembre". El año solo si no es el actual. */
export function tituloDia(dia: string, hoy: string): string {
  const [a, m, d] = dia.split("-").map(Number);
  const cuando = dia === hoy ? "Hoy" : dia === restarDias(hoy, 1) ? "Ayer" : SEMANA[new Date(Date.UTC(a, m - 1, d)).getUTCDay()];
  return `${cuando}, ${d} de ${MESES[m - 1]}${dia.slice(0, 4) === hoy.slice(0, 4) ? "" : ` de ${a}`}`;
}

export type DiaVentas<V> = { dia: string; ventas: V[]; total: number; cuantas: number };

/**
 * Ventas por día, del más nuevo al más antiguo, respetando el orden recibido dentro del día.
 * `limite` corta las filas que se dibujan; el total y la cuenta del día siempre son completos.
 */
export function agruparPorDia<V extends VentaDetalle>(ventas: V[], limite = Infinity): DiaVentas<V>[] {
  const dias = new Map<string, DiaVentas<V>>();
  for (const v of ventas) {
    const dia = v.fecha.slice(0, 10);
    const g = dias.get(dia) ?? { dia, ventas: [], total: 0, cuantas: 0 };
    dias.set(dia, g);
    g.ventas.push(v); g.total += Number(v.total_cobrado ?? 0); g.cuantas++;
  }
  let quedan = limite;
  const lista: DiaVentas<V>[] = [];
  for (const g of [...dias.values()].sort((x, y) => y.dia.localeCompare(x.dia))) {
    if (quedan <= 0) break;
    lista.push({ ...g, ventas: g.ventas.slice(0, quedan) });
    quedan -= g.ventas.length;
  }
  return lista;
}
