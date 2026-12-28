/* Segundos en que empieza cada frase (los mismos start de SUBTITLES_I18N y CORTES de audio.py); el último es el final */
export const CORTES = [2, 8.5, 14, 19.5, 24, 28.5, 35, 40, 46, 50.5, 54.5, 60.5, 64.5, 70];
export const DURACION = CORTES[13];
const [c0, c1, , c3, c4, c5, c6, c7, c8, c9, , , c12] = CORTES;

/* La animación 3D tiene su propia línea de tiempo (en src/cine.js). Cada tramo dice qué parte de ella se ve:
   [desde, hasta] del video y [desde, hasta] de la animación. Entre tramos el 3D queda vacío y se ven los videos reales */
const VACIO = [36.6, 39.2];
const TRAMOS = [
  [0, c0, 0, 2.1], [c0, c1, 2.1, 6.45], // logo
  [c3, c4 + .3, 6.42, 10.9], // globo
  [c5, c6, 12.25, 17.35], [c6, c7, 17.4, 22.5], // producto y garantías
  [c8, c8 + 2.2, 27.75, 30.8], [c8 + 2.2, c9, 33.35, 36.35], // sede y envíos
  [c12, DURACION, 39.45, 44.6] // cierre
];
export function aAnimacion(t) {
  if (t >= DURACION) return 44.6 + (t - DURACION);
  const s = TRAMOS.find(([a, b]) => t >= a && t < b);
  return s ? s[2] + (s[3] - s[2]) * (t - s[0]) / (s[1] - s[0]) : VACIO[0] + (VACIO[1] - VACIO[0]) * t / DURACION;
}
/** Dónde va cada video o foto: [entra, sale, modo]. fondo = detrás del 3D · producto y panel = delante */
export const ESCENAS = {
  somos: [c0, c1, 'fondo'], mision: [c1, CORTES[2], 'fondo'], directo: [CORTES[2], c3, 'fondo'], paises: [c3, c4, 'fondo'], ferias: [c4, c5, 'fondo'],
  producto: [c5 + .8, c6, 'producto'], garantia: [c6, c7, 'fondo'], clientes: [c7, c8, 'fondo'],
  eventoA: [c9, CORTES[10], 'panel'], eventoB: [c9 + .15, CORTES[10], 'panel'], eventoC: [c9 + .3, CORTES[10], 'panel'], vision: [CORTES[10], CORTES[11], 'fondo']
};
