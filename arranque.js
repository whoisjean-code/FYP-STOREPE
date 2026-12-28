/* =====================================================================
   ARRANQUE · FYP CORP
   ---------------------------------------------------------------------
   Lo único que corre antes de pintar la página (va en el <head>, sin defer).
   Deja puestas en <html> las clases de las que depende el primer cuadro, para
   que nada se mueva después, y empieza a bajar el video de la intro.
   Va en un archivo aparte porque la política de seguridad (CSP) no permite
   scripts escritos dentro del HTML.
   ===================================================================== */
(() => {
  'use strict';
  const raiz = document.documentElement;
  raiz.classList.add('js');
  // Con ahorro de datos o señal muy lenta no se cargan la intro en video ni las animaciones 3D (app.js: sinCine)
  const red = navigator.connection || {};
  const liviana = !!red.saveData || /2g/.test(red.effectiveType || '');
  if (liviana) raiz.classList.add('sin-cine');
  const intro = raiz.dataset.intro; // 'fyp' (index.html) o 'pj' (popping-jacky.html)
  if (!intro) return;

  // La intro se ve una vez por sesión, en laptop y en celular
  // (no se salta con "reducir movimiento" del sistema)
  let vista = false;
  try { vista = sessionStorage.getItem(intro + '_intro_vista') === '1'; } catch (e) { /* modo privado: la intro se muestra igual */ }
  if (vista) { raiz.classList.add('no-intro'); return; }

  const vertical = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
  raiz.classList.add('intro-lock', vertical ? 'intro-vertical' : 'intro-horizontal');

  /** Avisa apenas el elemento existe, sin esperar a que termine de leerse la página. */
  const alExistir = (id, fn) => {
    const listo = () => { const el = document.getElementById(id); if (el) fn(el); return !!el; };
    if (listo()) return;
    const mo = new MutationObserver(() => { if (listo()) mo.disconnect(); });
    mo.observe(raiz, { childList: true, subtree: true });
  };
  const bajar = (v, src) => { v.preload = 'auto'; v.src = src; };

  if (intro === 'pj') {
    alExistir('pjIntroVid', (v) => bajar(v, vertical ? 'assets/intro-pj/intro-9x16.mp4' : 'assets/intro-pj/intro-16x9.mp4'));
    return;
  }

  if (liviana) { // intro simple, sin video
    alExistir('introVideo', () => document.getElementById('intro').classList.remove('is-video'));
    return;
  }
  // Se ve al instante el primer cuadro del video mientras este baja
  alExistir('introVideo', (v) => { v.poster = vertical ? 'assets/intro/portada-vertical.webp' : 'assets/intro/portada-horizontal.webp'; });
  // Primero la portada (es lo que Google mide como LCP) y enseguida el video, para que no compitan
  const portada = document.querySelector('link[rel="preload"][as="image"]');
  const src = vertical ? 'assets/intro/intro-vertical.mp4' : 'assets/intro/intro-horizontal.mp4';
  let pedido = false;
  const pedir = () => { if (!pedido) { pedido = true; alExistir('introVideo', (v) => bajar(v, src)); } };
  document.addEventListener('fyp:intro-play', pedir); // app.js ya quiere reproducirlo: no se espera más
  if (!portada || performance.getEntriesByName(portada.href).length) { pedir(); return; } // ya bajó
  portada.addEventListener('load', pedir);
  portada.addEventListener('error', pedir);
  setTimeout(pedir, 800);
})();
