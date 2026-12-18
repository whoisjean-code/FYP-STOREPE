import { test } from "node:test";
import assert from "node:assert/strict";
import { grupoDia, legible, parsearCambios, referencia } from "../lib/notificaciones.ts";

test("legible arma una frase clara con actor, acción y sección", () => {
  const l = legible({ usuario_nombre: "Elvis", usuario_rol: "DISTRIBUIDOR", modulo: "Dist Pedidos", accion: "EDITÓ",
    mensaje: "Elvis editó un registro en Dist Pedidos", detalle_cambios: "estado: RECIBIDO → CANCELADO" });
  assert.equal(l.actor, "Elvis");
  assert.equal(l.rol, "Distribuidor");
  assert.equal(l.frase, "cambió un pedido de distribuidor");
  assert.equal(l.seccion, "Pedidos de distribuidores");
  assert.deepEqual(l.cambios, [{ campo: "Estado", antes: "Recibido", despues: "Cancelado" }]);
});

test("el sistema se muestra como El sistema y sin cambios al borrar", () => {
  const l = legible({ usuario_nombre: "Web / Automatización", usuario_rol: "SISTEMA", modulo: "Dist Pedidos", accion: "ELIMINÓ",
    mensaje: "Web / Automatización eliminó un registro en Dist Pedidos", detalle_cambios: null });
  assert.equal(l.actor, "El sistema");
  assert.equal(l.esSistema, true);
  assert.equal(l.frase, "borró un pedido de distribuidor");
});

test("referencia no confunde el paréntesis del módulo con el nombre del registro", () => {
  assert.equal(referencia("FARID editó un registro en Web / CMS (Puntos)", "Web / CMS (Puntos)"), null);
  assert.equal(referencia("FARID creó un registro en Web / CMS (Eventos) (FERIA COLECCIONISTA)", "Web / CMS (Eventos)"), "FERIA COLECCIONISTA");
});

test("parsearCambios traduce campos, oculta ids y marca el último recortado", () => {
  const det = "distrito: Magdalena del Mar → vacío | crm_cliente_id: 1 → 2 | activo: false → true | imagen_url: https://x/a.png → https://x/b.png | etiqueta: A → B";
  const c = parsearCambios(det);
  assert.deepEqual(c.map((x) => x.campo), ["Distrito", "Visible / activo", "Imagen", "Etiqueta"]);
  assert.equal(c[0].despues, "vacío");
  assert.equal(c[1].despues, "Sí");
  assert.equal(c[2].despues, "archivo");
  const largo = "direccion: " + "x".repeat(250);
  const r = parsearCambios(largo.slice(0, 240));
  assert.equal(r[0].cortado, true);
});

test("grupoDia agrupa en Hoy y Ayer", () => {
  const ahora = new Date(2026, 11, 18, 10, 0);
  assert.equal(grupoDia(new Date(2026, 11, 18, 8).toISOString(), ahora), "Hoy");
  assert.equal(grupoDia(new Date(2026, 11, 17, 23).toISOString(), ahora), "Ayer");
});
