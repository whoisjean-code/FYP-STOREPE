"use client";
// Pinta una pieza 3D neutra con los colores de una temática, conservando brillos y sombras.
// En la pieza, lo verde puro (perlas, centro, franjas) y lo azul puro (canal) se cambian; el oro y los blancos no se tocan.
import { useEffect, useRef } from "react";

const PERLAS = 36;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

export function PiezaTenida({ src, verdes, azul, className }: { src: string; verdes: string[]; azul: string; className: string }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const colores = verdes.join();
  useEffect(() => {
    let vigente = true;
    const foto = new Image();
    foto.onload = () => {
      const c = lienzo.current, g = c?.getContext("2d", { willReadFrequently: true });
      if (!vigente || !c || !g) return;
      const w = (c.width = foto.naturalWidth), h = (c.height = foto.naturalHeight);
      g.drawImage(foto, 0, 0);
      const datos = g.getImageData(0, 0, w, h), d = datos.data;
      const vs = colores.split(",").map(rgb), a = rgb(azul);
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
        if (!d[i + 3]) continue;
        const r = d[i], v = d[i + 1], z = d[i + 2];
        // Lo que sobra de verde o azul es color de la pieza; el resto es reflejo y se queda
        const nv = v - Math.max(r, z), na = z - Math.max(r, v);
        if (nv > 0) {
          const k = vs.length === 1 ? 0 : (Math.round((Math.atan2(x - w / 2, h / 2 - y) / (2 * Math.PI)) * PERLAS) + PERLAS) % PERLAS % vs.length;
          d[i] = r + nv * vs[k][0]; d[i + 1] = v - nv + nv * vs[k][1]; d[i + 2] = z + nv * vs[k][2];
        } else if (na > 0) {
          d[i] = r + na * a[0]; d[i + 1] = v + na * a[1]; d[i + 2] = z - na + na * a[2];
        }
      }
      g.putImageData(datos, 0, 0);
    };
    foto.src = src;
    return () => { vigente = false; };
  }, [src, colores, azul]);
  return <canvas ref={lienzo} className={className} aria-hidden />;
}
