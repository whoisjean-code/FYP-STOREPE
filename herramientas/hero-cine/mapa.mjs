// Perú en hexágonos (contorno de Natural Earth, dominio público) -> src/mapa.json
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
const req = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(req.resolve('world-atlas/countries-10m.json')));
const pe = feature(topo, topo.objects.countries).features.find((f) => f.id === '604');
const poligonos = pe.geometry.type === 'Polygon' ? [pe.geometry.coordinates] : pe.geometry.coordinates;
const dentro = (x, y) => poligonos.some(([a]) => {
  let d = false;
  for (let i = 0, j = a.length - 1; i < a.length; j = i++) {
    const [xi, yi] = a[i], [xj, yj] = a[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
});
// Cordillera aproximada, solo para dar relieve
const andes = [[-79.3, -5], [-78.4, -7.5], [-77.5, -9.3], [-76.3, -11.3], [-74.6, -13.2], [-72.4, -14.3], [-70.4, -15.6], [-69.8, -17]];
const dSeg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1]; const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / (vx * vx + vy * vy))); return Math.hypot(p[0] - a[0] - t * vx, p[1] - a[1] - t * vy); };
const R = 0.27, dx = Math.sqrt(3) * R, dy = 1.5 * R, hex = [];
let fila = 0;
for (let y = 0.3; y > -18.6; y -= dy, fila++) for (let x = -81.6 + (fila % 2) * dx / 2; x < -68.4; x += dx) {
  if (!dentro(x, y)) continue;
  const d = Math.min(...andes.slice(1).map((b, i) => dSeg([x, y], andes[i], b)));
  const ruido = Math.abs(Math.sin(x * 12.99 + y * 78.2) * 43758.5) % 1;
  hex.push([+x.toFixed(3), +y.toFixed(3), +(0.12 + Math.exp(-d * d / 1.1) * (0.55 + ruido * 0.5) + ruido * 0.08).toFixed(3)]);
}
writeFileSync(new URL('./src/mapa.json', import.meta.url), JSON.stringify({ r: R, hex }));
console.log(hex.length, 'hexágonos');
