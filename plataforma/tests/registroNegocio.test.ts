import { test } from "node:test";
import assert from "node:assert/strict";
import { mismoOrigen, pareceBot, validarRegistro } from "../lib/registroNegocio.ts";

const base = {
  negocio: "  Bodega   Los Andes ", rubro: "Bodega o minimarket", ruc: "",
  departamento: "Junín", provincia: "Huancayo", distrito: "El Tambo",
  contacto: "Ana", whatsapp: "987654321", interes: "Punto de venta", acepta: true,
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

test("sin aceptar la Política de Privacidad no se registra", () => {
  assert.equal(validarRegistro({ ...base, acepta: undefined }), "Falta aceptar la Política de Privacidad");
  assert.equal(typeof validarRegistro({ ...base, acepta: "true" }), "string");
});

test("antispam: detecta el campo trampa y los envíos instantáneos", () => {
  assert.equal(pareceBot({ ...base, sitio: "http://spam" }), true);
  assert.equal(pareceBot({ ...base, sitio: "", ms: 200 }), true);
  assert.equal(pareceBot({ ...base, sitio: "", ms: 45_000 }), false);
});

test("antispam: solo acepta envíos desde la propia web", () => {
  const h = (o: Record<string, string>) => new Headers(o);
  assert.equal(mismoOrigen(h({ origin: "https://www.fypstore.online", host: "www.fypstore.online" })), true);
  assert.equal(mismoOrigen(h({ origin: "https://otra.com", host: "www.fypstore.online" })), false);
  assert.equal(mismoOrigen(h({ origin: "null", host: "www.fypstore.online" })), false);
  assert.equal(mismoOrigen(h({ host: "www.fypstore.online" })), true);
});
