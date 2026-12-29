/* Videos y fotos reales (exportados de Canva) dentro de la animación. Qué archivo va en cada escena se edita
   en REAL_MEDIA (assets/cine/contenido.js). Si no hay archivo, la escena se ve con la animación 3D de siempre. */

import { ESCENAS, V } from './tiempos.js';
import { marco } from './marco.js';

const PRONTO = 6; // segundos de anticipación con que se empieza a bajar cada archivo
const esVideo = (src) => /\.(mp4|webm|mov|m4v)$/i.test(src);
/* La cámara de cada toma: [segundo, x, y, acercamiento]. x, y (0 a 1) es el punto de la imagen que importa cuando se dice cada cosa */
const CAMARA = {
  somos: [[3, .46, .45, 1.02], [8.8, .5, .45, 1.12]], // el contenedor que baja la grúa
  mision: [[8, .47, .6, 1.22], [14.3, .47, .6, 1.1]], // quien lleva las cajas
  directo: [[13.6, .5, .5, 1], [16.2, .5, .5, 1], [19.6, .5, .55, 1.06]], // las dos personas y su apretón de manos
  paises: [[21.9, .56, .45, 1], [24.3, .58, .47, 1.1]], // quien elige la bebida
  ferias: [[23.5, .48, .5, 1], [28.6, .52, .47, 1.08]],
  garantia: [[34.8, .5, .55, 1], [38, .5, .6, 1.12]], // el sello sobre el documento
  boleta: [[37.5, .46, .5, 1], [40, .46, .5, 1.1]], // la boleta pasa de una mano a otra
  clientes: [[39.5, .49, .5, 1], [46, .49, .5, 1.04]], // la bodeguera, la caja y quien entrega
  eventoA: [[51.8, .5, .5, 1], [53.4, .2, .5, 1]], eventoB: [[52, .8, .5, 1]],
  vision: [[54, .5, .55, 1.12], [60.8, .48, .5, 1]], // el camión y el camino que falta
  valores: [[60, .47, .5, 1], [64.6, .47, .5, 1.06]]
};
const suave = (k) => k * k * (3 - 2 * k), lim = (x, a, b) => Math.min(b, Math.max(a, x));
/** Las fotos de los eventos comparten el espacio de la toma: se hacen a un lado cuando la voz nombra la siguiente */
function franja(nombre, t, T) {
  const i = ['eventoA', 'eventoB', 'eventoC'].indexOf(nombre); if (i < 0) return T;
  const b = suave(lim((t - V.enFerias + .3) / .55, 0, 1)), c = suave(lim((t - V.eventos + .3) / .55, 0, 1)), C = c / 3, B = b * (1 - C) / 2, ini = [0, 1 - C - B, 1 - C][i], w = [1 - C - B, B, C][i], aire = i ? 2 : 0;
  return { x: T.x + ini * T.w + aire, y: T.y, w: Math.max(0, w * T.w - aire), h: T.h };
}
/** En horizontal, las dos personas de estas tomas caben si la toma es apaisada */
const APAISADAS = ['directo', 'clientes'];
const espacio = (nombre, t, M, H) => (APAISADAS.includes(nombre) && !M.P ? { ...M.toma, y: H * .12, h: Math.min(H * .69, M.toma.w * .72) } : franja(nombre, t, M.toma));
function encuadre(nombre, t) {
  const l = CAMARA[nombre]; if (!l) return [.5, .5, 1]; if (t <= l[0][0]) return l[0].slice(1);
  const i = l.findIndex((x) => t < x[0]); if (i < 0) return l[l.length - 1].slice(1);
  const [a, b] = [l[i - 1], l[i]], k = suave((t - a[0]) / (b[0] - a[0])); return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * k);
}

export function montarMedios(contenido) {
  const conf = contenido?.REAL_MEDIA || {}, hay = contenido?.disponibles; // la lista la pone copiar-assets.mjs al publicar
  const capa = (c) => { const d = document.createElement('div'); d.className = c; d.setAttribute('aria-hidden', 'true'); return d; };
  const fondo = capa('cine-media'), frente = capa('cine-media cine-media-frente'), estado = {}; let W = 1, H = 1, M = marco(1, 1);
  const escenas = Object.entries(ESCENAS).map(([nombre, [ini, fin, modo]]) => {
    const c = conf[nombre] || {}; estado[nombre] = 0;
    const fuentes = [c.src, c.fallbackSrc].filter((x) => x && (!hay || hay.includes(x)));
    return { nombre, ini, fin, modo, c, fuentes, caja: null, el: null, lista: false, pedida: false };
  }).filter((e) => e.fuentes.length);

  let alLlegar = null; // al retomar en pausa: baja la toma de ese segundo y avisa para pintarla
  function cargar(e) {
    e.pedida = true; const src = e.fuentes.shift(); if (!src) return; // sin más opciones: queda la animación
    const video = esVideo(src), el = document.createElement(video ? 'video' : 'img');
    const recorte = e.modo === 'producto' && !video && e.c.isCutoutPng;
    if (!e.caja) { e.caja = capa(''); (e.modo === 'fondo' ? fondo : frente).append(e.caja); sitio(e); }
    e.caja.className = `cine-medio cine-medio-${e.modo} medio-${e.nombre}${recorte ? ' es-recorte' : ''}`;
    e.caja.replaceChildren(el);
    if (e.modo === 'fondo') { const velo = capa('cine-velo'); velo.style.opacity = e.c.overlayOpacity ?? 0; e.caja.append(velo); if (APAISADAS.includes(e.nombre)) e.caja.append(capa('cine-sombra')); }
    const falla = () => { if (e.el !== el) return; e.lista = false; e.el = null; cargar(e); };
    e.el = el; el.addEventListener('error', falla, { once: true });
    if (video) {
      el.muted = el.defaultMuted = true; el.loop = true; el.playsInline = true; el.preload = 'auto';
      // un video algo más corto que su escena va un poco más lento, para que no se note que vuelve a empezar
      el.addEventListener('loadeddata', () => { el.playbackRate = Math.min(1, Math.max(.75, el.duration / (e.fin - e.ini) || 1)); e.lista = true; alLlegar?.(); }, { once: true });
    } else { el.alt = ''; el.decoding = 'async'; el.addEventListener('load', () => { e.lista = true; alLlegar?.(); }, { once: true }); }
    el.src = src; if (video) el.load(); // el iPhone no baja el video si no se le pide
  }

  const rampa = (t, ini, fin) => suave(lim(Math.min((t - ini) / .4, (fin - t) / .3), 0, 1));
  /** La imagen llena su espacio (z) y se mueve para que el punto que importa quede en el centro */
  function mover(e, t, z) {
    const el = e.el, w0 = el.videoWidth || el.naturalWidth || 16, h0 = el.videoHeight || el.naturalHeight || 9, T = M.toma, base = Math.max(T.w / w0, T.h / h0), k = Math.max(z.w / w0, z.h / h0) / base;
    const [x, y, cerca] = encuadre(e.nombre, t), s = k * cerca, w = w0 * base * s, h = h0 * base * s;
    const medida = W + 'x' + H; if (e.medida !== medida) { e.medida = medida; el.style.width = `${w0 * base}px`; el.style.height = `${h0 * base}px`; }
    el.style.transform = `translate(${(z.x + lim(z.w / 2 - x * w, z.w - w, 0)).toFixed(1)}px, ${(z.y + lim(z.h * .48 - y * h, z.h - h, 0)).toFixed(1)}px) scale(${s.toFixed(4)})`;
  }
  const sitio = (e) => { if (e.modo !== 'producto' || !e.caja) return; const T = M.toma; Object.assign(e.caja.style, { left: `${T.x + T.w * .14}px`, top: `${T.y + T.h * .12}px`, width: `${T.w * .72}px`, height: `${T.h * .76}px` }); };
  return {
    fondo, frente, enPausa(f) { alLlegar = f; },
    medir(w, h, m) { W = w; H = h; M = m; escenas.forEach(sitio); },
    /** ventana: { film, x, y, w, h, r, k }: la toma solo se ve dentro de ese objeto, hasta que el objeto llena su espacio */
    pintar(t, activo, ventana = null) {
      for (const e of escenas) {
        const dentro = t >= e.ini && t < e.fin, abre = ventana?.film === e.nombre ? ventana : null;
        if (!e.pedida && (activo || alLlegar) && t >= e.ini - PRONTO && t < e.fin) cargar(e);
        const sigue = escenas.some((o) => o !== e && o.modo === 'fondo' && Math.abs(o.ini - e.fin) < 1.2 && o.ini < e.fin && o.lista); // la toma siguiente la tapa: no se apaga
        const k = estado[e.nombre] = !e.lista || !dentro ? 0 : abre ? Math.min(1, abre.k * 4) : e.nombre === 'eventoB' || e.nombre === 'eventoC' ? 1 : rampa(t, ['somos', 'garantia', 'boleta'].includes(e.nombre) || e.modo === 'producto' ? e.ini : -9, sigue ? 999 : e.fin);
        if (!e.caja) continue;
        e.caja.style.opacity = k; e.caja.style.visibility = k > 0 ? 'visible' : 'hidden';
        if (e.modo === 'producto') { // flota despacio
          e.caja.style.transform = `translateY(${(Math.sin(t * 1.2) * .8).toFixed(2)}cqh) scale(${(.95 + k * .05).toFixed(3)})`;
        } else if (e.modo === 'fondo' && k > 0) {
          const z = espacio(e.nombre, t, M, H), v = abre && abre.k < 1 ? abre : null, lado = [z.y, z.x + z.w, z.y + z.h, z.x]; // nunca sale de su espacio, así no llega al texto
          if (v) { lado[0] = Math.max(lado[0], v.y - v.h / 2); lado[1] = Math.min(lado[1], v.x + v.w / 2); lado[2] = Math.min(lado[2], v.y + v.h / 2); lado[3] = Math.max(lado[3], v.x - v.w / 2); }
          const c = lado[1] <= lado[3] || lado[2] <= lado[0] ? 'inset(50%)' : `inset(${lado[0].toFixed(1)}px ${(W - lado[1]).toFixed(1)}px ${(H - lado[2]).toFixed(1)}px ${lado[3].toFixed(1)}px round ${(v ? v.r : 0).toFixed(1)}px)`;
          if (e.corte !== c) { e.corte = c; e.caja.style.clipPath = e.caja.style.webkitClipPath = c; }
          if (e.el) mover(e, t, z);
        }
        if (e.el?.tagName === 'VIDEO' && e.lista) {
          if (dentro && activo) { if (e.el.paused && !e.negado) { e.negado = true; e.el.play().then(() => { e.negado = false; }, (x) => { if (x.name === 'NotAllowedError' && e.fuentes[0] && !esVideo(e.fuentes[0])) { e.lista = false; cargar(e); } }); } }
          // iPhone en bajo consumo: si no deja mover el video, se usa la foto de respaldo
          else if (!e.el.paused || (!dentro && e.el.currentTime > 0)) { e.el.pause(); e.negado = false; if (!dentro) e.el.currentTime = 0; }
        }
      }
      return estado;
    },
    pausar() { escenas.forEach((e) => { if (e.el?.tagName === 'VIDEO') e.el.pause(); e.negado = false; }); },
    destruir() { alLlegar = null; escenas.forEach((e) => { e.fuentes = []; if (e.el?.tagName === 'VIDEO') { e.el.removeAttribute('src'); e.el.load(); } }); fondo.remove(); frente.remove(); } // suelta la memoria de cada video
  };
}
