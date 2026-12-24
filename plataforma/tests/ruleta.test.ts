import { test } from "node:test";
import assert from "node:assert/strict";
import {
  armarCasillas, azar, casillaEn, ajustarTexto, codigoCanje, estadoOpciones, frenado, gradosFinales, leerNombres, opcionesDe, PLANTILLAS,
  probabilidad, revisar, ruletaInicial, textoGanadores, tintaPara, vueltasPorImpulso, desdePlantilla, type Giro, type Ruleta,
} from "../lib/ruleta.ts";
import { aFila, conGiro, conInicial, conRuleta, deFila, mezclar, sinGiros, sinRuleta, type Guardado } from "../lib/ruletaGuardado.ts";

const T = "2026-12-24T15:00:00.000Z";
const giro = (r: Ruleta, opcion_id: string, extra: Partial<Giro> = {}): Giro => ({
  id: crypto.randomUUID(), ruleta_id: r.id, opcion_id, premio: opcion_id, tipo: "PREMIO", color: "#ff6200", participante: "Ana", grupo: [], codigo: null, girado_at: T, entregado_at: null, ...extra });
const vacio: Guardado = { ruletas: [], giros: [], porSubir: [] };

test("la ruleta original: 15 casillas, 5 regalos cada 3 y ninguna repetida al lado", () => {
  const c = armarCasillas(ruletaInicial().opciones);
  assert.equal(c.length, 15);
  assert.deepEqual(c.flatMap((o, i) => (o.id === "regalo" ? [i] : [])), [0, 3, 6, 9, 12]);
  c.forEach((o, i) => assert.notEqual(o.id, c[(i + 1) % c.length].id, `casilla ${i}`));
});

test("las plantillas son válidas y no usan el nombre anterior de la empresa", () => {
  for (const p of PLANTILLAS) assert.equal(revisar(desdePlantilla(p, "x", T)), null, p.id);
  assert.ok(!/FYP STORE/i.test(JSON.stringify(PLANTILLAS)));
});

test("la flecha cae siempre en la casilla sorteada, en ambos sentidos", () => {
  for (const total of [2, 7, 15, 60, 300]) for (const vueltas of [6, -6]) for (const dentro of [-1, 0, 1]) for (let i = 0; i < total; i++) {
    const fin = gradosFinales(123.4, i, total, vueltas, dentro);
    assert.equal(casillaEn(fin, total), i, `${i}/${total}`);
    assert.ok(Math.abs(fin - 123.4) >= 6 * 360 && Math.abs(fin - 123.4) < 7 * 360);
    assert.equal(Math.sign(fin - 123.4), Math.sign(vueltas));
  }
});

test("azar parejo: descarta el sobrante del módulo y falla sin opciones", () => {
  const valores = [2 ** 32 - 1, 7];
  assert.equal(azar(3, () => valores.shift()!), 1); // 2^32-1 sobra con n=3
  assert.throws(() => azar(0));
  const veces = [0, 0, 0, 0];
  for (let i = 0; i < 8000; i++) veces[azar(4)]++;
  for (const v of veces) assert.ok(v > 1700 && v < 2300, String(v));
});

test("un premio agotado sale solo de la ruleta y la probabilidad se recalcula", () => {
  const r = ruletaInicial();
  r.opciones = r.opciones.map((o) => (o.id === "regalo" ? { ...o, stock: 1 } : o));
  const antes = estadoOpciones(r, []);
  assert.equal(probabilidad(antes.find((o) => o.id === "regalo")!, antes), 5 / 15);
  const luego = estadoOpciones(r, [giro(r, "regalo")]);
  assert.equal(luego.find((o) => o.id === "regalo")!.restan, 0);
  assert.equal(armarCasillas(luego).length, 10);
  assert.equal(probabilidad(luego.find((o) => o.id === "mango")!, luego), 2 / 10);
  // "Empezar de nuevo" mueve `desde`: los giros viejos ya no descuentan. La base devuelve la hora en otro formato
  const viejo = giro(r, "regalo", { girado_at: "2026-12-24T15:00:00+00:00" });
  assert.equal(estadoOpciones({ ...r, desde: "2026-12-24T15:00:00.001Z" }, [viejo]).find((o) => o.id === "regalo")!.restan, 1);
  assert.equal(estadoOpciones({ ...r, desde: T }, [viejo]).find((o) => o.id === "regalo")!.restan, 0);
});

test("sorteo de nombres: sin repetidos, el ganador sale y los vecinos no comparten color", () => {
  assert.deepEqual(leerNombres(" @ana\nLuis  Paz, @ANA;\n\n Rosa "), ["@ana", "Luis Paz", "Rosa"]);
  const r: Ruleta = { ...desdePlantilla(PLANTILLAS[2], "n", T), nombres: ["Ana", "Luis", "Rosa"] };
  assert.deepEqual(armarCasillas(estadoOpciones(r, [giro(r, "n:luis")])).map((o) => o.nombre), ["Ana", "Rosa"]);
  assert.equal(armarCasillas(estadoOpciones({ ...r, quitarGanador: false }, [giro(r, "n:luis")])).length, 3);
  for (const n of [2, 3, 8, 9, 17, 40]) {
    const c = opcionesDe({ ...r, nombres: Array.from({ length: n }, (_, i) => `P${i}`) });
    c.forEach((o, i) => assert.notEqual(o.color, c[(i + 1) % n].color, `${i}/${n}`));
  }
});

test("revisar explica qué falta", () => {
  const r = ruletaInicial();
  assert.match(revisar({ ...r, nombre: " " })!, /nombre/);
  assert.match(revisar({ ...r, opciones: r.opciones.map((o) => ({ ...o, tipo: "NADA" as const })) })!, /premio/);
  assert.match(revisar({ ...r, opciones: r.opciones.map((o) => ({ ...o, casillas: 20 })) })!, /máximo/);
  assert.match(revisar({ ...r, grupo: 1 })!, /grupo/);
});

test("impulso, frenado, código, letra y líneas", () => {
  assert.equal(vueltasPorImpulso(0, 6), 5);
  assert.equal(vueltasPorImpulso(-9000, 6), -11);
  assert.ok(frenado(0) === 0 && frenado(1) === 1 && frenado(0.5) > 0.9);
  assert.match(codigoCanje(new Set()), /^FYP-[A-HJKMNP-Z2-9]{4}$/);
  const n = [0, 0, 0, 0, 1, 1, 1, 1];
  assert.equal(codigoCanje(new Set(["FYP-AAAA"]), () => n.shift()!), "FYP-BBBB");
  assert.equal(tintaPara("#ffffff"), "#1b0d33");
  assert.equal(tintaPara("#e11d48"), "#ffffff");
  const arco = (n: number) => (2 * Math.PI) / n;
  assert.deepEqual(ajustarTexto("Lata Mango Maracuyá", arco(16), 230, 418).lineas, ["Lata Mango", "Maracuyá"]);
  assert.deepEqual(ajustarTexto("Ana", arco(16), 136, 418).lineas, ["Ana"]);
  assert.ok(ajustarTexto("S/ 1 de descuento", arco(10), 236, 414).lineas[0].startsWith("S/\u00a01"));
  // En la ruleta original la letra mide al menos 30 de 1000 (antes, 24 o menos)
  for (const o of PLANTILLAS[0].ruleta.opciones) assert.ok(ajustarTexto(o.nombre, arco(17), 230, 418).letra >= 30, o.nombre);
  // Con 300 nombres sigue cabiendo y uno larguísimo se corta
  assert.ok(ajustarTexto("Ana", arco(300), 136, 418).letra > 5);
  assert.match(ajustarTexto("Maximiliano-Bartolomé_de_la_Fuente_99", arco(150), 136, 418).lineas[0], /…$/);
});

test("guardado: se sube en orden, eliminar borra sus tareas y siempre queda una ruleta", () => {
  const inicial = conInicial(vacio), r = inicial.ruletas[0], g = giro(r, "mango");
  const con = conGiro(conGiro(conRuleta(inicial, r), g), { ...g, entregado_at: T });
  assert.deepEqual(con.porSubir, [`r:${r.id}`, `g:${g.id}`]);
  assert.equal(con.giros.length, 1);
  const sin = sinRuleta(con, r.id);
  assert.deepEqual(sin, { ruletas: [], giros: [], porSubir: [`x:${r.id}`] });
  assert.deepEqual(conInicial(sin).porSubir, [`r:${r.id}`]);
});

test("borrar pruebas: no vuelven al sincronizar y el premio limitado se recupera", () => {
  const r: Ruleta = { ...ruletaInicial(), id: "a", desde: "2026-01-01T00:00:00Z" };
  r.opciones = r.opciones.map((o) => (o.id === "mango" ? { ...o, stock: 1 } : o));
  const g1 = giro(r, "mango", { id: "g1" }), g2 = giro(r, "fresa", { id: "g2" });
  const g: Guardado = { ruletas: [r], giros: [g1, g2], porSubir: ["g:g1"] };
  const restan = (x: Guardado) => estadoOpciones(r, x.giros).find((o) => o.id === "mango")!.restan;
  assert.equal(restan(g), 0);
  const sin = sinGiros(g, ["g1"]);
  assert.deepEqual([sin.giros.map((x) => x.id), sin.porSubir, restan(sin)], [["g2"], ["b:g1"], 1]);
  assert.deepEqual(mezclar(sin, [r], [g1, g2]).giros.map((x) => x.id), ["g2"]);
});

test("mezclar: manda la base, salvo lo que falta subir", () => {
  const a = { ...ruletaInicial(), id: "a" }, b = { ...ruletaInicial(), id: "b" };
  const local: Guardado = { ruletas: [{ ...a, nombre: "Mía" }, { ...b, nombre: "Vieja" }], giros: [giro(a, "mango", { id: "g1" })], porSubir: ["r:a", "g:g1", "x:c"] };
  const m = mezclar(local, [{ ...b, nombre: "Nueva" }, { ...a, nombre: "Base" }, { ...a, id: "c" }], [giro(b, "fresa", { id: "g2", girado_at: "2026-12-24T16:00:00Z" })]);
  assert.deepEqual(m.ruletas.map((r) => r.nombre), ["Mía", "Nueva"]);
  assert.deepEqual(m.giros.map((g) => g.id), ["g2", "g1"]);
  // Eliminada en otro equipo
  assert.deepEqual(mezclar({ ...local, porSubir: [] }, [b], []).ruletas.map((r) => r.id), ["b"]);
});

test("fila de la base: ida y vuelta, y completa lo que falte", () => {
  const r = { ...ruletaInicial(), nombre: "X" };
  assert.deepEqual(deFila(aFila(r)), r);
  assert.equal(deFila({ id: "z", nombre: "Z", evento_id: null, config: { opciones: [] } as never }).grupo, 5);
});

test("lista de ganadores para compartir", () => {
  const r = ruletaInicial();
  const t = textoGanadores(r, [giro(r, "mango", { codigo: "FYP-AB23" }), giro(r, "otra", { tipo: "OTRA" })]);
  assert.match(t, /1 ganador\nAna: mango \(FYP-AB23\).*por entregar/);
});
