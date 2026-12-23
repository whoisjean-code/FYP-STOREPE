"use client";
// Prepara la imagen de un QR: lo busca dentro de la captura, lo recorta y comprueba que se lea.

function cargarImagen(archivo: Blob): Promise<HTMLImageElement> {
  return new Promise((ok, mal) => {
    const url = URL.createObjectURL(archivo);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); ok(img); };
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error("No se pudo abrir la imagen. Usa una captura en PNG o JPG.")); };
    img.src = url;
  });
}

/** Dibuja un trozo de la imagen sobre blanco, con el lado mayor limitado a `max` */
function lienzo(img: HTMLImageElement, x: number, y: number, w: number, h: number, max: number) {
  const e = Math.min(1, max / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * e));
  c.height = Math.max(1, Math.round(h * e));
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(img, x, y, w, h, 0, 0, c.width, c.height);
  return { c, g, e };
}

export type QrListo = { imagen: Blob; leido: boolean };

export async function prepararQr(archivo: Blob): Promise<QrListo> {
  const [img, { default: jsQR }] = await Promise.all([cargarImagen(archivo), import("jsqr")]);
  const W = img.naturalWidth, H = img.naturalHeight;
  let zona = { x: 0, y: 0, w: W, h: H }, leido = false;
  // Según el tamaño de la foto, el QR se encuentra mejor a una escala que a otra
  for (const max of [1200, 700, 1800]) {
    const { c, g, e } = lienzo(img, 0, 0, W, H, max);
    const r = jsQR(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
    if (!r?.data) continue;
    const p = [r.location.topLeftCorner, r.location.topRightCorner, r.location.bottomLeftCorner, r.location.bottomRightCorner];
    const xs = p.map((q) => q.x / e), ys = p.map((q) => q.y / e);
    const lado = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const margen = lado * 0.07;
    const x = Math.max(0, Math.min(...xs) - margen), y = Math.max(0, Math.min(...ys) - margen);
    zona = { x, y, w: Math.min(W - x, lado + margen * 2), h: Math.min(H - y, lado + margen * 2) };
    leido = true;
    break;
  }
  const { c } = lienzo(img, zona.x, zona.y, zona.w, zona.h, 1000);
  const imagen = await new Promise<Blob | null>((ok) => c.toBlob(ok, "image/png"));
  if (!imagen) throw new Error("No se pudo preparar la imagen del QR.");
  return { imagen, leido };
}
