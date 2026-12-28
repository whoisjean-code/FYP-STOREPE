import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";
// @ts-expect-error: módulo .js sin tipos (código del navegador)
import { idiomaVideo } from "../../herramientas/hero-cine/src/idiomas.js";

type Linea = { start: number; end: number; text: string; tts?: string };
const raiz = new URL("../../", import.meta.url);
const ventana: { FYP_VIDEO?: { REAL_MEDIA: Record<string, { src: string; fallbackSrc: string }>; SUBTITLES_I18N: Record<string, Linea[]> } } = {};
vm.runInNewContext(readFileSync(new URL("assets/cine/contenido.js", raiz), "utf8"), { window: ventana });
const { REAL_MEDIA, SUBTITLES_I18N } = ventana.FYP_VIDEO!;

test("video del inicio: los 8 idiomas tienen los mismos tiempos, sin huecos y con los 2 primeros segundos limpios", () => {
  assert.deepEqual(Object.keys(SUBTITLES_I18N).sort(), ["de", "en", "es", "fr", "ja", "ko", "pt", "zh-CN"]);
  const tiempos = (l: Linea[]) => JSON.stringify(l.map((x) => [x.start, x.end]));
  for (const [idioma, lineas] of Object.entries(SUBTITLES_I18N)) {
    assert.equal(tiempos(lineas), tiempos(SUBTITLES_I18N.es), idioma);
    assert.equal(lineas[0].start, 2);
    assert.equal(lineas.at(-1)!.end, 46);
    lineas.slice(1).forEach((x, i) => assert.equal(x.start, lineas[i].end));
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

test("video del inicio: cada escena real tiene archivo y respaldo en video-assets, y la voz y la música existen", () => {
  for (const m of Object.values(REAL_MEDIA)) for (const f of [m.src, m.fallbackSrc]) assert.match(f, /^\/video-assets\/[\w-]+\.(mp4|jpg|png)$/);
  for (const a of ["voz-es.mp3", "musica.mp3"]) assert.ok(existsSync(new URL(`assets/cine/${a}`, raiz)), a);
});
