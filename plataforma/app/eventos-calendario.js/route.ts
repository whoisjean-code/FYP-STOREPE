// eventos-calendario.js de la web estática, con los eventos tomados del panel
// (/admin/eventos). Si Supabase no responde, se usa el archivo original.
import { CABECERAS_JS, eventoCalendario, eventosWeb, leerPlantilla } from "@/lib/webPublica";

export const dynamic = "force-dynamic";

export async function GET() {
  let js = leerPlantilla("eventos-calendario.js");
  const eventos = await eventosWeb();
  if (eventos) {
    const lista = JSON.stringify(eventos.map(eventoCalendario), null, 2).replace(/</g, "\\u003c");
    js += `\n\n/* Eventos publicados desde el panel /admin */\nwindow.FYP_EVENTOS = ${lista};\n`;
  }
  return new Response(js, { headers: CABECERAS_JS });
}
