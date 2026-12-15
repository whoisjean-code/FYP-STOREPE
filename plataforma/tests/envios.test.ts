import { test } from "node:test";
import assert from "node:assert/strict";
import { cotizarEnvio, tarifaWeb, type TarifaEnvio } from "../lib/envios.ts";

const t = { precio_media: 14, precio_caja: 18, precio_caja_adicional: null };

test("hasta 12 latas usa el precio de caja mediana", () => {
  assert.deepEqual(cotizarEnvio(t, { tipo: "media" }), { ok: true, total: 14, kg: 3.5, detalle: "Hasta 12 latas (~3.5 kg)" });
});

test("cajas: la adicional cuesta igual si no tiene precio propio", () => {
  const r = cotizarEnvio(t, { tipo: "cajas", cajas: 4 });
  assert.equal(r.ok && r.total, 72);
  assert.equal(r.ok && r.kg, 28);
});

test("cajas: usa precio_caja_adicional cuando existe", () => {
  const r = cotizarEnvio({ ...t, precio_caja_adicional: 12.5 }, { tipo: "cajas", cajas: 3 });
  assert.equal(r.ok && r.total, 43);
});

test("sin precio cargado pide cotizar con un asesor", () => {
  assert.equal(cotizarEnvio({ ...t, precio_caja: null }, { tipo: "cajas", cajas: 1 }).ok, false);
  assert.equal(cotizarEnvio({ ...t, precio_media: null }, { tipo: "media" }).ok, false);
});

test("tarifaWeb convierte numeric de Supabase (texto) a número", () => {
  const fila = { id: "1", departamento: "Cusco", ciudad: "Cusco", agencia: "SHALOM", precio_media: "18.00", precio_caja: "24.00",
    precio_caja_adicional: null, tiempo: "2 días", nota: null, referencial: true, activo: true, orden: 1 } as unknown as TarifaEnvio;
  assert.deepEqual(tarifaWeb(fila), { departamento: "Cusco", ciudad: "Cusco", agencia: "Shalom", media: 18, caja: 24, cajaAdicional: null,
    tiempo: "2 días", nota: "", referencial: true });
});
