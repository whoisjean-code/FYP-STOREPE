/* Guion del video "Red de distribución" (red.js): qué dice la voz, qué filas abre el panel de vidrio y qué toma real va en cada momento.
   Todo en segundos del video. El panel y las tomas son los mismos del video del inicio (interfaz.js, medios.js y marco.js) */
import { ICO, tx, cifra, pieza, simple, titulo, visto } from './interfaz.js';

export const DURACION_RED = 37;
/* Dónde está cada frase dentro de red-voz.mp3: [inicio, duración] (lo imprime audio-red.py) */
export const FRASES = [[0.1, 4.26], [4.66, 4.35], [9.31, 2.05], [11.66, 3.76], [15.71, 3.52], [19.54, 3.22], [23.06, 3.83], [27.18, 3.07], [30.55, 3.01], [33.86, 1.68], [35.84, 3.98], [40.12, 3.31], [43.73, 3.01], [47.03, 2.65]];
export const PROPIA = 3; // de la 3 a la 8: una por tipo de negocio, en el orden de op.negocios
/* [segundo, frase]; null = la frase del negocio elegido */
export const GUION = [[.8, 0], [5.5, 1], [10.2, 2], [13.2, null], [17.8, 9], [20.9, 10], [25.4, 11], [29.2, 12], [33.1, 13]];
export const SUBTITULOS = [
  [.8, 2.05, '¿Tienes un negocio?'], [2.1, 5.1, 'Súmate a la red de distribución de FYP CORP'], [5.5, 8.1, 'Traemos marcas internacionales en tendencia'], [8.15, 9.9, '100% originales'],
  [10.2, 12.9, 'Cuéntanos, ¿qué negocio tienes?'], [13.2, 17.1, null], [17.8, 20.3, 'Ahora elige tu sabor'], [20.9, 22.75, 'Tu pedido sale de Huancayo'], [22.8, 24.95, 'y llega a tu local, en todo el Perú'],
  [25.4, 27.15, 'Accedes a precios de distribuidor'], [27.2, 28.8, 'y material publicitario'], [29.2, 30.6, 'Déjanos tus datos'], [30.65, 32.3, 'y un asesor te escribe por WhatsApp'], [33.1, 35.9, 'Registra tu negocio hoy, sin costo']
];
/* Las dos preguntas: desde `abre` se puede tocar; en `t` el reloj espera la respuesta. El corte siguiente empieza después de `t` */
export const PREGUNTAS = { negocio: { abre: 11.3, t: 12.6 }, sabor: { abre: 18.7, t: 20.1 } };
/* Segundo en que empieza cada escena; la última se queda */
export const CORTES_RED = [0, 5.3, 10, 13.15, 17.4, 20.65, 25.1, 28.9, 32.7, 99];
const [, , c2, , , , c6, c7] = CORTES_RED;

/* Tomas reales (las de REAL_MEDIA, en contenido.js). El resto es 3D */
export const TOMAS = {
  escenas: { paises: [CORTES_RED[1] - .5, c2 + .1, 'fondo'], clientes: [c6 - .5, c7 + .1, 'fondo'] },
  camara: { paises: [[5, .56, .45, 1], [9.8, .58, .47, 1.1]], clientes: [[25, .49, .5, 1], [29, .49, .5, 1.05]] }
};

/* Lo que se lee en el panel. negocio lo completa red.js con lo que elige el visitante */
export const TEXTOS = {
  red: 'Red de distribución', inicio: ['¿Tienes un negocio?', 'Súmate a nuestra red'], marcas: ['Marcas internacionales', 'Tendencia'], sellos: ['100% originales'],
  pregunta: ['Toca una opción', '¿Qué negocio tienes?', 'Elige tu sabor'], negocio: ['Tu negocio', 'Algo nuevo para tus clientes', 'Punto de venta oficial'],
  envio: ['Tu pedido', 'Sale de Huancayo', 'Llega a tu local', 'A todo el Perú'], recibes: ['Lo que recibes', 'Precios de distribuidor', 'Material publicitario', 'Boleta o factura'],
  datos: ['Déjanos tus datos', 'Un asesor te escribe'], cierre: ['Registra tu negocio', 'Hoy y sin costo']
};
const ICONO = { cajas: 'bodega', carrito: 'minimarket', taza: 'cafeteria', copa: 'copa', bolsa: 'bolsa', mas: 'mas' };
const enPares = (l) => l.reduce((f, x, i) => { if (i % 2) f[f.length - 1].push(x); else f.push([x]); return f; }, []);

/** Las filas de cada escena. Los negocios y los sabores son celdas que se tocan: n0, n1… y s0, s1… */
export const guionPanel = (negocios, sabores) => ({
  cortes: CORTES_RED, nace: .25, muere: 99, cotiza: false,
  escenario: () => [
    [[pieza('cabecera', .3, 'cv-cabecera', ICO.tienda + `<b>FYP CORP</b><span class="cv-pais">${tx('red', .3)}</span>`)],
      [titulo('inicio', .85, tx('inicio.0', .85, 'cv-h'))], [titulo('sumate', 2.1, tx('inicio.1', 2.1, 'cv-h2 cv-oro'))]],
    [[titulo('marcas', 5.5, tx('marcas.0', 5.6, 'cv-h'))], [simple('tendencia', 7.1, 'tendencia', 'marcas.1'), pieza('original', 8.15, 'cv-celda cv-cien', cifra('100', 8.15, .8, '', '%') + `<span class="cv-pila">${tx('original', 8.6)}</span>`)]],
    [[titulo('negocio', 10.1, tx('pregunta.0', 10.1, 'cv-ceja'), tx('pregunta.1', 10.1, 'cv-h'))], ...enPares(negocios.map((n, i) => simple('n' + i, 10.45 + (i >> 1) * .16, ICONO[n.adorno] || 'mas', `negocios.${i}`)))],
    [[titulo('tuyo', 13.2, tx('negocio.0', 13.2, 'cv-h'), tx('negocio.1', 13.9, 'cv-h2 cv-oro'))], [simple('oficial', 15.4, 'tienda', 'negocio.2')]],
    [[titulo('sabor', 17.75, tx('pregunta.0', 17.75, 'cv-ceja'), tx('pregunta.2', 17.75, 'cv-h'))], ...enPares(sabores.map((_, i) => pieza('s' + i, 18 + (i >> 1) * .16, 'cv-celda', `<i class="cv-perla"></i><span class="cv-pila">${tx(`sabores.${i}`, 18, 'cv-fuerte')}</span>`)))],
    [[titulo('envio', 20.9, tx('envio.0', 20.9, 'cv-ceja'), tx('envio.1', 21.3, 'cv-h'))], [simple('local', 22.85, 'pin', 'envio.2'), simple('peru', 24, 'cobertura', 'envio.3')]],
    [[titulo('recibes', c6 + .2, tx('recibes.0', c6 + .2, 'cv-h'))], [simple('precios', 26.1, 'precios', 'recibes.1'), simple('material', 27.3, 'material', 'recibes.2')],
      [pieza('recibo', 28, 'cv-celda', ICO.recibo + `<span class="cv-pila">${tx('recibes.3', 28, 'cv-fuerte')}</span>` + visto(28.2))]],
    [[titulo('datos', 29.2, tx('datos.0', 29.2, 'cv-h'))], [simple('asesor', 30.7, 'whatsapp', 'datos.1')]],
    [[titulo('cierre', 33.1, tx('cierre.0', 33.1, 'cv-h'), tx('cierre.1', 34.5, 'cv-h2 cv-oro'))]]
  ],
  // de una fila sale lo que sigue: una toma real, o un punto de luz que va al 3D
  pasos: [
    { t: CORTES_RED[1], de: [0, 'sumate'], film: 'paises' }, { t: c2 + .1, de: [1, 'original'], a: 'letrero' }, { t: CORTES_RED[3], de: [2, 'n0'], a: 'letrero' },
    { t: CORTES_RED[4], de: [3, 'oficial'], a: 'centro' }, { t: CORTES_RED[5], de: [4, 's0'], a: 'centro' }, { t: c6, de: [5, 'peru'], film: 'clientes' },
    { t: c7 + .1, de: [6, 'recibo'], a: 'centro' }, { t: CORTES_RED[8], de: [7, 'asesor'], a: 'centro' }
  ]
});
/** Qué paso sale de la celda que elige el visitante, y en qué escena está esa celda */
export const PASO_DE = { negocio: [2, 2, 'n'], sabor: [4, 4, 's'] };
