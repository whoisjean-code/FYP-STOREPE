/* =====================================================================
   AÑO NUEVO 2027 · FYP CORP (temporal)
   ---------------------------------------------------------------------
   - Apertura (una vez por visita, tras la intro): fuegos artificiales cuyas
     chispas forman el 2026 y lo convierten en 2027. Se cierra al tocar o bajar.
   - Antes de la medianoche de Lima: cuenta regresiva en vivo; quien tenga la
     página abierta ve el 10, 9, 8... y el estallido del 2027.
   - Placa dorada bajo el encabezado (al tocarla se repite la apertura),
     confeti y algún fuego artificial suelto mientras se navega.
   Se apaga sola al terminar el 6 de enero de 2027 (hora de Lima).
   No toca textos ni secciones, y el confeti deja pasar los clics.
   Para retirarla: borrar este archivo, su <script> en cada página, su nombre
   en plataforma/scripts/copiar-assets.mjs, next.config.ts y .gitignore, y tests/ano-nuevo.test.ts.
   ===================================================================== */
(() => {
  'use strict';
  const MEDIANOCHE = Date.parse('2027-01-01T00:00:00-05:00');
  const FIN = Date.parse('2027-01-07T00:00:00-05:00');
  if (Date.now() >= FIN) return;

  const suave = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const celular = window.matchMedia('(max-width: 767px)').matches;
  const raizHtml = document.documentElement;
  const azar = (min, max) => min + Math.random() * (max - min);
  const uno = (lista) => lista[Math.floor(Math.random() * lista.length)];
  // Mientras dura la apertura el puerto 3D del inicio espera (initPuerto en app.js): así no compiten por el equipo
  raizHtml.classList.add('an-abierto');
  const liberar = () => { raizHtml.classList.remove('an-abierto'); document.dispatchEvent(new Event('fyp:ano-nuevo-fin')); };
  const faltan = () => MEDIANOCHE - Date.now();
  const reloj = () => {
    const s = Math.max(0, Math.ceil(faltan() / 1000));
    return [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':');
  };
  const ocupado = () => raizHtml.classList.contains('cine-abierto') || !!document.querySelector('dialog[open]') ||
    /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement ? document.activeElement.tagName : '');

  const CSS = `
  .an-show { position: fixed; inset: 0; z-index: 95; overflow: hidden; background: rgba(5,4,2,.97); opacity: 0; transition: opacity .45s ease; cursor: pointer; }
  .an-show.is-on { opacity: 1; }
  .an-show canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .an-texto { position: absolute; left: 1rem; right: 1rem; top: calc(50% + min(17vw, 9.5rem)); text-align: center; color: #FBF6E9; font-family: "Plus Jakarta Sans", "Jakarta respaldo", sans-serif; opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s cubic-bezier(.2,.8,.2,1); }
  .an-texto.is-on { opacity: 1; transform: none; }
  .an-texto b { display: block; font-weight: 800; font-size: clamp(1.7rem, 7vw, 3.4rem); line-height: 1.15; letter-spacing: -.02em; }
  .an-texto span { display: block; margin-top: .5rem; color: #F1D27A; font-weight: 700; font-size: clamp(1rem, 4vw, 1.5rem); font-variant-numeric: tabular-nums; }
  .an-saltar { position: absolute; right: 1.25rem; bottom: max(1.25rem, env(safe-area-inset-bottom)); height: 2.75rem; padding: 0 1.1rem; border-radius: 999px; border: 1px solid rgba(241,210,122,.6); background: #0A0A0A; color: #F1D27A; font-weight: 800; font-size: .8rem; }
  .an-placa { position: absolute; left: 50%; top: 100%; transform: translateX(-50%); display: flex; align-items: center; gap: .4rem; height: 1.65rem; padding: 0 .85rem; white-space: nowrap; border: 1px solid #D4AF37; border-top: 0; border-radius: 0 0 .8rem .8rem; background: #0A0A0A; color: #F1D27A; font: 800 .72rem/1 "Plus Jakarta Sans", "Jakarta respaldo", sans-serif; font-variant-numeric: tabular-nums; cursor: pointer; transform-origin: 50% 0; animation: anBaja .7s cubic-bezier(.2,.9,.3,1.3) both; }
  .an-placa::after { content: ""; position: absolute; inset: 0 -.5rem -.9rem; }
  .an-placa svg { width: .8rem; height: .8rem; animation: anGira 5s linear infinite; }
  #navbar:has([aria-expanded="true"]) .an-placa { visibility: hidden; }
  .an-capa { position: fixed; inset: 0; z-index: 44; overflow: hidden; pointer-events: none; contain: strict; transition: opacity 1.2s ease; }
  .an-capa canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .an-papel { position: absolute; top: -40px; animation: anCae linear infinite; }
  .an-papel i { display: block; width: 100%; height: 100%; border-radius: 1px; background: var(--c); animation: anVoltea linear infinite; }
  .cine-abierto .an-capa { visibility: hidden; }
  .an-fuera { opacity: 0; }
  @keyframes anBaja { from { transform: translateX(-50%) scaleY(0); } to { transform: translateX(-50%); } }
  @keyframes anGira { to { transform: rotate(360deg); } }
  @keyframes anCae { to { transform: translate3d(var(--dx), calc(100vh + 80px), 0); } }
  @keyframes anVoltea { from { transform: rotate3d(1,.6,.3,0deg); } to { transform: rotate3d(1,.6,.3,360deg); } }
  @media (prefers-reduced-motion: reduce) { .an-placa, .an-placa svg { animation: none; } .an-texto { transform: none; } }
  @media print { .an-capa, .an-placa, .an-show { display: none; } }`;

  /* ---------- Lienzo: chispas, cohetes y perlas ---------- */
  const ORO = ['#F1D27A', '#D4AF37', '#FFF3CC'];
  const FIESTA = [...ORO, '#FF5A4E', '#4FD58A'];
  const SOBRE_CLARO = ['#B98B1E', '#D4AF37', '#D92D2D', '#1E9E57'];
  const brillos = {};
  function brillo(color) {
    if (brillos[color]) return brillos[color];
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, '#fff'); r.addColorStop(.22, color); r.addColorStop(.45, color + '55'); r.addColorStop(1, color + '00');
    g.fillStyle = r; g.fillRect(0, 0, 32, 32);
    return (brillos[color] = c);
  }

  function lienzo(padre) {
    const c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    padre.appendChild(c);
    const g = c.getContext('2d');
    const L = { c, g, w: 0, h: 0, chispas: [], cohetes: [] };
    L.medir = () => {
      const escala = Math.min(window.devicePixelRatio || 1, celular ? 2 : 1.5);
      L.w = c.clientWidth; L.h = c.clientHeight;
      c.width = L.w * escala; c.height = L.h * escala;
      g.setTransform(escala, 0, 0, escala, 0, 0);
    };
    L.medir();
    return L;
  }

  /* Un estallido: "flor" redonda, "sauce" que cae lento o "perlas" gruesas como las del boba */
  function estallar(L, x, y, colores, fuerza, tipo) {
    const n = Math.round((tipo === 'perlas' ? 26 : 64) * (celular ? .7 : 1));
    const c1 = uno(colores), c2 = uno(colores);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + azar(-.05, .05);
      const v = fuerza * (i % 2 ? 1 : .6) * azar(.88, 1.08);
      L.chispas.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, color: i % 2 ? c1 : c2, edad: 0,
        vida: tipo === 'sauce' ? azar(1.5, 2.1) : azar(.9, 1.4), cae: tipo === 'sauce' ? 70 : 110,
        lado: tipo === 'perlas' ? azar(13, 19) : azar(5, 9),
      });
    }
  }
  function lanzar(L, x, y, colores, fuerza) {
    L.cohetes.push({ x: x + azar(-30, 30), y: L.h + 10, x1: x, y1: y, t: 0, colores, fuerza, x0: x + azar(-60, 60) });
  }
  function mover(L, dt) {
    L.cohetes = L.cohetes.filter((k) => {
      k.t += dt / .62;
      const e = 1 - (1 - Math.min(1, k.t)) ** 2;
      k.x = k.x0 + (k.x1 - k.x0) * e; k.y = L.h + 10 + (k.y1 - L.h - 10) * e;
      if (k.t < 1) return true;
      estallar(L, k.x1, k.y1, k.colores, k.fuerza, uno(['flor', 'flor', 'sauce', 'perlas']));
      return false;
    });
    const freno = Math.exp(-1.9 * dt);
    L.chispas = L.chispas.filter((s) => {
      s.edad += dt; s.vx *= freno; s.vy = s.vy * freno + s.cae * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
      return s.edad < s.vida;
    });
  }
  function pintar(L) {
    const { g } = L;
    for (const k of L.cohetes) g.drawImage(brillo('#F1D27A'), k.x - 6, k.y - 6, 12, 12);
    for (const s of L.chispas) {
      const q = 1 - s.edad / s.vida;
      g.globalAlpha = Math.min(1, q * 1.6);
      const l = s.lado * (.5 + q * .5);
      g.drawImage(brillo(s.color), s.x - l / 2, s.y - l / 2, l, l);
    }
    g.globalAlpha = 1;
  }

  /* ---------- Apertura a pantalla completa ---------- */
  let show = null; // { cerrar, final }

  /* Puntos que dibujan un número; cada cifra ocupa una celda fija para que solo cambie la que cambia */
  function puntosDe(texto, w, h) {
    const alto = Math.min(w * .9 / (.66 * Math.max(texto.length, 3)), h * .42, 330);
    const celda = alto * .66;
    const c = document.createElement('canvas');
    c.width = Math.ceil(celda * texto.length); c.height = Math.ceil(alto);
    const g = c.getContext('2d', { willReadFrequently: true });
    g.font = `800 ${alto}px "Plus Jakarta Sans", Arial, sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    [...texto].forEach((l, i) => g.fillText(l, celda * (i + .5), alto * .53));
    const paso = alto / (celular ? 26 : 34), datos = g.getImageData(0, 0, c.width, c.height).data, puntos = [];
    const ox = w / 2 - c.width / 2, oy = h * .44 - alto / 2;
    for (let y = paso / 2; y < c.height; y += paso) {
      for (let x = paso / 2; x < c.width; x += paso) {
        if (datos[(Math.floor(y) * c.width + Math.floor(x)) * 4 + 3] > 120) puntos.push({ x: ox + x, y: oy + y });
      }
    }
    return { puntos, lado: paso * 1.9, cifra: (i) => ({ x: ox + celda * (i + .5), y: oy + alto / 2 }) };
  }

  function abrirShow(modo) {
    if (show) show.cerrar(true);
    const caja = document.createElement('div');
    caja.className = 'an-show';
    caja.innerHTML = '<div class="an-texto" role="status"><b></b><span></span></div><button type="button" class="an-saltar">Saltar →</button>';
    document.body.appendChild(caja);
    const L = lienzo(caja);
    caja.prepend(L.c);
    const texto = caja.querySelector('.an-texto'), titulo = texto.querySelector('b'), linea = texto.querySelector('span');
    let polvo = [], lado = 9, actual = '', cifras = null, t = 0, guion = [], antes = 0, cuadro = 0, vivo = true, cuenta = modo === 'final' ? 11 : 0;

    /* Lleva las partículas a un número; si faltan nacen de los estallidos y si sobran salen como chispas */
    function formar(nuevo) {
      actual = nuevo;
      const f = puntosDe(nuevo, L.w, L.h);
      cifras = f; lado = f.lado;
      const libres = new Map(f.puntos.map((p) => [`${Math.round(p.x)},${Math.round(p.y)}`, p]));
      const sueltas = [];
      for (const p of polvo) {
        const k = `${Math.round(p.tx)},${Math.round(p.ty)}`;
        if (libres.has(k)) libres.delete(k); else sueltas.push(p);
      }
      const destinos = [...libres.values()].sort(() => Math.random() - .5);
      for (const d of destinos) {
        let p = sueltas.pop();
        if (!p) {
          const o = L.chispas.length ? uno(L.chispas) : { x: azar(0, L.w), y: L.h };
          p = { x: o.x, y: o.y, vx: azar(-200, 200), vy: azar(-200, 200), color: uno(ORO), fase: azar(0, 6.3) };
          polvo.push(p);
        } else if (!suave) { p.vx += azar(-600, 600); p.vy += azar(-600, 300); }
        p.tx = d.x; p.ty = d.y;
        if (suave) { p.x = d.x; p.y = d.y; p.vx = p.vy = 0; }
      }
      if (sueltas.length) { soltar(sueltas, 260); const fuera = new Set(sueltas); polvo = polvo.filter((p) => !fuera.has(p)); }
    }
    function soltar(lista, fuerza) {
      if (suave) return;
      for (const p of lista) {
        const a = Math.atan2(p.y - L.h * .44, p.x - L.w / 2) + azar(-.5, .5), v = fuerza * azar(.3, 1.3);
        L.chispas.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, color: p.color, edad: 0, vida: azar(.8, 1.5), cae: 160, lado: lado * .8 });
      }
    }
    const decir = (a, b) => { titulo.textContent = a; linea.textContent = b; texto.classList.add('is-on'); };
    const fuerza = () => Math.min(L.w, 900) * azar(.42, .62);
    const cohete = (x, y) => { if (!suave) lanzar(L, L.w * x, L.h * y, FIESTA, fuerza()); };
    const final = (en) => [
      [en, () => { texto.classList.remove('is-on'); soltar(polvo, Math.max(L.w, 700) * .8); if (!suave) polvo = []; }],
      [en + .9, () => cerrar()],
    ];
    const lluvia = (desde, hasta) => {
      const r = [];
      for (let s = desde, i = 0; s < hasta; s += .38, i++) r.push([s, () => cohete(i % 2 ? azar(.06, .36) : azar(.64, .94), i % 3 ? azar(.1, .24) : azar(.68, .84))]);
      return r;
    };
    const llegada = (en) => [
      [en, () => {
        if (!suave && cifras && actual.length === 4) { const p = cifras.cifra(3); estallar(L, p.x, p.y, FIESTA, fuerza(), 'flor'); }
        formar('2027');
      }],
      [en + .55, () => decir('Feliz Año Nuevo', 'Gracias por ser parte de FYP CORP')],
      ...lluvia(en + .3, en + 3.6), ...final(en + 4.1),
    ];
    const comienzo = [[.05, () => { cohete(.25, .36); cohete(.75, .36); }], [.2, () => cohete(.5, .28)], [.75, () => formar('2026')]];

    if (modo === 'antes') {
      guion = [...comienzo, [1.3, () => decir('El 2027 está por llegar', reloj())], ...lluvia(1.4, 4.6), ...final(5)];
    } else if (modo === 'despues') guion = [...comienzo, ...llegada(1.9)];
    const ordenar = () => guion.sort((a, b) => a[0] - b[0]);
    ordenar();

    function paso(ahora) {
      if (!vivo) return;
      // Tiempo real: en un equipo lento se ven menos cuadros, pero dura lo mismo
      const dt = Math.min(.3, antes ? (ahora - antes) / 1000 : .016);
      antes = ahora; t += dt;
      if (cuenta) { // 10, 9, 8... con la hora real
        const n = Math.ceil(faltan() / 1000);
        if (n <= 0) { cuenta = 0; texto.classList.remove('is-on'); guion = llegada(t); ordenar(); }
        else if (n < cuenta) { cuenta = n; formar(String(n)); decir('Adiós 2026', 'Bienvenido 2027'); cohete(azar(.1, .9), azar(.1, .2)); }
      } else if (modo === 'antes' && texto.classList.contains('is-on')) {
        const r = reloj();
        if (linea.textContent !== r) linea.textContent = r;
      }
      while (guion.length && guion[0][0] <= t) { guion.shift()[1](); if (!vivo) return; }

      const { g } = L;
      g.globalCompositeOperation = 'destination-out'; // estela: lo anterior se apaga de a pocos
      g.fillStyle = `rgba(0,0,0,${1 - Math.exp(-13 * dt)})`;
      g.fillRect(0, 0, L.w, L.h);
      g.globalCompositeOperation = 'lighter';
      mover(L, dt);
      pintar(L);
      g.globalCompositeOperation = 'source-over';
      const pasos = Math.ceil(dt / .02), h = dt / pasos, freno = Math.exp(-9 * h), onda = (t * 1.1 % 2.2) * L.w;
      for (const p of polvo) {
        for (let i = 0; i < pasos; i++) {
          p.vx = (p.vx + (p.tx - p.x) * 90 * h) * freno; p.vy = (p.vy + (p.ty - p.y) * 90 * h) * freno;
          p.x += p.vx * h; p.y += p.vy * h;
        }
        const luz = Math.max(0, 1 - Math.abs(p.x + p.y * .4 - onda) / 90); // reflejo que recorre el número
        const l = lado * (1 + luz * .55 + Math.sin(t * 5 + p.fase) * .1);
        g.drawImage(brillo(luz > .4 ? '#FFF3CC' : p.color), p.x - l / 2, p.y - l / 2, l, l);
      }
      cuadro = requestAnimationFrame(paso);
    }

    const alMedir = () => { L.medir(); if (actual && polvo.length) { polvo.forEach((p) => { p.tx = p.ty = -1; }); formar(actual); } };
    const porGesto = () => cerrar();
    const porTecla = (e) => { if (!['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) cerrar(); };
    function cerrar(ya) {
      if (!vivo) return;
      vivo = false; show = null;
      liberar();
      window.removeEventListener('resize', alMedir);
      document.removeEventListener('keydown', porTecla);
      caja.style.pointerEvents = 'none';
      caja.classList.remove('is-on');
      cancelAnimationFrame(cuadro);
      if (ya) caja.remove(); else setTimeout(() => caja.remove(), 480);
    }
    caja.addEventListener('click', porGesto);
    caja.addEventListener('wheel', porGesto, { passive: true });
    caja.addEventListener('touchmove', porGesto, { passive: true });
    document.addEventListener('keydown', porTecla);
    window.addEventListener('resize', alMedir);
    show = { cerrar, final: modo === 'final' };
    requestAnimationFrame(() => caja.classList.add('is-on'));
    cuadro = requestAnimationFrame(paso);
  }

  /* ---------- Mientras se navega: placa, confeti y fuegos sueltos ---------- */
  const piezas = [];
  let relojPlaca = 0, relojFuegos = 0, apagada = false, finalVisto = false;

  function ponerPlaca() {
    const barra = document.querySelector('#navbar, .legal-top');
    if (!barra) return;
    if (getComputedStyle(barra).position === 'static') barra.style.position = 'relative';
    const placa = document.createElement('button');
    placa.type = 'button';
    placa.className = 'an-placa';
    placa.setAttribute('aria-label', 'Ver la animación de Año Nuevo');
    const ESTRELLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg>';
    const rotular = () => {
      if (faltan() > 0) return false;
      placa.innerHTML = `${ESTRELLA}<span>Feliz 2027</span>${ESTRELLA}`;
      return true;
    };
    if (!rotular()) {
      placa.innerHTML = `${ESTRELLA}<span>2027 en</span><span class="notranslate" translate="no">${reloj()}</span>`;
      const hora = placa.lastChild;
      relojPlaca = setInterval(() => {
        const ms = faltan();
        if (ms <= 0) { clearInterval(relojPlaca); rotular(); return; }
        hora.textContent = reloj();
        if (ms <= 10500 && !(show && show.final) && !finalVisto && !document.hidden && !ocupado()) { finalVisto = true; abrirShow('final'); }
      }, 250);
    }
    placa.addEventListener('click', () => abrirShow(faltan() > 0 ? 'antes' : 'despues'));
    barra.appendChild(placa);
    piezas.push(placa);
  }

  function ponerConfeti() {
    const capa = document.createElement('div');
    capa.className = 'an-capa';
    capa.setAttribute('aria-hidden', 'true');
    const cantidad = suave ? 6 : celular ? 14 : 28;
    for (let i = 0; i < cantidad; i++) {
      const p = document.createElement('div'), dura = azar(10, 18) * (suave ? 2 : 1);
      p.className = 'an-papel';
      p.style.cssText = `left:${azar(0, 100)}%;width:${azar(5, 9)}px;height:${i % 4 ? azar(9, 15) : azar(20, 30)}px;--c:${SOBRE_CLARO[i % 6 > 3 ? 1 : i % 4]};` +
        `--dx:${azar(-80, 80)}px;animation-duration:${dura}s;animation-delay:${-azar(0, dura)}s`;
      p.innerHTML = `<i style="animation-duration:${azar(2, 4.5) * (suave ? 3 : 1)}s"></i>`;
      capa.appendChild(p);
    }
    document.body.appendChild(capa);
    piezas.push(capa);
    if (suave) return;

    // Cada tanto, un par de fuegos a los costados; el lienzo descansa entre uno y otro
    const L = lienzo(capa);
    let antes = 0;
    const paso = (ahora) => {
      const dt = Math.min(.05, antes ? (ahora - antes) / 1000 : .016);
      antes = ahora;
      mover(L, dt);
      L.g.clearRect(0, 0, L.w, L.h);
      pintar(L);
      if (L.cohetes.length || L.chispas.length) requestAnimationFrame(paso); else antes = 0;
    };
    relojFuegos = setInterval(() => {
      if (document.hidden || show || ocupado() || L.cohetes.length || L.chispas.length) return;
      L.medir();
      const f = Math.min(L.w, 900) * .3;
      lanzar(L, L.w * azar(.08, .25), L.h * azar(.2, .42), SOBRE_CLARO, f);
      lanzar(L, L.w * azar(.75, .92), L.h * azar(.2, .42), SOBRE_CLARO, f);
      requestAnimationFrame(paso);
    }, 9000);
  }

  function apagar() {
    if (apagada || Date.now() < FIN) return;
    apagada = true;
    clearInterval(relojPlaca); clearInterval(relojFuegos);
    piezas.forEach((p) => p.classList.add('an-fuera'));
    setTimeout(() => piezas.forEach((p) => p.remove()), 1300);
  }

  function encender() {
    if (Date.now() >= FIN) { liberar(); return; }
    const estilo = document.createElement('style');
    estilo.textContent = CSS;
    document.head.appendChild(estilo);
    ponerPlaca();
    ponerConfeti();

    // La apertura sale una vez por visita, y otra vez si ya llegó el 2027. En las páginas legales, solo al tocar la placa
    const modo = faltan() > 0 ? 'antes' : 'despues';
    let vista = false;
    try { vista = sessionStorage.getItem('fyp_ano_nuevo') === modo; sessionStorage.setItem('fyp_ano_nuevo', modo); } catch (e) { /* modo privado */ }
    if (!vista && !(modo === 'antes' && faltan() < 17000) && document.getElementById('navbar') && !ocupado()) abrirShow(modo);
    else liberar();

    setInterval(apagar, 60000);
    // Un celular dormido congela los temporizadores: se revisa al volver a la página.
    document.addEventListener('visibilitychange', apagar);
  }

  // FYP CORP y POPPING JACKY abren con una intro: se espera a que termine para no quitarle fluidez.
  const enIntro = () => {
    const intro = document.querySelector('#intro, #pjIntro');
    return intro && !raizHtml.classList.contains('no-intro') ? intro : null;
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
