import { test } from "node:test";
import assert from "node:assert/strict";
import {
  codigoCompleto, correoValido, limpiarCodigo, limpiarCorreo, mensajeErrorClave, problemaClave,
} from "../lib/recuperarClave.ts";

test("código: acepta el código pegado con espacios o guiones", () => {
  assert.equal(limpiarCodigo(" 123 456 "), "123456");
  assert.equal(limpiarCodigo("123-456"), "123456");
  assert.equal(limpiarCodigo(undefined), "");
  assert.equal(limpiarCodigo(123456), "");
});

test("código: completo solo con 6 a 10 dígitos", () => {
  assert.ok(codigoCompleto("123456"));
  assert.ok(codigoCompleto("12345678"));
  assert.ok(!codigoCompleto("12345"));
  assert.ok(!codigoCompleto("12345678901"));
  assert.ok(!codigoCompleto("abcdef"));
});

test("correo: se normaliza y se valida", () => {
  assert.equal(limpiarCorreo("  Ventas@Ejemplo.PE "), "ventas@ejemplo.pe");
  assert.equal(limpiarCorreo({}), "");
  assert.ok(correoValido("ventas@ejemplo.pe"));
  assert.ok(!correoValido("ventas@ejemplo"));
  assert.ok(!correoValido(""));
});

test("contraseña: pide 8 caracteres y que coincidan", () => {
  assert.match(problemaClave("corta", "corta") ?? "", /8 caracteres/);
  assert.match(problemaClave("larga-123", "larga-124") ?? "", /no coinciden/);
  assert.equal(problemaClave("larga-123", "larga-123"), null);
});

test("contraseña: los errores de Supabase salen en español", () => {
  assert.match(mensajeErrorClave({ code: "same_password" }), /contraseña actual/);
  assert.match(mensajeErrorClave({ code: "weak_password" }), /fácil de adivinar/);
  assert.match(mensajeErrorClave({ message: "Auth session missing!" }), /código nuevo/);
  assert.match(mensajeErrorClave({ message: "boom" }), /No se pudo guardar/);
});
