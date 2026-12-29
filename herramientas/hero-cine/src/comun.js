/* Lo que comparten los videos interactivos (red.js y comprar.js): piezas 3D, sonido, perlas, reloj,
   subtítulos y las preguntas que detienen el video hasta que el visitante elige (si nadie toca, elige solo). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import gsap from 'gsap';
import { lienzo, degradado, letra, cabe, tienda2D, lamina, entorno, compilar } from './cine.js';

export const ORO = '#D4AF37', CLARO = '#F1D27A', CREMA = '#FAF6EC', NEGRO = '#0A0A0A';
const { clamp } = THREE.MathUtils;
export const SABORES = [
  { n: 'Fresa Pitahaya', id: 'fresa', c: '#F08A92', p: ['#F2707E', '#F08A92', '#FFB3B8'] }, { n: 'Mango Maracuyá', id: 'mango', c: '#F6B24A', p: ['#F6A04A', '#F6B24A', '#FFD27A'] },
  { n: 'Lychee', id: 'lychee', c: '#6FC4EE', p: ['#6FC4EE', '#A6DDF7', '#4FA9DB'] }, { n: 'Durazno', id: 'durazno', c: '#B5DC63', p: ['#B5DC63', '#D3EB92', '#F3B77A'] }
];

/* ---------- Piezas ---------- */
export const mover = (g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => { if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry); return g.translate(x, y, z); };
export const cubo = (w, h, d, x, y, z, r = .03) => mover(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), x, y, z);
export const tubo = (pts, r, cierra = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), cierra, 'catmullrom', .05), pts.length * 10, r, 7, cierra);
export const torno = (pts, n = 24) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), n);

/* Junta las piezas de un mismo material: cada negocio se dibuja con pocas llamadas */
export function armar(piezas) {
  const g = new THREE.Group(), porMat = new Map();
  piezas.forEach(([m, geo]) => { const q = geo.index ? geo.toNonIndexed() : geo; Object.keys(q.attributes).forEach((k) => { if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); }); if (!porMat.has(m)) porMat.set(m, []); porMat.get(m).push(q); });
  porMat.forEach((lista, m) => g.add(new THREE.Mesh(mergeGeometries(lista), m)));
  return g;
}

/* El adorno del techo dice qué negocio es, incluso de lejos (base en y = 0, cerca de 0,75 de alto) */
export const ADORNOS = {
  carrito: (m) => [
    [m.oro, tubo([[-.46, .68, 0], [-.32, .68, 0], [-.2, .22, 0], [.3, .22, 0]], .03)],
    ...[-.15, .15].flatMap((z) => [[m.oro, tubo([[-.29, .56, z], [.42, .56, z], [.3, .28, z], [-.21, .28, z], [-.29, .56, z]], .022)], [m.oro, tubo([[-.25, .42, z], [.36, .42, z]], .016)]]),
    ...[-.08, .08, .24].flatMap((x) => [-.15, .15].map((z) => [m.oro, tubo([[x, .28, z], [x, .56, z]], .013)])),
    [m.crema, cubo(.2, .24, .2, -.06, .47, 0)], [m.oro, cubo(.2, .32, .2, .18, .5, 0)],
    ...[-.14, .24].flatMap((x) => [-.13, .13].map((z) => [m.crema, mover(new THREE.TorusGeometry(.055, .026, 8, 16), x, .08, z)]))
  ],
  copa: (m) => [
    [m.oro, torno([[0, 0], [.2, 0], [.2, .03], [.035, .06], [.03, .34], [.06, .38], [.27, .74], [.25, .74], [.05, .41], [0, .4]])],
    [m.jugo, torno([[0, .43], [.05, .43], [.2, .67], [0, .67]])], [m.crema, tubo([[.02, .5, 0], [.24, .95, 0]], .016)],
    [m.jugo, mover(new THREE.SphereGeometry(.07, 14, 10), -.08, .72, .05)], [m.oro, mover(new THREE.SphereGeometry(.06, 14, 10), .06, .72, .08)]
  ],
  bolsa: (m) => [
    [m.crema, cubo(.56, .5, .26, 0, .25, 0, .04)], [m.oro, cubo(.58, .07, .28, 0, .47, 0, .02)],
    ...[-.09, .09].map((z) => [m.oro, tubo([[-.15, .46, z], [-.14, .64, z], [0, .73, z], [.14, .64, z], [.15, .46, z]], .022)]),
    [m.oro, mover(new THREE.CylinderGeometry(.1, .1, .02, 24), 0, .22, .135, 0, Math.PI / 2)]
  ],
  taza: (m) => [
    [m.oro, torno([[0, 0], [.32, .02], [.36, .06], [0, .05]])], [m.crema, torno([[0, .06], [.15, .06], [.24, .16], [.28, .42], [.25, .42], [.2, .2], [0, .16]])],
    [m.oro, mover(new THREE.TorusGeometry(.1, .03, 8, 18), .32, .26, 0)], [m.cafe, mover(new THREE.CylinderGeometry(.25, .25, .01, 24), 0, .37, 0)],
    ...[-.08, .08].map((x) => [m.oro, tubo([[x, .5, 0], [x + .05, .59, 0], [x - .05, .69, 0], [x, .79, 0]], .016)])
  ],
  cajas: (m) => [
    [m.oro, cubo(.34, .3, .32, -.2, .15, 0)], [m.oro, cubo(.34, .3, .32, .19, .15, .02)], [m.oro, cubo(.34, .3, .32, 0, .455, 0)],
    ...[-.2, .19, 0].map((x, i) => [m.cinta, cubo(.07, .305, .325, x, i < 2 ? .15 : .455, i === 1 ? .02 : 0, .005)])
  ],
  mas: (m) => [[m.oro, cubo(.62, .17, .17, 0, .4, 0, .05)], [m.oro, cubo(.17, .62, .17, 0, .4, 0, .05)]]
};

/* ---------- Sonido: voz por frases, música en bucle y efectos de cada toque ---------- */
export function crearSonido(base, v, archivo, FRASES) {
  let ctx = null, voz = null, musica = null, gM, gV, gE, pista = null, frase = null, listo = null;
  const traer = async (n) => { const r = await fetch(`${base}cine/${n}.mp3?v=${v}`); if (!r.ok) throw new Error(n); const d = await r.arrayBuffer(); return new Promise((ok, mal) => ctx.decodeAudioData(d, ok, mal)); };
  const callar = () => { if (frase) { try { frase.stop(); } catch (e) { /* ya había terminado */ } frase = null; } };
  return {
    get reloj() { return ctx && ctx.state === 'running' ? ctx.currentTime : null; },
    // Se llama desde el toque del visitante: así el navegador permite el sonido
    get trabado() { return !!ctx && ctx.state !== 'running'; }, despertar() { if (ctx) ctx.resume().catch(() => {}); },
    preparar() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)(); if (navigator.audioSession) navigator.audioSession.type = 'playback'; // en iPhone suena aunque esté en silencio
        gM = ctx.createGain(); gV = ctx.createGain(); gE = ctx.createGain(); gM.gain.value = .32; gE.gain.value = .5; [gM, gV, gE].forEach((g) => g.connect(ctx.destination));
      }
      const r = ctx.resume(); if (!listo) listo = Promise.all([traer(archivo), traer('red-musica')]).then(([a, b]) => { voz = a; musica = b; }).catch(() => { listo = null; });
      return Promise.all([r, listo]);
    },
    musica(si) {
      if (!ctx || !musica) return; if (pista) { pista.stop(ctx.currentTime + .3); pista = null; } if (!si) return;
      pista = ctx.createBufferSource(); pista.buffer = musica; pista.loop = true; pista.loopStart = 1; pista.loopEnd = 17; pista.connect(gM); pista.start(0, 1); gM.gain.setTargetAtTime(.32, ctx.currentTime, .2);
    },
    hablar(i, desde = 0) {
      if (!voz) return; callar(); const [a, d] = FRASES[i]; if (desde >= d) return; frase = ctx.createBufferSource(); frase.buffer = voz; frase.connect(gV); frase.start(0, a + desde, d - desde + .12);
      const t = ctx.currentTime; gM.gain.cancelScheduledValues(t); gM.gain.setTargetAtTime(.16, t, .08); gM.gain.setTargetAtTime(.32, t + d - desde, .25);
    },
    callar,
    bajar() { if (ctx) gM.gain.setTargetAtTime(0, ctx.currentTime, .35); },
    nota(f, fin = f, dur = .14, fuerza = .3) { if (!ctx || ctx.state !== 'running') return; const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(fin, t + dur); g.gain.setValueAtTime(fuerza, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(gE); o.start(); o.stop(t + dur + .02); },
    pausar() { if (ctx) ctx.suspend(); }, cerrar() { callar(); if (ctx) ctx.close().catch(() => {}); ctx = null; }, seguir() { return ctx ? ctx.resume() : null; }
  };
}

/* ---------- Escenario: cámara, luces, fondo, textos y botones ---------- */
export const linea = (n, html, c = '') => `<span class="cine-m"><span class="cine-l ${c}" data-l="${n}">${html}</span></span>`;
export const rot = (...l) => `<div class="cine-rot red-rot">${l.join('')}</div>`;
export const fuentes = () => Promise.all(['500', '700', '800'].map((w) => document.fonts.load(`${w} 40px "Plus Jakarta Sans"`))).catch(() => {});

/* S: los números que mueve la línea de tiempo (siempre con fondo y destello) */
export function crearEscenario(raiz, op, { textos, clase = '', S }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.captura });
  renderer.setClearColor(NEGRO); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const canvas = renderer.domElement; canvas.className = 'cine-lienzo'; canvas.setAttribute('aria-hidden', 'true');
  const capa = document.createElement('div'); capa.className = `cine-capa red-capa notranslate ${clase}`; capa.setAttribute('aria-hidden', 'true');
  capa.innerHTML = textos + '<div class="cine-destello"></div><p class="cine-sub"><span></span></p>';
  raiz.append(canvas, capa);
  const $ = (s) => capa.querySelector(s);

  const escena = new THREE.Scene(); escena.environment = entorno(renderer);
  const camara = new THREE.PerspectiveCamera(30, 1, .1, 80);
  const foco = new THREE.DirectionalLight('#ffe9b8', 1.7); foco.position.set(-4, 6, 8); escena.add(foco);

  /* Materiales */
  const met = (color, metalness, roughness, extra) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  const M = {
    oro: met('#E0B63C', 1, .25), oscuro: met('#1c160d', .75, .38), crema: met('#F3EAD2', .05, .5), cinta: met('#14110a', .3, .45), vidrio: met('#0c0b09', .9, .08),
    jugo: met('#F2707E', .1, .15, { emissive: '#7a1f2c', emissiveIntensity: .7 }), cafe: met('#4a2a12', .1, .3), goma: met('#2b2720', .3, .55)
  };
  const plano = (map, extra) => new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false, ...extra });
  const suma = (extra) => ({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, ...extra });
  const halo = lienzo(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(.18, 'rgba(255,205,105,.6)'); g.addColorStop(.5, 'rgba(212,160,50,.14)'); g.addColorStop(1, 'rgba(212,160,50,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const brillo = (color = '#fff') => new THREE.Sprite(new THREE.SpriteMaterial(suma({ map: halo, color })));
  const texDe = (img) => { const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const grupoEn = () => { const g = new THREE.Group(); escena.add(g); g.visible = false; return g; };

  /* Fondo y polvo dorado, como en el inicio */
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), new THREE.MeshBasicMaterial({ map: lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(150,108,30,.55)'); g.addColorStop(.45, 'rgba(90,64,18,.2)'); g.addColorStop(1, 'rgba(10,10,10,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, toneMapped: false }));
  fondo.position.set(0, -1, -11); fondo.renderOrder = -5; escena.add(fondo);
  const NP = 200, polvoG = new THREE.BufferGeometry(), sem = Array.from({ length: NP * 3 }, (_, i) => Math.abs(Math.sin(i * 91.7 + 3) * 43758.5) % 1);
  polvoG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
  const polvo = new THREE.Points(polvoG, new THREE.PointsMaterial(suma({ map: halo, size: .13, opacity: .45 }))); polvo.frustumCulled = false; escena.add(polvo);

  // Botones de verdad encima de cada tarjeta y cada lata: sirven con toque, teclado y lector de pantalla
  const grupo = (nombre, lista, elegir) => {
    const g = document.createElement('div'); g.className = 'red-opciones'; g.hidden = true; g.setAttribute('role', 'group'); g.setAttribute('aria-label', nombre);
    lista.forEach((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'red-opcion'; b.setAttribute('aria-label', n); b.addEventListener('click', () => elegir(i)); g.append(b); }); raiz.append(g); return g;
  };

  /* Medidas: U y X son la mitad del alto y del ancho visibles; P, si el cuadro es vertical */
  const V = { P: true, asp: 1, U: 3.75, X: 3, t: 0, vivo: 0, W: 1, H: 1, mx: 0, my: 0 }, v = new THREE.Vector3();
  const en = (f) => V.U * (1 - 2 * f), L = (l, p) => (V.P ? p : l), alza = (k) => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
  // Pone un botón encima de un objeto 3D
  const poner = (b, o, w, h) => { v.copy(o).project(camara); const x = (v.x * .5 + .5) * V.W, y = (.5 - v.y * .5) * V.H, k = V.H / 2 / V.U; b.style.transform = `translate(${(x - w * k / 2).toFixed(1)}px,${(y - h * k / 2).toFixed(1)}px)`; b.style.width = (w * k).toFixed(1) + 'px'; b.style.height = (h * k).toFixed(1) + 'px'; };

  /* Línea de tiempo */
  const tl = gsap.timeline({ paused: true }), a = (x, t, d, ease = 'power3.out') => tl.to(S, { ...x, duration: d, ease }, t);
  const texto = (n, entra, sale) => { const l = $(`[data-l="${n}"]`); tl.fromTo(l, { yPercent: 125 }, { yPercent: 0, duration: .6, ease: 'expo.out', immediateRender: true }, entra); if (sale) tl.to(l, { yPercent: -125, duration: .32, ease: 'power3.in' }, sale); };
  const flash = (t, f = .8) => { a({ destello: f }, t - .16, .16, 'power2.in'); a({ destello: 0 }, t, .5); };

  const E = { renderer, canvas, capa, $, escena, camara, M, met, plano, suma, brillo, texDe, grupoEn, grupo, V, en, L, alza, poner, tl, a, texto, flash, S, sonido: null };
  /* ---- Perlas: explotan en cada elección y donde el visitante toque ---- */
  const NPER = 90, perlas = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 22, 16), met('#fff', .15, .12), NPER), vivas = Array.from({ length: NPER }, () => ({ v: 9, d: 1, p: new THREE.Vector3(), q: new THREE.Vector3(), r: 0 })), guia = new THREE.Object3D(), col = new THREE.Color(); let turno = 0;
  perlas.frustumCulled = false; for (let i = 0; i < NPER; i++) perlas.setColorAt(i, col.set('#fff')); escena.add(perlas);
  function explotar(x, y, z, colores, n = 16, f = 1) {
    for (let k = 0; k < n; k++) { const i = turno++ % NPER, o = vivas[i], a = k / n * Math.PI * 2 + Math.random() * .5, w = (1.6 + Math.random() * 2.2) * f; o.v = 0; o.d = .8 + Math.random() * .6; o.p.set(x, y, z); o.q.set(Math.cos(a) * w, Math.sin(a) * w + 1.6 * f, .4 + Math.random() * 1.4); o.r = (.09 + Math.random() * .1) * Math.sqrt(f); perlas.setColorAt(i, col.set(colores[k % colores.length])); }
    perlas.instanceColor.needsUpdate = true; for (let k = 0; k < 4; k++) setTimeout(() => E.sonido.nota(480 + Math.random() * 380, 1100 + Math.random() * 500, .1, .16), k * 45);
  }

  E.explotar = explotar; E.vivas = vivas; let encima = ''; E.encima = () => encima;

  /* Pinta el segundo t */
  const subs = $('.cine-sub'), subT = $('.cine-sub span'), dest = $('.cine-destello'); let subI = '';
  E.pintar = (t, dibujar, subtitulo) => {
    const { vivo, mx, my } = V; V.t = t; tl.time(Math.min(t, tl.duration()), true);
    camara.position.set(mx * .9 + Math.sin(vivo * .5) * .14, my * .5 + Math.sin(vivo * .4) * .1, 14); camara.lookAt(0, 0, 0); camara.updateMatrixWorld();
    fondo.material.opacity = S.fondo * .85; const pp = polvoG.attributes.position; for (let i = 0; i < NP; i++) pp.setXYZ(i, (sem[i * 3] - .5) * 20 + Math.sin(vivo * .3 + i) * .3, ((sem[i * 3 + 1] + vivo * (.012 + sem[i * 3 + 2] * .03)) % 1 - .5) * 11, -6 + sem[i * 3 + 2] * 13); pp.needsUpdate = true;
    dibujar(t);
    vivas.forEach((o, i) => { const k = clamp(o.v / o.d, 0, 1); guia.position.copy(o.p); guia.scale.setScalar(k >= 1 ? 0 : o.r * Math.min(1, k * 9) * (k > .86 ? 1 + (k - .86) * 6 : 1)); guia.updateMatrix(); perlas.setMatrixAt(i, guia.matrix); }); perlas.instanceMatrix.needsUpdate = true;
    dest.style.opacity = S.destello.toFixed(3);
    const txt = subtitulo(t) || ''; if (txt !== subI) { subI = txt; if (txt) subT.textContent = txt; subs.classList.toggle('is-on', !!txt); }
    renderer.render(escena, camara);
  };
  E.sobre = (g, l) => [...g.children].forEach((b, i) => { ['pointerenter', 'focus'].forEach((e) => b.addEventListener(e, () => { encima = l + i; })); ['pointerleave', 'blur'].forEach((e) => b.addEventListener(e, () => { encima = ''; })); });
  return E;
}

/* ---------- Camión y carretera por los Andes ---------- */
export function crearViaje({ M, plano, brillo, grupoEn }, latas) {
  const viaje = grupoEn(), camion = new THREE.Group(); viaje.add(camion);
  camion.add(armar([
    [M.oro, cubo(2.7, 1.55, 1.2, -.55, 1.3, 0, .07)], [M.oscuro, cubo(3.95, .16, 1.05, .05, .47, 0, .03)], [M.oro, cubo(1.02, 1.12, 1.14, 1.42, 1.06, 0, .16)], [M.vidrio, cubo(.5, .46, 1.18, 1.62, 1.3, 0, .06)], [M.vidrio, cubo(.06, .46, .92, 1.92, 1.3, 0, .02)], [M.oscuro, cubo(.14, .22, 1.16, 1.95, .5, 0, .04)], [M.crema, cubo(.07, .13, .2, 1.95, .78, .4, .03)]
  ]));
  const ruedas = [-1.35, 1.35].flatMap((x) => [.5, -.5].map((z) => { const r = armar([[M.goma, mover(new THREE.CylinderGeometry(.38, .38, .24, 28), 0, 0, 0, 0, Math.PI / 2)], [M.oro, mover(new THREE.CylinderGeometry(.2, .2, .26, 6), 0, 0, 0, 0, Math.PI / 2)]]); r.position.set(x, .38, z); camion.add(r); return r; }));
  const ladoC = document.createElement('canvas'); ladoC.width = 1024; ladoC.height = 560; const cx = ladoC.getContext('2d'), ladoT = new THREE.CanvasTexture(ladoC); ladoT.colorSpace = THREE.SRGBColorSpace; ladoT.anisotropy = 8;
  const lado = new THREE.Mesh(lamina(2.52, 1.38, .06), plano(ladoT)); lado.position.set(-.55, 1.3, .607); camion.add(lado);
  let puestoC = -1; function rotularCamion(s) {
    if (s === puestoC) return; puestoC = s; const g = cx.createLinearGradient(0, 0, 1024, 560); g.addColorStop(0, '#1b150a'); g.addColorStop(1, '#0b0905'); cx.fillStyle = g; cx.fillRect(0, 0, 1024, 560); const r = cx.createRadialGradient(800, 290, 20, 800, 290, 330); r.addColorStop(0, SABORES[s].c); r.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = r; cx.fillRect(420, 0, 604, 560);
    tienda2D(cx, 300, 205, .52, CLARO); letra(cx, 800, 92, degradado(cx, 600, 500), 'center'); cx.fillText('FYP CORP', 300, 430); if (latas[s]) { cx.save(); cx.translate(800, 285); cx.rotate(.13); cabe(cx, latas[s], -110, -262, 220, 524); cx.restore(); } ladoT.needsUpdate = true;
  }
  const faro = brillo(); faro.scale.set(2.6, 1.5, 1); faro.position.set(2.2, .78, .4); camion.add(faro);
  const pista = new THREE.Mesh(new THREE.PlaneGeometry(40, 3.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#0d0b07', toneMapped: false })); viaje.add(pista);
  const rayas = Array.from({ length: 14 }, () => { const r = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .09).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: CLARO, toneMapped: false })); r.position.set(0, .01, 1.25); viaje.add(r); return r; });
  [-1.68, 1.68].forEach((z) => viaje.add(new THREE.Mesh(new THREE.BoxGeometry(40, .04, .05).translate(0, .01, z), M.oro)));
  const cerros = [[-4.5, 2.6, '#1d170c', .5, 5], [-7, 4.2, '#120f08', .22, 11]].map(([z, alto, color, vel, k]) => { // cada cadena se repite cada 20 unidades
    const g = new THREE.Group(), pts = Array.from({ length: 11 }, (_, i) => [i * 2, i === 10 ? 0 : (i % 2 ? alto : alto * .35) * (.7 + .3 * Math.abs(Math.sin(i * k)))]); pts[10][1] = pts[0][1];
    [-20, 0, 20].forEach((d) => { const s = new THREE.Shape(); s.moveTo(d, -1); pts.forEach(([x, y]) => s.lineTo(d + x, y)); s.lineTo(d + 20, -1); g.add(new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color, toneMapped: false }))); const f = new THREE.BufferGeometry().setFromPoints(pts.map(([x, y]) => new THREE.Vector3(d + x, y, .01))); g.add(new THREE.Line(f, new THREE.LineBasicMaterial({ color: ORO, transparent: true, opacity: .75, toneMapped: false }))); });
    g.position.z = z; viaje.add(g); return { g, vel };
  });
  // km: lo recorrido; f: entrada (0 a 1); s: salida (0 a 1); x: dónde se queda
  const mover3 = (vivo, km, f, s, x, lento) => {
    camion.position.set(THREE.MathUtils.lerp(-11, x, f) + s * 10, Math.abs(Math.sin(km * 3)) * .02 * lento, 0); camion.rotation.z = Math.sin(vivo * 9) * .004 + (1 - f) * .03; ruedas.forEach((r) => { r.rotation.z = -(km + f * 11 + s * 10) / .38; });
    rayas.forEach((r, i) => { r.position.x = ((i * 2.4 - km) % 33.6 + 33.6) % 33.6 - 16.8; }); cerros.forEach(({ g, vel }) => { g.position.x = -10 - (km * vel) % 20; });
  };
  return { viaje, camion, rotularCamion, avanzarViaje: mover3 };
}

/* ---------- Reproductor: reloj, voz, preguntas y toques ----------
   preguntas: { nombre: { abre, t, g, auto(ronda), brota(i) } }: desde `abre` se puede tocar, en `t` el reloj espera la
   respuesta, `g` son los botones, `auto` lo que se elige solo y `brota` dónde y de qué color explotan las perlas */
export function crearReproductor(raiz, op, E, { duracion, voz: archivo, frases, guion, preguntas, eleccion, vestir, dibujar, subtitulo }) {
  const { V, canvas, capa, camara, renderer, escena, vivas, explotar, tl } = E;
  const sonido = E.sonido = crearSonido(op.base || 'assets/', op.v || '', archivo, frases), dada = {}, grupos = Object.values(preguntas).map((q) => q.g); let ronda = 0, espera = 0;
  const { signal } = E.fin = new AbortController(); // al destruir se sueltan los toques: el contenedor se vuelve a usar
  let continua = false, dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, antes = 0, activo = false, conVoz = false, reloj = 0, lentos = 0, dicha = -1, alFin = null, pedido = 0, px = 0, py = 0, bajo = null;
  E.activo = () => activo;
  const pintar = (t) => { E.pintar(t, dibujar, subtitulo); if (op.alAvanzar) op.alAvanzar(t); }, esconder = () => grupos.forEach((g) => { g.hidden = true; });
  function responder(cual, i, visitante) {
    const q = preguntas[cual]; if (dada[cual] || V.t < q.abre - .01 || V.t > q.t + .01) return; dada[cual] = true; eleccion[cual] = i; espera = 0; q.g.hidden = true;
    if (visitante) { sonido.nota(660, 990, .16, .35); if (conVoz) sonido.callar(); }
    const { x, y, colores } = q.brota(i); explotar(x, y, 1.6, colores, 18); vestir(cual, visitante); reloj = Math.max(reloj, q.t + .02);
    if (op.alElegir) op.alElegir(cual, i, visitante); if (!activo) pintar(reloj);
  }

  /* Mover la cámara y reventar perlas donde se toque */
  raiz.addEventListener('pointermove', (e) => { const c = raiz.getBoundingClientRect(); if (e.pointerType === 'mouse' || bajo) { px = clamp((e.clientX - c.left) / c.width * 2 - 1, -1, 1); py = clamp(1 - (e.clientY - c.top) / c.height * 2, -1, 1); } }, { signal });
  raiz.addEventListener('pointerleave', () => { px = py = 0; }, { signal });
  raiz.addEventListener('pointerdown', (e) => { bajo = [e.clientX, e.clientY]; }, { signal });
  raiz.addEventListener('pointercancel', () => { bajo = null; px = py = 0; }, { signal });
  raiz.addEventListener('pointerup', () => { if (activo && conVoz && sonido.trabado) sonido.despertar(); }, { signal });
  let toques = 0; raiz.addEventListener('pointerup', (e) => { if (bajo && Math.hypot(e.clientX - bajo[0], e.clientY - bajo[1]) < 9 && activo && !e.target.closest('button, a')) { const c = raiz.getBoundingClientRect(); explotar(((e.clientX - c.left) / c.width * 2 - 1) * V.X * .86, (1 - (e.clientY - c.top) / c.height * 2) * V.U * .86, 2, SABORES[toques++ % 4].p, 9, .6); } bajo = null; if (e.pointerType !== 'mouse') px = py = 0; }, { signal });

  function medir() {
    V.W = raiz.clientWidth; V.H = raiz.clientHeight; if (!V.W || !V.H) return; const asp = V.asp = V.W / V.H; V.P = asp < 1.05; capa.classList.toggle('is-vertical', V.P);
    V.U = Math.max(3.75, (V.P ? 4.6 : 12.4) / 2 / asp); V.X = V.U * asp; camara.fov = 2 * Math.atan(V.U / 14) * 180 / Math.PI; camara.aspect = asp; camara.updateProjectionMatrix(); renderer.setPixelRatio(op.dpr || dpr); renderer.setSize(V.W, V.H, false); pintar(V.t);
  }
  const nueva = () => { for (const c in preguntas) dada[c] = false; espera = 0; vivas.forEach((o) => { o.v = 9; }); esconder(); };
  function avanzar(dt) {
    V.vivo += dt; V.mx += (px - V.mx) * (1 - Math.exp(-dt * 5)); V.my += (py - V.my) * (1 - Math.exp(-dt * 5)); for (const o of vivas) if (o.v < o.d) { o.v += dt; o.q.y -= 5.5 * dt; o.p.addScaledVector(o.q, dt); }
    let sig = reloj + dt;
    for (const c in preguntas) {
      const q = preguntas[c]; if (dada[c]) continue; q.g.hidden = sig < q.abre || sig > q.t + .5;
      if (reloj <= q.t && sig >= q.t) { sig = q.t; espera += dt; if (espera > (conVoz ? 12 : 4.5)) { reloj = q.t; responder(c, q.auto(ronda++)); sig = reloj; } }
    }
    reloj = sig;
    if (conVoz) { const i = guion.findLastIndex(([s]) => reloj >= s); if (i > dicha) { dicha = i; const [s, f] = guion[i], atraso = reloj - s; sonido.hablar(typeof f === 'function' ? f() : f, atraso > .4 ? atraso : 0); } }
  }
  function paso(ahora) {
    if (!activo) return; const real = ahora - antes, dt = Math.min(conVoz ? .25 : .1, real / 1000); antes = ahora; if (real > 30 && real < 100) { if (++lentos > 40 && dpr > 1) { dpr = Math.max(1, dpr * .75); lentos = 0; medir(); } } else lentos = Math.max(0, lentos - 1);
    avanzar(dt); pintar(reloj); if (reloj >= duracion) { activo = false; E.alPausar?.(); if (conVoz) sonido.bajar(); if (alFin) alFin(conVoz); return; } raf = requestAnimationFrame(paso);
  }
  const api = {
    get tiempo() { return V.t; }, duracion, get activo() { return activo; }, get conVoz() { return conVoz; }, set alTerminar(f) { alFin = f; }, medir, eleccion, responder,
    // Salta a un segundo; lo que se pregunta después vuelve a preguntarse
    irA(t) { sonido.callar(); reloj = t; espera = 0; for (const c in preguntas) if (t <= preguntas[c].t) dada[c] = false; esconder(); dicha = guion.findLastIndex(([s]) => t > s + .5); pintar(t); },
    // Al volver a la página se arma de nuevo en el mismo segundo y con lo que ya se eligió; la frase cortada sigue donde iba
    retomar(t, antes) { Object.assign(eleccion, antes); vestir(); api.irA(t); continua = true; },
    avanzar(s, k = Math.ceil(s * 60)) { for (let i = 0; i < k; i++) avanzar(s / k); pintar(reloj); }, // para pruebas
    async reproducir({ voz = false, desde } = {}) {
      const yo = ++pedido; if (desde !== undefined || reloj >= duracion) { reloj = desde || 0; nueva(); } vestir(); const cambia = voz !== conVoz; conVoz = voz;
      if (voz) {
        // El iPhone, al volver de otra app, a veces nunca responde: el video arranca igual y el sonido se suma cuando llega
        const sonar = () => { sonido.callar(); sonido.musica(true); dicha = Math.max(-1, guion.findLastIndex(([s]) => reloj > s + .5) - (continua ? 1 : 0)); };
        let listo = false; const p = sonido.preparar().catch(() => {}).then(() => { listo = true; });
        await Promise.race([p, new Promise((f) => setTimeout(f, continua ? 800 : 4000))]); if (yo !== pedido) return;
        if (cambia || desde !== undefined) { sonar(); if (!listo) p.then(() => { if (yo === pedido && activo) { continua = true; sonar(); continua = false; } }); }
        continua = false;
      } else { sonido.callar(); sonido.musica(false); }
      cancelAnimationFrame(raf); activo = true; antes = performance.now(); raf = requestAnimationFrame(paso);
    },
    pausar() { pedido++; activo = false; E.alPausar?.(); cancelAnimationFrame(raf); if (conVoz) sonido.pausar(); },
    destruir() { api.pausar(); E.fin.abort(); sonido.cerrar(); tl.kill(); ro.disconnect(); renderer.dispose(); renderer.forceContextLoss(); [canvas, capa, ...grupos].forEach((x) => x.remove()); E.alDestruir?.(); }
  };
  const ro = new ResizeObserver(medir); ro.observe(raiz); vestir(); medir();
  return compilar(renderer, escena, camara).then(() => api);
}
