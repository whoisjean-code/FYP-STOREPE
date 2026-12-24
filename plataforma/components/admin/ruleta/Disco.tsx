"use client";
// Dibujo de la ruleta: disco con casillas, aro de perlas de boba y un sorbete como flecha.
import { memo, useId } from "react";
import { enLineas, temaDe, tintaPara, type Opcion, type TemaRuleta } from "@/lib/ruleta";

const R = 436;
const punto = (grados: number, r: number) => { const a = ((grados - 90) * Math.PI) / 180; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; };

/** Casillas, sin aro ni flecha: lo único que gira */
export const Disco = memo(function Disco({ casillas, ganadora }: { casillas: Opcion[]; ganadora: number | null }) {
  const n = casillas.length, paso = 360 / Math.max(1, n);
  const arco = (paso * Math.PI) / 180;
  const conFigura = casillas.some((o) => o.imagen || o.emoji);
  // El texto va del centro al borde; con figura, le deja libre el borde
  const largo = conFigura ? 164 : 270, medio = conFigura ? 222 : 280;
  const ancho = Math.min(arco, 1.1) * medio;
  const dosLineas = ancho * 0.3 >= 15;
  const base = dosLineas ? Math.min(32, ancho * 0.3) : Math.min(22, ancho * 0.62);
  const alto = Math.min(118, Math.min(arco, 1) * 375 * 0.8);
  return (
    <svg viewBox="-500 -500 1000 1000" className="block h-full w-full" aria-hidden>
      {n === 0 && <circle r={R} fill="#ffffff" opacity=".12" />}
      {casillas.map((o, i) => {
        const tinta = tintaPara(o.color);
        const lineas = dosLineas ? enLineas(o.nombre, Math.floor(largo / (base * 0.56))) : [o.nombre];
        // La letra se achica hasta un 30 % para que entre completa; si ni así, se corta
        const letra = Math.max(base * 0.7, Math.min(base, largo / (Math.max(...lineas.map((l) => l.length)) * 0.56)));
        const cabe = Math.max(4, Math.floor(largo / (letra * 0.56) + 0.01));
        return (
          <g key={i} transform={`rotate(${i * paso})`} style={{ opacity: ganadora === null || ganadora === i ? 1 : 0.28, transition: "opacity .3s" }}>
            {n === 1 ? <circle r={R} fill={o.color} />
              : <path d={`M0 0 L${punto(-paso / 2, R)} A${R} ${R} 0 ${paso > 180 ? 1 : 0} 1 ${punto(paso / 2, R)} Z`} fill={o.color} stroke="#000" strokeOpacity=".22" strokeWidth={n > 80 ? 0.6 : 2.5} />}
            {o.imagen ? <image href={o.imagen} x={-alto / 2} y={-R + 14} width={alto} height={alto} preserveAspectRatio="xMidYMid meet" />
              : o.emoji && <text y={-R + 14 + alto * 0.46} textAnchor="middle" dominantBaseline="central" fontSize={Math.min(74, alto * 0.62)}>{o.emoji}</text>}
            {letra >= 6 && (
              <text transform={`rotate(-90) translate(${medio} 0)`} textAnchor="middle" fill={tinta} fontSize={letra} fontWeight="800" className="font-display">
                {lineas.map((l, k) => <tspan key={k} x="0" y={(k - (lineas.length - 1) / 2) * letra * 1.05 + letra * 0.34}>{l.length > cabe ? `${l.slice(0, cabe - 1).trimEnd()}…` : l}</tspan>)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
});

const PERLAS = 36;
/** Aro fijo de perlas: al girar se encienden en fila */
export const Aro = memo(function Aro({ tema, girando }: { tema: TemaRuleta; girando: boolean }) {
  const id = useId();
  const { perlas, fondo } = temaDe(tema);
  return (
    <svg viewBox="-500 -500 1000 1000" className={`pointer-events-none absolute inset-0 h-full w-full ${girando ? "aro-girando" : ""}`} aria-hidden>
      <defs>{perlas.map((c, i) => (
        <radialGradient key={i} id={`${id}${i}`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" /><stop offset=".22" stopColor={c} /><stop offset="1" stopColor={`color-mix(in srgb, ${c} 45%, black)`} />
        </radialGradient>
      ))}</defs>
      <circle r="466" fill="none" stroke={`color-mix(in srgb, ${fondo} 55%, black)`} strokeWidth="62" />
      <circle r={R} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="6" />
      {Array.from({ length: PERLAS }, (_, i) => {
        const [x, y] = punto((i * 360) / PERLAS, 467).split(" ");
        return <circle key={i} className="perla" cx={x} cy={y} r="19" fill={`url(#${id}${i % perlas.length})`} style={{ animationDelay: `${(-i * 0.9) / PERLAS}s` }} />;
      })}
    </svg>
  );
});

/** Sorbete grueso de bubble tea: la punta marca la casilla */
export function Sorbete({ color }: { color: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 60 150" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="26" height="26" fill="#fff" /><rect width="13" height="26" fill={color} /></pattern>
        <linearGradient id={`${id}s`}><stop offset="0" stopColor="#000" stopOpacity=".28" /><stop offset=".3" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#000" stopOpacity=".34" /></linearGradient>
      </defs>
      {[id, `${id}s`].map((f) => <path key={f} d="M12 6 Q30 -2 48 6 V104 L30 148 L12 104 Z" fill={`url(#${f})`} stroke={f === id ? "#1b0d33" : "none"} strokeWidth="3" strokeLinejoin="round" />)}
    </svg>
  );
}
