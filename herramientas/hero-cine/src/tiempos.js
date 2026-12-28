/* Segundos en que empieza cada frase (los mismos start de SUBTITLES_I18N y CORTES de audio.py); el último es el final */
export const CORTES = [2, 8.5, 14, 19.5, 24, 28.5, 35, 40, 46, 50.5, 54.5, 60.5, 64.5, 70];
export const DURACION = CORTES[13];

/* Segundo en que la voz grabada dice cada palabra. Lo que se nombra aparece en ese instante, y audio.py pone ahí sus golpes.
   Si se vuelve a grabar la voz hay que medirlos otra vez */
export const V = {
  distribuidora: 3.63, marcas: 4.88, sede: 6.34, huancayo: 7.23,
  mision: 8.84, importar: 9.68, distribuir: 10.28, calidad: 10.81, peru: 12.73,
  directo: 14.54, conMarcas: 15.55, permiso: 16.42, todo: 17.29, original: 18.39,
  exploramos: 20, otrosPaises: 20.85, tendencias: 22.42,
  ferias: 24.34, feria1: 25.36, feria2: 26.66, feria3: 27.34,
  distribuimos: 28.66, marcaHoy: 29.39, te: 30.47, perlas: 30.83, jugo: 31.22, anio: 32.01, marcaNueva: 33.39,
  registro: 36, sanitario: 36.44, venta: 37.72, boleta: 38.38, factura: 38.92,
  abastecemos: 40.35, bodegas: 40.95, minimarkets: 41.47, cafeterias: 42.23, precios: 43.35, volumen: 43.84, material: 44.3,
  desdeHuancayo: 46.34, despachamos: 46.95, provincias: 47.48, cajas: 49.1, selladas: 49.41,
  universidades: 51.52, enFerias: 52.64, eventos: 53.15,
  vision: 54.95, lideres: 56, internacionales: 56.56, solidez: 58.46, cobertura: 59.09,
  integridad: 60.6, valorCalidad: 61.55, compromiso: 62.39, cercania: 63.29,
  cierre: 64.55, cotiza: 66.42, whatsapp: 67.32
};

/* Una escena nace dentro de un objeto de la anterior: ese objeto empieza a crecer ANTES del corte y termina DESPUES */
export const ANTES = .5, DESPUES = .28;
const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11] = CORTES;
/** Dónde va cada video o foto: [entra, sale, modo]. fondo = detrás del 3D · producto = delante */
export const ESCENAS = {
  somos: [V.distribuidora - .6, c1 + DESPUES, 'fondo'], mision: [c1 - ANTES, c2 + DESPUES, 'fondo'], directo: [c2 - ANTES, c3 + .05, 'fondo'],
  paises: [V.tendencias - ANTES, c4 + DESPUES, 'fondo'], ferias: [c4 - ANTES, c5 + .1, 'fondo'],
  producto: [c5 + .8, c6 - .1, 'producto'], garantia: [c6 - .2, V.venta + .4, 'fondo'], boleta: [V.venta - .15, c7 + DESPUES, 'fondo'], clientes: [c7 - ANTES, c8 + .1, 'fondo'],
  eventoA: [c9 - ANTES, c10 + DESPUES, 'fondo'], eventoB: [V.enFerias - .4, c10 + DESPUES, 'fondo'], eventoC: [V.eventos - .4, c10 + DESPUES, 'fondo'],
  vision: [c10 - ANTES, c11 + DESPUES, 'fondo'], valores: [c11 - ANTES, CORTES[12] + .05, 'fondo']
};
/* Momentos con 3D (logo, globo, lata, mapa y cierre). Fuera de ellos el 3D no se dibuja y el celular queda libre para los videos */
const CON_3D = [[0, V.distribuidora + .5], [c3 - .3, V.tendencias + .15], [c5, c6 - .1], [c8 - .2, c9 - .05], [CORTES[12] - .1, DURACION + 9]];
/** Cuánto se ve el 3D en ese segundo, de 0 a 1 */
export const ver3D = (t) => Math.max(0, ...CON_3D.map(([a, b]) => Math.min(1, (t - a) / .25 + (a ? 0 : 1), (b - t) / .3)));
