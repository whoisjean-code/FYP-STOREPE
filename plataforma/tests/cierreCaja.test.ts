import { test } from "node:test";
import assert from "node:assert/strict";
import { reporteCierre } from "../lib/pdf/reportes.ts";
import { diferencia, efectivoDe, eventoDeVentas, faltaMigracion, leerMonto, textoCierre, type CierreCaja } from "../lib/cierreCaja.ts";

test("el efectivo cuadra contando el sencillo inicial", () => {
  assert.equal(diferencia(50, 120.5, 170.5), 0);
  assert.equal(diferencia(50, 120, 165), -5);
  assert.equal(diferencia(0, 0.1 + 0.2, 0.3), 0);
  assert.equal(diferencia(0, 20, 25), 5);
  assert.equal(diferencia(50, 120, null), null, "sin contar no hay diferencia");
});

test("montos escritos a mano", () => {
  assert.equal(leerMonto(""), null);
  assert.equal(leerMonto("0"), 0);
  assert.equal(leerMonto(" 12,50 "), 12.5);
  for (const t of ["-5", "abc", "1.234", "1e3"]) assert.ok(Number.isNaN(leerMonto(t)), t);
});

test("efectivo de la caja y evento de las ventas", () => {
  assert.equal(efectivoDe([{ medio: "Yape", monto: 8, operaciones: 1 }, { medio: "Efectivo", monto: 30, operaciones: 2 }]), 30);
  assert.equal(efectivoDe([]), 0);
  assert.equal(eventoDeVentas([{ notas: "Venta rápida" }, { notas: "Evento: Feria" }]), "Feria");
  assert.equal(eventoDeVentas([{ notas: null }]), "");
});

test("sin la migración 24 la venta rápida sigue funcionando", () => {
  assert.equal(faltaMigracion({ code: "PGRST202" }), true);
  assert.equal(faltaMigracion({ code: "42501" }), false);
  assert.equal(faltaMigracion(null), false);
});

const cierre: CierreCaja = {
  id: "c", evento: "Feria", desde: "2026-12-31T23:00:00Z", hasta: "2027-01-01T03:00:00Z", ventas: ["a"], operaciones: 3, unidades: 5, total: 38,
  por_medio: [{ medio: "Efectivo", monto: 30, operaciones: 2 }, { medio: "Transferencia BCP", monto: 8, operaciones: 1 }],
  fondo: 50, efectivo_contado: 75, cerrado_por: "u", cerrado_nombre: "FARID", cerrado_at: "2027-01-01T04:30:00Z",
};

test("resumen para WhatsApp en hora de Perú", () => {
  const t = textoCierre(cierre);
  assert.match(t, /Cierre de caja: Feria/);
  assert.match(t, /31\/12\/2026/, "a las 11:30 p. m. de Lima todavía es 31");
  assert.match(t, /Transferencia: S\/ 8\.00 \(1\)/);
  assert.match(t, /Falta S\/ 5\.00/);
  assert.doesNotMatch(textoCierre({ ...cierre, efectivo_contado: null }), /contado/);
});

test("el PDF lleva el conteo de efectivo", () => {
  const s = reporteCierre(cierre, []).secciones.find((x) => x.titulo === "Conteo de efectivo");
  assert.deepEqual(s?.total, ["Falta", "S/ 5.00"]);
  assert.deepEqual(s?.filas[2], ["Debe haber", "S/ 80.00"]);
});

test("el cierre del POS se distingue del de un evento", () => {
  const pos = { ...cierre, evento: null, canal: "Público Directo El Tambo" };
  assert.match(textoCierre(pos), /^\*Cierre de caja POS\*/);
  assert.equal(reporteCierre(pos, []).titulo, "Cierre de caja POS");
  assert.equal(reporteCierre(cierre, []).titulo, "Cierre de caja");
});
