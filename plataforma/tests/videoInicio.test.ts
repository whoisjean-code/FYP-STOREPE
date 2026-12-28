import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";
// @ts-expect-error: módulo .js sin tipos (código del navegador)
import { idiomaVideo } from "../../herramientas/hero-cine/src/idiomas.js";
// @ts-expect-error: módulo .js sin tipos (código del navegador)
import { CORTES, DURACION, ESCENAS, aAnimacion } from "../../herramientas/hero-cine/src/tiempos.js";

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

test("video del inicio: la animación 3D empieza en negro, termina en el logo y queda vacía cuando solo se ve un video real", () => {
  assert.equal(aAnimacion(0), 0);
  assert.equal(aAnimacion(DURACION), 44.6);
  for (const t of [10, 16, 26, 42, 52, 57, 62]) assert.ok(aAnimacion(t) > 36.41 && aAnimacion(t) < 39.45, String(t));
});
