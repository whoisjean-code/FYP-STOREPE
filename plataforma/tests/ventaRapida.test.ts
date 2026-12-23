import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calcularCarrito, encolar, enviarCola, filasVenta, jornada, leerCola, opcionesEfectivo, preciosDeEscalas, quitarDeCola, type VentaRapida,
} from "../lib/ventaRapida.ts";

const memoria = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); } };
};
const venta = (id: string, hace = 60_000): VentaRapida => ({
  id, hora: new Date(Date.now() - hace).toISOString(), fecha: "2026-12-31", precio: 7.5, total: 30, medio: "Yape", evento: "Feria", vendedor: "Ana",
  items: [{ id: `${id}-1`, producto_id: "mango", nombre: "Mango", cantidad: 3 }, { id: `${id}-2`, producto_id: "fresa", nombre: "Fresa", cantidad: 1 }],
});
const PRECIOS = { unidad: 8, pack: 7.5 };

test("precio de pack desde 4 latas aunque sean de sabores distintos", () => {
  assert.deepEqual(calcularCarrito({ a: 2, b: 1 }, PRECIOS), { latas: 3, precio: 8, total: 24 });
  assert.deepEqual(calcularCarrito({ a: 2, b: 2 }, PRECIOS), { latas: 4, precio: 7.5, total: 30 });
  assert.equal(calcularCarrito({}, PRECIOS).total, 0);
});

test("precios desde las escalas; sin escala de pack vale el de unidad", () => {
  assert.deepEqual(preciosDeEscalas([{ codigo: "UNIDAD", precio_lata: 8 }, { codigo: "PACK_MAS4", precio_lata: 7.5 }]), PRECIOS);
  assert.deepEqual(preciosDeEscalas([{ codigo: "UNIDAD", precio_lata: 8 }]), { unidad: 8, pack: 8 });
});

test("opciones de efectivo con su vuelto", () => {
  assert.deepEqual(opcionesEfectivo(16), [{ paga: 16, vuelto: 0 }, { paga: 20, vuelto: 4 }, { paga: 50, vuelto: 34 }, { paga: 100, vuelto: 84 }]);
  assert.deepEqual(opcionesEfectivo(20)[1], { paga: 50, vuelto: 30 });
  assert.equal(opcionesEfectivo(300).length, 1);
});

test("la jornada no se corta a medianoche", () => {
  // 1 de enero, 2 a. m. en Perú: sigue siendo la jornada del 31
  assert.deepEqual(jornada(Date.parse("2027-01-01T07:00:00Z")), { dia: "2026-12-31", desde: "2026-12-31T11:00:00.000Z" });
  assert.equal(jornada(Date.parse("2027-01-01T11:00:00Z")).dia, "2027-01-01");
});

test("una fila por sabor y la suma coincide con el total", () => {
  const f = filasVenta(venta("v"));
  assert.equal(f.length, 2);
  assert.equal(f.reduce((a, x) => a + x.total_cobrado, 0), 30);
  assert.equal(f[0].canal, "Feria / Evento");
  assert.equal(f[0].notas, "Evento: Feria");
});

test("sin señal la venta se queda guardada y luego se envía una sola vez", async () => {
  const a = memoria();
  encolar("u", venta("v"), a);
  assert.equal(await enviarCola("u", async () => { throw new TypeError("Failed to fetch"); }, false, a), 0);
  assert.equal(leerCola("u", a)[0].intentada, true);
  assert.equal(quitarDeCola("u", "v", a), false, "ya se intentó: no se puede deshacer en local");
  // El primer intento sí había llegado: la base responde id repetido
  assert.equal(await enviarCola("u", async () => ({ error: { code: "23505", message: "duplicate key" } }), false, a), 1);
  assert.equal(leerCola("u", a).length, 0);
});

test("mientras se puede deshacer no se envía", async () => {
  const a = memoria();
  let n = 0;
  const insertar = async () => { n++; return { error: null }; };
  encolar("u", venta("v", 0), a);
  assert.equal(await enviarCola("u", insertar, false, a), 0);
  assert.equal(quitarDeCola("u", "v", a), true);
  encolar("u", venta("w", 0), a);
  assert.equal(await enviarCola("u", insertar, true, a), 1);
  assert.equal(n, 1);
});

test("una venta rechazada no bloquea a las demás ni se pierde", async () => {
  const a = memoria();
  encolar("u", venta("mala"), a);
  encolar("u", venta("buena"), a);
  const r = await enviarCola("u", async (f) => ({ error: f[0].id.startsWith("mala") ? { code: "42501", message: "row-level security" } : null }), false, a);
  assert.equal(r, 1);
  assert.deepEqual(leerCola("u", a).map((v) => [v.id, v.error]), [["mala", "row-level security"]]);
});

test("cada usuario tiene su propia cola", () => {
  const a = memoria();
  encolar("u1", venta("v"), a);
  assert.equal(leerCola("u2", a).length, 0);
});
