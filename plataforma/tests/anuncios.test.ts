import { test } from "node:test";
import assert from "node:assert/strict";
import { anuncioVigente, hoyLima } from "../lib/anuncios.ts";
import { puede } from "../lib/permisos.ts";

const a = (id: string, extra: Record<string, unknown> = {}) =>
  ({ id, activo: true, aprobado: true, desde: null as string | null, hasta: null as string | null, created_at: `2026-12-1${id}T10:00:00Z`, ...extra });

test("anuncioVigente elige el más reciente dentro de sus fechas", () => {
  const hoy = "2026-12-15";
  assert.equal(anuncioVigente([a("1"), a("2")], hoy)?.id, "2");
  assert.equal(anuncioVigente([a("1"), a("2", { desde: "2026-12-20" })], hoy)?.id, "1");
  assert.equal(anuncioVigente([a("1"), a("2", { hasta: "2026-12-14" })], hoy)?.id, "1");
  assert.equal(anuncioVigente([a("1", { hasta: hoy, desde: hoy })], hoy)?.id, "1");
  assert.equal(anuncioVigente([a("1", { activo: false }), a("2", { aprobado: false })], hoy), null);
  assert.equal(anuncioVigente([], hoy), null);
});

test("hoyLima usa la hora de Perú", () => {
  assert.equal(hoyLima(new Date("2026-12-16T03:00:00Z")), "2026-12-15");
  assert.equal(hoyLima(new Date("2026-12-16T06:00:00Z")), "2026-12-16");
});

test("anuncios: ADMIN y MARKETING sí, VENDEDOR no", () => {
  assert.ok(puede("ADMIN", "anuncios", "editar"));
  assert.ok(puede("MARKETING", "anuncios", "crear"));
  assert.ok(!puede("VENDEDOR", "anuncios"));
});
