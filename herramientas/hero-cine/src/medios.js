/* Videos y fotos reales (exportados de Canva) dentro de la animación. Qué archivo va en cada escena se edita
   en REAL_MEDIA (assets/cine/contenido.js). Si no hay archivo, la escena se ve con la animación 3D de siempre. */

import { ESCENAS } from './tiempos.js';

const PRONTO = 6; // segundos de anticipación con que se empieza a bajar cada archivo
const esVideo = (src) => /\.(mp4|webm|mov|m4v)$/i.test(src);
/* La cámara de cada toma: [segundo, x, y, acercamiento]. x, y (0 a 1) es el punto de la imagen que importa en ese momento;
   en el celular, que solo ve una parte del ancho, la cámara va de uno a otro */
const CAMARA = {
  somos: [[2, .3, .6, 1.02], [5, .49, .45, 1.12], [8.6, .5, .45, 1.3]], // el contenedor que baja la grúa
  mision: [[8, .46, .5, 1.5], [9.7, .46, .55, 1.1], [14, .46, .55, 1.35]], // quien lleva las cajas
  directo: [[14.2, .2, .36, 1.2], [15.4, .5, .62, 1.55], [16.2, .5, .62, 1.55], [17.3, .75, .36, 1.18], [18.3, .75, .36, 1.18], [19.4, .5, .62, 1.5]], // una persona, la otra y el apretón de manos
  paises: [[19, .44, .4, 1.1], [24, .62, .5, 1.3]],
  ferias: [[23.5, .3, .6, 1.25], [25.3, .22, .6, 1.12], [28.5, .72, .55, 1.25]],
  garantia: [[35, .66, .38, 1.12], [37.5, .66, .4, 1.28], [40, .6, .46, 1.4]], // la caja que se sella
  clientes: [[39.5, .3, .4, 1.2], [42.2, .3, .4, 1.12], [43.3, .5, .55, 1.15], [46, .72, .4, 1.15]], // la bodeguera, la caja y quien entrega
  vision: [[54, .5, .62, 1.35], [56, .5, .55, 1.15], [60.5, .42, .45, 1.02]] // el camión y el camino que falta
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
  /** La imagen llena la pantalla y se mueve para que el punto que importa quede en (ax, ay) */
  function mover(e, t, camara) {
    const el = e.el, w0 = el.videoWidth || el.naturalWidth || 16, h0 = el.videoHeight || el.naturalHeight || 9, k = Math.max(W / w0, H / h0), P = W < H;
    const [x, y, z0] = encuadre(e.nombre, t), z = (P ? z0 : 1 + (z0 - 1) * .5) * camara.z, w = w0 * k * z, h = h0 * k * z, ax = P ? .5 : .62, ay = P ? .3 : .42;
    if (e.medida !== W + 'x' + H) { e.medida = W + 'x' + H; el.style.width = `${w0 * k}px`; el.style.height = `${h0 * k}px`; }
    el.style.transform = `translate(${lim(ax * W - x * w + camara.x, W - w, 0).toFixed(1)}px, ${lim(ay * H - y * h + camara.y, H - h, 0).toFixed(1)}px) scale(${z.toFixed(4)})`;
  }
  return {
    fondo, frente,
    medir(w, h) { W = w; H = h; },
    /** Pone una foto o video dentro de una tarjeta de la interfaz */
    ubicar(nombre, donde) { const e = escenas.find((x) => x.nombre === nombre); if (e) { e.donde = donde; if (e.caja) donde.append(e.caja); } },
    /** ventana: { film, x, y, w, h, r, k }: la toma solo se ve dentro de ese objeto, hasta que el objeto llena la pantalla */
    pintar(t, activo, corre = [0, 0], ventana = null, camara = { x: 0, y: 0, z: 1 }) {
      estado.referencial = 0;
      for (const e of escenas) {
        const dentro = t >= e.ini && t < e.fin, abre = ventana?.film === e.nombre ? ventana : null;
        if (!e.pedida && activo && t >= e.ini - PRONTO && t < e.fin) cargar(e);
        const sigue = escenas.some((o) => o !== e && o.modo === 'fondo' && Math.abs(o.ini - e.fin) < 1.2 && o.ini < e.fin && o.lista); // la toma siguiente la tapa: no se apaga
        const k = estado[e.nombre] = !e.lista || !dentro ? 0 : abre ? Math.min(1, abre.k * 4) : e.modo === 'tarjeta' ? 1 : rampa(t, e.nombre === 'somos' || e.modo === 'producto' || e.nombre === 'garantia' ? e.ini : -9, sigue ? 999 : e.fin);
        if (e.c.referencial) estado.referencial = Math.max(estado.referencial, k);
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
