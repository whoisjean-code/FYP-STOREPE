"use client";
// Perlas que revientan desde el centro al ganar, con los colores de la ruleta.
import { useEffect, useRef } from "react";

export function Perlas({ colores }: { colores: string[] }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = lienzo.current, g = c?.getContext("2d");
    if (!c || !g || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const escala = Math.min(2, devicePixelRatio), w = innerWidth, h = innerHeight;
    c.width = w * escala; c.height = h * escala;
    g.scale(escala, escala);
    // Cada perla se dibuja una vez y luego solo se copia
    const sellos = colores.map((color) => {
      const s = document.createElement("canvas");
      s.width = s.height = 64;
      const x = s.getContext("2d")!, d = x.createRadialGradient(22, 19, 2, 32, 32, 32);
      d.addColorStop(0, "#fff"); d.addColorStop(0.25, color); d.addColorStop(1, color);
      x.fillStyle = d; x.beginPath(); x.arc(32, 32, 31, 0, 7); x.fill();
      return s;
    });
    const fuerza = Math.min(w, h) * 1.5;
    const perlas = Array.from({ length: 110 }, (_, i) => {
      const a = Math.random() * Math.PI * 2, v = fuerza * (0.25 + Math.random());
      return { x: w / 2, y: h * 0.4, vx: Math.cos(a) * v, vy: Math.sin(a) * v - fuerza * 0.55, r: 5 + Math.random() * 13, s: sellos[i % sellos.length] };
    });
    let antes = performance.now(), cuadro = 0;
    const pintar = (t: number) => {
      const dt = Math.min(0.04, Math.max(0, t - antes) / 1000);
      antes = t;
      g.clearRect(0, 0, w, h);
      let vivas = 0;
      for (const p of perlas) {
        p.vy += h * 1.5 * dt; p.vx *= 1 - 0.7 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        // Rebotan una vez contra el piso, como perlas de verdad
        if (p.y > h - p.r && p.vy > h * 0.35) { p.y = h - p.r; p.vy *= -0.42; }
        if (p.y - p.r < h) { vivas++; g.drawImage(p.s, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
      }
      if (vivas) cuadro = requestAnimationFrame(pintar);
    };
    cuadro = requestAnimationFrame(pintar);
    return () => cancelAnimationFrame(cuadro);
    // Solo al aparecer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <canvas ref={lienzo} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
