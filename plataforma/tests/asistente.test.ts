import { test } from "node:test";
import assert from "node:assert/strict";
import { catalogoBot, cotizarEnvioBot, normalizar, pedidoDesde } from "../lib/asistente.ts";
import type { TarifaEnvio } from "../lib/envios.ts";

const t = (x: Partial<TarifaEnvio>): TarifaEnvio => ({ id: "1", departamento: "Cusco", ciudad: "Cusco", agencia: "SHALOM", precio_media: 15, precio_caja: 25,
  precio_caja_adicional: 20, tiempo: "2 a 3 días", nota: null, referencial: true, activo: true, orden: 0, ...x });

test("pedidoDesde: hasta 12 latas es media caja; más, cajas de 24", () => {
  assert.deepEqual(pedidoDesde(6, undefined), { tipo: "media" });
  assert.deepEqual(pedidoDesde(30, undefined), { tipo: "cajas", cajas: 2 });
  assert.deepEqual(pedidoDesde(undefined, 3), { tipo: "cajas", cajas: 3 });
  assert.deepEqual(pedidoDesde(undefined, undefined), { tipo: "cajas", cajas: 1 });
  assert.equal(normalizar("  Huánuco "), "huanuco");
});

test("cotizarEnvioBot: ordena por precio, sin tildes ni mayúsculas, y avisa que es referencial", () => {
  const tarifas = [t({}), t({ id: "2", agencia: "MARVISUR", precio_caja: 22, precio_caja_adicional: null, tiempo: null }), t({ id: "3", ciudad: "Ica", departamento: "Ica" })];
  const r = cotizarEnvioBot(tarifas, "CUSCO", { tipo: "cajas", cajas: 2 });
  assert.equal(r.encontrado, true);
  assert.deepEqual(r.opciones.map((o) => [o.agencia, o.total]), [["Shalom", 45], ["Marvisur", 44]].sort((a, b) => (a[1] as number) - (b[1] as number)));
  assert.match(r.mensaje, /referencial/);
  assert.match(r.mensaje, /\*S\/ 44\.00\*/);
  const solo = cotizarEnvioBot(tarifas, "cusco", { tipo: "media" }, "shalom");
  assert.equal(solo.opciones.length, 1);
});

test("cotizarEnvioBot: ciudad sin tarifa o sin ciudad", () => {
  const r = cotizarEnvioBot([t({})], "Tumbes", { tipo: "media" });
  assert.equal(r.encontrado, false);
  assert.match(r.mensaje, /asesor/);
  assert.equal(cotizarEnvioBot([t({})], "", { tipo: "media" }).mensaje, "¿A qué ciudad te lo enviamos?");
  assert.equal(cotizarEnvioBot([t({ activo: false })], "Cusco", { tipo: "media" }).encontrado, false);
});

const prod = (id: string, nombre: string, marca: string, extra = {}) => ({ id, nombre, nombre_corto: null, marca, presentacion: "Lata 240 ml",
  activo: true, orden: 0, unidades_por_caja: 24, precio_sugerido_unidad: null, ...extra });
const escalas = [
  { codigo: "UNIDAD", nombre: "Unidad", precio_lata: 8, latas_por_venta: 1, nota: null, activo: true, orden: 1 },
  { codigo: "CAJA", nombre: "Caja cerrada tienda", precio_lata: 6.5, latas_por_venta: 24, nota: null, activo: true, orden: 4 },
];

test("catalogoBot: agrupa por marca, usa escalas para POPPING JACKY y no muestra cantidades", () => {
  const r = catalogoBot([prod("a", "Mango", "POPPING JACKY"), prod("b", "Fresa", "POPPING JACKY"), prod("c", "Snack", "OTRA", { precio_sugerido_unidad: 3.5 })],
    new Map([["a", 40], ["b", 0], ["c", 10]]), escalas);
  assert.equal(r.marcas.length, 2);
  const pj = r.marcas[0];
  assert.equal(pj.productos[0].precio_unidad, 8);
  assert.equal(pj.productos.find((p) => p.nombre === "Fresa")?.disponible, false);
  assert.equal(r.marcas[1].escalas.length, 0);
  assert.match(r.mensaje, /Fresa · \*S\/ 8\.00\* \(agotado\)/);
  assert.match(r.mensaje, /Snack · \*S\/ 3\.50\*/);
  assert.doesNotMatch(r.mensaje, /40/);
});

test("catalogoBot: filtro por marca y stock desconocido", () => {
  const r = catalogoBot([prod("a", "Mango", "POPPING JACKY"), prod("c", "Snack", "OTRA")], null, escalas, "popping");
  assert.equal(r.marcas.length, 1);
  assert.equal(r.marcas[0].productos[0].disponible, true);
  assert.match(catalogoBot([], null, escalas, "zzz").mensaje, /No encuentro esa marca/);
});
