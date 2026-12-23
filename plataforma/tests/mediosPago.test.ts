import { test } from "node:test";
import assert from "node:assert/strict";
import { avisoCci, celularLimpio, cciBonito, ordenar, prepararMedio, textoMedio, type FormMedio, type MedioPago } from "../lib/mediosPago.ts";

const form = (x: Partial<FormMedio>): FormMedio => ({ tipo: "YAPE", titular: "Ana", celular: "", banco: "BCP", tipo_cuenta: "AHORROS", moneda: "PEN", cuenta: "", cci: "", activo: true, ...x });
const error = (r: ReturnType<typeof prepararMedio>) => ("error" in r ? r.error : null);
const fila = (r: ReturnType<typeof prepararMedio>) => { assert.ok("fila" in r, error(r) ?? ""); return r.fila; };

test("Yape y Plin: celular peruano o QR, y nada de datos bancarios", () => {
  assert.equal(celularLimpio("+51 999 888 777"), "999888777");
  assert.equal(fila(prepararMedio(form({ celular: "+51 999 888 777" }), false)).celular, "999888777");
  assert.equal(fila(prepararMedio(form({}), true)).celular, null);
  assert.match(error(prepararMedio(form({}), false))!, /QR/);
  assert.match(error(prepararMedio(form({ celular: "99988877" }), true))!, /9 dígitos/);
  assert.equal(fila(prepararMedio(form({ tipo: "PLIN", celular: "999888777", cuenta: "12345678" }), false)).cuenta, null);
});

test("cuenta bancaria: guarda solo dígitos y exige un CCI completo", () => {
  const r = fila(prepararMedio(form({ tipo: "BANCO", cuenta: "191-12345678-0-12", cci: "002-191-001234567890-12", celular: "999888777" }), false));
  assert.equal(r.cuenta, "19112345678012");
  assert.equal(r.cci, "00219100123456789012");
  assert.equal(r.celular, null);
  assert.equal(cciBonito(r.cci!), "002-191-001234567890-12");
  assert.match(error(prepararMedio(form({ tipo: "BANCO", cci: "0021910012345678901" }), false))!, /escribiste 19/);
  assert.ok(error(prepararMedio(form({ tipo: "BANCO" }), false)));
  assert.ok(error(prepararMedio(form({ tipo: "BANCO", banco: " ", cuenta: "12345678" }), false)));
});

test("avisa si el CCI es de otro banco, solo cuando está completo", () => {
  assert.equal(avisoCci("BCP", "00219100123456789012"), null);
  assert.match(avisoCci("BCP", "00319100123456789012")!, /002/);
  assert.equal(avisoCci("BCP", "003"), null);
  assert.equal(avisoCci("Otra caja", "00319100123456789012"), null);
});

test("texto para enviar y orden: Yape, Plin y luego bancos", () => {
  const m = (x: Partial<MedioPago>): MedioPago => ({ id: "1", tipo: "YAPE", titular: "Ana", celular: "999888777", qr_path: null, banco: null, tipo_cuenta: null, moneda: "PEN", cuenta: null, cci: null, activo: true, created_at: "2026-01-01", ...x });
  const b = m({ tipo: "BANCO", banco: "BCP", tipo_cuenta: "CORRIENTE", celular: null, cuenta: "12345678", created_at: "2025-01-01" });
  assert.equal(textoMedio(m({})), "*Yape*\nCelular: 999 888 777\nA nombre de: Ana");
  assert.equal(textoMedio(b), "*BCP*\nCuenta corriente en soles\nN.º de cuenta: 12345678\nA nombre de: Ana");
  assert.deepEqual(ordenar([b, m({ tipo: "PLIN" }), m({})]).map((x) => x.tipo), ["YAPE", "PLIN", "BANCO"]);
});
