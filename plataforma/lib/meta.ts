// Meta de ventas del mes: avance, ritmo esperado y proyección al cierre.
// Función pura (la usan el Resumen, el Centro de alertas y tests/meta.test.ts).

export type AvanceMeta = {
  meta: number;
  vendido: number;
  /** % de la meta ya vendido. */
  pct: number;
  /** % del mes ya transcurrido (día de hoy incluido). */
  pctMes: number;
  /** Venta al cierre si se mantiene el ritmo diario actual. */
  proyeccion: number;
  falta: number;
  diasRestantes: number;
  /** Lo que habría que vender por día (desde mañana) para llegar. */
  porDia: number;
  cumplida: boolean;
  atrasada: boolean;
};

export function avanceMeta(meta: number, vendido: number, hoy: Date): AvanceMeta | null {
  if (!(meta > 0)) return null;
  const dia = hoy.getDate();
  const diasMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  const v = Math.max(0, Number(vendido) || 0);
  const pct = (100 * v) / meta;
  const pctMes = (100 * dia) / diasMes;
  const diasRestantes = diasMes - dia;
  const falta = Math.max(0, meta - v);
  return {
    meta, vendido: v, pct, pctMes,
    proyeccion: Math.round((v / dia) * diasMes * 100) / 100,
    falta, diasRestantes,
    porDia: diasRestantes > 0 ? Math.round((falta / diasRestantes) * 100) / 100 : falta,
    cumplida: v >= meta,
    // Con margen de 10 puntos y desde el día 5, para no alarmar al inicio del mes.
    atrasada: v < meta && dia >= 5 && pct < pctMes - 10,
  };
}
