// Revisa, después de `next build`, que ninguna clave secreta haya llegado al
// código que se manda al navegador (.next/static). Corre solo con `npm run build`
// (postbuild) y hace fallar el build si encuentra algo.
//
// También revisa que las variables NEXT_PUBLIC_* (que SÍ van al navegador) no
// contengan por error una clave secreta (sb_secret_... o un JWT service_role).
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const estatico = join(raiz, ".next", "static");
const problemas = [];

// 1) NEXT_PUBLIC_* no debe ser una clave secreta.
function rolDeJwt(valor) {
  const partes = valor.split(".");
  if (partes.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(partes[1], "base64url").toString("utf8")).role ?? null;
  } catch {
    return null;
  }
}
for (const [nombre, valor] of Object.entries(process.env)) {
  if (!nombre.startsWith("NEXT_PUBLIC_") || !valor) continue;
  if (valor.startsWith("sb_secret_")) problemas.push(`${nombre} contiene una clave sb_secret_ (secreta). Usa la publishable/anon key.`);
  if (rolDeJwt(valor) === "service_role") problemas.push(`${nombre} contiene una clave service_role (secreta). Usa la anon key.`);
}

// 2) Valores de variables secretas del servidor no deben aparecer en el JS del navegador.
const SECRETAS = ["SUPABASE_SERVICE_ROLE_KEY", "KAPSO_API_KEY", "KAPSO_WEBHOOK_SECRET", "KAPSO_BOT_TOKEN"];
const valores = SECRETAS.map((n) => [n, process.env[n]]).filter(([, v]) => v && v.length >= 12);
// Patrones que nunca deben estar en el navegador, aunque las variables no estén cargadas en este build.
const PATRONES = [
  [/sb_secret_[A-Za-z0-9_-]{10,}/, "una clave sb_secret_"],
  ...SECRETAS.map((n) => [new RegExp(`process\\.env\\.${n}\\b`), `una referencia a ${n}`]),
];

function archivos(dir) {
  const lista = [];
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) lista.push(...archivos(ruta));
    else if (/\.(js|mjs|css|html|json|map|txt)$/.test(nombre)) lista.push(ruta);
  }
  return lista;
}

if (!existsSync(estatico)) {
  console.warn("[verificar-secretos] No existe .next/static (¿corriste next build?). Se omite la revisión del bundle.");
} else {
  for (const ruta of archivos(estatico)) {
    const texto = readFileSync(ruta, "utf8");
    const corta = ruta.slice(raiz.length + 1);
    for (const [nombre, valor] of valores) if (texto.includes(valor)) problemas.push(`${corta} contiene el valor de ${nombre}.`);
    for (const [re, desc] of PATRONES) if (re.test(texto)) problemas.push(`${corta} contiene ${desc}.`);
  }
}

if (problemas.length) {
  console.error("\n[verificar-secretos] ✗ Posible filtración de claves al navegador:");
  for (const p of problemas) console.error("  - " + p);
  console.error("Revisa el código (solo variables NEXT_PUBLIC_ pueden usarse en componentes del navegador).\n");
  process.exit(1);
}
console.log("[verificar-secretos] ✓ Ninguna clave secreta en el código del navegador.");
