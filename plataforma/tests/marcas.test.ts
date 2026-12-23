import { test } from "node:test";
import assert from "node:assert/strict";
import { agruparPorMarca, conFicha, indiceMarcas, lineaDe, marcaCompleta, marcaDe, marcasDe, SIN_MARCA, sugeridoDeProducto, sumarPorMarca } from "../lib/marcas.ts";
import { rentabilidadPorMarca } from "../lib/rentabilidad.ts";

const lychee = { id: "p1", nombre: "Popping Jacky Lychee", nombre_corto: "Lychee", marca: "POPPING JACKY", fabricante: "POSSMEI (Taiwán)" };
const mango = { id: "p2", nombre: "Popping Jacky Mango", nombre_corto: "Mango", marca: "POPPING JACKY", fabricante: "POSSMEI (Taiwán)" };
const te = { id: "p3", nombre: "Té Matcha", nombre_corto: "Matcha", marca: "TÉ ANDINO", fabricante: null };
const mangoTe = { id: "p4", nombre: "Té Mango", nombre_corto: "Mango", marca: "TÉ ANDINO", fabricante: null };
const productos = [lychee, mango, te, mangoTe];

test("la marca es el fabricante sin el país y Popping Jacky es su línea", () => {
  assert.equal(marcaDe(lychee), "POSSMEI");
  assert.equal(marcaCompleta(lychee), "POSSMEI · Popping Jacky");
  assert.equal(marcaDe(te), "TÉ ANDINO");
  assert.equal(lineaDe(te), "", "la línea no repite la marca");
  assert.equal(marcaDe({ marca: " ", fabricante: "" }), SIN_MARCA);
});

test("marcas distintas sin duplicar por mayúsculas", () => {
  assert.deepEqual(marcasDe([lychee, { marca: "x", fabricante: "Possmei" }, te]).map((m) => m.marca), ["POSSMEI", "TÉ ANDINO"]);
  assert.deepEqual(agruparPorMarca(productos).map((g) => [g.marca, g.lineas.map((l) => l.productos.length)]), [["POSSMEI", [2]], ["TÉ ANDINO", [2]]]);
});

test("conFicha completa el fabricante que falta con el de la misma línea", () => {
  const [a, b] = conFicha([{ id: "p1", marca: "POPPING JACKY" }, { id: "nuevo", marca: "Popping Jacky" }], productos);
  assert.equal(a.fabricante, "POSSMEI (Taiwán)");
  assert.equal(b.fabricante, "POSSMEI (Taiwán)");
});

test("marca de una venta: el pack es de POSSMEI y un nombre repetido no se adivina", () => {
  const { deVenta, deNombre } = indiceMarcas(productos);
  assert.equal(deVenta({ es_pack_4: true, producto_id: null }), "POSSMEI");
  assert.equal(deVenta({ producto_id: "p3" }), "TÉ ANDINO");
  assert.equal(deVenta({ producto_id: "borrado" }), SIN_MARCA);
  assert.equal(deNombre("Pack 4 Sabores"), "POSSMEI");
  assert.equal(deNombre("matcha"), "TÉ ANDINO");
  assert.equal(deNombre("Mango"), SIN_MARCA);
  assert.equal(deNombre(null), SIN_MARCA);
});

test("suma por marca de mayor a menor y conserva el total", () => {
  const { deVenta } = indiceMarcas(productos);
  const ventas = [{ producto_id: "p1", t: 8 }, { producto_id: "p3", t: 30 }, { producto_id: "p2", t: 8 }];
  const r = sumarPorMarca(ventas, deVenta, (v) => v.t);
  assert.deepEqual(r.map((m) => [m.marca, m.total, m.filas]), [["TÉ ANDINO", 30, 1], ["POSSMEI", 16, 2]]);
});

test("otra marca no recibe las escalas de Popping Jacky", () => {
  const otra = { marca: "TÉ ANDINO", precio_sugerido_unidad: 12, precio_distribuidor_caja: 120 };
  assert.equal(sugeridoDeProducto(otra, "Cliente Final", false, 24, []), 12);
  assert.equal(sugeridoDeProducto(otra, "Tienda Aliada / Mayorista", false, 24, [], 12), 10);
  assert.equal(sugeridoDeProducto({ marca: "TÉ ANDINO" }, "Cliente Final", false, 1, []), null);
});

test("rentabilidad agrupa por la marca que se muestra", () => {
  const venta = (producto_id: string | null, es_pack_4 = false) => ({ producto_id, es_pack_4, producto: "x", latas: 1, unidades: 1, total_cobrado: 10, costo_aplicado: 4 });
  const r = rentabilidadPorMarca([venta("p1"), venta(null, true), venta("p3")] as never, productos);
  assert.deepEqual(r.marcas.map((m) => [m.nombre, m.ingresos]), [["POSSMEI", 20], ["TÉ ANDINO", 10]]);
});
