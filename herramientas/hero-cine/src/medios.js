/* Videos y fotos reales (exportados de Canva) dentro de la animación. Qué archivo va en cada escena se edita
   en REAL_MEDIA (assets/cine/contenido.js). Si no hay archivo, la escena se ve con la animación 3D de siempre. */

import { ESCENAS } from './tiempos.js';

const ANTES = 6; // segundos de anticipación con que se empieza a bajar cada archivo
const AHORRO = !!navigator.connection?.saveData; // con el ahorro de datos encendido se ven las fotos en vez de los videos
const esVideo = (src) => /\.(mp4|webm|mov|m4v)$/i.test(src);

export function montarMedios(contenido) {
  const conf = contenido?.REAL_MEDIA || {}, hay = contenido?.disponibles; // la lista la pone copiar-assets.mjs al publicar
  const capa = (c) => { const d = document.createElement('div'); d.className = c; d.setAttribute('aria-hidden', 'true'); return d; };
  const fondo = capa('cine-media'), frente = capa('cine-media cine-media-frente'), estado = {};
  const escenas = Object.entries(ESCENAS).map(([nombre, [ini, fin, modo]]) => {
    const c = conf[nombre] || {}; estado[nombre] = 0;
    const fuentes = [c.src, c.fallbackSrc].filter((x) => x && (!hay || hay.includes(x)));
    if (AHORRO) fuentes.sort((x, y) => esVideo(x) - esVideo(y));
    return { nombre, ini, fin, modo, c, fuentes, caja: null, el: null, lista: false, pedida: false };
  }).filter((e) => e.fuentes.length);

  function cargar(e) {
    e.pedida = true; const src = e.fuentes.shift(); if (!src) return; // sin más opciones: queda la animación
    const video = esVideo(src), el = document.createElement(video ? 'video' : 'img');
    const recorte = e.modo === 'producto' && !video && e.c.isCutoutPng;
    if (!e.caja) { e.caja = capa(''); (e.modo === 'fondo' ? fondo : frente).append(e.caja); }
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

  const rampa = (t, ini, fin) => { const k = Math.min(1, Math.max(0, Math.min((t - ini) / .5, (fin - t) / .35))); return k * k * (3 - 2 * k); };
  return {
    fondo, frente,
    pintar(t, activo, corre = 0) {
      estado.referencial = estado.film = 0;
      for (const e of escenas) {
        const dentro = t >= e.ini && t < e.fin;
        if (!e.pedida && activo && t >= e.ini - ANTES && t < e.fin) cargar(e);
        const k = estado[e.nombre] = e.lista ? rampa(t, e.ini, e.fin) : 0;
        if (e.modo === 'fondo') estado.film = Math.max(estado.film, k);
        if (e.c.referencial) estado.referencial = Math.max(estado.referencial, k);
        if (!e.caja) continue;
        e.caja.style.opacity = k; e.caja.style.visibility = k > 0 ? 'visible' : 'hidden';
        if (e.modo === 'producto') { // flota despacio y se corre a un lado cuando entra "Pronto, más marcas"
          e.caja.style.transform = `translate(${(-corre * 6).toFixed(2)}cqw, ${(Math.sin(t * 1.4) * 1.4).toFixed(2)}cqh) rotate(${(Math.sin(t * .9) * 1.6).toFixed(2)}deg) scale(${(.86 + k * .14).toFixed(3)})`;
        } else if (e.modo === 'panel') e.caja.style.transform = `translateY(${((1 - k) * 6).toFixed(2)}%)`;
        else if (e.modo === 'fondo' && e.el) e.el.style.transform = `scale(${(1.04 + Math.max(0, t - e.ini) * .012).toFixed(4)})`; // acercamiento lento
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
