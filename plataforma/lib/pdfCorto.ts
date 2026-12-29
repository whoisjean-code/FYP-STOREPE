import type { SupabaseClient } from "@supabase/supabase-js";

// Enlaces cortos de los PDF del panel: https://www.fypcorp.com/pdf/<código>
// El archivo vive en el bucket privado, en enlaces-pdf/<código>/<nombre>.pdf. Quien tenga el código puede verlo
// hasta que venza, así que el código sale de un generador seguro (32^10 combinaciones).
export const BUCKET_ENLACES = "documentos";
export const CARPETA_ENLACES = "enlaces-pdf";
export const DIAS_ENLACE = 7;

// Sin 0, o, 1 ni l, que se confunden al copiarlos a mano
const LETRAS = "abcdefghijkmnpqrstuvwxyz23456789";
const LARGO = 10;
const FORMATO = new RegExp(`^[${LETRAS}]{${LARGO}}$`);

export function nuevoCodigo(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(LARGO)), (n) => LETRAS[n % LETRAS.length]).join("");
}

/** Busca el PDF de un código (servidor, con service_role). null si no existe o ya venció. */
export async function buscarPdf(sb: SupabaseClient, codigo: string, ahora = Date.now()): Promise<{ nombre: string; archivo: Blob } | null> {
  if (!FORMATO.test(codigo)) return null;
  const bucket = sb.storage.from(BUCKET_ENLACES);
  const carpeta = `${CARPETA_ENLACES}/${codigo}`;
  const { data, error } = await bucket.list(carpeta, { limit: 1 });
  if (error) throw error;
  const f = data?.[0];
  if (!f?.created_at || ahora - Date.parse(f.created_at) > DIAS_ENLACE * 86_400_000) return null;
  const { data: archivo, error: e } = await bucket.download(`${carpeta}/${f.name}`);
  if (e || !archivo) throw e ?? new Error("No se pudo leer el PDF");
  return { nombre: f.name, archivo };
}
