import { test } from "node:test";
import assert from "node:assert/strict";
import { calcularAlertas } from "../lib/alertas.ts";
import { legible } from "../lib/notificaciones.ts";
import { cajasEnCamino, cajasSugeridas, enlacePedido, fabricanteDe, mensajePedido, numeroPedido, paisDe, rutaPedido, unirMarcas, vendidoPorProducto, type ItemPedido } from "../lib/pedidosProveedor.ts";

const item = (x: Partial<ItemPedido>): ItemPedido => ({ producto_id: "a", sku: "A1", nombre: "Mango", marca: "POSSMEI", cajas: 1, unidades: 24, ...x });

test("marca y país se separan y se vuelven a unir igual", () => {
  assert.equal(paisDe("POSSMEI (Taiwán)"), "Taiwán");
  assert.equal(paisDe("POSSMEI"), null);
  assert.equal(fabricanteDe({ nombre: "POSSMEI", pais: "Taiwán" }), "POSSMEI (Taiwán)");
  assert.equal(fabricanteDe({ nombre: " Mogu ", pais: "" }), "Mogu");
});

test("unirMarcas: marcas sin productos y marcas que solo están en productos", () => {
  const tabla = [{ id: "1", nombre: "Mogu Mogu", pais: null, proveedor_id: "p", notas: null }, { id: "2", nombre: "Possmei", pais: "Taiwán", proveedor_id: null, notas: null }];
  const r = unirMarcas(tabla, [{ marca: "POPPING JACKY", fabricante: "POSSMEI (Taiwán)" }, { marca: "Otra", fabricante: null }]);
  assert.deepEqual(r.map((m) => [m.nombre, m.id, m.productos.length]), [["Otra", null, 1], ["Possmei", "2", 1], ["Mogu Mogu", "1", 0]]);
});

test("ventas: el pack reparte una unidad a cada sabor", () => {
  const m = vendidoPorProducto([
    { es_pack_4: true, producto_id: null, pack_productos: ["a", "b"], cantidad_unidades: 6, cantidad_packs: 3 },
    { es_pack_4: false, producto_id: "a", pack_productos: null, cantidad_unidades: 10, cantidad_packs: null },
  ]);
  assert.equal(m.get("a"), 13);
  assert.equal(m.get("b"), 3);
});

test("en camino: no cuenta lo recibido ni lo cancelado", () => {
  const items = [item({ cajas: 2 })];
  const m = cajasEnCamino([{ estado: "ENVIADO", items }, { estado: "CONFIRMADO", items }, { estado: "RECIBIDO", items }, { estado: "CANCELADO", items }]);
  assert.equal(m.get("a"), 4);
});

test("cajas sugeridas", () => {
  const b = { stock: 0, minimo: 12, vendido: 0, enCamino: 0, unidadesPorCaja: 24, diasEntrega: 7 };
  assert.equal(cajasSugeridas(b), 1, "agotado y sin ventas: una caja");
  assert.equal(cajasSugeridas({ ...b, stock: -5 }), 1, "stock negativo cuenta como cero");
  assert.equal(cajasSugeridas({ ...b, stock: 13 }), 0, "sobre el mínimo y sin ventas");
  assert.equal(cajasSugeridas({ ...b, stock: 30, vendido: 120 }), 6, "4 al día: 12 + 4*37 - 30 = 130");
  assert.equal(cajasSugeridas({ ...b, stock: 200, vendido: 120 }), 0);
  assert.equal(cajasSugeridas({ ...b, vendido: 120, enCamino: 7 }), 0, "ya viene suficiente");
});

test("mensaje y enlace de WhatsApp", () => {
  const t = mensajePedido({ numero: "PED-1", items: [item({ cajas: 2 }), item({ producto_id: "b", nombre: "Coco", sku: "M1", marca: "Mogu" })], notas: "Enviar por Marvisur" }, "Luis");
  assert.match(t, /^Hola Luis, soy de FYP CORP/);
  assert.match(t, /\*POSSMEI\*\n• 2 cajas de Mango \(A1\)\n\n\*Mogu\*\n• 1 caja de Coco \(M1\)/);
  assert.match(t, /Total: 3 cajas\nPedido: PED-1\n\nEnviar por Marvisur/);
  assert.ok(enlacePedido("999 888 777", "a b").startsWith("https://wa.me/51999888777?text=a%20b"));
  assert.ok(enlacePedido("+886 912 345 678", "x").startsWith("https://wa.me/886912345678?"));
  assert.ok(enlacePedido(null, "x").startsWith("https://wa.me/?text=x"));
});

test("número de pedido en hora de Perú", () => {
  assert.equal(numeroPedido(new Date("2026-12-23T01:48:05Z")), "PED-261222-204805");
});

test("el aviso de pedido listo lleva al mensaje de WhatsApp", () => {
  const l = legible({ usuario_nombre: "Asistente FYP", usuario_rol: "SISTEMA", modulo: "Pedidos a proveedores", accion: "AVISO",
    mensaje: "dejó listo el pedido PED-261222-204805 para BOBA CORPORATION", detalle_cambios: "2 cajas de Mango" });
  assert.equal(l.enlace?.href, rutaPedido("PED-261222-204805"));
  assert.equal(legible({ usuario_nombre: "Asistente FYP", usuario_rol: "SISTEMA", modulo: "Resumen diario", accion: "AVISO", mensaje: "PED-261222-204805", detalle_cambios: null }).enlace, undefined);
  const uno = { numero: "PED-1", proveedor: "Boba", cajas: 1 };
  assert.deepEqual(calcularAlertas({ pedidosPorEnviar: [uno] }).map((a) => [a.nivel, a.detalle, a.href]), [["alta", "Boba: 1 caja", rutaPedido("PED-1")]]);
  assert.equal(calcularAlertas({ pedidosPorEnviar: [uno, { ...uno, numero: "PED-2" }] })[0].href, "/admin/productos?tab=pedidos");
});
