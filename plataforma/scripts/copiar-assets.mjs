// Copia la web estática de la raíz del repo (../) dentro de public/ para que la
// app la sirva tal cual como web pública, sin duplicar archivos en git.
//   ../assets/**            -> public/assets/**   (/media/** apunta aquí por rewrite)
//   ../video-assets/**      -> public/video-assets/** (videos y fotos reales del video del inicio)
//   ../*.css, ../*.js       -> public/
//   ../aviso-legal.html y demás páginas legales, favicon.ico, site.webmanifest -> public/
//   ../index.html, ../popping-jacky.html, ../aliados.js, ../eventos-calendario.js -> lib/plantillas.generado.ts
// Las rutas "/", "/popping-jacky.html" y "/aliados.js" leen esas plantillas y les
// agregan los videos y puntos de venta que se editan en el panel /admin.
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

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

const huellaDe = (contenido) => createHash("sha256").update(contenido).digest("hex").slice(0, 10);

// Huella ?v= de cada imagen, video, audio y fuente que se nombra en el HTML, CSS o JS: con ella el navegador
// los guarda un año (next.config.ts) y los vuelve a pedir solo si el archivo cambia.
// Quedan fuera los videos de redes: sus recortes -vista.mp4 y los del panel se piden sin huella.
const huellas = new Map();
function conHuella(ruta) {
  if (ruta.startsWith("assets/redes/")) return ruta;
  if (!huellas.has(ruta)) {
    const archivo = join(repo, ruta);
    huellas.set(ruta, existsSync(archivo) ? huellaDe(readFileSync(archivo)) : "");
  }
  return huellas.get(ruta) ? `${ruta}?v=${huellas.get(ruta)}` : ruta;
}
const RECURSO = /(["'(]|, |srcset=")(assets\/[\w./-]+\.(?:webp|png|jpe?g|svg|mp4|mp3|woff2))(?=["') ])/g;
const versionarRecursos = (texto) => texto.replace(RECURSO, (_, antes, ruta) => antes + conHuella(ruta));

/** Quita comentarios y espacios del CSS sin tocar las reglas (conserva los respaldos para navegadores antiguos). */
function compactarCss(css) {
  const raiz = postcss.parse(css);
  raiz.walkComments((c) => { c.remove(); });
  raiz.walk((n) => {
    n.raws.before = "";
    if (n.type === "decl") n.raws.between = ":";
    else { n.raws.between = ""; n.raws.after = ""; n.raws.semicolon = false; }
  });
  raiz.raws.after = "";
  return raiz.toString();
}

// Los tres videos 3D y sus voces comparten una versión: cambia sola si cambia algo de assets/cine
// o la lista de videos y fotos reales de video-assets/ (los que se suben desde Canva)
const reales = existsSync(join(repo, "video-assets")) ? readdirSync(join(repo, "video-assets")).filter((a) => /\.(mp4|webm|png|jpe?g|webp)$/i.test(a)).sort() : [];
rmSync(join(publico, "video-assets"), { recursive: true, force: true });
for (const a of reales) cpSync(join(repo, "video-assets", a), join(publico, "video-assets", a));
// Así el video del inicio sabe cuáles existen y no pide los que faltan
writeFileSync(join(publico, "assets/cine/contenido.js"), readFileSync(join(repo, "assets/cine/contenido.js"), "utf8") +
  `window.FYP_VIDEO.disponibles = ${JSON.stringify(reales.map((a) => `/video-assets/${a}`))};\n`);
const versionCine = huellaDe(readdirSync(join(repo, "assets/cine")).sort().map((a) => huellaDe(readFileSync(join(repo, "assets/cine", a)))).join() + reales.join());

const VERSIONADOS = ["styles.css", "tailwind.css", "arranque.js", "config.js", "app.js", "popping-jacky.js", "callout-deck.js", "cookies.js", "ubigeo-peru.js", "ano-nuevo.js"];
const huella = {};
for (const archivo of VERSIONADOS) {
  let texto = versionarRecursos(readFileSync(join(repo, archivo), "utf8"));
  if (archivo.endsWith(".css")) texto = compactarCss(texto);
  if (archivo === "config.js") texto = `window.FYP_CONFIG = ${JSON.stringify(config)};\n`;
  if (archivo === "app.js") texto = texto.replace(/const CINE_V = '[^']*'/, `const CINE_V = '${versionCine}'`);
  writeFileSync(join(publico, archivo), texto);
  huella[archivo] = huellaDe(texto);
}

/** Pone la huella ?v= en los CSS, JS y recursos del HTML. */
function prepararHtml(html) {
  return versionarRecursos(html)
    .replace(/((?:href|src)=")([\w-]+\.(?:css|js))(?:\?v=[^"]*)?"/g, (todo, antes, archivo) =>
      huella[archivo] ? `${antes}${archivo}?v=${huella[archivo]}"` : todo);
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
