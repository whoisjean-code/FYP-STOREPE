/** iPhone y iPad (el iPad se presenta como Mac, pero con pantalla táctil) */
export const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/**
 * Entrega un PDF armado en el navegador.
 * En iPhone abre el menú de compartir con el archivo (Guardar en Archivos, WhatsApp, Imprimir): la descarga
 * normal lo muestra en una dirección "blob:" que solo existe en esa pestaña y que, al copiarla o
 * compartirla, no abre en ningún otro lado. En los demás equipos se descarga.
 */
export async function entregarPdf(bytes: Uint8Array, nombre: string): Promise<void> {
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
