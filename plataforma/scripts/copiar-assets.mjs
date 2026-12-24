// Copia la web estática de la raíz del repo (../) dentro de public/ para que la
// app la sirva tal cual como web pública, sin duplicar archivos en git.
//   ../assets/**            -> public/assets/**   (/media/** apunta aquí por rewrite)
//   ../*.css, ../*.js       -> public/
//   ../aviso-legal.html y demás páginas legales, favicon.ico, site.webmanifest -> public/
//   ../index.html, ../popping-jacky.html, ../aliados.js, ../eventos-calendario.js -> lib/plantillas.generado.ts
// Las rutas "/", "/popping-jacky.html" y "/aliados.js" leen esas plantillas y les
// agregan los videos y puntos de venta que se editan en el panel /admin.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = join(raiz, "..");
const publico = join(raiz, "public");

if (!existsSync(join(repo, "index.html"))) {
  console.warn("[copiar-assets] No se encontró la web estática en ../; se omite la copia.");
  process.exit(0);
}

// Carpeta antigua (versiones previas copiaban aquí); ahora /media es un rewrite.
rmSync(join(publico, "media"), { recursive: true, force: true });

rmSync(join(publico, "_plantillas"), { recursive: true, force: true });
// eventos-calendario.js ahora lo sirve una ruta con los eventos del panel.
rmSync(join(publico, "eventos-calendario.js"), { force: true });
// tarifas-envio.js también: lo arma una ruta con las tarifas del panel (/admin/envios).
rmSync(join(publico, "tarifas-envio.js"), { force: true });
// anuncio.js lo arma una ruta con el anuncio del panel (/admin/anuncios).
rmSync(join(publico, "anuncio.js"), { force: true });
cpSync(join(repo, "assets"), join(publico, "assets"), { recursive: true });

const VERSIONADOS = ["styles.css", "tailwind.css", "app.js", "callout-deck.js", "cookies.js", "ubigeo-peru.js", "navidad.js"];
const huella = {};
for (const archivo of VERSIONADOS) {
  cpSync(join(repo, archivo), join(publico, archivo));
  huella[archivo] = createHash("sha256").update(readFileSync(join(repo, archivo))).digest("hex").slice(0, 10);
}
for (const archivo of ["favicon.ico", "site.webmanifest"]) cpSync(join(repo, archivo), join(publico, archivo));

// IDs públicos opcionales (variables de entorno en Vercel; al cambiarlas hay que volver a desplegar).
function idPublico(nombre, formato) {
  const valor = (process.env[nombre] ?? "").trim();
  if (valor && !formato.test(valor)) {
    console.warn(`[copiar-assets] ${nombre} no tiene un formato válido; se ignora.`);
    return "";
  }
  return valor;
}
const config = {
  ga: idPublico("GA_MEASUREMENT_ID", /^G-[A-Z0-9]{4,20}$/),
  turnstile: idPublico("TURNSTILE_SITE_KEY", /^[\w-]{10,60}$/),
};

/** Pone la huella ?v= (el navegador guarda CSS y JS un año y solo los pide si cambian) y los IDs. */
function prepararHtml(html) {
  return html
    .replace(/((?:href|src)=")([\w-]+\.(?:css|js))(?:\?v=[^"]*)?"/g, (todo, antes, archivo) =>
      huella[archivo] ? `${antes}${archivo}?v=${huella[archivo]}"` : todo)
    .replace(/window\.FYP_CONFIG = \{[^}]*\};/, `window.FYP_CONFIG = ${JSON.stringify(config)};`);
}
for (const archivo of ["aviso-legal.html", "politica-privacidad.html", "politica-cookies.html", "terminos.html"]) {
  writeFileSync(join(publico, archivo), prepararHtml(readFileSync(join(repo, archivo), "utf8")));
}
// Las plantillas también se incrustan en el código del servidor: así las rutas no
// dependen de pedirse a sí mismas por HTTP (las vistas previas de Vercel están protegidas).
const plantillas = {};
for (const archivo of ["index.html", "popping-jacky.html", "aliados.js", "eventos-calendario.js", "tarifas-envio.js"]) {
  const texto = readFileSync(join(repo, archivo), "utf8");
  plantillas[archivo] = archivo.endsWith(".html") ? prepararHtml(texto) : texto;
}
writeFileSync(
  join(raiz, "lib", "plantillas.generado.ts"),
  "// Archivo generado por scripts/copiar-assets.mjs. No editar.\n" +
    `export const PLANTILLAS: Record<string, string> = ${JSON.stringify(plantillas)};\n`,
);
console.log("[copiar-assets] Listo: web estática copiada a public/ y lib/plantillas.generado.ts");
