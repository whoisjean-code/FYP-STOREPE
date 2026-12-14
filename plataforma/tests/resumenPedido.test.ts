import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync, readFileSync } from "node:fs";
import { generarPdfPedido, limpiarPdf, numeroPedido, totalPedido, validarPedido } from "../lib/resumenPedido.ts";

test("valida y calcula el total con envío", () => {
  const v = validarPedido({
    cliente: "  Café Lima ", costoEnvio: "15,50",
    items: [{ descripcion: "Lychee", cantidad: "24", precio: "6.5" }, { descripcion: "", cantidad: "", precio: "" }],
  });
  assert.ok(v.ok);
  if (!v.ok) return;
  assert.equal(v.pedido.cliente, "Café Lima");
  assert.equal(v.pedido.items.length, 1);
  assert.equal(totalPedido(v.pedido), 171.5);
});

test("rechaza pedidos sin productos o con cantidades raras", () => {
  assert.equal(validarPedido({ cliente: "X", items: [] }).ok, false);
  assert.equal(validarPedido({ cliente: "X", items: [{ descripcion: "Mango", cantidad: "1.5", precio: "8" }] }).ok, false);
  assert.equal(validarPedido({ cliente: "", items: [{ descripcion: "Mango", cantidad: "1", precio: "8" }] }).ok, false);
});

test("número de pedido en hora de Perú y texto sin emojis", () => {
  assert.equal(numeroPedido(new Date("2026-12-14T17:35:00Z")), "FYP-261214-1235");
  assert.equal(limpiarPdf("Hola 👋 ñandú  €"), "Hola ñandú €");
});

test("genera un PDF válido", async () => {
  const v = validarPedido({
    cliente: "Tienda Ñuñoa 🧋", documento: "20123456789", entrega: "Agencia Shalom", destino: "Arequipa, Cercado", costoEnvio: 18,
    codigoSeguimiento: "SH-123456", clave: "4821", medioPago: "Yape", estadoPago: "Pagado", notas: "Recoger con DNI del titular.",
    items: [
      { descripcion: "Pack 4 Sabores (1 lata de cada sabor)", cantidad: 8, precio: 7 },
      { descripcion: "Caja x24 latas · Popping Jacky Lychee con perlas explosivas sabor intenso", cantidad: 24, precio: 6.5 },
    ],
  });
  assert.ok(v.ok);
  if (!v.ok) return;
  let marca: Uint8Array | null = null, fyp: Uint8Array | null = null;
  try { marca = readFileSync(new URL("../../assets/img/logo-popping-jacky.png", import.meta.url)); fyp = readFileSync(new URL("../../assets/img/logo-fyp.png", import.meta.url)); } catch { /* sin logos */ }
  const pdf = await generarPdfPedido({ ...v.pedido, numero: "FYP-261214-1235", fecha: "2026-12-14", telefono: "51987654321", atendidoPor: "Farid" }, { fyp, marca });
  assert.equal(Buffer.from(pdf.slice(0, 5)).toString(), "%PDF-");
  if (process.env.GUARDAR_PDF) writeFileSync(process.env.GUARDAR_PDF, pdf);
});
