import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";
// @ts-expect-error: módulo .js sin tipos (código del navegador)
import { idiomaVideo } from "../../herramientas/hero-cine/src/idiomas.js";
// @ts-expect-error: módulo .js sin tipos (código del navegador)
import { CORTES, DURACION, ESCENAS, V, ver3D } from "../../herramientas/hero-cine/src/tiempos.js";
// @ts-expect-error: módulo .js sin tipos (código del navegador)
import { marco } from "../../herramientas/hero-cine/src/marco.js";
// @ts-expect-error: módulo .js sin tipos (código del navegador)
import * as red from "../../herramientas/hero-cine/src/red-guion.js";

type Linea = { start: number; end: number; text: string; tts?: string };
const raiz = new URL("../../", import.meta.url);
const ventana: { FYP_VIDEO?: { REAL_MEDIA: Record<string, { src: string; fallbackSrc: string }>; SUBTITLES_I18N: Record<string, Linea[]>; TITULOS_I18N: Record<string, Record<string, unknown>>; FERIAS: string[] } } = {};
vm.runInNewContext(readFileSync(new URL("assets/cine/contenido.js", raiz), "utf8"), { window: ventana });
const { REAL_MEDIA, SUBTITLES_I18N, TITULOS_I18N, FERIAS } = ventana.FYP_VIDEO!;

test("video del inicio: los 8 idiomas tienen los mismos tiempos, sin huecos, con los 2 primeros segundos limpios e iguales a los de la animación", () => {
  assert.deepEqual(Object.keys(SUBTITLES_I18N).sort(), ["de", "en", "es", "fr", "ja", "ko", "pt", "zh-CN"]);
  const tiempos = (l: Linea[]) => JSON.stringify(l.map((x) => [x.start, x.end]));
  for (const [idioma, lineas] of Object.entries(SUBTITLES_I18N)) {
    assert.equal(tiempos(lineas), tiempos(SUBTITLES_I18N.es), idioma);
    assert.equal(tiempos(lineas), JSON.stringify(CORTES.slice(0, -1).map((c: number, i: number) => [c, CORTES[i + 1]])));
  }
});

test("video del inicio: se ve FYP CORP y la voz no lo lee como Corporación", () => {
  const cierre = SUBTITLES_I18N.es.at(-1)!;
  assert.match(cierre.text, /^FYP CORP/);
  assert.match(cierre.tts!, /^F-Y-P Corp,/); // "Corp." con punto es la abreviatura
});

test("video del inicio: idioma del menú a subtítulos", () => {
  const de = (c: string) => idiomaVideo(c, SUBTITLES_I18N);
  assert.deepEqual(["es", "en", "zh-CN", "zh-TW", "pt-PT", "qu", "it"].map(de), ["es", "en", "zh-CN", "zh-CN", "pt", "es", "en"]);
});

test("video del inicio: los títulos están completos en los 8 idiomas y las ferias se nombran igual en todos", () => {
  const forma = (x: unknown): unknown => (Array.isArray(x) ? x.map(forma) : typeof x === "string" && x ? "texto" : typeof x === "object" && x ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, forma(y)])) : null);
  for (const [idioma, t] of Object.entries(TITULOS_I18N)) assert.deepEqual(forma(t), forma(TITULOS_I18N.es), idioma);
  assert.deepEqual(Object.keys(TITULOS_I18N), Object.keys(SUBTITLES_I18N));
  for (const [idioma, l] of Object.entries(SUBTITLES_I18N)) for (const f of FERIAS) assert.ok(l[4].text.includes(f), `${idioma}: ${f}`);
});

test("video del inicio: cada escena tiene su lugar, sus archivos existen, y la voz y la música también", () => {
  assert.deepEqual(Object.keys(REAL_MEDIA).sort(), Object.keys(ESCENAS).sort());
  for (const [nombre, m] of Object.entries(REAL_MEDIA)) for (const f of [m.src, m.fallbackSrc]) {
    if (!f) continue;
    assert.match(f, /^\/video-assets\/[\w-]+\.(mp4|jpg|png)$/);
    if (nombre !== "producto") assert.ok(existsSync(new URL(f.slice(1), raiz)), f); // sin foto del producto se ve la lata 3D
  }
  for (const a of ["voz-es.mp3", "musica.mp3"]) assert.ok(existsSync(new URL(`assets/cine/${a}`, raiz)), a);
});

test("video del inicio: el 3D se ve al empezar y al terminar, y descansa cuando solo se ve un video real", () => {
  for (const t of [0, 3, 21, 31, 48, 66, DURACION]) assert.equal(ver3D(t), 1, String(t));
  for (const t of [6, 10, 16, 23, 26, 38, 42, 52, 57, 62]) assert.equal(ver3D(t), 0, String(t));
});

test("video del inicio: cada palabra que abre una fila va en orden y dentro del video", () => {
  const tiempos = Object.values(V) as number[];
  assert.deepEqual(tiempos, [...tiempos].sort((a, b) => a - b));
  assert.ok(tiempos[0] > CORTES[0] && tiempos.at(-1)! < DURACION);
});

test("video del inicio: cada texto que pide el panel existe en los títulos", () => {
  const fuente = readFileSync(new URL("herramientas/hero-cine/src/interfaz.js", raiz), "utf8");
  const rutas = [...fuente.matchAll(/'((?:accion|somos|sede|mision|directo|paises|ferias|producto|garantia|clientes|envios|eventos|vision|valores|sellos)(?:\.\w+)+)'/g)].map((m) => m[1]);
  assert.ok(rutas.length > 40);
  for (const r of rutas) assert.equal(typeof r.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], TITULOS_I18N.es), "string", r);
});

test("video del inicio: el panel de texto nunca pisa la toma, en ningún tamaño de pantalla", () => {
  for (const [w, h] of [[393, 681], [393, 670], [320, 568], [430, 932], [820, 1180], [361, 203], [844, 390], [1366, 768], [1920, 1080]]) {
    const { P, toma, hoja, sub } = marco(w, h, w < h ? 68 : 0), nombre = `${w}x${h}`;
    if (P) assert.ok(hoja.fin <= toma.y && sub! >= toma.y + toma.h && Math.abs(toma.y + toma.h / 2 - h / 2) < h * 0.13, nombre); else assert.ok(hoja.x + hoja.w <= toma.x, nombre);
    assert.ok(hoja.x >= 0 && hoja.x + hoja.w <= w && hoja.fin - hoja.y > h * 0.2 && hoja.fin < h, nombre);
  }
});

test("video de Para negocios: el panel tiene una escena por corte, sus textos existen y nada se nombra fuera de su escena", () => {
  const negocios = ["cajas", "carrito", "taza", "copa", "bolsa", "mas"].map((adorno) => ({ nombre: adorno, adorno })), sabores = [1, 2, 3, 4].map((n) => ({ n }));
  const { cortes, escenario, pasos } = red.guionPanel(negocios, sabores), escenas = escenario() as { id: string; t: number; html: string }[][][];
  const textos: Record<string, unknown> = { ...red.TEXTOS, negocios: negocios.map((n) => n.nombre), sabores: ["a", "b", "c", "d"] };
  assert.equal(escenas.length, cortes.length - 1);
  escenas.forEach((filas, i) => filas.flat().forEach((p) => {
    assert.ok(p.t >= cortes[i] - 0.1 && p.t < cortes[i + 1], p.id);
    for (const [, ruta] of p.html.matchAll(/data-t="([^"]+)"/g)) if (ruta !== "original") assert.equal(typeof ruta.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], textos), "string", ruta);
  }));
  for (const p of pasos) assert.ok(escenas[p.de[0]].flat().some((x) => x.id === p.de[1]), p.de.join());
});

test("video de Para negocios: el reloj espera la respuesta antes de cambiar de escena, y sus tomas reales existen", () => {
  for (const [cual, [paso, escena, letra]] of Object.entries(red.PASO_DE as Record<string, [number, number, string]>)) {
    const { abre, t } = red.PREGUNTAS[cual], { pasos } = red.guionPanel([], []);
    assert.ok(red.CORTES_RED[escena] < abre && abre < t && pasos[paso].t - 0.5 > t && pasos[paso].t === red.CORTES_RED[escena + 1], cual);
    assert.equal(pasos[paso].de[1], letra + 0);
  }
  for (const f of Object.keys(red.TOMAS.escenas)) assert.ok(f in REAL_MEDIA && f in red.TOMAS.camara, f);
});

test("video de Para negocios: el panel tampoco pisa la imagen, ni en el recuadro de la página ni a pantalla completa", () => {
  for (const [w, h, arriba] of [[353, 494, 16], [288, 432, 16], [592, 620, 16], [393, 670, 68], [820, 1180, 68], [844, 390, 0], [1366, 768, 0]]) {
    const { P, toma, hoja, sub } = marco(w, h, arriba, 1.25), nombre = `${w}x${h}`;
    if (P) assert.ok(hoja.fin <= toma.y && sub! >= toma.y + toma.h && hoja.fin - hoja.y > h * 0.2, nombre); else assert.ok(hoja.x + hoja.w <= toma.x, nombre);
  }
});
