import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const raiz = new URL("../../", import.meta.url);
const leer = (a: string) => readFileSync(new URL(a, raiz), "utf8");
const seccion = (html: string, id: string) => html.slice(html.indexOf(`<section id="${id}"`)).split("</section>")[0];

test("Inicio lleva el puerto 3D y Nosotros el video con ¿Quiénes somos? encima", () => {
  const html = leer("index.html");
  const inicio = seccion(html, "inicio"), nosotros = seccion(html, "nosotros");
  assert.ok(inicio.includes('id="puerto"') && !inicio.includes('id="cine"'));
  assert.ok(!inicio.includes("Al por mayor y menor") && !inicio.includes("Ver marcas")); // FARID los quitó
  assert.ok(nosotros.indexOf("¿Quiénes somos?") > 0 && nosotros.indexOf("¿Quiénes somos?") < nosotros.indexOf('id="cine"'));
  assert.ok(!nosotros.includes("Perfil de la empresa") && !nosotros.includes("¿Qué significa FYP?"));
});

test("El puerto 3D tiene todos sus archivos y no se queda con el scroll ni el teclado de la página", () => {
  const js = leer("assets/cine/puerto.js");
  for (const a of ["puerto-datos.bin", "puerto-portada.webp", "puerto-muelle.webp", "puerto-lejos.webp", "puerto-suelo.webp", "puerto-muelle-m.webp", "puerto-lejos-m.webp"])
    assert.ok(existsSync(new URL(`assets/cine/${a}`, raiz)), a);
  assert.ok(/\.pu-c \{[^}]*touch-action: pan-y/.test(leer("styles.css")) && js.includes('if (!c.ctrlKey && !raiz.classList.contains("is-full")) return'));
  assert.ok(!js.includes("keydown") && !js.includes("location.reload"));
});

test("El puerto 3D se abre a pantalla completa y siempre se puede salir", () => {
  const app = leer("app.js").split("function initPuerto()")[1].split("function initCine()")[0];
  for (const x of ["requestFullscreen", "showPopover", "exitFullscreen", "Escape", "<span>Salir</span>"]) assert.ok(app.includes(x), x);
  assert.ok(leer("styles.css").includes(".puerto.is-full {"));
});
