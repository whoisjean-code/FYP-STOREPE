// Sonidos de la ruleta hechos en el navegador, sin archivos: así suenan también sin señal.
let ctx: AudioContext | null = null;

/** En iPhone el audio solo se activa dentro de un toque */
export function activarSonido() {
  try {
    ctx ??= new AudioContext();
    if (ctx.state !== "running") void ctx.resume();
  } catch { /* navegador sin audio */ }
}

function nota(frecuencia: number, en: number, dura: number, volumen: number, hasta = frecuencia, tipo: OscillatorType = "triangle") {
  if (!ctx || ctx.state !== "running") return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + en;
  o.type = tipo;
  o.frequency.setValueAtTime(frecuencia, t);
  o.frequency.exponentialRampToValueAtTime(hasta, t + dura);
  g.gain.setValueAtTime(volumen, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dura);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dura);
}

export const sonar = {
  /** Una perla que revienta: es el tic de cada casilla */
  tic: () => nota(720, 0, 0.04, 0.14, 210),
  cuenta: () => nota(440, 0, 0.12, 0.18),
  premio: () => { [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.11, i === 3 ? 0.6 : 0.2, 0.22)); for (let i = 0; i < 7; i++) nota(900 + i * 90, 0.5 + i * 0.07, 0.05, 0.1, 260, "sine"); },
  sinPremio: () => [392, 330, 262].forEach((f, i) => nota(f, i * 0.14, 0.24, 0.16, f, "sine")),
};
