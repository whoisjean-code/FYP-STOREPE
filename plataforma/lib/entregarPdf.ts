import type { SupabaseClient } from "@supabase/supabase-js";

/** iPhone y iPad (el iPad se presenta como Mac, pero con pantalla táctil) */
export const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

export const BUCKET_ENLACES = "documentos";
export const CARPETA_ENLACES = "enlaces-pdf";
export const DIAS_ENLACE = 7;

/**
 * Pestaña donde se verá el PDF en iPhone. Hay que llamarla apenas se toca el botón, antes de cualquier
 * espera: después el iPhone la bloquea. Devuelve null en los equipos que descargan el archivo.
 */
export function abrirPestanaPdf(): Window | null {
  if (!esIOS()) return null;
  const v = window.open("", "_blank");
  if (v) {
    v.opener = null;
    v.document.title = "Preparando PDF";
    v.document.body.style.cssText = "margin:0;min-height:100vh;display:grid;place-items:center;font:600 18px system-ui;color:#1a1a1a";
    v.document.body.textContent = "Preparando el PDF…";
  }
  return v;
}

/** Sube el PDF al bucket privado y devuelve un enlace firmado que vence a los 7 días. */
export async function crearEnlacePdf(sb: SupabaseClient, bytes: Uint8Array, nombre: string): Promise<string> {
  const bucket = sb.storage.from(BUCKET_ENLACES);
  // El almacenamiento no acepta tildes ni eñes en la ruta
  const limpio = nombre.normalize("NFD").replace(/[^\w\-.]+/g, "");
  const path = `${CARPETA_ENLACES}/${crypto.randomUUID()}/${limpio}`;
  const { error } = await bucket.upload(path, new Blob([bytes as BlobPart], { type: "application/pdf" }), { contentType: "application/pdf" });
  if (error) throw error;
  const { data, error: e } = await bucket.createSignedUrl(path, DIAS_ENLACE * 86_400);
  if (e || !data) throw e ?? new Error("No se pudo crear el enlace");
  return data.signedUrl;
}

/**
 * Entrega un PDF armado en el navegador.
 * Con `pestana` (iPhone) lo abre en ella con un enlace real, que se puede copiar y compartir. Una dirección
 * "blob:" solo existe en la pestaña que la creó y en cualquier otro lado da error 404.
 * Si no se puede crear el enlace (rol sin permiso, sin señal), abre el menú de compartir con el archivo.
 * En los demás equipos se descarga.
 */
export async function entregarPdf(bytes: Uint8Array, nombre: string, pestana: Window | null = null, enlace?: () => Promise<string>): Promise<void> {
  if (pestana && enlace) {
    try {
      const url = await enlace();
      if (!pestana.closed) { pestana.location.replace(url); return; }
    } catch { /* sigue con el archivo */ }
  }
  pestana?.close();
  const archivo = new File([bytes as BlobPart], nombre, { type: "application/pdf" });
  if (esIOS() && navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo] });
      return;
    } catch (e) {
      if ((e as Error).name === "AbortError") return; // cerró el menú
      // Si el iPhone ya no acepta el toque (tardó en armarse), sigue con la descarga.
    }
  }
  const url = URL.createObjectURL(archivo);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10 * 60_000);
}
