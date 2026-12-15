import { test } from "node:test";
import assert from "node:assert/strict";
import { faltantes, limpiarHashtags, revisarTexto, situacion, textoParaTikTok } from "../lib/tiktok.ts";

test("revisarTexto detecta teléfono, correo, enlace y precios", () => {
  assert.equal(revisarTexto("Pruébalo en tu tienda favorita").length, 0);
  assert.equal(revisarTexto("Escríbenos al +51 989 072 351").length, 1);
  assert.equal(revisarTexto("info@fypstore.online").length, 2); // correo + dominio
  assert.equal(revisarTexto("Link en el perfil").length, 1);
  assert.equal(revisarTexto("Solo S/6.50 la caja").length, 1);
  assert.equal(revisarTexto("¿Cuánto cuesta?").length, 1);
});

test("limpiarHashtags quita repetidos y símbolos", () => {
  assert.equal(limpiarHashtags("poppingjacky, #PoppingJacky ##boba #huancayo!"), "#poppingjacky #boba #huancayo");
  assert.equal(limpiarHashtags(""), "");
});

test("faltantes pide video, textos, portada, audio y reglas", () => {
  const base = { titulo: "", descripcion: "", thumbnail_url: null, video_url: "", tiktok: null };
  assert.ok(faltantes(base).length >= 9);
  const listo = { titulo: "Boba que explota", descripcion: "Pruébalo", thumbnail_url: "x.jpg", video_url: "v.mp4",
    tiktok: { audio_tipo: "VOZ_PROPIA" as const, checklist: { audio: true, marca_agua: true, contacto: true, precios: true } } };
  assert.deepEqual(faltantes(listo), []);
  assert.deepEqual(faltantes({ ...listo, tiktok: { ...listo.tiktok, audio_tipo: "MUSICA_COMERCIAL" as const } }), ["el nombre de la canción"]);
});

test("situacion sigue el flujo pendiente → aprobado → programado → publicado", () => {
  assert.equal(situacion({ aprobado: false }), "PENDIENTE");
  assert.equal(situacion({ aprobado: false, tiktok: { nota_admin: "Cambia la portada" } }), "CAMBIOS");
  assert.equal(situacion({ aprobado: true, tiktok: { estado: "BORRADOR" } }), "APROBADO");
  assert.equal(situacion({ aprobado: true, tiktok: { estado: "PROGRAMADO" } }), "PROGRAMADO");
  assert.equal(situacion({ aprobado: true, tiktok: { estado: "PUBLICADO" } }), "PUBLICADO");
});

test("textoParaTikTok une descripción y hashtags", () => {
  assert.equal(textoParaTikTok("Hola", "a b"), "Hola\n\n#a #b");
  assert.equal(textoParaTikTok(null, ""), "");
});
