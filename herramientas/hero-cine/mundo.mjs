// Tierra firme del planeta como puntos sobre una esfera -> src/mundo.json (contorno de Natural Earth, world-atlas)
// Cada número es el índice de un punto de la espiral de Fibonacci de N puntos; cine.js calcula la posición
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';
const t = JSON.parse(readFileSync(createRequire(import.meta.url).resolve('world-atlas/land-110m.json')));
const formas = feature(t, t.objects.land).features.flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates))
  // sin las islas que cruzan el antimeridiano: dibujarían una raya de lado a lado
  .filter(([a]) => { const x = a.map((p) => p[0]), y = a.map((p) => p[1]); return Math.max(...x) - Math.min(...x) < 300 || Math.max(...y) - Math.min(...y) > 20; });
const dentro = (x, y) => formas.some((anillos) => anillos.reduce((d, a) => {
  for (let i = 0, j = a.length - 1; i < a.length; j = i++) if ((a[i][1] > y) !== (a[j][1] > y) && x < (a[j][0] - a[i][0]) * (y - a[i][1]) / (a[j][1] - a[i][1]) + a[i][0]) d = !d;
  return d;
}, false));
const N = 7000, AUREO = 180 * (3 - Math.sqrt(5)), tierra = [];
for (let i = 0; i < N; i++) {
  const lat = Math.asin(1 - 2 * (i + .5) / N) * 180 / Math.PI, lon = ((i * AUREO) % 360 + 540) % 360 - 180;
  if (lat > -60 && dentro(lon, lat)) tierra.push(i);
}
writeFileSync(new URL('./src/mundo.json', import.meta.url), JSON.stringify({ n: N, tierra }));
console.log(tierra.length, 'puntos');
