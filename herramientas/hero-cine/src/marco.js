/* Dónde va cada cosa. El video y el panel tienen su propio espacio y nunca se pisan:
   en el celular la toma ocupa la franja de arriba y el panel va debajo; en horizontal, la toma va a la derecha y el panel a la izquierda.
   objeto es la parte de la toma donde van el globo, la lata, el mapa y la caja: en horizontal deja libre el subtítulo.
   Todo en píxeles del recuadro. hoja.fin es el límite de abajo del panel (después van los subtítulos) */
export function marco(W, H) {
  const P = W < H;
  if (P) {
    const alto = Math.round(Math.min(H * .46, W * .82)), w = Math.min(W * .9, H * .78), sub = Math.min(24, Math.max(13, W * .039));
    const toma = { x: 0, y: 0, w: W, h: alto }; return { P, toma, objeto: toma, hoja: { x: (W - w) / 2, w, y: alto + H * .018, fin: H * .94 - sub * 5 } };
  }
  const x = Math.round(W * .41); return { P, toma: { x, y: 0, w: W - x, h: H }, objeto: { x, y: 0, w: W - x, h: H * .88 }, hoja: { x: W * .04, w: W * .345, y: H * .07, fin: H * .8 } };
}
