/* Dónde va cada cosa. El video y el panel tienen su propio espacio y nunca se pisan:
   en el celular el panel va arriba, la toma en el centro y el subtítulo debajo; en horizontal, la toma va a la derecha y el panel a la izquierda.
   objeto es la parte de la toma donde van el globo, la lata, el mapa y la caja: en horizontal deja libre el subtítulo.
   Todo en píxeles del recuadro. arriba es el alto que ocupan los botones; ancha, desde qué proporción va de lado a lado; hoja va de y a fin; sub es dónde empieza el subtítulo en el celular */
export function marco(W, H, arriba = 0, ancha = 1) {
  const P = W < H * ancha;
  if (P) {
    const w = Math.round(Math.min(W * .9, H * .78)), x = Math.round((W - w) / 2), h = Math.round(Math.min(w * .68, H * .42)), aire = H * .016, letra = Math.min(24, Math.max(13, W * .039));
    // al medio de la pantalla, o un poco más abajo si el panel necesita ese sitio
    const y = Math.round(Math.min(Math.max((H - h) / 2, arriba + w * .54 + aire), H * .95 - letra * 4.1 - h - aire * 2)), toma = { x, y, w, h };
    return { P, toma, objeto: toma, radio: Math.round(w * .05), hoja: { x, w, y: arriba, fin: y - aire }, sub: y + h + aire * 1.8 };
  }
  const x = Math.round(W * .41); return { P, toma: { x, y: 0, w: W - x, h: H }, objeto: { x, y: 0, w: W - x, h: H * .88 }, radio: 0, hoja: { x: W * .04, w: W * .345, y: H * .07, fin: H * .8 } };
}
