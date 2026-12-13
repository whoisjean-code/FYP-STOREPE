// Copia la web estática de la raíz del repo (../) dentro de public/ para que la
// app la sirva tal cual como web pública, sin duplicar archivos en git.
//   ../assets/**            -> public/assets/**   (/media/** apunta aquí por rewrite)
//   ../*.css, ../*.js       -> public/
//   ../index.html, ../popping-jacky.html, ../aliados.js -> public/_plantillas/
// Las rutas "/", "/popping-jacky.html" y "/aliados.js" leen esas plantillas y les
// agregan los videos y puntos de venta que se editan en el panel /admin.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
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

mkdirSync(join(publico, "_plantillas"), { recursive: true });
cpSync(join(repo, "assets"), join(publico, "assets"), { recursive: true });

for (const archivo of ["styles.css", "tailwind.css", "app.js", "eventos-calendario.js", "ubigeo-peru.js"]) {
  if (existsSync(join(repo, archivo))) cpSync(join(repo, archivo), join(publico, archivo));
}
for (const archivo of ["index.html", "popping-jacky.html", "aliados.js"]) {
  if (existsSync(join(repo, archivo))) cpSync(join(repo, archivo), join(publico, "_plantillas", archivo));
}
console.log("[copiar-assets] Listo: web estática copiada a public/");
