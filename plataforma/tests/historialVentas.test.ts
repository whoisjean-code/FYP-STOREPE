import { test } from "node:test";
import assert from "node:assert/strict";
import { agruparPorDia, cantidadVenta, FILTRO_INICIAL, filtrarVentas, filtrosPuestos, rangoDe, resumirVentas, tituloDia, type FiltroHistorial } from "../lib/historialVentas.ts";
import type { VentaDetalle } from "../lib/tipos.ts";

const HOY = "2027-01-02";
const v = (id: string, fecha: string, x: Partial<VentaDetalle> = {}) => ({
  id, fecha, cliente_nombre: null, canal: "Feria / Evento", es_pack_4: false, producto: "Durazno", cantidad_packs: null, cantidad_unidades: 2,
  total_cobrado: 16, ganancia: 6, medio_pago: "Yape", estado_pago: "Pagado", notas: null, ...x }) as VentaDetalle;
const lista = [v("a", HOY), v("b", HOY, { estado_pago: "Pendiente", cliente_nombre: "Juguería María" }), v("c", "2027-01-01", { medio_pago: "Efectivo" }), v("d", "2026-12-04"), v("e", "2026-12-03")];
const ids = (f: Partial<FiltroHistorial>) => filtrarVentas(lista, { ...FILTRO_INICIAL, ...f }, HOY).map((x) => x.id).join("");

test("periodos: cuentan el día de hoy y cruzan el cambio de año", () => {
  assert.deepEqual(rangoDe({ periodo: "7", desde: "", hasta: "" }, HOY), { desde: "2026-12-27", hasta: "" });
  assert.equal(ids({ periodo: "hoy" }), "ab");
  assert.equal(ids({ periodo: "7" }), "abc");
  assert.equal(ids({ periodo: "30" }), "abcd");
  assert.equal(ids({ periodo: "todo" }), "abcde");
  assert.equal(ids({ periodo: "fechas", desde: "2026-12-04", hasta: "2027-01-01" }), "cd");
  assert.equal(ids({ periodo: "fechas" }), "abcde");
  // Las fechas escritas no cuentan si se eligió otro periodo
  assert.equal(ids({ periodo: "hoy", desde: "2020-01-01", hasta: "2020-01-02" }), "ab");
});

test("busca sin tildes y combina filtros", () => {
  assert.equal(ids({ texto: "jugueria maria" }), "b");
  assert.equal(ids({ texto: "publico" }), "acd");
  assert.equal(ids({ medio: "Efectivo" }), "c");
  assert.equal(ids({ estado: "Pendiente", medio: "Efectivo" }), "");
  assert.equal(filtrosPuestos({ ...FILTRO_INICIAL, medio: "Yape", estado: "Pagado", texto: "x" }), 2);
});

test("resumen: por cobrar es parte de lo vendido", () => {
  assert.deepEqual(resumirVentas(lista.slice(0, 3)), { ventas: 3, latas: 6, vendido: 48, porCobrar: 16, ganancia: 18 });
});

test("agrupa por día con totales completos aunque se corte la lista", () => {
  const g = agruparPorDia(lista, 1);
  assert.equal(g.length, 1);
  assert.deepEqual([g[0].ventas.length, g[0].cuantas, g[0].total], [1, 2, 32]);
  assert.deepEqual(agruparPorDia(lista).map((x) => x.dia), [HOY, "2027-01-01", "2026-12-04", "2026-12-03"]);
});

test("nombres de día y cantidades", () => {
  assert.equal(tituloDia(HOY, HOY), "Hoy, 2 de enero");
  assert.equal(tituloDia("2027-01-01", HOY), "Ayer, 1 de enero");
  assert.equal(tituloDia("2026-12-28", HOY), "Lunes, 28 de diciembre de 2026");
  assert.equal(cantidadVenta(v("x", HOY, { cantidad_unidades: 1 })), "1 lata");
  assert.equal(cantidadVenta(v("x", HOY, { es_pack_4: true, cantidad_packs: 2, cantidad_unidades: 8 })), "2 packs");
});
