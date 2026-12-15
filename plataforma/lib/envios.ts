// Tarifas de envío por agencia (tabla tarifas_envio, editable en /admin/envios) y
// el cálculo que usa la calculadora de la web pública (app.js repite esta misma regla).
//
// Supuesto de tamaño (latas de 240 ml):
//   · "media"  = hasta 12 latas  ≈ 3.5 kg → Caja M de Shalom (máx. 5 kg)
//   · "caja"   = 1 caja x24      ≈ 7 kg, ~33 × 22 × 14 cm → Caja L de Shalom (máx. 10 kg)
//   Cada caja va como un bulto: la 2.ª en adelante cuesta precio_caja_adicional
//   (o precio_caja si está vacío).

export const AGENCIAS = ["SHALOM", "MARVISUR"] as const;
export type Agencia = (typeof AGENCIAS)[number];
export const NOMBRE_AGENCIA: Record<Agencia, string> = { SHALOM: "Shalom", MARVISUR: "Marvisur" };

export const KG_POR_CAJA = 7;
export const KG_MEDIA = 3.5;
export const LATAS_MEDIA = 12;

export type TarifaEnvio = {
  id: string;
  departamento: string;
  ciudad: string;
  agencia: Agencia;
  precio_media: number | null;
  precio_caja: number | null;
  precio_caja_adicional: number | null;
  tiempo: string | null;
  nota: string | null;
  referencial: boolean;
  activo: boolean;
  orden: number;
  updated_at?: string;
};

/** Pedido a cotizar: hasta 12 latas sueltas, o N cajas de 24. */
export type PedidoEnvio = { tipo: "media" } | { tipo: "cajas"; cajas: number };

export type CotizacionEnvio =
  | { ok: true; total: number; kg: number; detalle: string }
  | { ok: false; motivo: string };

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export function cotizarEnvio(t: Pick<TarifaEnvio, "precio_media" | "precio_caja" | "precio_caja_adicional">, p: PedidoEnvio): CotizacionEnvio {
  if (p.tipo === "media") {
    const precio = num(t.precio_media);
    if (precio === null) return { ok: false, motivo: "Te lo cotiza un asesor" };
    return { ok: true, total: precio, kg: KG_MEDIA, detalle: `Hasta ${LATAS_MEDIA} latas (~${KG_MEDIA} kg)` };
  }
  const cajas = Math.max(1, Math.floor(p.cajas));
  const primera = num(t.precio_caja);
  if (primera === null) return { ok: false, motivo: "Te lo cotiza un asesor" };
  const extra = num(t.precio_caja_adicional) ?? primera;
  const total = Math.round((primera + extra * (cajas - 1)) * 100) / 100;
  return { ok: true, total, kg: cajas * KG_POR_CAJA, detalle: `${cajas} ${cajas === 1 ? "caja" : "cajas"} x24 (~${cajas * KG_POR_CAJA} kg)` };
}

/** Fila de la base -> lo que lee la calculadora de la web (window.FYP_TARIFAS_ENVIO). */
export function tarifaWeb(t: TarifaEnvio) {
  return {
    departamento: t.departamento,
    ciudad: t.ciudad,
    agencia: NOMBRE_AGENCIA[t.agencia] ?? t.agencia,
    media: num(t.precio_media),
    caja: num(t.precio_caja),
    cajaAdicional: num(t.precio_caja_adicional),
    tiempo: t.tiempo ?? "",
    nota: t.nota ?? "",
    referencial: t.referencial,
  };
}
