// Portada pública: la web estática de FYP Store (index.html) con los videos de la
// sección Eventos tomados del panel (/admin/videos, ubicación "Ferias y eventos"),
// seguidos de los videos de la galería Popping Jacky (pedido de FARID 2026-12-15).
import { CABECERAS_HTML, figuraEvento, leerPlantilla, videosDe } from "@/lib/webPublica";

export const dynamic = "force-dynamic";

const GRILLA = /(<div class="ev-grid[^"]*">)([\s\S]*?)(\n\s*<\/div>\s*\n\s*<!-- Calendario)/;
const FIGURA_FOTO = /<figure class="ev-item reveal">[\s\S]*?<\/figure>/g;
const FIGURA_PJ = /<figure class="ev-item ev-video ev-pj reveal">[\s\S]*?<\/figure>/g;

export async function GET() {
  let html = leerPlantilla("index.html");
  const [eventos, galeria] = await Promise.all([videosDe("FERIAS_EVENTOS"), videosDe("GALERIA_SABORES")]);
  if (eventos) {
    html = html.replace(GRILLA, (_t, abre: string, dentro: string, cierra: string) => {
      const fotos = dentro.match(FIGURA_FOTO) ?? [];
      // Intercala: video, foto, video, foto... y al final lo que sobre.
      const piezas: string[] = [];
      const n = Math.max(eventos.length, fotos.length);
      for (let i = 0; i < n; i++) {
        if (eventos[i]) piezas.push(figuraEvento(eventos[i]));
        if (fotos[i]) piezas.push(fotos[i]);
      }
      // Luego los videos de Popping Jacky (si Supabase no respondió, quedan los de la plantilla).
      if (galeria) piezas.push(...galeria.map(figuraEvento));
      else piezas.push(...(dentro.match(FIGURA_PJ) ?? []));
      return `${abre}\n      ${piezas.join("\n      ")}${cierra}`;
    });
  }
  return new Response(html, { headers: CABECERAS_HTML });
}
