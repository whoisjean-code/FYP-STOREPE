import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ipDeSolicitud, LimitadorIntentos } from "../lib/seguridad/limite.ts";
import { cabecerasSeguridad, PAGINAS_ESTRICTAS, politicaContenido } from "../lib/seguridad/cabeceras.ts";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");

// ---------------------------------------------------------------- límite de intentos
test("límite: bloquea al pasar el máximo y se libera al terminar la ventana", () => {
  let t = 1_000_000;
  const lim = new LimitadorIntentos(() => t);
  const regla = { max: 3, ventanaMs: 60_000 };
  assert.ok(lim.intentar("a", regla).permitido);
  assert.ok(lim.intentar("a", regla).permitido);
  const tercero = lim.intentar("a", regla);
  assert.ok(tercero.permitido);
  assert.equal(tercero.restantes, 0);
  const cuarto = lim.intentar("a", regla);
  assert.equal(cuarto.permitido, false);
  assert.equal(cuarto.reintentarEnSeg, 60);
  assert.equal(lim.estado("a", regla).permitido, false);
  // Otra clave no se ve afectada.
  assert.ok(lim.intentar("b", regla).permitido);
  t += 60_001;
  assert.ok(lim.estado("a", regla).permitido);
  assert.ok(lim.intentar("a", regla).permitido);
});

test("límite: estado() no cuenta intentos y reiniciar() limpia", () => {
  const lim = new LimitadorIntentos(() => 0);
  const regla = { max: 1, ventanaMs: 1000 };
  for (let i = 0; i < 5; i++) assert.ok(lim.estado("x", regla).permitido);
  lim.intentar("x", regla);
  assert.equal(lim.intentar("x", regla).permitido, false);
  lim.reiniciar("x");
  assert.ok(lim.intentar("x", regla).permitido);
});

test("límite: la memoria no crece sin control", () => {
  const lim = new LimitadorIntentos(() => 0);
  for (let i = 0; i < 12_000; i++) lim.intentar(`ip-${i}`, { max: 5, ventanaMs: 60_000 });
  assert.ok(lim.tamano <= 10_000);
});

test("IP: toma la primera de x-forwarded-for", () => {
  assert.equal(ipDeSolicitud(new Headers({ "x-forwarded-for": "200.1.2.3, 10.0.0.1" })), "200.1.2.3");
  assert.equal(ipDeSolicitud(new Headers({ "x-real-ip": "200.9.9.9" })), "200.9.9.9");
  assert.equal(ipDeSolicitud(new Headers()), "desconocida");
});

// ---------------------------------------------------------------- cabeceras
test("cabeceras: producción trae CSP, HSTS, X-Frame-Options, nosniff y Referrer-Policy", () => {
  const h = Object.fromEntries(cabecerasSeguridad({ supabaseUrl: "https://abc.supabase.co" }).map((c) => [c.key, c.value]));
  assert.match(h["Strict-Transport-Security"], /max-age=\d{8}/);
  assert.equal(h["X-Frame-Options"], "SAMEORIGIN");
  assert.equal(h["X-Content-Type-Options"], "nosniff");
  assert.equal(h["Referrer-Policy"], "strict-origin-when-cross-origin");
  const csp = h["Content-Security-Policy"];
  assert.match(csp, /connect-src 'self' https:\/\/abc\.supabase\.co wss:\/\/abc\.supabase\.co/);
  assert.match(csp, /frame-ancestors 'self'/);
  assert.match(csp, /base-uri 'self'/);
  assert.doesNotMatch(csp, /unsafe-eval/);
});

test("cabeceras: en desarrollo no hay HSTS y se permite eval (recarga en caliente)", () => {
  const h = cabecerasSeguridad({ desarrollo: true });
  assert.ok(!h.some((c) => c.key === "Strict-Transport-Security"));
  assert.match(politicaContenido({ desarrollo: true }), /'unsafe-eval'/);
  // Sin URL de Supabase válida la CSP no se rompe.
  const sinUrl = politicaContenido({ supabaseUrl: "no es url" });
  assert.match(sinUrl, /connect-src 'self'[^;]*;/);
  assert.doesNotMatch(sinUrl, /no es url/);
});

test("cabeceras: la CSP deja cargar el traductor de Google del botón de idioma", () => {
  const csp = politicaContenido({});
  assert.match(csp, /script-src [^;]*https:\/\/translate\.googleapis\.com/);
  assert.match(csp, /connect-src [^;]*https:\/\/translate-pa\.googleapis\.com/);
});

// ---------------------------------------------------------------- claves secretas
function archivosTs(dir: string): string[] {
  const lista: string[] = [];
  for (const nombre of readdirSync(dir)) {
    if (nombre === "node_modules" || nombre.startsWith(".")) continue;
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) lista.push(...archivosTs(ruta));
    else if (/\.(ts|tsx)$/.test(nombre) && !nombre.endsWith(".generado.ts")) lista.push(ruta);
  }
  return lista;
}

test("claves: ningún componente del navegador usa variables secretas ni la llave service_role", () => {
  const malos: string[] = [];
  for (const ruta of ["app", "components", "lib"].flatMap((d) => archivosTs(join(raiz, d)))) {
    const texto = readFileSync(ruta, "utf8");
    if (!/^\s*["']use client["']/.test(texto)) continue;
    const corta = ruta.slice(raiz.length + 1);
    for (const m of texto.matchAll(/process\.env\.([A-Z0-9_]+)/g)) {
      if (!m[1].startsWith("NEXT_PUBLIC_")) malos.push(`${corta} usa process.env.${m[1]}`);
    }
    if (/supabase\/admin/.test(texto)) malos.push(`${corta} importa el cliente service_role`);
  }
  assert.deepEqual(malos, []);
});

test("claves: la llave service_role nunca lleva prefijo NEXT_PUBLIC_", () => {
  const malos = ["app", "components", "lib", "scripts"].flatMap((d) => archivosTs(join(raiz, d)))
    .filter((r) => /NEXT_PUBLIC_[A-Z_]*(SERVICE|SECRET|KAPSO)/.test(readFileSync(r, "utf8")));
  assert.deepEqual(malos, []);
});

// ---------------------------------------------------------------- RLS
test("RLS: todas las tablas creadas en las migraciones tienen Row Level Security", () => {
  const dir = join(raiz, "supabase", "migrations");
  const creadas = new Set<string>();
  const conRls = new Set<string>();
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".sql")).sort()) {
    const sql = readFileSync(join(dir, f), "utf8").replace(/--.*$/gm, "");
    for (const m of sql.matchAll(/create table (?:if not exists )?(?:public\.)?(\w+)/gi)) creadas.add(m[1].toLowerCase());
    for (const m of sql.matchAll(/alter table (?:if exists )?(?:only )?(?:public\.)?(\w+)\s+enable row level security/gi)) conRls.add(m[1].toLowerCase());
    // Bloques "foreach t in array array['a','b'] loop ... enable row level security"
    for (const m of sql.matchAll(/foreach\s+\w+\s+in\s+array\s+array\s*\[([^\]]+)\]\s*loop([\s\S]*?)end loop/gi)) {
      if (!/enable row level security/i.test(m[2])) continue;
      for (const t of m[1].matchAll(/'(\w+)'/g)) conRls.add(t[1].toLowerCase());
    }
  }
  assert.ok(creadas.size > 20, "no se encontraron las tablas");
  assert.deepEqual([...creadas].filter((t) => !conRls.has(t)).sort(), []);
});

// ---------------------------------------------------------------- web pública sin scripts en línea
const repo = join(raiz, "..");
const paginas = readdirSync(repo).filter((n) => n.endsWith(".html"));

test("CSP estricta: la web pública no admite scripts en línea, objetos ni marcos ajenos", () => {
  const h = Object.fromEntries(cabecerasSeguridad({ supabaseUrl: "https://abc.supabase.co", estricta: true }).map((c) => [c.key, c.value]));
  const csp = h["Content-Security-Policy"];
  const scripts = /script-src ([^;]*)/.exec(csp)![1];
  assert.doesNotMatch(scripts, /unsafe-inline|unsafe-eval|data:|blob:|\*| https:( |$)/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.equal(h["X-Frame-Options"], "DENY");
  // El panel sí los necesita (Next.js) y abre PDF con blob:
  assert.match(politicaContenido({}), /script-src 'self' 'unsafe-inline'/);
});

test("CSP estricta: cubre todas las páginas de la web y ninguna trae scripts ni eventos en línea", () => {
  assert.deepEqual(paginas.map((p) => (p === "index.html" ? "/" : `/${p}`)).sort(), [...PAGINAS_ESTRICTAS].sort());
  for (const p of paginas) {
    const html = readFileSync(join(repo, p), "utf8").replace(/<!--[\s\S]*?-->/g, "");
    for (const [, atributos] of html.matchAll(/<script\b([^>]*)>/g)) assert.match(atributos, /\bsrc="|type="application\/ld\+json"/, p);
    assert.doesNotMatch(html, /<[a-z][^>]*\son[a-z]+\s*=|javascript:/i, p);
  }
  for (const js of readdirSync(repo).filter((n) => n.endsWith(".js"))) {
    assert.doesNotMatch(readFileSync(join(repo, js), "utf8"), /<[a-z][^>\n]*\son[a-z]+\s*=\s*\\?["']|javascript:/i, js);
  }
});
