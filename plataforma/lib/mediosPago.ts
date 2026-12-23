// Medios de pago del negocio: Yape, Plin y cuentas bancarias (tabla medios_pago, migración 23).
export type TipoMedio = "YAPE" | "PLIN" | "BANCO";
export type MedioPago = {
  id: string; tipo: TipoMedio; titular: string; celular: string | null; qr_path: string | null;
  banco: string | null; tipo_cuenta: "AHORROS" | "CORRIENTE" | null; moneda: "PEN" | "USD";
  cuenta: string | null; cci: string | null; activo: boolean; created_at: string;
};

export const NOMBRE_TIPO: Record<TipoMedio, string> = { YAPE: "Yape", PLIN: "Plin", BANCO: "Cuenta bancaria" };
/** Los mismos colores que usa Venta rápida */
export const COLOR_TIPO: Record<"YAPE" | "PLIN", string> = { YAPE: "#7c2bb0", PLIN: "#007c9e" };

/** Bancos con el color que los distingue y los 3 dígitos con que empieza su CCI (null: no se revisa) */
export const BANCOS: { nombre: string; color: string; cci: string | null }[] = [
  { nombre: "BCP", color: "#002a8d", cci: "002" },
  { nombre: "Interbank", color: "#009b3a", cci: "003" },
  { nombre: "BBVA", color: "#072146", cci: "011" },
  { nombre: "Scotiabank", color: "#c8102e", cci: "009" },
  { nombre: "Banco de la Nación", color: "#b5121b", cci: "018" },
  { nombre: "BanBif", color: "#0072ce", cci: "038" },
  { nombre: "Pichincha", color: "#8a6d00", cci: "035" },
  { nombre: "Mibanco", color: "#00793a", cci: "049" },
  { nombre: "Caja Huancayo", color: "#b3261e", cci: null },
];
export const colorDe = (m: Pick<MedioPago, "tipo" | "banco">) =>
  m.tipo === "BANCO" ? BANCOS.find((b) => b.nombre === m.banco)?.color ?? "#334155" : COLOR_TIPO[m.tipo];
export const nombreDe = (m: Pick<MedioPago, "tipo" | "banco">) => (m.tipo === "BANCO" ? m.banco ?? "Banco" : NOMBRE_TIPO[m.tipo]);

export const soloDigitos = (t: string) => t.replace(/\D/g, "");
/** Celular peruano sin el +51 que a veces trae al pegarlo */
export const celularLimpio = (t: string) => { const d = soloDigitos(t); return d.length === 11 && d.startsWith("51") ? d.slice(2) : d; };
export const celularBonito = (t: string) => t.replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
/** 002-191-001234567890-12: así se dicta y se revisa mejor. Al copiar van solo los dígitos. */
export const cciBonito = (t: string) => t.replace(/^(\d{3})(\d{3})(\d{12})(\d{2})$/, "$1-$2-$3-$4");
export const detalleCuenta = (m: Pick<MedioPago, "tipo_cuenta" | "moneda">) =>
  `Cuenta ${m.tipo_cuenta === "CORRIENTE" ? "corriente" : "de ahorros"} en ${m.moneda === "USD" ? "dólares" : "soles"}`;

export type FormMedio = { tipo: TipoMedio; titular: string; celular: string; banco: string; tipo_cuenta: "AHORROS" | "CORRIENTE"; moneda: "PEN" | "USD"; cuenta: string; cci: string; activo: boolean };

/** Fila lista para guardar, o el mensaje de qué falta corregir */
export function prepararMedio(f: FormMedio, tieneQr: boolean): { error: string } | { fila: Omit<MedioPago, "id" | "created_at" | "qr_path"> } {
  const titular = f.titular.trim();
  if (!titular) return { error: "Escribe a nombre de quién está." };
  const base = { tipo: f.tipo, titular, activo: f.activo };
  if (f.tipo !== "BANCO") {
    const celular = celularLimpio(f.celular);
    if (celular && !/^9\d{8}$/.test(celular)) return { error: "El celular debe tener 9 dígitos y empezar con 9." };
    if (!celular && !tieneQr) return { error: "Agrega el QR, el celular o los dos." };
    return { fila: { ...base, celular: celular || null, banco: null, tipo_cuenta: null, moneda: "PEN", cuenta: null, cci: null } };
  }
  const banco = f.banco.trim(), cuenta = soloDigitos(f.cuenta), cci = soloDigitos(f.cci);
  if (!banco) return { error: "Elige el banco." };
  if (!cuenta && !cci) return { error: "Escribe el número de cuenta, el CCI o los dos." };
  if (cuenta && (cuenta.length < 8 || cuenta.length > 20)) return { error: "Revisa el número de cuenta: debe tener entre 8 y 20 dígitos." };
  if (cci && cci.length !== 20) return { error: `El CCI debe tener 20 dígitos y escribiste ${cci.length}.` };
  return { fila: { ...base, celular: null, banco, tipo_cuenta: f.tipo_cuenta, moneda: f.moneda, cuenta: cuenta || null, cci: cci || null } };
}

/** Aviso (no bloquea) cuando el CCI completo empieza con el código de otro banco */
export function avisoCci(banco: string, cci: string): string | null {
  const d = soloDigitos(cci), codigo = BANCOS.find((b) => b.nombre === banco)?.cci;
  if (d.length !== 20 || !codigo || d.startsWith(codigo)) return null;
  return `El CCI de ${banco} suele empezar con ${codigo}. Revísalo antes de guardar.`;
}

/** Texto para enviarle a quien va a pagar */
export function textoMedio(m: MedioPago): string {
  if (m.tipo !== "BANCO") return [`*${nombreDe(m)}*`, m.celular && `Celular: ${celularBonito(m.celular)}`, `A nombre de: ${m.titular}`].filter(Boolean).join("\n");
  return [`*${nombreDe(m)}*`, detalleCuenta(m), m.cuenta && `N.º de cuenta: ${m.cuenta}`, m.cci && `CCI: ${m.cci}`, `A nombre de: ${m.titular}`].filter(Boolean).join("\n");
}
export const textoTodos = (medios: MedioPago[]) => `Medios de pago de FYP CORP\n\n${medios.map(textoMedio).join("\n\n")}`;

const ORDEN: TipoMedio[] = ["YAPE", "PLIN", "BANCO"];
export const ordenar = (l: MedioPago[]) =>
  [...l].sort((a, b) => ORDEN.indexOf(a.tipo) - ORDEN.indexOf(b.tipo) || a.created_at.localeCompare(b.created_at));
