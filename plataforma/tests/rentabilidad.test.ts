import { test } from "node:test";
import assert from "node:assert/strict";
import { rentabilidadPorMarca } from "../lib/rentabilidad.ts";

const productos = [
  { id: "p1", marca: "POPPING JACKY", nombre: "Mango Maracuyá", nombre_corto: "Mango" },
  { id: "p2", marca: "OTRA MARCA", nombre: "Producto X", nombre_corto: null },
];

test("agrupa por marca y por producto, con el pack dentro de POPPING JACKY", () => {
  const r = rentabilidadPorMarca([
    { es_pack_4: false, producto_id: "p1", producto: "Mango Maracuyá", cantidad_unidades: 10, total_cobrado: 80, costo_aplicado: 40 },
    { es_pack_4: true, producto_id: null, producto: "Pack 4 Sabores", cantidad_unidades: 4, total_cobrado: 30, costo_aplicado: 16 },
    { es_pack_4: false, producto_id: "p2", producto: "Producto X", cantidad_unidades: 5, total_cobrado: 50, costo_aplicado: 45 },
  ], productos);
  const pj = r.marcas.find((m) => m.nombre === "POPPING JACKY")!;
  assert.equal(pj.latas, 14);
  assert.equal(pj.utilidad, 54);
  assert.equal(r.marcas[0].nombre, "POPPING JACKY"); // ordenado por utilidad
  assert.equal(Math.round(r.marcas[1].margen!), 10);
  assert.deepEqual(r.productos.map((p) => p.nombre), ["Mango", "Pack 4 Sabores", "Producto X"]);
  assert.equal(r.productos[2].marca, "OTRA MARCA");
});

test("sin ingresos el margen queda vacío y un producto sin ficha va a Sin marca", () => {
  const r = rentabilidadPorMarca([
    { es_pack_4: false, producto_id: "zz", producto: "Regalo", cantidad_unidades: 2, total_cobrado: 0, costo_aplicado: 6 },
  ], productos);
  assert.equal(r.marcas[0].nombre, "Sin marca");
  assert.equal(r.marcas[0].margen, null);
  assert.equal(r.productos[0].nombre, "Regalo");
});
