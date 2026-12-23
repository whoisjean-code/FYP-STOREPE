import { test } from "node:test";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { fechaHoraLima, generarPdfReporte } from "../lib/pdf/reporte.ts";
import { rangoFechas, reporteEventos, reportePedidosDist, reporteVentas } from "../lib/pdf/reportes.ts";
import type { EventoWeb, VentaDetalle } from "../lib/tipos.ts";

const venta = (o: Partial<VentaDetalle>): VentaDetalle => ({
  id: "v", fecha: "2026-12-18", cliente_nombre: "Bodega Ñaña", crm_cliente_id: null, canal: "Unidad", es_pack_4: false, producto_id: "p",
  cantidad_packs: null, cantidad_unidades: 2, precio_unitario: 8, total_cobrado: 16, costo_unitario: 4, medio_pago: "Yape", estado_pago: "Pagado",
  lote_id: null, vendedor: "Ana", notas: null, producto: "Lychee", sku: "PJ-1", color_hex: "#00f", codigo_lote: "L1",
  costo_aplicado: 8, ganancia: 8, parte_inversor: 1.6, parte_gestor: 6.4, grupo_pago: "Yape / Plin", ...o,
});

test("rango de fechas del subtítulo", () => {
  assert.equal(rangoFechas([]), "Sin registros");
  assert.equal(rangoFechas(["2026-12-18"]), "Del 18/12/2026");
  assert.equal(rangoFechas(["2026-12-18", "2026-12-01"]), "Del 01/12/2026 al 18/12/2026");
});

test("ventas: el vendedor no ve costos; el ADMIN sí", () => {
  const vs = [venta({}), venta({ id: "w", estado_pago: "Pendiente", total_cobrado: 144, cantidad_unidades: 24 })];
  const vend = reporteVentas(vs, { verCostos: false });
  const det = vend.secciones.at(-1)!;
  assert.ok(!det.columnas.some((c) => /costo|ganancia/i.test(c.titulo)));
  assert.equal(det.filas.length, 2);
  assert.ok(vend.resumen!.some((r) => r.etiqueta === "Por cobrar" && r.valor.includes("144")));
  const adm = reporteVentas(vs, { verCostos: true });
  assert.ok(adm.secciones.at(-1)!.columnas.some((c) => c.titulo === "Ganancia"));
});

test("eventos: separa próximos de realizados", () => {
  const ev = (fecha: string, nombre: string): EventoWeb => ({ id: nombre, fecha, fecha_fin: null, hora: null, nombre, tipo: "Feria", lugar: "UTP", ciudad: "Huancayo", mapa: null, nota: null, activo: true });
  const r = reporteEventos([ev("2026-12-01", "Pasado"), ev("2026-12-24", "Navidad")], "2026-12-18");
  assert.equal(r.secciones[0].filas.length, 1);
  assert.equal(r.secciones[0].filas[0][1], "Navidad");
  assert.equal(r.secciones[1].filas[0][1], "Pasado");
});

test("el PDF se genera con tildes, ñ, varias páginas y pie de página", async () => {
  const pedidos = Array.from({ length: 70 }, (_, i) => ({
    numero: i + 1, fecha: "2026-12-18", tienda: "Bodega Ñaña", detalle: "Pack Distribuidor ×1 · Lychee 2 cajas", total: 480, estado: "En preparación", envio: "Shalom",
  }));
  const bytes = await generarPdfReporte({ ...reportePedidosDist(pedidos, { distribuidor: "José Pérez" }), autor: "José Pérez" }, null, new Date("2026-12-18T15:00:00Z"));
  const doc = await PDFDocument.load(bytes);
  assert.ok(doc.getPageCount() >= 2);
  assert.match(doc.getTitle() ?? "", /FYP CORP/);
  assert.equal(fechaHoraLima(new Date("2026-12-18T15:00:00Z")), "18/12/2026 10:00");
});

test("reporte horizontal cuando hay muchas columnas", async () => {
  const r = reporteVentas([venta({})], { verCostos: true });
  const doc = await PDFDocument.load(await generarPdfReporte(r));
  const { width, height } = doc.getPage(0).getSize();
  assert.ok(width > height);
});

test("ventas por marca: aparece solo con dos marcas o más y cuadra con el total", () => {
  const v = (producto: string, total_cobrado: number) => ({ fecha: "2026-12-20", cliente_nombre: null, producto, canal: "Cliente Final", unidades: 1, latas_totales: 1, total_cobrado, medio_pago: "Yape", estado_pago: "Pagado", costo_aplicado: 2, ganancia: total_cobrado - 2 }) as never;
  const marca = (x: { producto: string }) => (x.producto === "Matcha" ? "TÉ ANDINO" : "POSSMEI");
  const dos = reporteVentas([v("Lychee", 8), v("Matcha", 12)], { verCostos: false, marcaDe: marca });
  const seccion = dos.secciones.find((s) => s.titulo === "Ventas por marca")!;
  assert.deepEqual(seccion.filas.map((f) => f[0]), ["TÉ ANDINO", "POSSMEI"]);
  assert.match(String(seccion.total!.at(-1)), /20/);
  assert.ok(!seccion.columnas.some((c) => /ganancia/i.test(c.titulo)), "el vendedor no ve la ganancia");
  assert.ok(!reporteVentas([v("Lychee", 8)], { verCostos: true, marcaDe: marca }).secciones.some((s) => s.titulo === "Ventas por marca"));
});
