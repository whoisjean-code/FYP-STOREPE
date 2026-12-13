// Cálculos puros (sin dependencias) usados por el panel. Probados en tests/calculos.test.ts

export type EscalaBasica = { codigo: string; nombre: string; precio_lata: number; latas_por_venta: number };

const redondear = (n: number, dec = 2) => Math.round((n + Number.EPSILON) * 10 ** dec) / 10 ** dec;

/**
 * Precio por lata sugerido según el canal y la cantidad de latas,
 * siguiendo la matriz de precios (escalas).
 */
export function precioSugerido(
  canal: string,
  esPack4: boolean,
  latas: number,
  escalas: EscalaBasica[],
  unidadesPorCaja = 24,
): number | null {
  const p = (codigo: string) => escalas.find((e) => e.codigo === codigo)?.precio_lata ?? null;
  if (esPack4 || canal === "Pack 4 Sabores") return p("PACK_4SAB");
  if (canal === "Tienda Aliada / Mayorista") {
    const cajas = latas / unidadesPorCaja;
    if (cajas >= 4) return p("DISTRIBUIDOR");
    if (cajas >= 3) return p("VOLUMEN");
    return p("CAJA");
  }
  // Público directo y ferias
  if (latas >= 4) return p("PACK_MAS4") ?? p("UNIDAD");
  return p("UNIDAD");
}

export type ResultadoVenta = {
  total: number; costo: number; ganancia: number; inversor: number; gestor: number;
};

export function calcularVenta(
  latas: number, precioLata: number, costoLata: number, pctInversor: number, totalManual?: number | null,
): ResultadoVenta {
  const total = totalManual != null && !Number.isNaN(totalManual) ? redondear(totalManual) : redondear(latas * precioLata);
  const costo = redondear(latas * costoLata);
  const ganancia = redondear(total - costo);
  const inversor = redondear((ganancia * pctInversor) / 100);
  return { total, costo, ganancia, inversor, gestor: redondear(ganancia - inversor) };
}

export type FilaMargen = {
  codigo: string; nombre: string; precio_lata: number; precio_venta: number; latas_por_venta: number;
  costo_lata: number; ganancia_lata: number; margen_pct: number; ganancia_caja: number;
  ingreso_caja: number; costo_caja: number; equilibrio_latas: number | null; equilibrio_cajas: number | null;
};

/** Matriz de márgenes y punto de equilibrio para cada escala de precio */
export function matrizMargenes(
  escalas: EscalaBasica[], costoLata: number, inversion: number, unidadesPorCaja = 24,
): FilaMargen[] {
  return escalas.map((e) => {
    const ganancia = e.precio_lata - costoLata;
    const latasEq = inversion > 0 && e.precio_lata > 0 ? Math.ceil(inversion / e.precio_lata) : null;
    return {
      codigo: e.codigo,
      nombre: e.nombre,
      precio_lata: e.precio_lata,
      precio_venta: redondear(e.precio_lata * e.latas_por_venta),
      latas_por_venta: e.latas_por_venta,
      costo_lata: redondear(costoLata, 4),
      ganancia_lata: redondear(ganancia, 4),
      margen_pct: e.precio_lata > 0 ? redondear((100 * ganancia) / e.precio_lata) : 0,
      ganancia_caja: redondear(ganancia * unidadesPorCaja),
      ingreso_caja: redondear(e.precio_lata * unidadesPorCaja),
      costo_caja: redondear(costoLata * unidadesPorCaja),
      equilibrio_latas: latasEq,
      equilibrio_cajas: latasEq == null ? null : redondear(latasEq / unidadesPorCaja),
    };
  });
}

export type ResultadoSimulacion = {
  cajas_asignadas: number; cajas_libres: number; latas_vendidas: number; ingresos: number;
  inversion: number; capital_devuelto: number; capital_pendiente: number; utilidad: number;
  utilidad_inversor: number; utilidad_gestor: number; total_inversor: number;
  detalle: { codigo: string; nombre: string; cajas: number; latas: number; ingreso: number }[];
};

/**
 * Simulador de mezcla de cajas: cuántas cajas del lote se venden en cada escala.
 * El inversor recupera primero su capital y luego recibe su % de la utilidad.
 */
export function simularMezcla(
  escalas: EscalaBasica[], cajasPorEscala: Record<string, number>, cajasLote: number,
  inversion: number, pctInversor: number, unidadesPorCaja = 24,
): ResultadoSimulacion {
  const detalle = escalas.map((e) => {
    const cajas = Math.max(0, Number(cajasPorEscala[e.codigo] ?? 0));
    const latas = cajas * unidadesPorCaja;
    return { codigo: e.codigo, nombre: e.nombre, cajas, latas, ingreso: redondear(latas * e.precio_lata) };
  });
  const cajas = detalle.reduce((s, d) => s + d.cajas, 0);
  const ingresos = redondear(detalle.reduce((s, d) => s + d.ingreso, 0));
  const capital = redondear(Math.min(ingresos, inversion));
  const utilidad = redondear(ingresos - inversion);
  const utilInv = utilidad > 0 ? redondear((utilidad * pctInversor) / 100) : 0;
  const utilGes = utilidad > 0 ? redondear(utilidad - utilInv) : 0;
  return {
    cajas_asignadas: cajas,
    cajas_libres: redondear(cajasLote - cajas),
    latas_vendidas: cajas * unidadesPorCaja,
    ingresos,
    inversion: redondear(inversion),
    capital_devuelto: capital,
    capital_pendiente: redondear(Math.max(0, inversion - ingresos)),
    utilidad,
    utilidad_inversor: utilInv,
    utilidad_gestor: utilGes,
    total_inversor: redondear(capital + utilInv),
    detalle,
  };
}

/** Prorrateo del flete de un lote entre sus productos (por latas) */
export function prorratearFlete(
  filas: { cajas: number; costo_caja_usd: number; unidades_por_caja: number }[],
  tipoCambio: number, fletePen: number,
) {
  const latasTotal = filas.reduce((s, f) => s + f.cajas * f.unidades_por_caja, 0);
  return filas.map((f) => {
    const latas = f.cajas * f.unidades_por_caja;
    const mercaderia = redondear(f.cajas * f.costo_caja_usd * tipoCambio);
    const flete = latasTotal > 0 ? (fletePen * latas) / latasTotal : 0;
    const total = mercaderia + flete;
    return {
      latas,
      total_usd: redondear(f.cajas * f.costo_caja_usd),
      mercaderia_pen: mercaderia,
      flete_pen: redondear(flete),
      costo_total_pen: redondear(total),
      costo_caja_pen: f.cajas ? redondear(total / f.cajas, 4) : 0,
      costo_lata_pen: latas ? redondear(total / latas, 4) : 0,
    };
  });
}
