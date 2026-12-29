// Cierre de caja de Venta rápida (tabla cierres_caja y funciones de la migración 24).
import { fechaHora, numero, soles } from "./formato.ts";
import { CANAL_MODO, nombreMedio } from "./ventaRapida.ts";

export type MontoMedio = { medio: string; monto: number; operaciones: number };
export type CierreCaja = {
  id: string; evento: string | null;
  /** De qué modo es la caja. Falta si no se aplicó la migración 31: son de Eventos */
  canal?: string; desde: string; hasta: string; ventas: string[]; operaciones: number; unidades: number;
  total: number; por_medio: MontoMedio[]; fondo: number; efectivo_contado: number | null; cerrado_por: string; cerrado_nombre: string | null; cerrado_at: string;
};

export const esCajaPos = (c: Pick<CierreCaja, "canal">) => c.canal === CANAL_MODO.pos;

/** La caja sigue abierta hasta que se cierra, pero no se buscan ventas de más días que estos */
export const DIAS_CAJA_ABIERTA = 3;

/** La tabla o las funciones todavía no existen: falta la migración 24 */
export const faltaMigracion = (e: { code?: string } | null) => ["PGRST202", "PGRST205", "42P01", "42883"].includes(e?.code ?? "");

/** Monto escrito a mano: vacío → null, inválido o negativo → NaN. Acepta coma decimal. */
export function leerMonto(t: string): number | null {
  const s = t.trim().replace(",", ".");
  if (!s) return null;
  return /^\d+(\.\d{1,2})?$/.test(s) ? Number(s) : NaN;
}

const redondear = (n: number) => Math.round(n * 100) / 100;
export const efectivoDe = (medios: MontoMedio[]) => Number(medios.find((m) => m.medio === "Efectivo")?.monto ?? 0);

/** Lo contado menos lo que debería haber (sencillo inicial + ventas en efectivo). Positivo: sobra. null: no se contó. */
export function diferencia(fondo: number, ventasEfectivo: number, contado: number | null): number | null {
  return contado === null ? null : redondear(contado - fondo - ventasEfectivo) + 0; // + 0: evita -0
}
export const diferenciaDe = (c: CierreCaja) =>
  diferencia(Number(c.fondo), efectivoDe(c.por_medio), c.efectivo_contado === null ? null : Number(c.efectivo_contado));

/** Evento escrito en las ventas ("Evento: X"), para cerrar al día siguiente con el nombre correcto */
export function eventoDeVentas(ventas: { notas?: string | null }[]): string {
  for (const v of ventas) if (v.notas?.startsWith("Evento: ")) return v.notas.slice(8).trim();
  return "";
}

/** "Cuadra", "Falta S/ 5.00" o "Sobra S/ 5.00" */
export const textoDiferencia = (d: number) => (d === 0 ? "Cuadra" : `${d < 0 ? "Falta" : "Sobra"} ${soles(Math.abs(d))}`);

/** Resumen para enviar por WhatsApp */
export function textoCierre(c: CierreCaja): string {
  const d = diferenciaDe(c);
  return [
    `*Cierre de caja${esCajaPos(c) ? " POS" : c.evento ? `: ${c.evento}` : ""}*`, fechaHora(c.cerrado_at), "",
    ...c.por_medio.map((m) => `${nombreMedio(m.medio)}: ${soles(m.monto)} (${m.operaciones})`),
    `*Total: ${soles(c.total)}*`, `${numero(c.operaciones)} ${c.operaciones === 1 ? "venta" : "ventas"}, ${numero(c.unidades)} ${c.unidades === 1 ? "unidad" : "unidades"}`,
    ...(d === null ? [] : [`Efectivo contado: ${soles(c.efectivo_contado)}. ${textoDiferencia(d)}`]),
  ].join("\n");
}
