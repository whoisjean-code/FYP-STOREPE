// Página de POPPING JACKY de la web estática, con la galería de videos tomada del
// panel (/admin/videos, ubicación "Galería de sabores").
import { CABECERAS_HTML, leerPlantilla, reelPoppingJacky, videosDe } from "@/lib/webPublica";

export const dynamic = "force-dynamic";

const PISTA = /(<div class="pjr-track" id="pjrTrack">)([\s\S]*?)(\n\s*<\/div>\s*\n\s*<p class="pjr-tip">)/;

export async function GET(peticion: Request) {
  let html = await leerPlantilla(peticion, "popping-jacky.html");
  const videos = await videosDe("GALERIA_SABORES");
  if (videos && videos.length > 0) {
    html = html.replace(PISTA, (_t, abre: string, _dentro: string, cierra: string) =>
      `${abre}\n        ${videos.map(reelPoppingJacky).join("\n        ")}${cierra}`);
  }
  return new Response(html, { headers: CABECERAS_HTML });
}
