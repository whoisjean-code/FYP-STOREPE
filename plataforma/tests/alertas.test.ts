import { test } from "node:test";
import assert from "node:assert/strict";
import { alertasComoTexto, calcularAlertas } from "../lib/alertas.ts";

const ahora = new Date("2026-12-18T15:00:00Z");

test("sin datos no hay alertas", () => {
  assert.deepEqual(calcularAlertas({ ahora }), []);
  assert.equal(alertasComoTexto([]), "Sin alertas: todo en orden");
});

test("stock agotado y bajo, ordenado por urgencia", () => {
  const a = calcularAlertas({
    ahora,
    stock: [
      { nombre: "Mango", stock_actual: 0, stock_minimo: 24, activo: true },
      { nombre: "Lychee", stock_actual: 10, stock_minimo: 24, activo: true },
      { nombre: "Viejo", stock_actual: 0, stock_minimo: 24, activo: false },
      { nombre: "Fresa", stock_actual: 200, stock_minimo: 24, activo: true },
    ],
    packsArmables: 0, cuelloBotella: "Mango",
  });
  assert.equal(a[0].nivel, "alta");
  assert.ok(a.find((x) => x.id === "stock-agotado")?.detalle.includes("Mango"));
  assert.ok(!a.find((x) => x.id === "stock-agotado")?.detalle.includes("Viejo"));
  assert.ok(a.find((x) => x.id === "stock-bajo")?.detalle.includes("Lychee: 10 u."));
  assert.equal(a.find((x) => x.id === "packs")?.nivel, "alta");
});

test("cobranzas de más de una semana suman el total", () => {
  const a = calcularAlertas({ ahora, cobranzas: [{ cliente: "Bodega Rosa", total: 144, dias: 9 }, { cliente: "Tienda Sol", total: 72, dias: 20 }, { cliente: "Nuevo", total: 8, dias: 1 }] });
  const c = a.find((x) => x.id === "cobranzas")!;
  assert.equal(c.nivel, "alta");
  assert.match(c.titulo, /S\/ 216\.00/);
  assert.match(c.detalle, /Bodega Rosa, Tienda Sol/);
});

test("pedidos sin atender y chats esperando", () => {
  const a = calcularAlertas({
    ahora,
    pedidosDist: [{ numero: 7, estado: "RECIBIDO", created_at: "2026-12-16T10:00:00Z" }, { numero: 8, estado: "PREPARACION", created_at: "2026-12-10T10:00:00Z" }],
    chats: [{ nombre: "Ana", no_leidos: 2, ultimo_mensaje_at: "2026-12-18T10:00:00Z" }],
  });
  assert.equal(a.find((x) => x.id === "pedidos-nuevos")?.nivel, "alta");
  assert.ok(a.find((x) => x.id === "pedidos-atrasados"));
  assert.match(a.find((x) => x.id === "chats")!.detalle, /Ana/);
});

test("eventos de los próximos 7 días", () => {
  const a = calcularAlertas({ ahora, eventos: [{ titulo: "Feria UTP", fecha: "2026-12-20" }, { titulo: "Lejano", fecha: "2027-02-01" }] });
  const e = a.find((x) => x.id === "eventos")!;
  assert.match(e.detalle, /Feria UTP/);
  assert.doesNotMatch(e.detalle, /Lejano/);
});

test("lotes por vencer y vencidos, solo si aún hay stock", () => {
  const a = calcularAlertas({ ahora, vencimientos: [
    { codigo_lote: "LOTE-3", producto: "Mango", dias: -2, stock_actual: 10 },
    { codigo_lote: "LOTE-4", producto: "Fresa", dias: 12, stock_actual: 40 },
    { codigo_lote: "LOTE-4", producto: "Lychee", dias: 25, stock_actual: 0 },
  ] });
  const vencidos = a.find((x) => x.id === "vencidos");
  const pronto = a.find((x) => x.id === "por-vencer");
  assert.ok(vencidos && vencidos.nivel === "alta" && vencidos.detalle.includes("Mango (LOTE-3)"));
  assert.ok(pronto && pronto.nivel === "alta" && pronto.detalle.includes("Fresa (LOTE-4) en 12 días"));
  assert.ok(!pronto.detalle.includes("Lychee"));
  assert.ok(!/\.$/.test(pronto.detalle) && !/\.$/.test(vencidos.detalle));
});

test("un lote que vence en más de 15 días es alerta media", () => {
  const a = calcularAlertas({ ahora, vencimientos: [{ codigo_lote: "L1", producto: "Durazno", dias: 20, stock_actual: 5 }] });
  assert.equal(a.find((x) => x.id === "por-vencer")?.nivel, "media");
});
