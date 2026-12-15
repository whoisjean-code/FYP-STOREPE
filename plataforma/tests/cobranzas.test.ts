import { test } from "node:test";
import assert from "node:assert/strict";
import { mensajeCobranza, telefonoPeru } from "../lib/cobranzas.ts";

test("telefonoPeru normaliza números peruanos", () => {
  assert.equal(telefonoPeru("989 072 351"), "51989072351");
  assert.equal(telefonoPeru("+51 989-072-351"), "51989072351");
  assert.equal(telefonoPeru("123"), null);
  assert.equal(telefonoPeru(null), null);
});

test("mensajeCobranza lista las fechas y el saldo", () => {
  const una = mensajeCobranza("Bodega Sol", 156, ["01/12/2026"]);
  assert.match(una, /saldo pendiente de S\/ 156\.00 por tu pedido del 01\/12\/2026/);
  const varias = mensajeCobranza("Bodega Sol", 300, ["01/12/2026", "05/12/2026", "09/12/2026"]);
  assert.match(varias, /tus pedidos de 01\/12\/2026, 05\/12\/2026 y 09\/12\/2026/);
  assert.doesNotMatch(varias, /\d{9}/); // sin números de teléfono ni cuentas en el texto
});
