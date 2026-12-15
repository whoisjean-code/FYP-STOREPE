// Copia la web estática de la raíz del repo (../) dentro de public/ para que la
// app la sirva tal cual como web pública, sin duplicar archivos en git.
//   ../assets/**            -> public/assets/**   (/media/** apunta aquí por rewrite)
//   ../*.css, ../*.js       -> public/
//   ../index.html, ../popping-jacky.html, ../aliados.js, ../eventos-calendario.js -> lib/plantillas.generado.ts
// Las rutas "/", "/popping-jacky.html" y "/aliados.js" leen esas plantillas y les
// agregan los videos y puntos de venta que se editan en el panel /admin.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

for (const archivo of ["styles.css", "tailwind.css", "app.js", "ubigeo-peru.js"]) {
  if (existsSync(join(repo, archivo))) cpSync(join(repo, archivo), join(publico, archivo));
}
// Las plantillas también se incrustan en el código del servidor: así las rutas no
// dependen de pedirse a sí mismas por HTTP (las vistas previas de Vercel están protegidas).
const plantillas = {};
for (const archivo of ["index.html", "popping-jacky.html", "aliados.js", "eventos-calendario.js", "tarifas-envio.js"]) {
  plantillas[archivo] = readFileSync(join(repo, archivo), "utf8");
}
writeFileSync(
  join(raiz, "lib", "plantillas.generado.ts"),
  "// Archivo generado por scripts/copiar-assets.mjs. No editar.\n" +
    `export const PLANTILLAS: Record<string, string> = ${JSON.stringify(plantillas)};\n`,
);
console.log("[copiar-assets] Listo: web estática copiada a public/ y lib/plantillas.generado.ts");
