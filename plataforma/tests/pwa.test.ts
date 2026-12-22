import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { detectarPlataforma } from "../lib/pwa.ts";

const publico = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const manifiesto = JSON.parse(readFileSync(join(publico, "panel.webmanifest"), "utf8"));

/** Ancho y alto guardados en la cabecera de un PNG. */
function medidas(ruta: string) {
  const b = readFileSync(join(publico, ruta));
  return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
}

test("manifiesto: se limita al panel y sus iconos existen con la medida declarada", () => {
  assert.equal(manifiesto.scope, "/admin");
  assert.ok(manifiesto.start_url.startsWith(manifiesto.scope));
  for (const i of manifiesto.icons) assert.equal(medidas(i.src), i.sizes, i.src);
  for (const p of ["any", "maskable"]) {
    for (const s of ["192x192", "512x512"]) {
      assert.ok(manifiesto.icons.some((i: { purpose: string; sizes: string }) => i.purpose === p && i.sizes === s), `${p} ${s}`);
    }
  }
});

test("iPhone: el logo existe a 180x180 y también responde en las rutas que busca por su cuenta", () => {
  const raiz = join(publico, "..");
  const icono = readFileSync(join(raiz, "app/admin/layout.tsx"), "utf8").match(/apple: \{ url: "([^"?]+)/)?.[1];
  assert.ok(icono, "falta el icono de Apple en app/admin/layout.tsx");
  assert.equal(medidas(icono), "180x180");
  const config = readFileSync(join(raiz, "next.config.ts"), "utf8");
  for (const ruta of ["/apple-touch-icon.png", "/apple-touch-icon-precomposed.png"]) {
    assert.ok(config.includes(`source: "${ruta}", destination: "${icono}"`), ruta);
  }
});

test("service worker: lo que guarda existe y no incluye páginas del panel", () => {
  const sw = readFileSync(join(publico, "panel-sw.js"), "utf8");
  const rutas = [...sw.matchAll(/= "(\/[^"]+)"/g)].map((m) => m[1]);
  assert.equal(rutas.length, 2);
  for (const r of rutas) {
    assert.ok(existsSync(join(publico, r)), r);
    assert.ok(!r.startsWith("/admin"));
  }
  assert.ok(!/\.put\(/.test(sw), "no debe guardar respuestas con datos");
});

test("plataforma: elige las instrucciones correctas", () => {
  const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";
  assert.equal(detectarPlataforma("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1", 5), "ios");
  assert.equal(detectarPlataforma(mac, 5), "ios"); // iPad se presenta como Mac
  assert.equal(detectarPlataforma(mac, 0), "mac-safari");
  assert.equal(detectarPlataforma("Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36", 5), "android");
  assert.equal(detectarPlataforma("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36", 0), "escritorio");
});
