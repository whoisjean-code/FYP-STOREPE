import { test } from "node:test";
import assert from "node:assert/strict";
import { validarRegistro } from "../lib/registroNegocio.ts";

const base = {
  negocio: "  Bodega   Los Andes ", rubro: "Bodega o minimarket", ruc: "",
  departamento: "Junín", provincia: "Huancayo", distrito: "El Tambo",
  contacto: "Ana", whatsapp: "987654321", interes: "Punto de venta",
};

test("limpia espacios y acepta un registro completo", () => {
  const r = validarRegistro(base);
  assert.equal(typeof r, "object");
  if (typeof r === "string") return;
  assert.equal(r.negocio, "Bodega Los Andes");
  assert.equal(r.whatsapp, "987654321");
});

test("acepta el WhatsApp con +51 y se queda con los 9 dígitos", () => {
  const r = validarRegistro({ ...base, whatsapp: "+51 987 654 321" });
  assert.ok(typeof r !== "string" && r.whatsapp === "987654321");
});

test("rechaza datos incompletos o no válidos", () => {
  assert.equal(typeof validarRegistro({ ...base, negocio: "x" }), "string");
  assert.equal(typeof validarRegistro({ ...base, distrito: "" }), "string");
  assert.equal(typeof validarRegistro({ ...base, whatsapp: "812345678" }), "string");
  assert.equal(typeof validarRegistro({ ...base, ruc: "30123456789" }), "string");
  assert.equal(typeof validarRegistro({ ...base, rubro: 123 }), "string");
});

test("acepta RUC 10 y 20", () => {
  assert.equal(typeof validarRegistro({ ...base, ruc: "20123456789" }), "object");
  assert.equal(typeof validarRegistro({ ...base, ruc: "10123456789" }), "object");
});
