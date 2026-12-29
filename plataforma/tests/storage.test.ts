import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

/** Tipos que acepta el bucket "media": vale la última migración que los define. */
function tiposDelBucket() {
  const dir = new URL("../supabase/migrations/", import.meta.url);
  let tipos: string[] = [];
  for (const m of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    const sql = readFileSync(new URL(m, dir), "utf8");
    const r = sql.match(/values \('media', 'media'[^[]*array\[([^\]]+)\]/) ?? sql.match(/allowed_mime_types = array\[([^\]]+)\]\s*where id = 'media'/);
    if (r) tipos = [...r[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  }
  return tipos;
}

test("el almacenamiento acepta todos los videos que dejan elegir los formularios", () => {
  const tipos = tiposDelBucket();
  for (const p of ["videos/page.tsx", "videos/tiktok/page.tsx", "anuncios/page.tsx"]) {
    const src = readFileSync(new URL(`../app/admin/(panel)/${p}`, import.meta.url), "utf8");
    const pedidos = new Set(src.match(/video\/(mp4|webm|quicktime)/g));
    assert.ok(pedidos.size, p);
    for (const t of pedidos) assert.ok(tipos.includes(t), `${p} deja elegir ${t}, pero el bucket lo rechaza`);
  }
});
