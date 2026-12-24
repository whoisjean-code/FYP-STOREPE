import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const codigo = readFileSync(join(repo, "navidad.js"), "utf8");

/** Ejecuta navidad.js con una hora fija y dice si llegó a tocar la página. */
function seEnciende(ahora: string): boolean {
  let toco = false;
  class Reloj extends Date {
    static now() { return Date.parse(ahora); }
  }
  const pagina = new Proxy({}, { get() { toco = true; throw new Error("tocó la página"); } });
  try {
    vm.runInNewContext(codigo, { Date: Reloj, window: pagina, document: pagina });
  } catch { /* el primer acceso a la página corta la prueba */ }
  return toco;
}

test("navidad: se ve hasta el último minuto del 24 en Lima y después no hace nada", () => {
  assert.equal(seEnciende("2026-12-24T23:59:59-05:00"), true);
  assert.equal(seEnciende("2026-12-25T00:00:00-05:00"), false);
});

test("navidad: todas las páginas públicas la cargan y se copia a public/", () => {
  const paginas = readdirSync(repo).filter((a) => a.endsWith(".html"));
  assert.ok(paginas.length >= 6);
  for (const p of paginas) assert.match(readFileSync(join(repo, p), "utf8"), /<script src="navidad\.js" defer>/, p);
  assert.match(readFileSync(join(repo, "plataforma/scripts/copiar-assets.mjs"), "utf8"), /"navidad\.js"/);
});
