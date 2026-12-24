/* =====================================================================
   NAVIDAD · FYP CORP (temporal)
   ---------------------------------------------------------------------
   Nieve, luces bajo el encabezado y el trineo que cruza la pantalla.
   Se apaga sola al terminar el 24 de diciembre de 2026 (hora de Lima):
   pasada esa hora este archivo no agrega nada a la página, y si alguien
   la tiene abierta en ese momento, la animación se desvanece.
   Es solo decoración: no toca textos ni secciones y deja pasar los clics.
   Para retirarla: borrar este archivo, su <script> en cada página, su
   nombre en plataforma/scripts/copiar-assets.mjs y tests/navidad.test.ts.
   ===================================================================== */
(() => {
  'use strict';
  const FIN = Date.parse('2026-12-25T00:00:00-05:00');
  if (Date.now() >= FIN) return;

  const suave = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const celular = window.matchMedia('(max-width: 767px)').matches;
  const azar = (min, max) => min + Math.random() * (max - min);
  const fondo = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  // Guirnalda: un tramo de 160 px que se repite; dos juegos de focos que se alternan.
  const foco = (x, y, color) => `<g transform="translate(${x} ${y})"><rect x="-2.5" y="-3" width="5" height="4" rx="1" fill="#5b4a17"/><ellipse cy="6" rx="4" ry="6" fill="${color}"/><ellipse cx="-1.2" cy="4" rx="1" ry="2" fill="#fff" opacity=".7"/></g>`;
  const tramo = (contenido) => fondo(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="28" viewBox="0 0 160 28">${contenido}</svg>`);
  const CABLE = tramo('<path d="M0 1Q40 18 80 1Q120 18 160 1" fill="none" stroke="#5b4a17" stroke-width="1.5"/>');
  const LUCES_A = tramo(foco(20, 9, '#D92D2D') + foco(100, 9, '#1E9E57'));
  const LUCES_B = tramo(foco(60, 9, '#E8B923') + foco(140, 9, '#2F7FD6'));

  const COPO = '<svg viewBox="-12 -12 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' +
    [0, 60, 120].map((a) => `<path transform="rotate(${a})" d="M0-10V10M-3-8 0-5 3-8M-3 8 0 5 3 8"/>`).join('') + '</g></svg>';

  const reno = (x, nariz) => `<g transform="translate(${x} 0)">
    <g fill="none" stroke="#8A6914" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 47 5 56 0 53M19 48l-3 12-6 2M40 46l9 8 6-3M44 44l12 5 3 6"/>
      <path stroke-width="2" d="M49 14C44 10 43 5 45 0M45 7l-6-3M52 13c0-5 3-8 7-11M54 7l-1-6"/>
    </g>
    <path fill="#B98B1E" d="M10 38c2-7 12-8 20-7 6 0 9-4 12-10 2-5 5-8 9-8 5 0 8 3 13 6 2 2 0 5-3 5l-7 1c-2 7-4 14-8 19-5 6-14 5-22 5-9 0-15-3-14-11z"/>
    <path fill="#8A6914" d="M47 15l-8-1c1 4 4 5 8 4z"/><circle cx="55" cy="18" r="1.3" fill="#2b1f03"/>
    <path fill="#fff" d="M11 36c-4 0-6-3-5-6 3 0 6 2 7 4z"/>
    <path d="M42 24l9 6" stroke="#D92D2D" stroke-width="3"/>
    <circle cx="65" cy="21" r="${nariz ? 3 : 2}" fill="${nariz ? '#E5322D' : '#2b1f03'}"/></g>`;
  const TRINEO = `<svg viewBox="0 0 290 76" width="290" height="76">
    <path d="M84 40C120 50 150 40 178 34M178 34C205 42 235 38 262 32" fill="none" stroke="#8A6914" stroke-width="1.6"/>
    <path fill="#8E5A2B" d="M10 34C4 18 14 6 26 9c9 3 11 14 8 25z"/><path d="M15 13l11-6" stroke="#E8B923" stroke-width="3" stroke-linecap="round"/>
    <path fill="#D92D2D" d="M36 40c0-14 6-22 16-22s16 9 16 22z"/><path fill="#D92D2D" d="M58 25l19 8-2 6-18-5z"/>
    <circle cx="78" cy="37" r="3.5" fill="#fff"/><circle cx="54" cy="13" r="7" fill="#F2C9A1"/>
    <path fill="#fff" d="M50 14c2 3 6 3 11 1 1 7-2 11-6 11s-7-5-5-12z"/>
    <path fill="#D92D2D" d="M46 9C46 1 52-1 58 3l3 5z"/><path fill="#D92D2D" d="M50 2C42 0 38 4 36 9l5 1c3-3 6-3 9-2z"/>
    <rect x="45" y="6.5" width="17" height="4" rx="2" fill="#fff"/><circle cx="37" cy="10" r="3" fill="#fff"/>
    <path fill="#C9A227" d="M4 30c10 6 48 8 62 6 8-1 11-6 18-6 5 0 6 5 3 9-5 8-12 17-24 17H22C10 56 4 44 4 30z"/>
    <path d="M9 38c14 6 50 7 70 1" fill="none" stroke="#fff4cf" stroke-width="2"/>
    <path d="M24 56v9M62 56v9M8 66h70c9 0 14-5 13-11" fill="none" stroke="#8A6914" stroke-width="3" stroke-linecap="round"/>
    ${reno(120, false)}${reno(206, true)}</svg>`;

  const CSS = `
  .nv-capa { position: fixed; inset: 0; z-index: 44; overflow: hidden; pointer-events: none; contain: strict; transition: opacity 1.2s ease; }
  .nv-copo { position: absolute; top: -30px; animation: nvCae linear infinite; }
  .nv-copo svg { display: block; width: 100%; height: 100%; animation: nvMece ease-in-out infinite alternate; }
  .nv-trineo { position: absolute; left: 0; top: 15%; opacity: 0; transform: translateX(-320px); animation: nvVuela 38s linear 1.5s infinite; }
  .nv-trineo svg { display: block; overflow: visible; animation: nvGalopa .9s ease-in-out infinite alternate; }
  .nv-luces { display: block; position: absolute; left: 0; right: 0; top: 100%; height: 28px; pointer-events: none; background: ${CABLE} repeat-x; transition: opacity 1.2s ease; }
  .nv-luces::before, .nv-luces::after { content: ""; position: absolute; inset: 0; background: ${LUCES_A} repeat-x; animation: nvBrilla 1.6s ease-in-out infinite alternate; }
  .nv-luces::after { background-image: ${LUCES_B}; animation-delay: -1.6s; }
  .nv-fuera { opacity: 0; }
  @keyframes nvCae { to { transform: translate3d(var(--dx), calc(100vh + 60px), 0); } }
  @keyframes nvMece { from { transform: translateX(-12px) rotate(-50deg); } to { transform: translateX(12px) rotate(50deg); } }
  @keyframes nvVuela { 0% { opacity: 1; transform: translate(-320px, 40px); } 14% { transform: translate(50vw, -10px); } 28% { opacity: 1; transform: translate(calc(100vw + 40px), 30px); } 28.1%, 100% { opacity: 0; transform: translate(calc(100vw + 40px), 30px); } }
  @keyframes nvGalopa { from { transform: translateY(-4px) rotate(-2deg); } to { transform: translateY(4px) rotate(1deg); } }
  @keyframes nvBrilla { from { opacity: 1; } to { opacity: .3; } }
  @media (max-width: 767px) { .nv-trineo svg { width: 200px; height: auto; } }
  @media print { .nv-capa, .nv-luces { display: none; } }`;

  const piezas = [];
  let apagada = false;

  function apagar() {
    if (apagada || Date.now() < FIN) return;
    apagada = true;
    piezas.forEach((p) => p.classList.add('nv-fuera'));
    setTimeout(() => piezas.forEach((p) => p.remove()), 1300);
  }

  function encender() {
    if (Date.now() >= FIN) return;
    const estilo = document.createElement('style');
    estilo.textContent = CSS;
    document.head.appendChild(estilo);

    const capa = document.createElement('div');
    capa.className = 'nv-capa';
    capa.setAttribute('aria-hidden', 'true');
    const COLORES = ['#8FBCE0', '#D4AF37', '#B7D5EC'];
    // Con "reducir movimiento" quedan pocos copos, más lentos, y sin trineo.
    const cantidad = suave ? 10 : celular ? 20 : 38;
    for (let i = 0; i < cantidad; i++) {
      const copo = document.createElement('i');
      const lado = azar(9, celular ? 17 : 22);
      const dura = azar(11, 20) * (suave ? 1.8 : 1);
      copo.className = 'nv-copo';
      copo.style.cssText = `left:${azar(0, 100)}%;width:${lado}px;height:${lado}px;color:${COLORES[i % 3]};opacity:${azar(.55, .95)};` +
        `--dx:${azar(-60, 60)}px;animation-duration:${dura}s;animation-delay:${-azar(0, dura)}s`;
      copo.innerHTML = COPO;
      copo.firstChild.style.animationDuration = `${azar(2.5, 4.5) * (suave ? 2 : 1)}s`;
      capa.appendChild(copo);
    }
    if (!suave) {
      const trineo = document.createElement('div');
      trineo.className = 'nv-trineo';
      trineo.innerHTML = TRINEO;
      capa.appendChild(trineo);
    }
    document.body.appendChild(capa);
    piezas.push(capa);

    const encabezado = document.querySelector('#navbar, .legal-top');
    if (encabezado) {
      if (getComputedStyle(encabezado).position === 'static') encabezado.style.position = 'relative';
      const luces = document.createElement('span');
      luces.className = 'nv-luces';
      luces.setAttribute('aria-hidden', 'true');
      encabezado.appendChild(luces);
      piezas.push(luces);
    }

    setTimeout(apagar, FIN - Date.now() + 50);
    // Un celular dormido congela el temporizador: se revisa al volver a la página.
    document.addEventListener('visibilitychange', apagar);
  }

  // FYP CORP y POPPING JACKY abren con una intro: se espera a que termine para no quitarle fluidez.
  const enIntro = () => {
    const intro = document.querySelector('#intro, #pjIntro');
    return intro && !document.documentElement.classList.contains('no-intro') ? intro : null;
  };
  const intro = enIntro();
  if (!intro) { encender(); return; }
  const vigia = new MutationObserver(() => {
    if (enIntro()) return;
    vigia.disconnect();
    encender();
  });
  vigia.observe(intro.parentNode, { childList: true });
})();
