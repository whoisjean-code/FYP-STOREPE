import { test } from "node:test";
import assert from "node:assert/strict";
import { limpiarTexto, recortarHistorial, sistemaRedactor, esTipoRedaccion } from "../lib/ia/prompts.ts";
import { generarTexto, ErrorIA, type Proveedor } from "../lib/ia/proveedores.ts";
import { legible } from "../lib/notificaciones.ts";

test("limpiarTexto: marca FYP CORP y sin punto final en textos de la web", () => {
  const t = limpiarTexto('"Ven a FYP Store.\nAbrimos a las 9 a. m.\nY mucho más..."', { web: true });
  assert.equal(t, "Ven a FYP CORP\nAbrimos a las 9 a. m.\nY mucho más...");
});

test("limpiarTexto: WhatsApp usa negrita con un asterisco", () => {
  assert.equal(limpiarTexto("Hola **Juan**, tu pedido salió.", { whatsapp: true }), "Hola *Juan*, tu pedido salió.");
});

test("limpiarTexto: une palabras cortadas con guion en la web", () => {
  assert.equal(limpiarTexto("bebi-\nda con perlas", { web: true }), "bebida con perlas");
});

test("recortarHistorial deja los últimos mensajes dentro del límite", () => {
  const ms = Array.from({ length: 20 }, (_, i) => ({ role: "user", content: `m${i}` }));
  const r = recortarHistorial(ms, 5);
  assert.equal(r.length, 5);
  assert.equal(r[4].content, "m19");
  // Cada mensaje se corta a 2000 letras; caben 3 en 6000
  const largos = Array.from({ length: 4 }, () => ({ role: "user", content: "a".repeat(2500) }));
  assert.equal(recortarHistorial(largos, 12, 6000).length, 3);
});

test("sistemaRedactor incluye las reglas de la web solo donde aplica", () => {
  assert.match(sistemaRedactor("anuncio"), /ninguna línea termina en punto/);
  assert.doesNotMatch(sistemaRedactor("whatsapp"), /ninguna línea termina en punto/);
  assert.equal(esTipoRedaccion("tiktok"), true);
  assert.equal(esTipoRedaccion("constructor"), false);
});

const prov = (id: "gemini" | "groq", llave?: string): Proveedor => ({ id, nombre: id, url: `https://${id}.test`, llave: () => llave, modelo: () => "m" });

test("generarTexto usa el respaldo si el primer proveedor llega a su límite", async () => {
  const llamadas: string[] = [];
  const fetcher = (async (url: string) => {
    llamadas.push(url);
    if (url.includes("gemini")) return new Response("{}", { status: 429 });
    return Response.json({ choices: [{ message: { content: " Hola " } }] });
  }) as unknown as typeof fetch;
  const r = await generarTexto([{ role: "user", content: "hola" }], { fetcher, lista: [prov("gemini", "a"), prov("groq", "b")] });
  assert.deepEqual(r, { texto: "Hola", proveedor: "groq" });
  assert.equal(llamadas.length, 2);
});

test("generarTexto avisa claro si no hay llaves", async () => {
  await assert.rejects(generarTexto([{ role: "user", content: "x" }], { lista: [prov("gemini")] }), (e) => e instanceof ErrorIA && e.status === 503);
});

test("generarTexto junta los motivos cuando todos fallan", async () => {
  const fetcher = (async () => new Response("{}", { status: 500 })) as unknown as typeof fetch;
  await assert.rejects(generarTexto([{ role: "user", content: "x" }], { fetcher, lista: [prov("gemini", "a"), prov("groq", "b")] }), /gemini: error 500 · groq: error 500/);
});

test("los avisos del resumen diario se muestran con su texto", () => {
  const l = legible({ usuario_nombre: "Asistente FYP", usuario_rol: "SISTEMA", modulo: "Resumen diario", accion: "AVISO",
    mensaje: "preparó el resumen del día: 2 alertas", detalle_cambios: "- Stock bajo en Mango" });
  assert.equal(l.esSistema, true);
  assert.equal(l.actor, "Asistente FYP");
  assert.equal(l.frase, "preparó el resumen del día: 2 alertas");
  assert.equal(l.seccion, "Resumen diario");
  assert.equal(l.texto, "- Stock bajo en Mango");
});

test("generarTexto reintenta una vez si el proveedor responde 503 saturado", async () => {
  let n = 0;
  const fetcher = (async () => {
    n++;
    if (n === 1) return new Response("{}", { status: 503 });
    return Response.json({ choices: [{ message: { content: "listo" } }] });
  }) as unknown as typeof fetch;
  const r = await generarTexto([{ role: "user", content: "x" }], { fetcher, lista: [prov("gemini", "a")] });
  assert.equal(r.texto, "listo");
  assert.equal(n, 2);
});
