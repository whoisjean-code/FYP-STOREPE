import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { redireccionesDominioAnterior } from "../lib/dominioAnterior.ts";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const reglas = redireccionesDominioAnterior();

test("dominio anterior: cada página pública existe y lleva a la misma en el dominio nuevo", () => {
  for (const r of reglas) {
    const archivo = r.source === "/" ? "index.html" : r.source.slice(1);
    assert.ok(existsSync(join(repo, archivo)), archivo);
    assert.equal(r.destination, `https://www.fypcorp.com${archivo === "index.html" ? "/" : r.source}`);
  }
});

test("dominio anterior: solo aplica a fypstore.online, nunca al nuevo (evita un bucle)", () => {
  for (const r of reglas) {
    const host = new RegExp(`^${r.has[0].value}$`);
    assert.ok(host.test("www.fypstore.online") && host.test("fypstore.online"));
    assert.ok(!host.test("www.fypcorp.com") && !host.test("fyp-storepe.vercel.app"));
  }
});

test("dominio anterior: el panel, la API y sus archivos no se redirigen", () => {
  for (const r of reglas) assert.doesNotMatch(r.source, /^\/(api|admin|panel|_next|assets|:)/);
});
