import { test } from "node:test";
import assert from "node:assert/strict";
import { avanceMeta } from "../lib/meta.ts";
import { calcularAlertas } from "../lib/alertas.ts";

test("avanceMeta: sin meta devuelve null", () => {
  assert.equal(avanceMeta(0, 100, new Date(2026, 11, 10)), null);
});

test("avanceMeta: ritmo, proyección y lo que falta por día", () => {
  const av = avanceMeta(3100, 500, new Date(2026, 11, 10))!; // diciembre: 31 días
  assert.equal(Math.round(av.pctMes), 32);
  assert.equal(av.proyeccion, 1550);
  assert.equal(av.falta, 2600);
  assert.equal(av.diasRestantes, 21);
  assert.equal(av.porDia, 123.81);
  assert.equal(av.atrasada, true);
  assert.equal(avanceMeta(3100, 500, new Date(2026, 11, 3))!.atrasada, false); // antes del día 5 no alarma
});

test("alertas de meta: atrasada (media) y cumplida (info)", () => {
  const ahora = new Date(2026, 11, 20, 12);
  const atr = calcularAlertas({ ahora, meta: { meta: 5000, vendido: 1000 } }).find((a) => a.id === "meta-atrasada");
  assert.ok(atr && atr.nivel === "media" && atr.titulo === "Vas al 20% de la meta del mes");
  assert.ok(!/\.$/.test(atr.detalle));
  const ok = calcularAlertas({ ahora, meta: { meta: 5000, vendido: 5200 } }).find((a) => a.id === "meta-cumplida");
  assert.equal(ok?.nivel, "info");
  assert.equal(calcularAlertas({ ahora, meta: { meta: 5000, vendido: 3500 } }).some((a) => a.id.startsWith("meta")), false);
});
