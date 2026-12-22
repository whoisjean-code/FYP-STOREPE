import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

type Carta = { x: number; z: number };
type Reposo = { w: number; paso: number; x: number[] };
const ventana: { CalloutDeck?: { reposo(n: number, ancho: number): Reposo; abierto(r: Reposo, ancho: number, a: number): Carta[];
  enFila(n: number, ancho: number, frente: number): { w: number; cartas: (Carta & { oculta: boolean })[] } } } = {};
vm.runInNewContext(readFileSync(new URL("../../callout-deck.js", import.meta.url), "utf8"), { window: ventana });
const { reposo, abierto, enFila } = ventana.CalloutDeck!;

const ANCHOS = [304, 328, 358, 398, 600, 736, 992, 1232];

test("la baraja nunca se sale de su ancho, en reposo ni abierta", () => {
  for (const ancho of ANCHOS) for (const n of [1, 2, 4, 12, 20]) {
    const r = reposo(n, ancho);
    const cabe = (x: number) => assert.ok(x >= 0 && x + r.w <= ancho, `ancho ${ancho}, ${n} tarjetas, x ${x}`);
    r.x.forEach(cabe);
    for (let a = 0; a < n; a++) abierto(r, ancho, a).forEach((c) => cabe(c.x));
  }
});

test("la activa queda encima en su sitio y las vecinas se apartan sin cambiar de orden", () => {
  for (const ancho of ANCHOS) for (const n of [4, 12]) {
    const r = reposo(n, ancho);
    for (let a = 0; a < n; a++) {
      const c = abierto(r, ancho, a);
      assert.equal(c[a].x, r.x[a]);
      c.forEach((k, i) => {
        if (i !== a) assert.ok(k.z < c[a].z);
        if (i > 0) assert.ok(k.x >= c[i - 1].x - 0.001, `orden ${ancho}/${n}/${a}/${i}`);
        if (i < a) assert.ok(k.x <= r.x[i] + 0.001, `izq ${ancho}/${n}/${a}/${i}`);
        if (i > a) assert.ok(k.x >= r.x[i] - 0.001, `der ${ancho}/${n}/${a}/${i}`);
      });
    }
  }
});

test("en laptop, cuatro tarjetas abren un espacio limpio alrededor de la activa", () => {
  const r = reposo(4, 1232);
  for (let a = 0; a < 4; a++) {
    const c = abierto(r, 1232, a);
    if (a > 0) assert.ok(c[a].x - (c[a - 1].x + r.w) >= 20);
    if (a < 3) assert.ok(c[a + 1].x - (c[a].x + r.w) >= 20);
  }
});

test("en el celular se ven tres tarjetas, la del frente al centro y con vecinas a ambos lados", () => {
  for (const ancho of [304, 328, 358, 398]) for (let f = 0; f < 12; f++) {
    const { w, cartas } = enFila(12, ancho, f);
    const vistas = cartas.filter((c) => !c.oculta);
    assert.equal(vistas.length, 3);
    vistas.forEach((c) => assert.ok(c.x >= 0 && c.x + w <= ancho));
    assert.ok(Math.abs(cartas[f].x - (ancho - w) / 2) < 0.01);
    assert.ok(cartas.every((c, i) => i === f || c.z < cartas[f].z));
    const [ant, sig] = [cartas[(f + 11) % 12], cartas[(f + 1) % 12]];
    assert.ok(cartas[f].x - ant.x >= 50 && sig.x - cartas[f].x >= 50);
  }
});
