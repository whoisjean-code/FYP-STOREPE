import assert from "node:assert/strict";
import test from "node:test";
import { aspectoDe, contraste, luz, opcionesDe, PLANTILLAS, ruletaInicial, tintaPara, type Ruleta } from "../lib/ruleta.ts";
import { conTematica, emojis, leerTematica, pedidoTematica, tematicaLista } from "../lib/tematica.ts";
import { aFila, deFila } from "../lib/ruletaGuardado.ts";

const buena = { nombre: "Noche de brujas.", lema: "Gira *si* te atreves.", frase: "¡Dulce victoria!", fondo: "#7A2BFF", brillo: "#ff6a00", acento: "#331100", perlas: ["#ff6a00", "#59d93a", "rojo"],
  adornos: ["🎃", "👻", "murciélago", "🎃"], efecto: "flotan", opciones: [{ color: "#ff6a00", emoji: "🎃" }, { color: "#ff6b01", emoji: "sin emoji" }] };

test("la respuesta de la IA se limpia y siempre se lee", () => {
  const t = leerTematica("```json\n" + JSON.stringify(buena) + "\n```", " Halloween ", 6)!;
  assert.equal(t.nombre, "Noche de brujas");
  assert.equal(t.tema.lema, "Gira si te atreves");
  assert.ok(contraste(t.tema.fondo, "#ffffff") >= 10);
  assert.ok(contraste(t.tema.fondo, t.tema.acento) >= 6);
  assert.deepEqual(t.tema.perlas, ["#ff6a00", "#59d93a"]);
  assert.deepEqual(t.tema.adornos, ["🎃", "👻"]);
  assert.equal(t.opciones.length, 6);
  assert.equal(new Set(t.opciones.map((o) => o.color)).size, 6); // dos casi iguales no quedan juntas
  assert.equal(t.opciones[1].emoji, "");
  assert.equal(t.tema.conIA, true);
});

test("una respuesta que no sirve se descarta", () => {
  for (const r of ["No puedo ayudarte", "{roto", "{}", JSON.stringify({ ...buena, fondo: "negro" }), null]) assert.equal(leerTematica(r, "x", 3), null);
});

test("la temática no toca premios, cantidades ni probabilidad", () => {
  const r: Ruleta = { ...ruletaInicial(), opciones: ruletaInicial().opciones.map((o, i) => ({ ...o, stock: i })) };
  const n = conTematica(r, tematicaLista("Fiesta de Halloween UTP", r.opciones.length));
  const fijo = (x: Ruleta) => x.opciones.map(({ id, nombre, casillas, stock, tipo, imagen }) => ({ id, nombre, casillas, stock, tipo, imagen }));
  assert.deepEqual(fijo(n), fijo(r));
  assert.deepEqual([n.id, n.desde, n.modo, n.requisitos], [r.id, r.desde, r.modo, r.requisitos]);
  assert.equal(n.nombre, "Noche de Halloween");
  assert.equal(aspectoDe(n).fondo, n.propio!.fondo);
  assert.deepEqual(deFila(aFila(n)), n); // se guarda y vuelve igual
});

test("sin IA hay una temática para cualquier evento, y su letra se lee", () => {
  for (const e of ["Navidad 2026", "Año Nuevo", "San Valentín", "Día de la madre", "Fiestas Patrias", "Aniversario", "Feria universitaria", "Torneo gamer", "Verano", "Fútbol", "Primavera", "Halloween", "Feria del queso"]) {
    const t = tematicaLista(e, 8);
    assert.equal(t.tema.conIA, false);
    assert.equal(new Set(t.opciones.map((o) => o.color)).size, 8, e);
    for (const o of t.opciones) assert.ok(contraste(o.color, tintaPara(o.color)) >= 3.3, `${e} ${o.color} ${luz(o.color)}`);
  }
  assert.equal(tematicaLista("Feria del queso", 3).nombre, "Feria del queso");
});

test("sorteo de nombres con temática: usa sus colores y no manda nombres a la IA", () => {
  const r: Ruleta = { ...PLANTILLAS[2].ruleta, id: "a", evento_id: null, desde: "2026-01-01T00:00:00Z", nombres: ["Ana", "Luis", "Rosa"] };
  const n = conTematica(r, tematicaLista("Halloween", 0));
  assert.ok(opcionesDe(n).every((o) => n.propio!.paleta.includes(o.color)));
  assert.ok(!pedidoTematica("Halloween", []).usuario.includes("Ana"));
});

test("emojis compuestos cuentan como uno", () => assert.deepEqual(emojis("🇵🇪🏷️👨‍👩‍👧 hola 5", 5), ["🇵🇪", "🏷️", "👨‍👩‍👧"]));
