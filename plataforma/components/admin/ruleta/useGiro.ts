"use client";
// Movimiento de la ruleta: mueve el disco y la flecha cuadro a cuadro, sin volver a dibujar React.
import { useCallback, useEffect, useRef } from "react";
import { casillaEn, frenado, gradosFinales, vueltasPorImpulso } from "@/lib/ruleta";

const SEGUNDOS = 6, TOMA = 0.45;
/** Casillas recorridas desde el ángulo 0; su diferencia es cuántas pasaron por la flecha */
const recorridas = (grados: number, total: number) => Math.floor((-grados + 180 / total) / (360 / total));

export function useGiro(total: number, onPaso: (casilla: number) => void) {
  const disco = useRef<HTMLDivElement>(null), flecha = useRef<HTMLDivElement>(null);
  const angulo = useRef(0), cuadro = useRef(0), golpe = useRef(0), regreso = useRef(0);
  const paso = useRef(onPaso);
  paso.current = onPaso;
  useEffect(() => () => { cancelAnimationFrame(cuadro.current); cancelAnimationFrame(regreso.current); }, []);

  const poner = useCallback((a: number) => {
    const n = Math.max(1, total), cambio = recorridas(a, n) - recorridas(angulo.current, n);
    angulo.current = a;
    if (disco.current) disco.current.style.transform = `rotate(${a}deg)`;
    if (cambio) { golpe.current = cambio < 0 ? -24 : 24; paso.current(casillaEn(a, n)); }
  }, [total]);

  /** La flecha se dobla con cada casilla y vuelve sola */
  const doblar = useCallback(() => {
    golpe.current *= 0.84;
    if (Math.abs(golpe.current) < 0.2) golpe.current = 0;
    if (flecha.current) flecha.current.style.transform = `translateX(-50%) rotate(${golpe.current}deg)`;
  }, []);

  /** Gira hasta `indice`. `alAvanzar` recibe cuántas casillas faltan por pasar. */
  const girar = useCallback((indice: number, impulso: number, alAvanzar: (faltan: number) => void, alTerminar: () => void) => {
    cancelAnimationFrame(cuadro.current);
    cancelAnimationFrame(regreso.current);
    const suave = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dura = suave ? 1.2 : SEGUNDOS;
    const vueltas = suave ? 1 : vueltasPorImpulso(impulso, dura);
    const quieta = angulo.current, hasta = gradosFinales(quieta, indice, total, vueltas, Math.random() * 2 - 1);
    // Con el botón toma impulso hacia atrás, como una mano; arrastrando, el impulso ya lo dio la persona
    const toma = suave || impulso ? 0 : TOMA, desde = quieta - (toma ? 16 : 0);
    const meta = recorridas(hasta, total);
    let inicio = 0, ultima = -1;
    const mover = (t: number) => {
      inicio ||= t;
      const s = (t - inicio) / 1000;
      if (s < toma) {
        poner(quieta + (desde - quieta) * Math.sin((s / toma) * (Math.PI / 2)));
        cuadro.current = requestAnimationFrame(mover);
        return;
      }
      const p = Math.min(1, (s - toma) / dura);
      poner(desde + (hasta - desde) * frenado(p));
      const faltan = Math.abs(meta - recorridas(angulo.current, total));
      if (faltan !== ultima) { ultima = faltan; alAvanzar(faltan); }
      if (!suave) doblar();
      if (p < 1) { cuadro.current = requestAnimationFrame(mover); return; }
      // Mismo ángulo sin las vueltas acumuladas
      angulo.current = hasta % 360;
      if (disco.current) disco.current.style.transform = `rotate(${angulo.current}deg)`;
      asentar();
      alTerminar();
    };
    const asentar = () => { doblar(); if (golpe.current) regreso.current = requestAnimationFrame(asentar); };
    cuadro.current = requestAnimationFrame(mover);
  }, [total, poner, doblar]);

  /** Arrastre con el dedo o el mouse: el disco lo sigue. `soltar` devuelve la velocidad en grados por segundo. */
  const arrastre = useRef<{ antes: number; huella: { t: number; a: number }[] } | null>(null);
  const anguloDe = (e: React.PointerEvent) => {
    const r = disco.current!.parentElement!.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  const tomar = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    arrastre.current = { antes: anguloDe(e), huella: [{ t: e.timeStamp, a: angulo.current }] };
  };
  const arrastrar = (e: React.PointerEvent) => {
    const x = arrastre.current;
    if (!x) return;
    const ahora = anguloDe(e);
    poner(angulo.current + ((ahora - x.antes + 540) % 360) - 180);
    doblar();
    x.antes = ahora;
    x.huella = [...x.huella.filter((h) => e.timeStamp - h.t < 90), { t: e.timeStamp, a: angulo.current }];
  };
  const soltar = (e: React.PointerEvent): number => {
    const x = arrastre.current;
    arrastre.current = null;
    if (!x) return 0;
    golpe.current = 0;
    doblar();
    const viejo = x.huella.find((h) => e.timeStamp - h.t < 90);
    const dt = viejo ? e.timeStamp - viejo.t : 0;
    return viejo && dt > 0 ? ((angulo.current - viejo.a) / dt) * 1000 : 0;
  };
  return { disco, flecha, angulo, girar, tomar, arrastrar, soltar };
}
