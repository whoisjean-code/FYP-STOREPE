import { test } from "node:test";
import assert from "node:assert/strict";
import {
  agruparPorMarca, calcularCarrito, cuentasDe, encolar, enviarCola, filasVenta, jornada, leerCola, marcaDe, opcionesEfectivo, porPrecio, precioPropio,
  preciosDeEscalas, quitarDeCola, type VentaRapida,
} from "../lib/ventaRapida.ts";
import type { MedioPago } from "../lib/mediosPago.ts";

const memoria = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); } };
};
const venta = (id: string, hace = 60_000): VentaRapida => ({
  id, hora: new Date(Date.now() - hace).toISOString(), fecha: "2026-12-31", precio: 7.5, total: 30, medio: "Yape", evento: "Feria", vendedor: "Ana",
  items: [{ id: `${id}-1`, producto_id: "mango", nombre: "Mango", cantidad: 3 }, { id: `${id}-2`, producto_id: "fresa", nombre: "Fresa", cantidad: 1 }],
});
const PRECIOS = { unidad: 8, pack: 7.5 };

const POSSMEI = { marca: "POPPING JACKY", fabricante: "POSSMEI (Taiwán)" };
const PRODUCTOS = [
  { id: "mango", ...POSSMEI }, { id: "fresa", ...POSSMEI },
  { id: "galleta", marca: "Dulzura", fabricante: null, precio_sugerido_unidad: 5 },
  { id: "vaso", marca: "VASOS", fabricante: "possmei", precio_sugerido_unidad: null },
];
const carrito = (c: Record<string, number>, precios: Parameters<typeof calcularCarrito>[2] = PRECIOS) => {
  const { lineas, unidades, total } = calcularCarrito(c, PRODUCTOS, precios);
  return { precios: lineas.map((l) => l.precio), unidades, total };
};

test("precio de pack desde 4 latas aunque sean de sabores distintos", () => {
  assert.deepEqual(carrito({ mango: 2, fresa: 1 }), { precios: [8, 8], unidades: 3, total: 24 });
  assert.deepEqual(carrito({ mango: 2, fresa: 2 }), { precios: [7.5, 7.5], unidades: 4, total: 30 });
  assert.equal(carrito({}).total, 0);
});

test("otra marca no activa ni recibe el precio de pack de Popping Jacky", () => {
  assert.deepEqual(carrito({ mango: 3, galleta: 5 }), { precios: [8, 5], unidades: 8, total: 49 });
  assert.deepEqual(carrito({ mango: 4, galleta: 1 }), { precios: [7.5, 5], unidades: 5, total: 35 });
});

test("precio propio: el del día gana al del catálogo y sin precio es null", () => {
  assert.equal(precioPropio(PRODUCTOS[2], PRECIOS), 5);
  assert.equal(precioPropio(PRODUCTOS[2], { ...PRECIOS, otros: { galleta: 4 } }), 4);
  assert.equal(precioPropio(PRODUCTOS[3], PRECIOS), null);
});

test("un producto que ya no está activo no se cobra", () => {
  assert.equal(carrito({ mango: 1, retirado: 3 }).total, 8);
});

test("Popping Jacky se clasifica en POSSMEI; sin fabricante vale la marca", () => {
  assert.equal(marcaDe(PRODUCTOS[0]), "POSSMEI");
  assert.equal(marcaDe(PRODUCTOS[2]), "Dulzura");
  assert.deepEqual(agruparPorMarca(PRODUCTOS).map((g) => [g.marca, g.lineas.map((l) => [l.nombre, l.productos.length])]),
    [["POSSMEI", [["Popping Jacky", 2], ["Vasos", 1]]], ["Dulzura", [["", 1]]]]);
});

test("desglose por precio", () => {
  assert.deepEqual(porPrecio([{ cantidad: 2, precio: 7.5 }, { cantidad: 1, precio: 5 }, { cantidad: 2, precio: 7.5 }]), [{ precio: 7.5, cantidad: 4 }, { precio: 5, cantidad: 1 }]);
});

test("cada fila lleva el precio de su producto; las ventas guardadas antes usan el de la venta", () => {
  const v = venta("v");
  v.items[1] = { ...v.items[1], precio: 5 };
  assert.deepEqual(filasVenta(v).map((f) => [f.precio_unitario, f.total_cobrado]), [[7.5, 22.5], [5, 5]]);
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
  assert.equal(f[0].canal, "Feria / Evento", "sin modo, como las guardadas antes, es de Eventos");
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

const cuenta = (tipo: MedioPago["tipo"], x: Partial<MedioPago> = {}): MedioPago => ({
  id: tipo + (x.banco ?? ""), tipo, titular: "Ana", celular: null, qr_path: null, banco: null, tipo_cuenta: null, moneda: "PEN",
  cuenta: null, cci: null, activo: true, created_at: "2026-12-22", ...x,
});
const ids = (medio: Parameters<typeof cuentasDe>[0], m: MedioPago[]) => cuentasDe(medio, m).map((c) => c.id);

test("cada forma de cobro usa lo cargado en Medios de pago", () => {
  const m = [cuenta("YAPE"), cuenta("PLIN", { activo: false }), cuenta("BANCO", { banco: "BCP" })];
  assert.deepEqual(ids("Yape", m), ["YAPE"]);
  assert.deepEqual(ids("Plin", m), [], "oculto: no se le muestra al cliente");
  assert.deepEqual(ids("Transferencia BCP", m), ["BANCOBCP"]);
  assert.deepEqual(ids("Efectivo", m), []);
});

test("otro banco o una cuenta en dólares no se registra como transferencia BCP", () => {
  assert.deepEqual(ids("Transferencia BCP", [cuenta("BANCO", { banco: "Interbank" }), cuenta("BANCO", { banco: "BCP", moneda: "USD" })]), []);
});

test("POS y Eventos van a canales distintos y el POS no lleva evento", () => {
  const [pos] = filasVenta({ ...venta("p"), modo: "pos" });
  assert.deepEqual([pos.canal, pos.notas], ["Público Directo El Tambo", "Venta en POS"]);
  const [ev] = filasVenta({ ...venta("e"), modo: "eventos" });
  assert.deepEqual([ev.canal, ev.notas], ["Feria / Evento", "Evento: Feria"]);
});
