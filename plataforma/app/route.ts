// Portada pública: la web estática de FYP Store (index.html) con los videos de la
// sección Eventos tomados del panel (/admin/videos, ubicación "Ferias y eventos").
import { CABECERAS_HTML, figuraEvento, leerPlantilla, videosDe } from "@/lib/webPublica";

export const dynamic = "force-dynamic";

const GRILLA = /(<div class="ev-grid mt-12">)([\s\S]*?)(\n\s*<\/div>\s*\n\s*<!-- Calendario)/;
const FIGURA_FOTO = /<figure class="ev-item reveal">[\s\S]*?<\/figure>/g;

export async function GET(peticion: Request) {
  let html = await leerPlantilla(peticion, "index.html");
  const videos = await videosDe("FERIAS_EVENTOS");
  if (videos) {
    html = html.replace(GRILLA, (_t, abre: string, dentro: string, cierra: string) => {
      const fotos = dentro.match(FIGURA_FOTO) ?? [];
      // Intercala: video, foto, video, foto... y al final lo que sobre.
      const piezas: string[] = [];
      const n = Math.max(videos.length, fotos.length);
      for (let i = 0; i < n; i++) {
        if (videos[i]) piezas.push(figuraEvento(videos[i]));
        if (fotos[i]) piezas.push(fotos[i]);
      }
      return `${abre}\n      ${piezas.join("\n      ")}${cierra}`;
    });
  }
  return new Response(html, { headers: CABECERAS_HTML });
}
