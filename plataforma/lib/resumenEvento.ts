// Resumen de un evento para el WhatsApp del dueño: ventas, sabores y ganancia (migración 27).
// Lleva costos: se arma solo en el servidor y nunca se devuelve al navegador del vendedor.
import { diferenciaDe, textoDiferencia, type CierreCaja } from "./cierreCaja.ts";
import { fechaHora, numero, pct, soles } from "./formato.ts";
import { rentabilidadPorMarca, type ProductoMarca, type VentaRentable } from "./rentabilidad.ts";
import { nombreMedio } from "./ventaRapida.ts";
import type { DefinicionPlantilla } from "./whatsapp/plantillas.ts";

export type VentaResumen = VentaRentable & { costo_unitario: number | null; estado_pago: string };
export type EstadoAviso = { cierre_id: string; estado: "ENVIANDO" | "ENVIADO" | "FALLIDO"; motivo: string | null; actualizado_at: string };
export type ConfigResumen = { activo: boolean; telefono: string | null };

export const TITULO_RESUMEN = "Resumen del evento";
/** El webhook de Kapso no guarda estos mensajes: los vendedores leen Chats y verían la ganancia */
export const esResumenEvento = (texto: string) => texto.includes(TITULO_RESUMEN) || texto.includes(PLANTILLA_RESUMEN.nombre);

const cuenta = (n: number, uno: string, varios: string) => `${numero(n)} ${n === 1 ? uno : varios}`;

export function datosResumen(c: CierreCaja, ventas: VentaResumen[], productos: ProductoMarca[]) {
  const { marcas, productos: items } = rentabilidadPorMarca(ventas, productos);
  const suma = (f: (v: VentaResumen) => number) => ventas.reduce((a, v) => a + (Number(f(v)) || 0), 0);
  const vendido = suma((v) => v.total_cobrado);
  const ganancia = vendido - suma((v) => v.costo_aplicado);
  return {
    sabores: items.sort((a, b) => b.latas - a.latas || b.ingresos - a.ingresos)
      .map((i) => ({ nombre: marcas.length > 1 ? `${i.nombre} (${i.marca})` : i.nombre, unidades: i.latas, monto: i.ingresos })),
    ganancia, margen: vendido ? (100 * ganancia) / vendido : null,
    porCobrar: suma((v) => (v.estado_pago === "Pagado" ? 0 : v.total_cobrado)),
    /** Unidades sin costo cargado: inflan la ganancia y hay que avisarlo */
    sinCosto: suma((v) => (Number(v.costo_unitario) > 0 ? 0 : v.cantidad_unidades)),
  };
}
type Datos = ReturnType<typeof datosResumen>;

const ventasDe = (c: CierreCaja) => `${cuenta(c.operaciones, "venta", "ventas")}, ${cuenta(c.unidades, "unidad", "unidades")}`;
const margenDe = (d: Datos) => (d.margen === null ? "sin ventas" : pct(d.margen));
const avisoCosto = (d: Datos) => `${cuenta(d.sinCosto, "unidad", "unidades")} sin costo cargado: la ganancia real es menor`;

/** Mensaje completo, cuando WhatsApp permite texto libre */
export function textoResumen(c: CierreCaja, d: Datos): string {
  const dif = diferenciaDe(c);
  return [
    `*${TITULO_RESUMEN}${c.evento ? `: ${c.evento}` : ""}*`,
    `${fechaHora(c.cerrado_at)}${c.cerrado_nombre ? `, cerró ${c.cerrado_nombre}` : ""}`, "",
    `*Cobrado: ${soles(c.total)}*`, ventasDe(c),
    ...c.por_medio.map((m) => `${nombreMedio(m.medio)}: ${soles(m.monto)}`),
    ...(d.porCobrar ? [`Por cobrar: ${soles(d.porCobrar)}`] : []),
    ...(dif === null ? [] : [`Efectivo contado: ${soles(c.efectivo_contado)}. ${textoDiferencia(dif)}`]), "",
    "*Sabores*", ...d.sabores.map((s) => `${s.nombre}: ${numero(s.unidades)} (${soles(s.monto)})`), "",
    `*Ganancia: ${soles(d.ganancia)}*`, `Margen: ${margenDe(d)}`, "Sin descontar los gastos del evento",
    ...(d.sinCosto ? [`Ojo: ${avisoCosto(d)}`] : []),
  ].join("\n");
}

/** Plantilla que Meta debe aprobar. Las variables deben coincidir con parametrosResumen(). */
export const PLANTILLA_RESUMEN: DefinicionPlantilla = {
  nombre: "resumen_evento", idioma: "es", categoria: "UTILITY",
  cuerpo: [
    `*${TITULO_RESUMEN}: {{evento}}*`, "La caja se cerró el {{fecha}}", "",
    "*Total cobrado: {{total}}*", "Ventas registradas: {{ventas}}", "Pagos recibidos: {{pagos}}", "",
    "Unidades vendidas por sabor: {{sabores}}", "",
    "*Ganancia: {{ganancia}}*", "Margen de ganancia: {{margen}}", "La ganancia no descuenta los gastos del evento",
  ].join("\n"),
  ejemplos: {
    evento: "Feria de ejemplo", fecha: "22/12/2026, 9:40 p. m.", total: "S/ 136.00", ventas: "3 ventas, 17 unidades",
    pagos: "Efectivo S/ 72.00, Yape S/ 64.00", sabores: "Fresa 9, Mango 5, Lychee 3", ganancia: "S/ 64.60", margen: "47.5%",
  },
};

const ESCRIBIR = "Para recibirlo ya, manda un \"hola\" al WhatsApp de FYP CORP desde tu número y vuelve a intentar";
/**
 * Por qué no salió, en palabras simples. Fuera de las 24 h WhatsApp exige la plantilla, y mientras no está
 * aprobada Meta responde "(#132001) Template name does not exist", exista o no.
 */
export function motivoClaro(motivo: string, estado?: string): string {
  if (!/132001|template name does not exist/i.test(motivo)) return motivo;
  if (estado === "SIN_CREAR") return `Falta el permiso de Meta: toca "Enviar a Meta para aprobar". ${ESCRIBIR}`;
  if (estado === "PENDING") return `Meta todavía está revisando el mensaje. ${ESCRIBIR}`;
  if (estado === "REJECTED") return `Meta rechazó el mensaje. ${ESCRIBIR}`;
  return `Meta todavía no aprueba el mensaje. Revísalo en Configuración › Empresa. ${ESCRIBIR}`;
}

/** Meta rechaza variables vacías, con saltos de línea o con muchos espacios seguidos */
const enLinea = (t: string, max: number) => {
  const s = t.replace(/\s+/g, " ").trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
};

export function parametrosResumen(c: CierreCaja, d: Datos): Record<string, string> {
  // El mensaje entero tiene un tope de 1024 caracteres: con muchos productos van los más vendidos
  const primeros = d.sabores.slice(0, 8), resto = d.sabores.slice(8).reduce((a, s) => a + s.unidades, 0);
  return {
    evento: enLinea(c.evento ?? "", 80) || "sin nombre",
    fecha: enLinea(fechaHora(c.cerrado_at), 40),
    total: soles(c.total), ventas: ventasDe(c),
    pagos: enLinea([...c.por_medio.map((m) => `${nombreMedio(m.medio)} ${soles(m.monto)}`), ...(d.porCobrar ? [`por cobrar ${soles(d.porCobrar)}`] : [])].join(", "), 160) || "ninguno",
    sabores: enLinea([...primeros.map((s) => `${enLinea(s.nombre, 40)} ${numero(s.unidades)}`), ...(resto ? [`otros ${numero(resto)}`] : [])].join(", "), 400) || "ninguno",
    ganancia: soles(d.ganancia),
    margen: d.sinCosto ? `${margenDe(d)} (${avisoCosto(d)})` : margenDe(d),
  };
}
