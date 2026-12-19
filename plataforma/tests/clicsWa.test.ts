import { test } from "node:test";
import assert from "node:assert/strict";
import { limpiarClic, nombreSeccion, resumirClics } from "../lib/clicsWa.ts";

test("limpiarClic acepta solo las páginas de la web y limpia el texto", () => {
  assert.deepEqual(limpiarClic({ pagina: "inicio", seccion: "Como-Comprar<script>", tipo: "general" }),
    { pagina: "inicio", seccion: "como-comprarscript", tipo: "general" });
  assert.deepEqual(limpiarClic({ pagina: "popping-jacky" }), { pagina: "popping-jacky", seccion: "otra", tipo: "general" });
  assert.equal(limpiarClic({ pagina: "otra-web", seccion: "x" }), null);
  assert.equal(limpiarClic(null), null);
  assert.equal(limpiarClic("texto"), null);
});

test("resumirClics cuenta por sección, por página y los últimos 7 días", () => {
  const ahora = new Date("2026-12-19T12:00:00Z");
  const r = resumirClics([
    { pagina: "inicio", seccion: "flotante", tipo: "general", created_at: "2026-12-18T10:00:00Z" },
    { pagina: "inicio", seccion: "flotante", tipo: "general", created_at: "2026-12-01T10:00:00Z" },
    { pagina: "popping-jacky", seccion: "pedido", tipo: "pedido", created_at: "2026-12-17T10:00:00Z" },
  ], ahora);
  assert.equal(r.total, 3);
  assert.equal(r.ultimos7, 2);
  assert.deepEqual(r.porSeccion[0], { pagina: "inicio", seccion: "flotante", n: 2 });
  assert.deepEqual(r.porPagina, [{ pagina: "inicio", n: 2 }, { pagina: "popping-jacky", n: 1 }]);
  assert.equal(nombreSeccion("como-comprar"), "Cómo comprar");
});
