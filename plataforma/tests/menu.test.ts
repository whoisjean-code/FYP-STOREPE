import { test } from "node:test";
import assert from "node:assert/strict";
import { enlaceActivo, menuDeRol } from "../lib/menu.ts";
import { moduloDeRuta, puede, puedeVerRuta, ROLES, RUTA_INICIAL, RUTA_INICIO_ROL, type Rol } from "../lib/permisos.ts";

const hrefs = (r: Rol) => menuDeRol(r).flatMap((g) => g.items.map((i) => i.href));
const base = (h: string) => h.split("?")[0];

test("cada rol tiene su propio menú y solo enlaces que puede abrir", () => {
  for (const r of ROLES) {
    const grupos = menuDeRol(r);
    assert.ok(grupos.length >= 2, r);
    assert.ok(grupos[0].directo, `${r}: el primer grupo es su inicio`);
    assert.equal(grupos[0].items[0].href, RUTA_INICIAL[r], `${r}: el inicio del menú es su ruta inicial`);
    for (const h of hrefs(r)) assert.ok(puedeVerRuta(r, base(h)), `${r} → ${h}`);
  }
});

test("menús con nombres del día a día de cada rol", () => {
  const titulos = (r: Rol) => menuDeRol(r).map((g) => g.titulo);
  assert.deepEqual(titulos("VENDEDOR"), ["Mi día", "Venta rápida", "Vender", "Medios de pago", "Mis clientes", "Consultas"]);
  assert.deepEqual(titulos("INVERSOR"), ["Mi inversión", "Reportes"]);
  assert.deepEqual(titulos("MARKETING"), ["Mi tablero", "Contenido", "Web y eventos", "Ventas y marca"]);
  assert.deepEqual(titulos("DISTRIBUIDOR"), ["Mi negocio", "Pedidos", "Medios de pago", "Vender más", "Mensajes"]);
});

test("Venta rápida es una sección propia para quien vende", () => {
  for (const r of ["ADMIN", "VENDEDOR"] as Rol[]) assert.equal(menuDeRol(r)[1].titulo, "Venta rápida", r);
  for (const r of ["INVERSOR", "MARKETING", "DISTRIBUIDOR"] as Rol[]) assert.ok(!hrefs(r).includes("/admin/ventas/rapida"), r);
});

test("ADMIN: Distribuidores y Eventos son secciones propias, sin enlaces repetidos", () => {
  const grupos = menuDeRol("ADMIN");
  const de = (t: string) => grupos.find((g) => g.titulo === t)!.items.map((i) => i.href);
  assert.deepEqual(de("Distribuidores"), ["/admin/distribuidor?tab=pedidos", "/admin/distribuidor?tab=mensajes", "/admin/distribuidor?tab=avisos", "/admin/material"]);
  assert.deepEqual(de("Eventos"), ["/admin/eventos", "/admin/eventos/ruleta", "/admin/videos?tab=eventos"]);
  assert.ok(!de("Página web").includes("/admin/eventos"));
  assert.equal(new Set(hrefs("ADMIN")).size, hrefs("ADMIN").length);
  assert.equal(enlaceActivo(grupos, "/admin/videos", "eventos", "ADMIN"), "/admin/videos?tab=eventos");
});

test("ADMIN: Productos está en Día a día y solo la ve el ADMIN", () => {
  const grupos = menuDeRol("ADMIN");
  assert.deepEqual(grupos.slice(2, 7).map((g) => g.titulo), ["Operaciones", "Productos", "Clientes", "Distribuidores", "Eventos"]);
  assert.equal(enlaceActivo(grupos, "/admin/productos", null, "ADMIN"), "/admin/productos?tab=marcas");
  assert.equal(enlaceActivo(grupos, "/admin/productos", "pedidos", "ADMIN"), "/admin/productos?tab=pedidos");
  for (const r of ROLES) assert.equal(puedeVerRuta(r, "/admin/productos"), r === "ADMIN", r);
});

test("el INVERSOR no ve Flujo de Caja; el ADMIN sí", () => {
  assert.ok(!hrefs("INVERSOR").includes("/admin/finanzas?tab=caja"));
  assert.ok(hrefs("ADMIN").includes("/admin/finanzas?tab=caja"));
  assert.ok(!puede("INVERSOR", "simulador", "editar"));
});

test("el DISTRIBUIDOR solo navega dentro de su módulo y los medios de pago", () => {
  for (const h of hrefs("DISTRIBUIDOR")) assert.ok(base(h) === RUTA_INICIO_ROL || ["distribuidor", "medios_pago"].includes(moduloDeRuta(base(h))!), h);
});

test("Mi inicio lo abre cualquier rol con sesión", () => {
  for (const r of ROLES) assert.ok(puedeVerRuta(r, RUTA_INICIO_ROL), r);
  assert.ok(!puedeVerRuta(null, RUTA_INICIO_ROL));
});

test("enlace activo: el más específico, con la pestaña por defecto", () => {
  const admin = menuDeRol("ADMIN");
  assert.equal(enlaceActivo(admin, "/admin", null, "ADMIN"), "/admin");
  assert.equal(enlaceActivo(admin, "/admin/videos/tiktok", null, "ADMIN"), "/admin/videos/tiktok");
  assert.equal(enlaceActivo(admin, "/admin/ventas/rapida", null, "ADMIN"), "/admin/ventas/rapida");
  assert.equal(enlaceActivo(admin, "/admin/eventos/ruleta", null, "ADMIN"), "/admin/eventos/ruleta");
  assert.equal(enlaceActivo(admin, "/admin/ventas", null, "ADMIN"), "/admin/ventas");
  assert.equal(enlaceActivo(admin, "/admin/ventas", "historial", "ADMIN"), "/admin/ventas?tab=historial");
  assert.equal(enlaceActivo(menuDeRol("VENDEDOR"), "/admin/ventas", "historial", "VENDEDOR"), "/admin/ventas?tab=historial");
  assert.equal(enlaceActivo(admin, "/admin/videos", null, "ADMIN"), "/admin/videos");
  assert.equal(enlaceActivo(admin, "/admin/crm", null, "ADMIN"), "/admin/crm?tab=tiendas");
  assert.equal(enlaceActivo(admin, "/admin/crm", "cobranzas", "ADMIN"), "/admin/crm?tab=cobranzas");
  assert.equal(enlaceActivo(admin, "/admin/finanzas", null, "ADMIN"), "/admin/finanzas?tab=caja");
  assert.equal(enlaceActivo(admin, "/admin/simulador", null, "ADMIN"), "/admin/finanzas?tab=simulador");
  const inv = menuDeRol("INVERSOR");
  assert.equal(enlaceActivo(inv, "/admin/finanzas", null, "INVERSOR"), "/admin/finanzas?tab=rentabilidad");
  const dist = menuDeRol("DISTRIBUIDOR");
  assert.equal(enlaceActivo(dist, "/admin/inicio", null, "DISTRIBUIDOR"), "/admin/inicio");
  assert.equal(enlaceActivo(dist, "/admin/distribuidor", null, "DISTRIBUIDOR"), "/admin/distribuidor?tab=pedidos");
  assert.equal(enlaceActivo(dist, "/admin/distribuidor", "mensajes", "DISTRIBUIDOR"), "/admin/distribuidor?tab=mensajes");
});

test("Medios de pago: en Administrar para el ADMIN; VENDEDOR y DISTRIBUIDOR solo lo ven", () => {
  const titulos = menuDeRol("ADMIN").map((g) => g.titulo);
  assert.deepEqual(titulos.slice(7), ["Finanzas", "Medios de pago", "Página web", "Configuración"]);
  for (const r of ROLES) assert.equal(hrefs(r).includes("/admin/medios-pago"), ["ADMIN", "VENDEDOR", "DISTRIBUIDOR"].includes(r), r);
  for (const r of ["VENDEDOR", "DISTRIBUIDOR"] as Rol[]) assert.ok(!puede(r, "medios_pago", "editar") && !puede(r, "medios_pago", "crear"), r);
});
