import { test } from "node:test";
import assert from "node:assert/strict";
import { respuestaParaBot, rucValido, validarComprobante } from "../lib/pedidosClientes.ts";

test("RUC con dígito verificador", () => {
  assert.equal(rucValido("20100047218"), true);   // BCP
  assert.equal(rucValido("20100047219"), false);
  assert.equal(rucValido("2010004721"), false);
});

test("boleta: DNI de 8 dígitos u omitido", () => {
  const a = validarComprobante({ comprobanteTipo: "BOLETA", documento: "" });
  assert.ok(a.ok && a.comprobante.documento === null);
  const b = validarComprobante({ documento: "4567 8912" });
  assert.ok(b.ok && b.comprobante.documento === "45678912" && b.comprobante.comprobante_tipo === "BOLETA");
  assert.equal(validarComprobante({ comprobanteTipo: "BOLETA", documento: "123" }).ok, false);
});

test("factura: RUC 10/20 válido y razón social", () => {
  assert.equal(validarComprobante({ comprobanteTipo: "FACTURA", documento: "20100047218" }).ok, false);
  assert.equal(validarComprobante({ comprobanteTipo: "FACTURA", documento: "15100047218", razonSocial: "X" }).ok, false);
  const f = validarComprobante({ comprobanteTipo: "FACTURA", documento: "20100047218", razonSocial: " Banco  de Crédito " });
  assert.ok(f.ok && f.comprobante.razon_social === "Banco de Crédito");
});

test("respuesta para el bot", () => {
  assert.equal(respuestaParaBot([]).encontrado, false);
  const r = respuestaParaBot([{
    numero: "FYP-261215-1035", created_at: "2026-12-15T15:35:00Z", estado: "ENVIADO", estado_pago: "Pendiente", total: 162,
    entrega: "Agencia Shalom", destino: "Arequipa", codigo_seguimiento: "SH-123", comprobante_tipo: "FACTURA",
  }]);
  assert.equal(r.encontrado, true);
  assert.match(r.mensaje, /FYP-261215-1035/);
  assert.match(r.mensaje, /Enviado/);
  assert.match(r.mensaje, /SH-123/);
  assert.match(r.mensaje, /S\/ 162.00/);
  assert.equal(r.pedidos[0].comprobante, "Factura");
  assert.ok(!("clave_recojo" in r.pedidos[0]));
});
