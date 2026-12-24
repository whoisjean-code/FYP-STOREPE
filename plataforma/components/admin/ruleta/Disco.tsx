"use client";
// Dibujo de la ruleta. Las casillas y sus nombres son SVG, para que se editen y se lean nítidos;
// el aro, el centro, el sorbete y las figuras son piezas 3D hechas en Blender (herramientas/ruleta-3d).
import { memo, useId } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import { PiezaTenida } from "./PiezaTenida";
import { ajustarTexto, tintaPara, type Aspecto, type Opcion } from "@/lib/ruleta";

// La letra del panel en su versión angosta: en una casilla entra casi un 50 % más grande
const angosta = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"] });
const PIEZAS = "/panel/ruleta";
const FIGURAS: Record<string, string> = { "🎁": "regalo", "🔄": "otra", "🏷️": "etiqueta", "🍀": "trebol", "🎄": "arbol" };
/** Foto de la opción o la figura 3D de su emoji, si hay una */
export const figuraDe = (o: Pick<Opcion, "imagen" | "emoji">) => o.imagen ?? (FIGURAS[o.emoji] ? `${PIEZAS}/${FIGURAS[o.emoji]}.webp` : null);

const R = 440, CENTRO = 128, BORDE = 414;
const punto = (grados: number, r: number) => { const a = ((grados - 90) * Math.PI) / 180; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; };

/** Casillas, sin aro ni flecha: lo único que gira. `reposo`: ángulo en que se detiene, para que ningún nombre quede de cabeza. */
export const Disco = memo(function Disco({ casillas, ganadora, reposo = 0 }: { casillas: Opcion[]; ganadora: number | null; reposo?: number }) {
  const n = casillas.length, paso = 360 / Math.max(1, n);
  const arco = (paso * Math.PI) / 180;
  const conFigura = casillas.some((o) => o.imagen || o.emoji);
  // La figura va junto al centro y el nombre junto al borde, que es donde la casilla es más ancha
  const alto = n <= 8 ? 116 : n <= 24 ? 98 : 70, medio = CENTRO + alto / 2 + 2;
  const cuadrada = Math.min(alto, 2 * medio * Math.tan(Math.min(arco, 1.5) / 2) * 0.94);
  return (
    <svg viewBox="-500 -500 1000 1000" className={`block h-full w-full ${angosta.className}`} style={{ fontStretch: "75%" }} aria-hidden>
      {n === 0 && <circle r={R} fill="#ffffff" opacity=".12" />}
      {casillas.map((o, i) => {
        const tinta = tintaPara(o.color), figura = figuraDe(o);
        const { lineas, letra } = ajustarTexto(o.nombre, arco, conFigura ? CENTRO + alto + 10 : CENTRO + 8, BORDE);
        const giro = (((i * paso + reposo) % 360) + 360) % 360, izquierda = giro > 180.5 && giro < 359.5;
        return (
          <g key={i} transform={`rotate(${i * paso})`} style={{ opacity: ganadora === null || ganadora === i ? 1 : 0.28, transition: "opacity .3s" }}>
            {n === 1 ? <circle r={R} fill={o.color} />
              : <path d={`M0 0 L${punto(-paso / 2, R)} A${R} ${R} 0 ${paso > 180 ? 1 : 0} 1 ${punto(paso / 2, R)} Z`} fill={o.color} stroke="#ffe3a1" strokeWidth={n > 80 ? 0.6 : n > 30 ? 1.5 : 3} />}
            {o.imagen ? <image href={o.imagen} x={-alto / 2} y={-medio - alto / 2} width={alto} height={alto} preserveAspectRatio="xMidYMid meet" />
              : <g transform={`translate(0 ${-medio}) rotate(${-giro})`}>
                {figura ? <image href={figura} x={-cuadrada / 2} y={-cuadrada / 2} width={cuadrada} height={cuadrada} />
                  : o.emoji && <text textAnchor="middle" dominantBaseline="central" fontSize={cuadrada * 0.76}>{o.emoji}</text>}
              </g>}
            {letra >= 5 && (
              <text className="nombre" transform={`rotate(${izquierda ? 90 : -90})`} textAnchor={izquierda ? "start" : "end"} fill={tinta} fontSize={letra} fontWeight="800"
                {...(tinta === "#ffffff" ? { stroke: `color-mix(in srgb, ${o.color} 58%, black)`, strokeWidth: letra * 0.13, strokeLinejoin: "round", paintOrder: "stroke" } : {})}>
                {lineas.map((l, k) => <tspan key={k} x={izquierda ? -BORDE : BORDE} y={(k - (lineas.length - 1) / 2) * letra + letra * 0.33}>{l}</tspan>)}
              </text>
            )}
          </g>
        );
      })}
      {/* Encima de todas, para que las vecinas no tapen el borde */}
      {ganadora !== null && n > 1 && <path className="latido" transform={`rotate(${ganadora * paso})`} d={`M0 0 L${punto(-paso / 2, R)} A${R} ${R} 0 ${paso > 180 ? 1 : 0} 1 ${punto(paso / 2, R)} Z`} fill="none" stroke="#fff" strokeWidth={n > 60 ? 4 : 12} strokeLinejoin="round" />}
    </svg>
  );
});

/** Pieza 3D: ya hecha para los diseños fijos, teñida al momento para una temática propia */
const Pieza = ({ nombre, aspecto: a, className }: { nombre: "aro" | "centro" | "flecha"; aspecto: Aspecto; className: string }) => a.propio
  ? <PiezaTenida src={`${PIEZAS}/${nombre}-neutro.webp`} verdes={nombre === "centro" ? [a.acento] : nombre === "flecha" ? [a.perlas[0]] : a.perlas} azul={a.fondo} className={className} />
  : <img src={`${PIEZAS}/${nombre}-${a.tema}.webp`} alt="" draggable={false} className={className} />;

const PERLAS = 36;
/** Aro fijo de perlas, con la sombra que deja sobre el disco. Al girar, las perlas se encienden en fila. */
export const Aro = memo(function Aro({ aspecto, girando }: { aspecto: Aspecto; girando: boolean }) {
  const id = useId();
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <svg viewBox="-500 -500 1000 1000" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={`${id}s`}><stop offset=".9" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".38" /></radialGradient>
          <radialGradient id={`${id}c`}><stop offset=".72" stopColor="#000" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <circle r={R} fill={`url(#${id}s)`} /><circle cy="6" r="150" fill={`url(#${id}c)`} />
      </svg>
      <Pieza nombre="aro" aspecto={aspecto} className="absolute inset-0 h-full w-full" />
      <svg viewBox="-500 -500 1000 1000" className={`absolute inset-0 h-full w-full ${girando ? "" : "aro-en-calma"}`}>
        <defs><radialGradient id={id}><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        {Array.from({ length: girando ? PERLAS : PERLAS / 4 }, (_, k) => {
          // En calma solo titilan algunas
          const i = girando ? k : k * 4 + (k % 3);
          const [x, y] = punto((i * 360) / PERLAS, 465.5).split(" ");
          return <circle key={i} className="perla" cx={x} cy={y} r="31" fill={`url(#${id})`} style={{ animationDelay: girando ? `${(-i * 0.9) / PERLAS}s` : `${-((k * 5) % 9) * 0.5}s` }} />;
        })}
      </svg>
    </div>
  );
});

/** Botón del centro, sin su palabra */
export const Centro = ({ aspecto, className }: { aspecto: Aspecto; className: string }) => <Pieza nombre="centro" aspecto={aspecto} className={className} />;
/** Sorbete de bubble tea: la punta marca la casilla */
export const Sorbete = ({ aspecto }: { aspecto: Aspecto }) => <Pieza nombre="flecha" aspecto={aspecto} className="block w-full" />;
