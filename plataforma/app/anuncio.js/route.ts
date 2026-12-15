// anuncio.js: el anuncio emergente que se edita en /admin/anuncios.
// app.js lo muestra una vez cuando el visitante baja por la web.
// Si Supabase no responde, no sale ningún anuncio.
import { CABECERAS_JS, anuncioPublico, anuncioWeb } from "@/lib/webPublica";

export const dynamic = "force-dynamic";

export async function GET() {
  const a = await anuncioWeb();
  const datos = a ? JSON.stringify(anuncioPublico(a)).replace(/</g, "\\u003c") : "null";
  return new Response(`/* Anuncio emergente publicado desde el panel /admin */\nwindow.FYP_ANUNCIO = ${datos};\n`, { headers: CABECERAS_JS });
}
