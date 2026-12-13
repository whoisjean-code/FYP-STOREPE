import { test } from "node:test";
import assert from "node:assert/strict";
import { precioSugerido, calcularVenta, matrizMargenes, simularMezcla, prorratearFlete } from "../lib/calculos.ts";
import { resolverVideo } from "../lib/embed.ts";

const escalas = [
  { codigo: "UNIDAD", nombre: "Unidad", precio_lata: 8, latas_por_venta: 1 },
  { codigo: "PACK_MAS4", nombre: "Pack +4", precio_lata: 7.5, latas_por_venta: 4 },
  { codigo: "PACK_4SAB", nombre: "Pack 4 sabores", precio_lata: 7, latas_por_venta: 4 },
  { codigo: "CAJA", nombre: "Caja", precio_lata: 6.5, latas_por_venta: 24 },
  { codigo: "VOLUMEN", nombre: "Volumen", precio_lata: 6, latas_por_venta: 72 },
  { codigo: "DISTRIBUIDOR", nombre: "Distribuidor", precio_lata: 5, latas_por_venta: 96 },
];

test("precio sugerido según canal y cantidad", () => {
  assert.equal(precioSugerido("Público Directo El Tambo", false, 1, escalas), 8);
  assert.equal(precioSugerido("Público Directo El Tambo", false, 4, escalas), 7.5);
  assert.equal(precioSugerido("Pack 4 Sabores", true, 4, escalas), 7);
  assert.equal(precioSugerido("Tienda Aliada / Mayorista", false, 24, escalas), 6.5);
  assert.equal(precioSugerido("Tienda Aliada / Mayorista", false, 72, escalas), 6);
  assert.equal(precioSugerido("Tienda Aliada / Mayorista", false, 96, escalas), 5);
});

test("venta del Excel: 64 latas de Mango a S/ 6.50 con costo S/ 4.05", () => {
  const r = calcularVenta(64, 6.5, 4.05, 20);
  assert.deepEqual(r, { total: 416, costo: 259.2, ganancia: 156.8, inversor: 31.36, gestor: 125.44 });
});

test("prorrateo de flete del lote F001-0008680 da S/ 4.05 por lata", () => {
  const filas = [4, 4, 1, 3].map((cajas) => ({ cajas, costo_caja_usd: 26, unidades_por_caja: 24 }));
  const r = prorratearFlete(filas, 3.45, 90);
  for (const f of r) assert.equal(f.costo_lata_pen, 4.05);
  assert.equal(r.reduce((s, f) => s + f.costo_total_pen, 0), 1166.4);
});

test("matriz de márgenes y punto de equilibrio", () => {
  const m = matrizMargenes(escalas, 4.05, 1166.4);
  const dist = m.find((f) => f.codigo === "DISTRIBUIDOR")!;
  assert.equal(dist.precio_venta, 480);
  assert.equal(dist.margen_pct, 19);
  assert.equal(dist.equilibrio_latas, 234);
  assert.equal(m.find((f) => f.codigo === "CAJA")!.precio_venta, 156);
});

test("simulador de mezcla: capital primero, luego 20/80", () => {
  const r = simularMezcla(escalas, { CAJA: 4, VOLUMEN: 4, DISTRIBUIDOR: 4 }, 12, 1166.4, 20);
  assert.equal(r.ingresos, 4 * 156 + 4 * 144 + 4 * 120);
  assert.equal(r.capital_devuelto, 1166.4);
  assert.equal(r.utilidad, 513.6);
  assert.equal(r.utilidad_inversor, 102.72);
  assert.equal(r.utilidad_gestor, 410.88);
  assert.equal(r.total_inversor, 1269.12);
  assert.equal(r.cajas_libres, 0);
  const perdida = simularMezcla(escalas, { DISTRIBUIDOR: 2 }, 12, 1166.4, 20);
  assert.equal(perdida.capital_pendiente, 926.4);
  assert.equal(perdida.utilidad_inversor, 0);
});

test("enlaces de video externos", () => {
  assert.equal(resolverVideo("https://youtu.be/dQw4w9WgXcQ").plataforma, "youtube");
  assert.ok(resolverVideo("https://www.youtube.com/shorts/dQw4w9WgXcQ").vertical);
  assert.equal(resolverVideo("https://www.tiktok.com/@fypstorepe/video/7312345678901234567").src,
    "https://www.tiktok.com/embed/v2/7312345678901234567");
  assert.equal(resolverVideo("https://www.instagram.com/reel/C1a2B3c4D5e/").src,
    "https://www.instagram.com/reel/C1a2B3c4D5e/embed");
  assert.equal(resolverVideo("https://x.supabase.co/storage/v1/object/public/media/a.mp4").plataforma, "video");
});
