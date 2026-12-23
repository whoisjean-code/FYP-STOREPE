import { test } from "node:test";
import assert from "node:assert/strict";
import { etiquetaRol, modulosPermitidos, moduloDeRuta, normalizarRol, puede, puedeVerRuta, RUTA_INICIAL, ROLES, soloLectura } from "../lib/permisos.ts";

test("ADMIN ve y edita los 17 módulos", () => {
  assert.equal(modulosPermitidos("ADMIN").length, 17);
  assert.ok(puede("ADMIN", "usuarios", "eliminar"));
  assert.ok(puede("ADMIN", "ventas", "costos"));
});

test("VENDEDOR: ventas sin costos ni edición; CRM completo; puntos de venta solo lectura", () => {
  assert.ok(puede("VENDEDOR", "ventas", "crear"));
  assert.ok(!puede("VENDEDOR", "ventas", "costos"));
  assert.ok(!puede("VENDEDOR", "ventas", "editar"));
  assert.ok(!puede("VENDEDOR", "ventas", "eliminar"));
  assert.ok(puede("VENDEDOR", "crm", "editar"));
  assert.ok(puede("VENDEDOR", "crm", "eliminar")); // solo negocios sin ventas: migración 28
  assert.ok(soloLectura("VENDEDOR", "puntos_venta"));
  for (const m of ["resumen", "compras", "simulador", "videos", "eventos", "envios", "usuarios"] as const) assert.ok(!puede("VENDEDOR", m));
});

test("INVERSOR: solo Resumen y Simulador, en solo lectura", () => {
  assert.deepEqual(modulosPermitidos("INVERSOR"), ["resumen", "simulador"]);
  assert.ok(soloLectura("INVERSOR", "simulador"));
  assert.ok(soloLectura("INVERSOR", "resumen"));
  assert.equal(etiquetaRol("INVERSOR", [{ id: "1", codigo_lote: "LOTE-2" }]), "Inversor · LOTE-2 (Solo Lectura)");
});

test("MARKETING: CRUD en web, CRM solo lectura, nada financiero", () => {
  for (const m of ["videos", "puntos_venta", "eventos"] as const) assert.ok(puede("MARKETING", m, "eliminar"));
  assert.ok(soloLectura("MARKETING", "crm"));
  for (const m of ["resumen", "inventario", "ventas", "compras", "simulador", "usuarios"] as const) assert.ok(!puede("MARKETING", m));
});

test("rutas: módulo por URL y redirección inicial permitida para cada rol", () => {
  assert.equal(moduloDeRuta("/admin"), "resumen");
  assert.equal(moduloDeRuta("/admin/puntos-venta"), "puntos_venta");
  assert.equal(moduloDeRuta("/admin/ventas/"), "ventas");
  assert.equal(moduloDeRuta("/admin/ventasx"), null);
  assert.ok(!puedeVerRuta("VENDEDOR", "/admin"));
  assert.ok(!puedeVerRuta("INVERSOR", "/admin/ventas"));
  assert.ok(!puedeVerRuta("MARKETING", "/admin/usuarios"));
  assert.ok(!puedeVerRuta("VENDEDOR", "/admin/otra-cosa"));
  for (const r of ROLES) assert.ok(puedeVerRuta(r, RUTA_INICIAL[r]), r);
});

test("Chats WhatsApp: solo ADMIN y VENDEDOR", () => {
  assert.equal(moduloDeRuta("/admin/chats"), "chats");
  assert.ok(puedeVerRuta("ADMIN", "/admin/chats"));
  assert.ok(puede("VENDEDOR", "chats", "crear"));
  assert.ok(!puedeVerRuta("MARKETING", "/admin/chats"));
  assert.ok(!puedeVerRuta("INVERSOR", "/admin/chats"));
});

test("DISTRIBUIDOR: solo Mi Distribución y dónde pagar, nada financiero ni de otras tiendas", () => {
  assert.deepEqual(modulosPermitidos("DISTRIBUIDOR"), ["distribuidor", "medios_pago"]);
  assert.ok(puedeVerRuta("DISTRIBUIDOR", "/admin/distribuidor"));
  for (const r of ["/admin", "/admin/ventas", "/admin/crm", "/admin/simulador", "/admin/usuarios", "/admin/chats"]) {
    assert.ok(!puedeVerRuta("DISTRIBUIDOR", r), r);
  }
});

test("EDITOR_WEB guardado en la base se lee como MARKETING", () => {
  assert.equal(normalizarRol("EDITOR_WEB"), "MARKETING");
  assert.equal(normalizarRol("DISTRIBUIDOR"), "DISTRIBUIDOR");
  assert.equal(normalizarRol("OTRO"), null);
});

test("MARKETING gestiona el material de distribuidores; DISTRIBUIDOR no entra ahí", () => {
  assert.ok(puede("MARKETING", "material", "crear"));
  assert.ok(puedeVerRuta("MARKETING", "/admin/material"));
  assert.ok(!puedeVerRuta("DISTRIBUIDOR", "/admin/material"));
  assert.ok(!puedeVerRuta("VENDEDOR", "/admin/material"));
});
