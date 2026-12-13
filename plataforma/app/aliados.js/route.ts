// aliados.js de la web estática, con la lista de puntos de venta tomada del panel
// (/admin/puntos-venta). Si Supabase no responde, se usa el archivo original.
import { aliado, CABECERAS_JS, leerPlantilla, puntosDeVenta } from "@/lib/webPublica";

export const dynamic = "force-dynamic";

export async function GET(peticion: Request) {
  let js = await leerPlantilla(peticion, "aliados.js");
  const puntos = await puntosDeVenta();
  if (puntos) {
    const lista = JSON.stringify(puntos.map(aliado), null, 2).replace(/</g, "\\u003c");
    js += `\n\n/* Puntos de venta publicados desde el panel /admin */\nwindow.FYP_ALIADOS = ${lista};\n`;
  }
  return new Response(js, { headers: CABECERAS_JS });
}
