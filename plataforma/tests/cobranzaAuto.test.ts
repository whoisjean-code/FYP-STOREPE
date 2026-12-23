import { test } from "node:test";
import assert from "node:assert/strict";
import { PLANTILLA_COBRANZA, diaPeru, esDiaDeCobranza, parametrosCobranza, textoPlantilla, turnosCobranza, type RecordatorioPrevio, type ReglasCobranza, type VentaPendiente } from "../lib/cobranzaAuto.ts";
import { cronAutorizado } from "../lib/seguridad/cron.ts";

const reglas: ReglasCobranza = { activo: true, dias_primero: 7, cada_dias: 7, maximo: 3, pausados: [] };
const clientes = [
  { id: "a", nombre_negocio: "Bodega Sol", whatsapp: "989072351" },
  { id: "b", nombre_negocio: "Café Luna", whatsapp: null },
];
const venta = (fecha: string, extra: Partial<VentaPendiente> = {}): VentaPendiente =>
  ({ id: fecha, fecha, cliente_nombre: "Bodega Sol", crm_cliente_id: "a", total_cobrado: 100, ...extra });
const rec = (created_at: string, extra: Partial<RecordatorioPrevio> = {}): RecordatorioPrevio =>
  ({ crm_cliente_id: "a", cliente_nombre: "Bodega Sol", created_at, automatico: true, estado: "ENVIADO", ...extra });
const HOY = "2026-12-22";
const turno = (v: VentaPendiente[], p: RecordatorioPrevio[] = [], r = reglas) => turnosCobranza(v, clientes, p, r, HOY);

test("solo cobra deudas con los días cumplidos y no suma las recientes", () => {
  assert.equal(turno([venta("2026-12-16")]).length, 0);
  const [t] = turno([venta("2026-12-15"), venta("2026-12-01"), venta("2026-12-20")]);
  assert.equal(t.total, 200);
  assert.deepEqual(t.fechas, ["2026-12-01", "2026-12-15"]);
  assert.equal(t.espera, null);
});

test("respeta la separación, también después de un recordatorio manual", () => {
  const v = [venta("2026-12-01")];
  assert.equal(turno(v, [rec("2026-12-16T15:00:00Z", { automatico: false })])[0].espera, "Le toca en 1 día");
  assert.equal(turno(v, [rec("2026-12-15T15:00:00Z")])[0].espera, null);
  assert.equal(turno(v, [rec("2026-12-21T15:00:00Z", { estado: "FALLIDO" })])[0].espera, null);
  assert.notEqual(turno(v, [rec("2026-12-21T15:00:00Z", { estado: "ENVIANDO" })])[0].espera, null);
});

test("se detiene al llegar al máximo y empieza de cero con una deuda nueva", () => {
  const tres = ["2026-11-20", "2026-11-27", "2026-12-04"].map((d) => rec(`${d}T15:00:00Z`));
  assert.match(turno([venta("2026-11-10")], tres)[0].espera!, /Ya recibió 3/);
  assert.equal(turno([venta("2026-12-10")], tres)[0].espera, null);
});

test("no envía a pausados, sin WhatsApp ni clientes dudosos", () => {
  assert.equal(turno([venta("2026-12-01")], [], { ...reglas, pausados: ["a"] })[0].espera, "Pausado");
  assert.match(turno([venta("2026-12-01", { crm_cliente_id: "b" })])[0].espera!, /Sin WhatsApp/);
  assert.equal(turno([venta("2026-12-01", { crm_cliente_id: null, cliente_nombre: " bodega sol " })])[0].clienteId, "a");
  assert.equal(turno([venta("2026-12-01", { crm_cliente_id: null, cliente_nombre: "Desconocido" })]).length, 0);
  const repetidos = [...clientes, { id: "c", nombre_negocio: "BODEGA SOL", whatsapp: "999999999" }];
  assert.equal(turnosCobranza([venta("2026-12-01", { crm_cliente_id: null })], repetidos, [], reglas, HOY).length, 0);
});

test("solo días hábiles de Perú", () => {
  assert.equal(esDiaDeCobranza("2026-12-22"), true);
  for (const d of ["2026-12-25", "2026-12-26", "2026-12-27", "2027-03-25", "2027-03-26", "2027-07-28", "2028-04-14"]) assert.equal(esDiaDeCobranza(d), false, d);
  assert.equal(diaPeru("2026-12-23T03:00:00Z"), "2026-12-22");
});

test("la plantilla cumple lo que pide Meta y llena todos sus parámetros", () => {
  const claves = [...PLANTILLA_COBRANZA.cuerpo.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
  const p = parametrosCobranza({ cliente: "Bodega Sol", total: 200, fechas: ["2026-12-01", "2026-12-01", "2026-12-15"] });
  assert.deepEqual(claves.sort(), Object.keys(p).sort());
  assert.deepEqual(claves, Object.keys(PLANTILLA_COBRANZA.ejemplos).sort());
  assert.doesNotMatch(PLANTILLA_COBRANZA.cuerpo, /^\{\{|\}\}$/);
  const t = textoPlantilla(PLANTILLA_COBRANZA.cuerpo, p);
  assert.match(t, /S\/ 200\.00 por tus pedidos de 01\/12\/2026 y 15\/12\/2026\./);
  assert.doesNotMatch(t, /\{\{/);
});

test("el cron exige CRON_SECRET", () => {
  delete process.env.CRON_SECRET;
  assert.equal(cronAutorizado("Bearer undefined"), false);
  process.env.CRON_SECRET = "clave-de-prueba";
  assert.equal(cronAutorizado("Bearer clave-de-prueba"), true);
  assert.equal(cronAutorizado("Bearer otra"), false);
  assert.equal(cronAutorizado(null), false);
});
