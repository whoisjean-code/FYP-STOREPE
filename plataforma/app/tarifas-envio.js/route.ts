// tarifas-envio.js de la web estática, con las tarifas tomadas del panel
// (/admin/envios). Si Supabase no responde, se usa el archivo original.
import { CABECERAS_JS, leerPlantilla, tarifasEnvio } from "@/lib/webPublica";
import { tarifaWeb } from "@/lib/envios";

export const dynamic = "force-dynamic";

export async function GET() {
  let js = leerPlantilla("tarifas-envio.js");
  const tarifas = await tarifasEnvio();
  if (tarifas) {
    const lista = JSON.stringify(tarifas.map(tarifaWeb), null, 2).replace(/</g, "\\u003c");
    js += `\n\n/* Tarifas publicadas desde el panel /admin/envios */\nwindow.FYP_TARIFAS_ENVIO = ${lista};\n`;
  }
  return new Response(js, { headers: CABECERAS_JS });
}
