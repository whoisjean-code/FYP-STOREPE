import { test } from "node:test";
import assert from "node:assert/strict";
import { textoCierre, type CierreCaja } from "../lib/cierreCaja.ts";
import { datosResumen, esResumenEvento, motivoClaro, parametrosResumen, PLANTILLA_RESUMEN, textoResumen, type VentaResumen } from "../lib/resumenEvento.ts";

const productos = [
  { id: "m", nombre: "Mango, Maracuyá", nombre_corto: "Mango", marca: "POPPING JACKY", fabricante: "POSSMEI (Taiwán)" },
  { id: "f", nombre: "Fresa, Pitahaya", nombre_corto: "Fresa", marca: "POPPING JACKY", fabricante: "POSSMEI (Taiwán)" },
];
const venta = (producto_id: string, n: number, precio: number, costo: number | null, estado_pago = "Pagado"): VentaResumen => ({
  es_pack_4: false, producto_id, producto: "x", cantidad_unidades: n, total_cobrado: n * precio, costo_unitario: costo, costo_aplicado: n * (costo ?? 0), estado_pago,
});
const cierre: CierreCaja = {
  id: "c", evento: "Feria", desde: "2026-12-23T01:00:00Z", hasta: "2026-12-23T02:00:00Z", ventas: ["a"], operaciones: 2, unidades: 5, total: 40,
  por_medio: [{ medio: "Yape", monto: 40, operaciones: 2 }], fondo: 0, efectivo_contado: null, cerrado_por: "u", cerrado_nombre: "Ana", cerrado_at: "2026-12-23T03:00:00Z",
};
const ventas = [venta("m", 2, 8, 4), venta("f", 3, 8, 4)];

test("resumen con ventas, sabores de más a menos vendido y ganancia", () => {
  const t = textoResumen(cierre, datosResumen(cierre, ventas, productos));
  assert.match(t, /^\*Resumen del evento: Feria\*\n22\/12\/2026/);
  assert.match(t, /Cobrado: S\/ 40\.00/);
  assert.ok(t.indexOf("Fresa: 3 (S/ 24.00)") < t.indexOf("Mango: 2 (S/ 16.00)"));
  assert.match(t, /Ganancia: S\/ 20\.00\*\nMargen: 50\.0%/);
  assert.doesNotMatch(t, /Ojo|Por cobrar|POSSMEI/);
});

test("avisa si falta el costo o queda algo por cobrar", () => {
  const d = datosResumen(cierre, [venta("m", 2, 8, null), venta("f", 1, 8, 4, "Pendiente")], productos);
  assert.equal(d.sinCosto, 2);
  assert.equal(d.porCobrar, 8);
  assert.match(textoResumen(cierre, d), /Ojo: 2 unidades sin costo/);
  assert.match(parametrosResumen(cierre, d).margen, /sin costo cargado/);
});

test("con varias marcas dice de cuál es cada producto", () => {
  const otra = [...productos, { id: "z", nombre: "Galleta", nombre_corto: null, marca: "ACME", fabricante: null }];
  assert.ok(datosResumen(cierre, [...ventas, venta("z", 9, 1, 1)], otra).sabores[0].nombre === "Galleta (ACME)");
});

test("las variables calzan con la plantilla y cumplen las reglas de Meta", () => {
  const muchos = Array.from({ length: 30 }, (_, i) => ({ id: `p${i}`, nombre: `Producto ${"largo ".repeat(12)}${i}`, marca: "A" }));
  const c = { ...cierre, evento: "Feria\n del    libro " + "x".repeat(60) };
  const p = parametrosResumen(c, datosResumen(c, muchos.map((x) => venta(x.id, 1, 8, null)), muchos));
  const usadas = [...PLANTILLA_RESUMEN.cuerpo.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort();
  assert.deepEqual(Object.keys(p).sort(), usadas);
  assert.deepEqual(Object.keys(PLANTILLA_RESUMEN.ejemplos).sort(), usadas);
  for (const v of Object.values(p)) assert.ok(v && !/[\n\t]| {4}/.test(v), v);
  assert.ok(PLANTILLA_RESUMEN.cuerpo.replace(/\{\{(\w+)\}\}/g, (_, k) => p[k]).length <= 1024);
  assert.equal(parametrosResumen({ ...cierre, evento: null }, datosResumen(cierre, ventas, productos)).evento, "sin nombre");
});

test("el resumen con ganancia se reconoce para no guardarlo en Chats", () => {
  assert.ok(esResumenEvento(textoResumen(cierre, datosResumen(cierre, ventas, productos))));
  assert.ok(esResumenEvento(PLANTILLA_RESUMEN.cuerpo));
  assert.ok(esResumenEvento("[Plantilla resumen_evento] Feria, S/ 64.60"));
  assert.ok(!esResumenEvento(textoCierre(cierre)));
  assert.doesNotMatch(textoCierre(cierre), /Ganancia|Margen/, "el que comparte el vendedor no lleva ganancia");
});

test("el error de plantilla sin aprobar dice qué hacer", () => {
  const e = "(#132001) Template name does not exist in the translation";
  assert.match(motivoClaro(e, "SIN_CREAR"), /Enviar a Meta para aprobar/);
  assert.match(motivoClaro(e, "PENDING"), /revisando/);
  assert.match(motivoClaro(e), /Configuración › Empresa/);
  for (const s of ["SIN_CREAR", "PENDING", "REJECTED", undefined]) assert.doesNotMatch(motivoClaro(e, s), /132001/);
  assert.equal(motivoClaro("Kapso no respondió"), "Kapso no respondió");
});
