import { test } from "node:test";
import assert from "node:assert/strict";
import { etiquetaRol, modulosPermitidos, moduloDeRuta, puede, puedeVerRuta, RUTA_INICIAL, ROLES, soloLectura } from "../lib/permisos.ts";

test("ADMIN ve y edita los 11 módulos", () => {
  assert.equal(modulosPermitidos("ADMIN").length, 11);
  assert.ok(puede("ADMIN", "usuarios", "eliminar"));
  assert.ok(puede("ADMIN", "ventas", "costos"));
});

test("VENDEDOR: ventas sin costos ni edición; CRM sin borrar; puntos de venta solo lectura", () => {
  assert.ok(puede("VENDEDOR", "ventas", "crear"));
  assert.ok(!puede("VENDEDOR", "ventas", "costos"));
  assert.ok(!puede("VENDEDOR", "ventas", "editar"));
  assert.ok(!puede("VENDEDOR", "ventas", "eliminar"));
  assert.ok(puede("VENDEDOR", "crm", "editar"));
  assert.ok(!puede("VENDEDOR", "crm", "eliminar"));
  assert.ok(soloLectura("VENDEDOR", "puntos_venta"));
  for (const m of ["resumen", "compras", "simulador", "videos", "eventos", "usuarios"] as const) assert.ok(!puede("VENDEDOR", m));
});

test("INVERSOR: solo Resumen y Simulador, en solo lectura", () => {
  assert.deepEqual(modulosPermitidos("INVERSOR"), ["resumen", "simulador"]);
  assert.ok(soloLectura("INVERSOR", "simulador"));
  assert.ok(soloLectura("INVERSOR", "resumen"));
  assert.equal(etiquetaRol("INVERSOR", [{ id: "1", codigo_lote: "LOTE-2" }]), "Inversor · LOTE-2 (Solo Lectura)");
});

test("EDITOR_WEB: CRUD en web, CRM solo lectura, nada financiero", () => {
  for (const m of ["videos", "puntos_venta", "eventos"] as const) assert.ok(puede("EDITOR_WEB", m, "eliminar"));
  assert.ok(soloLectura("EDITOR_WEB", "crm"));
  for (const m of ["resumen", "inventario", "ventas", "compras", "simulador", "usuarios"] as const) assert.ok(!puede("EDITOR_WEB", m));
});

test("rutas: módulo por URL y redirección inicial permitida para cada rol", () => {
  assert.equal(moduloDeRuta("/admin"), "resumen");
  assert.equal(moduloDeRuta("/admin/puntos-venta"), "puntos_venta");
  assert.equal(moduloDeRuta("/admin/ventas/"), "ventas");
  assert.equal(moduloDeRuta("/admin/ventasx"), null);
  assert.ok(!puedeVerRuta("VENDEDOR", "/admin"));
  assert.ok(!puedeVerRuta("INVERSOR", "/admin/ventas"));
  assert.ok(!puedeVerRuta("EDITOR_WEB", "/admin/usuarios"));
  assert.ok(!puedeVerRuta("VENDEDOR", "/admin/otra-cosa"));
  for (const r of ROLES) assert.ok(puedeVerRuta(r, RUTA_INICIAL[r]), r);
});

test("Chats WhatsApp: solo ADMIN y VENDEDOR", () => {
  assert.equal(moduloDeRuta("/admin/chats"), "chats");
  assert.ok(puedeVerRuta("ADMIN", "/admin/chats"));
  assert.ok(puede("VENDEDOR", "chats", "crear"));
  assert.ok(!puedeVerRuta("EDITOR_WEB", "/admin/chats"));
  assert.ok(!puedeVerRuta("INVERSOR", "/admin/chats"));
});
