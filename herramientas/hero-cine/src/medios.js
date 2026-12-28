/* Videos y fotos reales (exportados de Canva) dentro de la animación. Qué archivo va en cada escena se edita
   en REAL_MEDIA (assets/cine/contenido.js). Si no hay archivo, la escena se ve con la animación 3D de siempre. */

import { ESCENAS } from './tiempos.js';

const PRONTO = 6; // segundos de anticipación con que se empieza a bajar cada archivo
const esVideo = (src) => /\.(mp4|webm|mov|m4v)$/i.test(src);
/* La toma y el texto no se pisan: en el celular la toma ocupa la franja de arriba y las tarjetas van debajo; en horizontal,
   la toma va a la derecha y las tarjetas a la izquierda. Entre las dos hay un fundido a negro (.cine-sombra).
   ALTO: qué parte del alto ocupa la toma en el celular (más baja = se ve más ancho). llena: toda la pantalla, detrás del logo */
const ALTO = { directo: .42, clientes: .5, paises: .42, valores: .5 }, ALTO_COMUN = .54, LADO = .2;
const ENTERA = { directo: [.3, .12] }; // en horizontal esta toma va más chica, para ver a las dos personas: [desde qué ancho, desde qué alto]
/* La cámara de cada toma: [segundo, x, y, acercamiento]. x, y (0 a 1) es el punto de la imagen que importa cuando se dice cada cosa */
const CAMARA = {
  somos: [[2, .3, .6, 1.02], [5, .49, .45, 1.12], [8.6, .5, .45, 1.3]], // el contenedor que baja la grúa
  mision: [[8, .47, .62, 1.7], [9.7, .47, .6, 1.3], [12.6, .47, .6, 1.3], [14, .47, .6, 1.5]], // quien lleva las cajas
  directo: [[13.6, .5, .5, 1], [16.2, .5, .5, 1], [19.6, .5, .55, 1.06]], // las dos personas y su apretón de manos
  paises: [[19, .56, .45, 1.05], [21, .56, .45, 1.02], [24, .6, .5, 1.25]], // quien elige la bebida
  ferias: [[23.5, .4, .55, 1.1], [25.3, .5, .5, 1], [28.5, .52, .45, 1.12]],
  garantia: [[34.8, .5, .55, 1], [38, .5, .6, 1.12]], // el sello sobre el documento
  boleta: [[37.5, .46, .5, 1], [40, .46, .5, 1.1]], // la boleta pasa de una mano a otra
  clientes: [[39.5, .48, .5, 1.12], [42.2, .48, .5, 1], [46, .48, .5, 1.06]], // la bodeguera, la caja y quien entrega
  vision: [[54, .5, .6, 1.3], [56, .5, .55, 1.05], [60.5, .48, .5, 1]], // el camión y el camino que falta
  valores: [[60, .47, .5, 1.12], [61.5, .47, .5, 1], [64.6, .47, .5, 1.04]]
};
const suave = (k) => k * k * (3 - 2 * k), lim = (x, a, b) => Math.min(b, Math.max(a, x));
function encuadre(nombre, t) {
  const l = CAMARA[nombre]; if (!l) return [.5, .5, 1]; if (t <= l[0][0]) return l[0].slice(1);
  const i = l.findIndex((x) => t < x[0]); if (i < 0) return l[l.length - 1].slice(1);
  const [a, b] = [l[i - 1], l[i]], k = suave((t - a[0]) / (b[0] - a[0])); return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * k);
}

export function montarMedios(contenido) {
  const conf = contenido?.REAL_MEDIA || {}, hay = contenido?.disponibles; // la lista la pone copiar-assets.mjs al publicar
  const capa = (c) => { const d = document.createElement('div'); d.className = c; d.setAttribute('aria-hidden', 'true'); return d; };
  const fondo = capa('cine-media'), frente = capa('cine-media cine-media-frente'), estado = {}; let W = 1, H = 1;
  const escenas = Object.entries(ESCENAS).map(([nombre, [ini, fin, modo]]) => {
    const c = conf[nombre] || {}; estado[nombre] = 0;
    const fuentes = [c.src, c.fallbackSrc].filter((x) => x && (!hay || hay.includes(x)));
    return { nombre, ini, fin, modo, c, fuentes, caja: null, el: null, lista: false, pedida: false, donde: null };
  }).filter((e) => e.fuentes.length);

  function cargar(e) {
    e.pedida = true; const src = e.fuentes.shift(); if (!src) return; // sin más opciones: queda la animación
    const video = esVideo(src), el = document.createElement(video ? 'video' : 'img');
    const recorte = e.modo === 'producto' && !video && e.c.isCutoutPng;
    if (!e.caja) { e.caja = capa(''); (e.donde || (e.modo === 'fondo' ? fondo : frente)).append(e.caja); }
    e.caja.className = `cine-medio cine-medio-${e.modo} medio-${e.nombre}${recorte ? ' es-recorte' : ''}`;
    e.caja.replaceChildren(el);
    if (e.modo === 'fondo') { const velo = capa('cine-velo'); velo.style.opacity = e.c.overlayOpacity ?? .55; e.caja.append(velo, capa('cine-sombra')); }
    const falla = () => { if (e.el !== el) return; e.lista = false; e.el = null; cargar(e); };
    e.el = el; el.addEventListener('error', falla, { once: true });
    if (video) {
      el.muted = el.defaultMuted = true; el.loop = true; el.playsInline = true; el.preload = 'auto';
      // un video algo más corto que su escena va un poco más lento, para que no se note que vuelve a empezar
      el.addEventListener('loadeddata', () => { el.playbackRate = Math.min(1, Math.max(.75, el.duration / (e.fin - e.ini) || 1)); e.lista = true; }, { once: true });
    } else { el.alt = ''; el.decoding = 'async'; el.addEventListener('load', () => { e.lista = true; }, { once: true }); }
    el.src = src; if (video) el.load(); // el iPhone no baja el video si no se le pide
  }

  const rampa = (t, ini, fin) => suave(lim(Math.min((t - ini) / .4, (fin - t) / .3), 0, 1));
  /** La imagen llena su franja y se mueve para que el punto que importa quede en el centro de lo que se ve */
  function mover(e, t, camara) {
    const el = e.el, w0 = el.videoWidth || el.naturalWidth || 16, h0 = el.videoHeight || el.naturalHeight || 9, P = W < H, llena = e.nombre === 'somos', alto = P && !llena ? ALTO[e.nombre] || ALTO_COMUN : 1;
    const chica = !P && ENTERA[e.nombre], x0 = P || llena ? 0 : W * (chica ? chica[0] : LADO), y0 = chica ? H * chica[1] : 0, w1 = W - x0, k = chica ? w1 / w0 : Math.max(w1 / w0, H * alto / h0), h1 = chica ? Math.min(h0 * k, H - y0) : H * alto;
    const [x, y, z0] = encuadre(e.nombre, t), z = z0 * camara.z, w = w0 * k * z, h = h0 * k * z, ax = x0 + w1 * (P || llena ? .5 : .56), ay = h1 * (llena ? .3 : .48);
    const medida = W + 'x' + H; if (e.medida !== medida) { e.medida = medida; el.style.width = `${w0 * k}px`; el.style.height = `${h0 * k}px`; e.caja.style.setProperty('--alto', alto); }
    el.style.transform = `translate(${lim(ax - x * w + camara.x, W - w, x0).toFixed(1)}px, ${(y0 + lim(ay - y * h + camara.y, h1 - h, 0)).toFixed(1)}px) scale(${z.toFixed(4)})`;
  }
  return {
    fondo, frente,
    medir(w, h) { W = w; H = h; },
    /** Pone una foto o video dentro de una tarjeta de la interfaz */
    ubicar(nombre, donde) { const e = escenas.find((x) => x.nombre === nombre); if (e) { e.donde = donde; if (e.caja) donde.append(e.caja); } },
    /** ventana: { film, x, y, w, h, r, k }: la toma solo se ve dentro de ese objeto, hasta que el objeto llena la pantalla */
    pintar(t, activo, corre = [0, 0], ventana = null, camara = { x: 0, y: 0, z: 1 }) {
      for (const e of escenas) {
        const dentro = t >= e.ini && t < e.fin, abre = ventana?.film === e.nombre ? ventana : null;
        if (!e.pedida && activo && t >= e.ini - PRONTO && t < e.fin) cargar(e);
        const sigue = escenas.some((o) => o !== e && o.modo === 'fondo' && Math.abs(o.ini - e.fin) < 1.2 && o.ini < e.fin && o.lista); // la toma siguiente la tapa: no se apaga
        const k = estado[e.nombre] = !e.lista || !dentro ? 0 : abre ? Math.min(1, abre.k * 4) : e.modo === 'tarjeta' ? 1 : rampa(t, ['somos', 'garantia', 'boleta'].includes(e.nombre) || e.modo === 'producto' ? e.ini : -9, sigue ? 999 : e.fin);
        if (!e.caja) continue;
        e.caja.style.opacity = k; e.caja.style.visibility = k > 0 ? 'visible' : 'hidden';
        if (e.modo === 'producto') { // flota despacio y se corre cuando lo empuja una tarjeta
          e.caja.style.transform = `translate(${corre[0].toFixed(2)}cqw, ${(corre[1] + Math.sin(t * 1.4) * 1.2).toFixed(2)}cqh) rotate(${(Math.sin(t * .9) * 1.6).toFixed(2)}deg) scale(${(.86 + k * .14).toFixed(3)})`;
        } else if (e.modo === 'fondo' && k > 0) {
          const c = abre && abre.k < 1 ? `inset(${[abre.y - abre.h / 2, W - abre.x - abre.w / 2, H - abre.y - abre.h / 2, abre.x - abre.w / 2].map((n) => Math.max(0, n).toFixed(1) + 'px').join(' ')} round ${abre.r.toFixed(1)}px)` : 'none';
          if (e.corte !== c) { e.corte = c; e.caja.style.clipPath = e.caja.style.webkitClipPath = c; }
          if (e.el) mover(e, t, camara);
        }
        if (e.el?.tagName === 'VIDEO' && e.lista) {
          if (dentro && activo) { if (e.el.paused && !e.negado) { e.negado = true; e.el.play().then(() => { e.negado = false; }, (x) => { if (x.name === 'NotAllowedError' && e.fuentes[0] && !esVideo(e.fuentes[0])) { e.lista = false; cargar(e); } }); } }
          // iPhone en bajo consumo: si no deja mover el video, se usa la foto de respaldo
          else if (!e.el.paused || (!dentro && e.el.currentTime > 0)) { e.el.pause(); e.negado = false; if (!dentro) e.el.currentTime = 0; }
        }
      }
      return estado;
    },
    pausar() { escenas.forEach((e) => { if (e.el?.tagName === 'VIDEO') e.el.pause(); e.negado = false; }); }
  };
}
