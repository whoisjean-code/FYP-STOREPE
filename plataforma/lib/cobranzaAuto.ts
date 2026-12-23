// Recordatorios de cobranza automáticos: a quién le toca hoy y qué se le dice.
// Funciones puras, probadas en tests/cobranzaAuto.test.ts
import { pedidosPendientes, soles, telefonoPeru } from "./cobranzas.ts";
import type { DefinicionPlantilla, EstadoPlantilla } from "./whatsapp/plantillas.ts";

export type ReglasCobranza = { activo: boolean; dias_primero: number; cada_dias: number; maximo: number; pausados: string[] };
export type VentaPendiente = { id: string; fecha: string; cliente_nombre: string | null; crm_cliente_id: string | null; total_cobrado: number };
export type ClienteCobranza = { id: string; nombre_negocio: string; whatsapp: string | null };
export type RecordatorioPrevio = {
  crm_cliente_id: string | null; cliente_nombre: string; created_at: string; automatico: boolean; estado: "ENVIANDO" | "ENVIADO" | "FALLIDO";
};
export type TurnoCobranza = {
  clienteId: string; cliente: string; telefono: string | null; total: number; fechas: string[]; dias: number;
  /** null: le toca hoy. Si no, por qué no se le envía */
  espera: string | null;
};
export type EstadoCobranzaAuto = {
  plantilla: EstadoPlantilla; cuerpo: string;
  cron: boolean;                      // CRON_SECRET puesto en Vercel
  reglas: ReglasCobranza; turnos: TurnoCobranza[];
};

export const PLANTILLA_COBRANZA: DefinicionPlantilla = {
  nombre: "recordatorio_pago", idioma: "es", categoria: "UTILITY",
  cuerpo: "Hola {{cliente}}, te saluda FYP CORP. Te recordamos que tienes un saldo pendiente de {{monto}} por {{pedidos}}. "
    + "Puedes pagar por Yape, Plin o transferencia. Si ya pagaste, envíanos tu constancia por aquí. ¡Gracias!",
  ejemplos: { cliente: "Bodega Sol", monto: "S/ 144.00", pedidos: "tu pedido del 01/12/2026" },
};

const DIA = 86_400_000;
const norm = (s: string | null | undefined) => (s ?? "").trim().toLowerCase();
const dia = (iso: string) => Date.parse(`${iso.slice(0, 10)}T00:00:00Z`);
/** Fecha en Perú (UTC-5, sin horario de verano) como YYYY-MM-DD */
export const diaPeru = (t: string | number) => new Date(new Date(t).getTime() - 5 * 3600_000).toISOString().slice(0, 10);

/** Domingo de Pascua (cálculo gregoriano anónimo) */
function pascua(a: number): number {
  const b = a % 19, c = Math.floor(a / 100), d = a % 100;
  const h = (19 * b + c - Math.floor(c / 4) - Math.floor((c - Math.floor((c + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (c % 4) + 2 * Math.floor(d / 4) - h - (d % 4)) % 7;
  const m = Math.floor((b + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return Date.UTC(a, Math.floor(n / 31) - 1, (n % 31) + 1);
}
const FERIADOS = ["01-01", "05-01", "06-07", "06-29", "07-23", "07-28", "07-29", "08-06", "08-30", "10-08", "11-01", "12-08", "12-09", "12-25"];

/** Solo se cobra de lunes a viernes y sin feriados nacionales de Perú. */
export function esDiaDeCobranza(fecha: string): boolean {
  const t = dia(fecha), semana = new Date(t).getUTCDay();
  if (semana === 0 || semana === 6 || FERIADOS.includes(fecha.slice(5))) return false;
  const p = pascua(Number(fecha.slice(0, 4)));
  return t !== p - 2 * DIA && t !== p - 3 * DIA; // Viernes y Jueves Santo
}

/** Una fila por cliente con deuda vencida según las reglas, y si le toca hoy. */
export function turnosCobranza(ventas: VentaPendiente[], clientes: ClienteCobranza[], previos: RecordatorioPrevio[], r: ReglasCobranza, hoy: string): TurnoCobranza[] {
  const porId = new Map(clientes.map((c) => [c.id, c]));
  const porNombre = new Map<string, ClienteCobranza[]>();
  for (const c of clientes) porNombre.set(norm(c.nombre_negocio), [...(porNombre.get(norm(c.nombre_negocio)) ?? []), c]);

  const deudas = new Map<string, { c: ClienteCobranza; ventas: VentaPendiente[] }>();
  for (const v of ventas) {
    if ((dia(hoy) - dia(v.fecha)) / DIA < r.dias_primero) continue; // las recientes todavía no se cobran
    // Sin cliente vinculado se busca por nombre, solo si no hay duda de quién es
    const mismos = v.crm_cliente_id ? [] : porNombre.get(norm(v.cliente_nombre)) ?? [];
    const c = v.crm_cliente_id ? porId.get(v.crm_cliente_id) : mismos.length === 1 ? mismos[0] : undefined;
    if (!c) continue;
    const d = deudas.get(c.id) ?? { c, ventas: [] };
    d.ventas.push(v);
    deudas.set(c.id, d);
  }

  return [...deudas.values()].map(({ c, ventas: vs }) => {
    vs.sort((a, b) => a.fecha.localeCompare(b.fecha));
    const desde = vs[0].fecha;
    // ENVIANDO cuenta como enviado: ante la duda, no se repite
    const suyos = previos.filter((p) => p.estado !== "FALLIDO" && diaPeru(p.created_at) >= desde
      && (p.crm_cliente_id ? p.crm_cliente_id === c.id : norm(p.cliente_nombre) === norm(c.nombre_negocio)));
    const automaticos = suyos.filter((p) => p.automatico).length;
    const ultimo = suyos.map((p) => diaPeru(p.created_at)).sort().at(-1);
    const faltan = ultimo ? r.cada_dias - (dia(hoy) - dia(ultimo)) / DIA : 0;
    const telefono = telefonoPeru(c.whatsapp);
    return {
      clienteId: c.id, cliente: c.nombre_negocio, telefono, fechas: vs.map((v) => v.fecha),
      total: vs.reduce((a, v) => a + Number(v.total_cobrado), 0), dias: (dia(hoy) - dia(desde)) / DIA,
      espera: r.pausados.includes(c.id) ? "Pausado"
        : !telefono ? "Sin WhatsApp en el CRM"
        : automaticos >= r.maximo ? `Ya recibió ${automaticos} ${automaticos === 1 ? "recordatorio" : "recordatorios"}`
        : faltan > 0 ? `Le toca en ${faltan} ${faltan === 1 ? "día" : "días"}` : null,
    };
  }).sort((a, b) => b.dias - a.dias);
}

const fechaCorta = (iso: string) => iso.slice(0, 10).split("-").reverse().join("/");

export function parametrosCobranza(t: Pick<TurnoCobranza, "cliente" | "total" | "fechas">): Record<string, string> {
  const unicas = [...new Set(t.fechas)].map(fechaCorta);
  // Con muchas ventas la lista de fechas haría el mensaje ilegible
  return { cliente: t.cliente, monto: soles(t.total), pedidos: unicas.length > 4 ? `tus pedidos desde el ${unicas[0]}` : pedidosPendientes(unicas) };
}

/** El mismo texto de la plantilla, para la ventana de 24 h y el historial de Chats. */
export const textoPlantilla = (cuerpo: string, parametros: Record<string, string>) => cuerpo.replace(/\{\{(\w+)\}\}/g, (_, k: string) => parametros[k] ?? "");
