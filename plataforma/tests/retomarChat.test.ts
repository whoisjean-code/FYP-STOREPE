import { test } from "node:test";
import assert from "node:assert/strict";
import { AVISO_VENTANA, motivoClaro, PLANTILLA_RETOMAR, ventanaAbierta, yaRetomado } from "../lib/retomarChat.ts";

const T = Date.parse("2026-12-24T19:00:00Z");
const hace = (h: number) => new Date(T - h * 3600_000).toISOString();
const m = (direccion: "ENTRANTE" | "SALIENTE", h: number, contenido = "Hola") => ({ direccion, contenido, created_at: hace(h) });

test("la ventana depende del último mensaje del cliente, no de los nuestros", () => {
  assert.equal(ventanaAbierta([m("ENTRANTE", 240), m("SALIENTE", 1)], T), false);
  assert.equal(ventanaAbierta([m("ENTRANTE", 240), m("ENTRANTE", 23)], T), true);
  assert.equal(ventanaAbierta([m("ENTRANTE", 23.9)], T), false); // margen de diez minutos
  assert.equal(ventanaAbierta([], T), false);
});

test("no se repite la plantilla dentro de las 24 h", () => {
  assert.equal(yaRetomado([m("SALIENTE", 2, PLANTILLA_RETOMAR.cuerpo)], T), true);
  assert.equal(yaRetomado([m("SALIENTE", 25, PLANTILLA_RETOMAR.cuerpo)], T), false);
  assert.equal(yaRetomado([m("SALIENTE", 2)], T), false);
});

test("los rechazos llegan en español", () => {
  assert.equal(motivoClaro("Cannot send non-template messages outside the 24-hour window."), AVISO_VENTANA);
  assert.equal(motivoClaro("(#131047) Re-engagement message"), AVISO_VENTANA);
  assert.match(motivoClaro("Template not found"), /no aprueba/);
  assert.match(motivoClaro("Algo raro"), /Detalle: Algo raro$/);
  assert.match(motivoClaro(undefined), /Inténtalo/);
});

test("la plantilla no lleva variables ni ejemplos", () => {
  assert.doesNotMatch(PLANTILLA_RETOMAR.cuerpo, /\{\{/);
  assert.deepEqual(PLANTILLA_RETOMAR.ejemplos, {});
});
