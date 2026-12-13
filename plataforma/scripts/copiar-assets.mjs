// Copia las fotos y videos de la web estática (../assets) a public/media
// para usarlos como contenido inicial sin duplicarlos en git.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const origen = join(raiz, "..", "assets");
const destino = join(raiz, "public", "media");

if (!existsSync(origen)) {
  console.warn("[copiar-assets] No se encontró ../assets; se omite la copia.");
  process.exit(0);
}
mkdirSync(destino, { recursive: true });
for (const carpeta of ["img", "redes", "eventos", "intro-pj"]) {
  const src = join(origen, carpeta);
  if (!existsSync(src)) continue;
  cpSync(src, join(destino, carpeta), {
    recursive: true,
    filter: (ruta) => !ruta.includes("banderas"),
  });
}
console.log("[copiar-assets] Listo: public/media");
