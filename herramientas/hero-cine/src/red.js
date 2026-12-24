/* "Red de distribución": video 3D interactivo de la sección "Para negocios" (index.html).
   Se ve como el video del inicio (escenas, voz, subtítulos), pero se detiene dos veces para que el visitante elija
   su negocio y su sabor, y lo que sigue se arma con lo que eligió. Si nadie toca, elige solo y continúa.
   Uso: FypCine.montarRed(contenedor, { base, v, negocios, nombre })  ->  la misma interfaz que montar() de cine.js */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import gsap from 'gsap';
import { lienzo, degradado, caja, letra, cabe, TIENDA, curvaTrazo, tienda2D, bloque, lamina, texto3D, entorno, cargar } from './cine.js';

const ORO = '#D4AF37', CLARO = '#F1D27A', CREMA = '#FAF6EC', NEGRO = '#0A0A0A';
const { lerp, clamp, smoothstep } = THREE.MathUtils;
export const DURACION_RED = 37;

/* Dónde está cada frase dentro de red-voz.mp3: [inicio, duración] (lo imprime audio-red.py) */
const FRASES = [[0.1, 4.26], [4.66, 4.35], [9.31, 2.05], [11.66, 3.76], [15.71, 3.52], [19.54, 3.22], [23.06, 3.83], [27.18, 3.07], [30.55, 3.01], [33.86, 1.68], [35.84, 3.98], [40.12, 3.31], [43.73, 3.01], [47.03, 2.65]];
const PROPIA = 3; // de la 3 a la 8: una por tipo de negocio, en el orden de op.negocios
/* Guion: [segundo, frase]; null = la frase del negocio elegido */
const GUION = [[.8, 0], [5.5, 1], [10.2, 2], [13.2, null], [17.8, 9], [20.9, 10], [25.4, 11], [29.2, 12], [33.1, 13]];
const SUBTITULOS = [
  [.8, 2.05, '¿Tienes un negocio?'], [2.1, 5.1, 'Súmate a la red de distribución de FYP CORP'], [5.5, 8.1, 'Traemos marcas internacionales en tendencia'], [8.15, 9.9, '100% originales'],
  [10.2, 12.9, 'Cuéntanos, ¿qué negocio tienes?'], [13.2, 17.1, null], [17.8, 20.3, 'Ahora elige tu sabor'], [20.9, 22.75, 'Tu pedido sale de Huancayo'], [22.8, 24.95, 'y llega a tu local, en todo el Perú'],
  [25.4, 27.15, 'Accedes a precios de distribuidor'], [27.2, 28.8, 'y material publicitario'], [29.2, 30.6, 'Déjanos tus datos'], [30.65, 32.3, 'y un asesor te escribe por WhatsApp'], [33.1, 35.9, 'Registra tu negocio hoy, sin costo']
];
/* Las dos preguntas: desde `abre` se puede tocar; en `t` el reloj espera la respuesta */
const PREGUNTAS = { negocio: { abre: 11.3, t: 12.6 }, sabor: { abre: 18.7, t: 20.1 } };
const SABORES = [
  { n: 'Fresa Pitahaya', id: 'fresa', c: '#F08A92', p: ['#F2707E', '#F08A92', '#FFB3B8'] }, { n: 'Mango Maracuyá', id: 'mango', c: '#F6B24A', p: ['#F6A04A', '#F6B24A', '#FFD27A'] },
  { n: 'Lychee', id: 'lychee', c: '#6FC4EE', p: ['#6FC4EE', '#A6DDF7', '#4FA9DB'] }, { n: 'Durazno', id: 'durazno', c: '#B5DC63', p: ['#B5DC63', '#D3EB92', '#F3B77A'] }
];

/* ---------- Piezas ---------- */
const mover = (g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => { if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry); return g.translate(x, y, z); };
const cubo = (w, h, d, x, y, z, r = .03) => mover(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), x, y, z);
const tubo = (pts, r, cierra = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), cierra, 'catmullrom', .05), pts.length * 10, r, 7, cierra);
const torno = (pts, n = 24) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), n);

/* Junta las piezas de un mismo material: cada negocio se dibuja con pocas llamadas */
function armar(piezas) {
  const g = new THREE.Group(), porMat = new Map();
  piezas.forEach(([m, geo]) => { const q = geo.index ? geo.toNonIndexed() : geo; Object.keys(q.attributes).forEach((k) => { if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); }); if (!porMat.has(m)) porMat.set(m, []); porMat.get(m).push(q); });
  porMat.forEach((lista, m) => g.add(new THREE.Mesh(mergeGeometries(lista), m)));
  return g;
}

/* El adorno del techo dice qué negocio es, incluso de lejos (base en y = 0, cerca de 0,75 de alto) */
const ADORNOS = {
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
function crearSonido(base, v) {
  let ctx = null, voz = null, musica = null, gM, gV, gE, pista = null, frase = null, listo = null;
  const traer = async (n) => { const r = await fetch(`${base}cine/${n}.mp3?v=${v}`); if (!r.ok) throw new Error(n); const d = await r.arrayBuffer(); return new Promise((ok, mal) => ctx.decodeAudioData(d, ok, mal)); };
  const callar = () => { if (frase) { try { frase.stop(); } catch (e) { /* ya había terminado */ } frase = null; } };
  return {
    get reloj() { return ctx && ctx.state === 'running' ? ctx.currentTime : null; },
    // Se llama desde el toque del visitante: así el navegador permite el sonido
    preparar() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)(); if (navigator.audioSession) navigator.audioSession.type = 'playback'; // en iPhone suena aunque esté en silencio
        gM = ctx.createGain(); gV = ctx.createGain(); gE = ctx.createGain(); gM.gain.value = .32; gE.gain.value = .5; [gM, gV, gE].forEach((g) => g.connect(ctx.destination));
      }
      const r = ctx.resume(); if (!listo) listo = Promise.all([traer('red-voz'), traer('red-musica')]).then(([a, b]) => { voz = a; musica = b; }).catch(() => { listo = null; });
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
    pausar() { if (ctx) ctx.suspend(); }, seguir() { return ctx ? ctx.resume() : null; }
  };
}

export async function montarRed(raiz, op = {}) {
  const base = op.base || 'assets/', NEG = op.negocios; // [{ nombre, titulo, corta, frase, adorno }]
  const [latas, cajas] = await Promise.all([Promise.all(SABORES.map((s) => cargar(`${base}img/lata-${s.id}.webp`))), Promise.all(SABORES.map((s) => cargar(`${base}img/caja-${s.id}.png`))),
    Promise.all(['500', '700', '800'].map((w) => document.fonts.load(`${w} 40px "Plus Jakarta Sans"`))).catch(() => {})]);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.captura });
  renderer.setClearColor(NEGRO); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const canvas = renderer.domElement; canvas.className = 'cine-lienzo'; canvas.setAttribute('aria-hidden', 'true');
  const capa = document.createElement('div'); capa.className = 'cine-capa red-capa notranslate'; capa.setAttribute('aria-hidden', 'true');
  const linea = (n, html, c = '') => `<span class="cine-m"><span class="cine-l ${c}" data-l="${n}">${html}</span></span>`, rot = (...l) => `<div class="cine-rot red-rot">${l.join('')}</div>`;
  capa.innerHTML = rot(linea('a1', '¿Tienes un negocio?'), linea('a2', 'Súmate a nuestra red', 'cine-oro')) + rot(linea('b1', 'Marcas internacionales'), linea('b2', 'en tendencia', 'cine-oro'))
    + rot(linea('c1', '¿Qué negocio tienes?', 'cine-oro'), linea('c2', 'Tócalo para continuar', 'cine-fina')) + rot(linea('d1', '', 'cine-oro'), linea('d2', '', 'cine-fina'))
    + rot(linea('e1', 'Elige tu sabor', 'cine-oro'), linea('e2', 'Tócalo para continuar', 'cine-fina')) + rot(linea('f1', 'Sale de Huancayo'), linea('f2', 'y llega a todo el Perú', 'cine-oro'))
    + rot(linea('g1', 'Lo que recibes', 'cine-oro')) + rot(linea('h1', 'Déjanos tus datos'), linea('h2', 'y te escribimos', 'cine-oro')) + rot(linea('i1', 'Registra tu negocio', 'cine-oro'), linea('i2', 'Hoy y sin costo', 'cine-fina'))
    + '<div class="cine-destello"></div><p class="cine-sub"><span></span></p>';
  // Botones de verdad encima de cada tarjeta y cada lata: sirven con toque, teclado y lector de pantalla
  const grupo = (nombre, lista, elegir) => {
    const g = document.createElement('div'); g.className = 'red-opciones'; g.hidden = true; g.setAttribute('role', 'group'); g.setAttribute('aria-label', nombre);
    lista.forEach((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'red-opcion'; b.setAttribute('aria-label', n); b.addEventListener('click', () => elegir(i)); g.append(b); }); return g;
  };
  const gNeg = grupo('¿Qué negocio tienes?', NEG.map((n) => n.nombre), (i) => responder('negocio', i, true)), gSab = grupo('Elige tu sabor', SABORES.map((s) => s.n), (i) => responder('sabor', i, true));
  raiz.append(canvas, capa, gNeg, gSab);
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
  const tLatas = latas.map((i) => i && texDe(i)), tCajas = cajas.map((i) => i && texDe(i));
  const grupoEn = () => { const g = new THREE.Group(); escena.add(g); g.visible = false; return g; };

  /* Fondo y polvo dorado, como en el inicio */
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), new THREE.MeshBasicMaterial({ map: lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(150,108,30,.55)'); g.addColorStop(.45, 'rgba(90,64,18,.2)'); g.addColorStop(1, 'rgba(10,10,10,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, toneMapped: false }));
  fondo.position.set(0, -1, -11); fondo.renderOrder = -5; escena.add(fondo);
  const NP = 200, polvoG = new THREE.BufferGeometry(), sem = Array.from({ length: NP * 3 }, (_, i) => Math.abs(Math.sin(i * 91.7 + 3) * 43758.5) % 1);
  polvoG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
  const polvo = new THREE.Points(polvoG, new THREE.PointsMaterial(suma({ map: halo, size: .13, opacity: .45 }))); polvo.frustumCulled = false; escena.add(polvo);

  /* ---- El local (escenas 1, 4 y 6): persiana, vitrina con latas, toldo y letrero ---- */
  const local = grupoEn(), AN = 4.4, AL = 3.1;
  const interior = lienzo(1024, 720, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFE7AE'); g.addColorStop(.5, '#E9B24E'); g.addColorStop(1, '#8A5A17'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    [.36, .72].forEach((f, r) => {
      for (let i = 0; i < 9; i++) { const im = latas[(i + r * 2) % 4]; if (im) cabe(x, im, 18 + i * 76, h * f - 196, 66, 194); }
      x.fillStyle = '#5b3a10'; x.fillRect(0, h * f, 712, 13); x.fillStyle = 'rgba(255,240,200,.75)'; x.fillRect(0, h * f, 712, 3);
    });
    const s = x.createRadialGradient(350, 0, 20, 350, 0, 620); s.addColorStop(0, 'rgba(255,250,225,.75)'); s.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = s; x.fillRect(0, 0, w, h);
  });
  const matInt = new THREE.MeshBasicMaterial({ map: interior, toneMapped: false });
  local.add(armar([
    [M.oscuro, cubo(.3, AL, .5, -AN / 2 + .15, AL / 2, 0, .04)], [M.oscuro, cubo(.3, AL, .5, AN / 2 - .15, AL / 2, 0, .04)], [M.oscuro, cubo(.22, 1.95, .5, .86, .97, 0, .03)], [M.oscuro, cubo(AN, 1.2, .5, 0, AL - .6, 0, .05)],
    [M.oscuro, cubo(2.85, .56, .56, -.62, .28, .02, .03)], [M.oro, cubo(2.95, .07, .66, -.62, .58, .06, .02)], ...[-1.45, -.62, .21].map((a) => [M.oro, cubo(.68, .3, .02, a, .27, .305, .008)]), ...[-1.45, -.62, .21].map((a) => [M.oscuro, cubo(.62, .24, .03, a, .27, .306, .008)]),
    [M.oro, cubo(AN + .16, .09, .66, 0, AL + .03, 0, .03)], [M.oro, cubo(AN + .3, .08, .95, 0, -.04, .1, .02)], [M.oro, cubo(.05, 1.3, .05, -2, 1.25, .24, .01)], [M.oro, cubo(.05, 1.3, .05, .74, 1.25, .24, .01)],
    [M.oro, cubo(.045, 1.9, .05, .99, .95, .24, .01)], [M.oro, cubo(.045, 1.9, .05, 1.86, .95, .24, .01)], [M.oro, cubo(.05, .34, .07, 1.12, .95, .27, .02)]
  ]));
  const dentro = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 2.05), matInt); dentro.position.set(0, .98, -.2); local.add(dentro);
  const persiana = new THREE.Group(); persiana.add(armar(Array.from({ length: 15 }, (_, i) => [i % 5 === 4 ? M.oro : M.oscuro, cubo(3.95, .125, .07, 0, -.07 - i * .131, 0, .03)]))); persiana.position.set(0, 1.97, .17); local.add(persiana);
  const toldo = [], nT = 11, aT = (AN + .3) / nT; for (let i = 0; i < nT; i++) { const x = -(AN + .3) / 2 + aT * (i + .5), m = i % 2 ? M.crema : M.oro; toldo.push([m, mover(cubo(aT * .985, .045, .95, 0, 0, 0, .015), x, 2.02, .66, 0, .5)], [m, mover(new THREE.CylinderGeometry(aT * .49, aT * .49, .045, 18, 1, false, -Math.PI / 2, Math.PI), x, 1.79, 1.08, 0, Math.PI / 2)]); }
  local.add(armar(toldo));
  const letreroC = document.createElement('canvas'); letreroC.width = 1024; letreroC.height = 190; const lx = letreroC.getContext('2d'), letreroT = new THREE.CanvasTexture(letreroC); letreroT.colorSpace = THREE.SRGBColorSpace; letreroT.anisotropy = 8;
  const letrero = new THREE.Mesh(lamina(3.7, .686, .12), plano(letreroT)); letrero.position.set(0, 2.68, .53); local.add(new THREE.Mesh(bloque(3.8, .78, .15, .06, .02).translate(0, 2.68, .285), M.oro), letrero);
  let puestoL = ''; function rotular(t) { if (t === puestoL) return; puestoL = t; lx.fillStyle = '#0d0a05'; lx.fillRect(0, 0, 1024, 190); letra(lx, 800, 104, degradado(lx, 1024, 190), 'center'); lx.shadowColor = 'rgba(255,200,90,.8)'; lx.shadowBlur = 22; lx.fillText(t, 512, 100, 940); lx.shadowBlur = 0; letreroT.needsUpdate = true; }
  const corona = new THREE.Group(); corona.position.set(0, AL + .07, 0); local.add(corona);
  const luzLocal = brillo(); luzLocal.scale.set(8, 6, 1); luzLocal.position.set(0, 1.2, -.7); local.add(luzLocal);

  /* ---- Marcas (escena 2) y sabores (escena 5): las cuatro latas ---- */
  const filas = [0, 1].map(() => { const g = grupoEn(); return { g, l: SABORES.map((s, i) => {
    const o = new THREE.Group(), im = latas[i], h = 2.6, w = im ? h * im.width / im.height : 1, lata = new THREE.Mesh(new THREE.PlaneGeometry(w, h), plano(tLatas[i], { alphaTest: .02 })), luz = brillo(s.c), base_ = new THREE.Mesh(new THREE.CylinderGeometry(.62, .66, .12, 48), M.oro);
    lata.position.y = h / 2 + .08; lata.renderOrder = 3; luz.scale.set(3.2, 4.2, 1); luz.position.set(0, 1.3, -.3); luz.material.opacity = .4; o.add(luz, base_, lata); g.add(o); return { o, lata, luz, base: base_ };
  }) }; });
  const pastilla = (txt) => {
    const med = document.createElement('canvas').getContext('2d'); letra(med, 800, 64, '#000'); const w = Math.ceil(med.measureText(txt).width) + 170, h = 136;
    const t = lienzo(w, h, (x) => { caja(x, 3, 3, w - 6, h - 6, 65); x.fillStyle = degradado(x, w, h); x.fill(); x.lineWidth = 3; x.strokeStyle = '#FCEBB4'; x.stroke(); x.fillStyle = '#1A1A1A'; x.beginPath(); x.arc(72, h / 2, 27, 0, 7); x.fill(); x.strokeStyle = CLARO; x.lineWidth = 8; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(60, 69); x.lineTo(69, 78); x.lineTo(85, 58); x.stroke(); letra(x, 800, 64, '#1A1A1A'); x.fillText(txt, 118, h / 2 + 3); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w / h, 1), plano(t, { depthTest: false })); m.userData.w = w / h; m.renderOrder = 8; escena.add(m); m.visible = false; return m;
  };
  const original = pastilla('100% originales'), recibes = ['Precios de distribuidor', 'Material publicitario', 'Boleta o factura'].map(pastilla);

  /* ---- Tarjetas de negocio (escena 3): el ícono 3D sale de la tarjeta ---- */
  const CW = 1.5, CH = 1.9, marcoG = bloque(CW + .06, CH + .06, .17, .06, .02), frenteG = lamina(CW, CH, .15), TONOS = ['#F3C98A', '#B5DC63', '#F0B48A', '#F08A92', '#8FD0F2', '#E9CF7D'];
  const tarjetas = NEG.map((n, i) => {
    const g = grupoEn(), tex = lienzo(600, 760, (x) => {
      x.fillStyle = CREMA; x.fillRect(0, 0, 600, 760); const r = x.createRadialGradient(300, 260, 10, 300, 300, 430); r.addColorStop(0, '#fff'); r.addColorStop(.35, TONOS[i]); r.addColorStop(1, TONOS[i]); x.fillStyle = r; caja(x, 26, 26, 548, 560, 44); x.fill();
      letra(x, 800, 82, '#1A1A1A', 'center'); x.fillText(n.nombre, 300, 672, 540);
    });
    const frente = new THREE.Mesh(frenteG, plano(tex)); frente.position.z = .09; const ico = armar(ADORNOS[n.adorno](M)); ico.scale.setScalar(1.25); ico.position.set(0, -.28, .42); ico.rotation.x = .16; g.add(new THREE.Mesh(marcoG, M.oro), frente, ico); g.userData = { ico, enc: 0 }; return g;
  });

  /* ---- Camión y carretera por los Andes (escena 6) ---- */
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

  /* ---- Beneficios (escena 7): la caja del sabor elegido ---- */
  const premio = grupoEn(), cajaM = plano(tCajas[0], { alphaTest: .02 }), cajaP = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2 * .404), cajaM), luzCaja = brillo(); cajaP.renderOrder = 3; luzCaja.scale.set(6.5, 4.5, 1); luzCaja.position.z = -.4; premio.add(luzCaja, cajaP);

  /* ---- Teléfono con el formulario (escena 8) ---- */
  const tel = grupoEn(); tel.add(new THREE.Mesh(bloque(2.3, 4.7, .36, .2, .05), M.oro), new THREE.Mesh(bloque(2.24, 4.64, .33, .02, .03).translate(0, 0, .065), M.oscuro));
  const pant = document.createElement('canvas'); pant.width = 640; pant.height = 1340; const px = pant.getContext('2d'), pantT = new THREE.CanvasTexture(pant); pantT.colorSpace = THREE.SRGBColorSpace; pantT.anisotropy = 8;
  const pantalla = new THREE.Mesh(lamina(2.14, 4.5, .28), plano(pantT)); pantalla.position.z = .1; tel.add(pantalla); let claveP = '';
  function dibujarTel(k, toca, chat) {
    const n = NEG[eleccion.negocio], nombre = nombrePropio() || n.titulo, clave = [k.toFixed(2), toca.toFixed(2), chat.toFixed(2), nombre].join('|'); if (clave === claveP) return; claveP = clave;
    const g = px.createLinearGradient(0, 0, 0, 1340); g.addColorStop(0, '#2a2010'); g.addColorStop(.4, '#141009'); g.addColorStop(1, NEGRO); px.fillStyle = g; px.fillRect(0, 0, 640, 1340); px.fillStyle = '#000'; caja(px, 230, 26, 180, 46, 23); px.fill();
    tienda2D(px, 92, 150, .16, CLARO); letra(px, 800, 38, CREMA); px.fillText('FYP CORP', 150, 152);
    letra(px, 800, 50, CLARO); px.fillText('Registro de negocios', 40, 270, 560);
    [['Negocio', nombre], ['Rubro', n.nombre], ['WhatsApp', '9•• ••• •••']].forEach(([et, val], i) => {
      const y = 330 + i * 165, a = clamp(k * 3 - i, 0, 1); letra(px, 700, 28, '#CDBE93'); px.fillText(et, 44, y + 14); caja(px, 40, y + 40, 560, 92, 26); px.fillStyle = 'rgba(250,246,236,.08)'; px.fill(); px.lineWidth = a > 0 && a < 1 ? 5 : 3; px.strokeStyle = a > 0 ? ORO : 'rgba(212,175,55,.4)'; px.stroke();
      letra(px, 700, 38, CREMA); px.fillText(val.slice(0, Math.round(val.length * a)), 70, y + 88, 500);
    });
    caja(px, 40, 860, 560, 112, 56); px.fillStyle = toca > .5 ? '#FFF1C4' : degradado(px, 640, 970); px.fill(); letra(px, 800, 38, '#1A1A1A', 'center'); px.fillText('REGISTRAR', 320, 918);
    if (chat > 0) { px.globalAlpha = clamp(chat * 1.6, 0, 1); const y = 1030 + (1 - chat) * 70; px.fillStyle = CREMA; caja(px, 40, y, 560, 210, 36); px.fill(); px.fillStyle = '#25A35A'; px.beginPath(); px.arc(110, y + 72, 36, 0, 7); px.fill(); px.strokeStyle = '#fff'; px.lineWidth = 8; px.lineCap = px.lineJoin = 'round'; px.beginPath(); px.moveTo(94, y + 73); px.lineTo(106, y + 85); px.lineTo(128, y + 59); px.stroke(); letra(px, 800, 36, '#1A1A1A'); px.fillText('Asesor de FYP CORP', 166, y + 74, 410); letra(px, 500, 34, '#3c3420'); px.fillText('¡Hola! Te ayudo a empezar', 70, y + 152, 500); px.globalAlpha = 1; }
    pantT.needsUpdate = true;
  }

  /* ---- Logo del cierre ---- */
  const logo = grupoEn(), oroLogo = met('#E8BF48', 1, .24, { emissive: '#6b4a0c', emissiveIntensity: .35 }), icono = new THREE.Group(), trazos = TIENDA.map((t) => { const g = new THREE.TubeGeometry(curvaTrazo(t), t.d ? 300 : 160, .07, 8, false), m = new THREE.Mesh(g, oroLogo); m.userData.n = g.index.count; icono.add(m); return m; });
  const palG = texto3D('FYP CORP'); palG.computeBoundingBox(); const anchoP = palG.boundingBox.max.x, palabra = new THREE.Mesh(palG, oroLogo); logo.add(icono, palabra);

  /* ---- Perlas: explotan en cada elección y donde el visitante toque ---- */
  const NPER = 90, perlas = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 22, 16), met('#fff', .15, .12), NPER), vivas = Array.from({ length: NPER }, () => ({ v: 9, d: 1, p: new THREE.Vector3(), q: new THREE.Vector3(), r: 0 })), guia = new THREE.Object3D(), col = new THREE.Color(); let turno = 0;
  perlas.frustumCulled = false; for (let i = 0; i < NPER; i++) perlas.setColorAt(i, col.set('#fff')); escena.add(perlas);
  function explotar(x, y, z, colores, n = 16, f = 1) {
    for (let k = 0; k < n; k++) { const i = turno++ % NPER, o = vivas[i], a = k / n * Math.PI * 2 + Math.random() * .5, w = (1.6 + Math.random() * 2.2) * f; o.v = 0; o.d = .8 + Math.random() * .6; o.p.set(x, y, z); o.q.set(Math.cos(a) * w, Math.sin(a) * w + 1.6 * f, .4 + Math.random() * 1.4); o.r = (.09 + Math.random() * .1) * Math.sqrt(f); perlas.setColorAt(i, col.set(colores[k % colores.length])); }
    perlas.instanceColor.needsUpdate = true; for (let k = 0; k < 4; k++) setTimeout(() => sonido.nota(480 + Math.random() * 380, 1100 + Math.random() * 500, .1, .16), k * 45);
  }

  /* ---------- Lo que elige el visitante ---------- */
  const sonido = crearSonido(base, op.v || ''), eleccion = { negocio: 0, sabor: 0 }, dada = { negocio: false, sabor: false }; let ronda = 0, espera = 0;
  const nombrePropio = () => (op.nombre ? op.nombre() : ''), esperaMax = () => (conVoz ? 12 : 4.5);
  function responder(cual, i, visitante) {
    const q = PREGUNTAS[cual]; if (dada[cual] || tAct < q.abre - .01 || tAct > q.t + .01) return; dada[cual] = true; eleccion[cual] = i; espera = 0;
    (cual === 'negocio' ? gNeg : gSab).hidden = true; if (visitante) { sonido.nota(660, 990, .16, .35); if (conVoz) sonido.callar(); }
    const o = (cual === 'negocio' ? tarjetas[i] : filas[1].l[i].o).getWorldPosition(new THREE.Vector3()); explotar(o.x, o.y + (cual === 'sabor' ? 1 : 0), 1.6, cual === 'sabor' ? SABORES[i].p : [ORO, CLARO, TONOS[i]], 18);
    vestir(); reloj = Math.max(reloj, q.t + .02); if (op.alElegir) op.alElegir(cual, i, visitante); if (!activo) pintar(reloj);
  }
  function vestir() {
    const n = NEG[eleccion.negocio]; $('[data-l="d1"]').textContent = nombrePropio() || n.titulo; $('[data-l="d2"]').textContent = n.corta;
    corona.clear(); corona.add(armar(ADORNOS[n.adorno === 'mas' ? 'cajas' : n.adorno](M))); corona.scale.setScalar(1.35); rotularCamion(eleccion.sabor); if (tCajas[eleccion.sabor]) cajaM.map = tCajas[eleccion.sabor];
  }
  vestir();

  /* ---------- Línea de tiempo ---------- */
  const S = { fondo: 0, a: 0, luz: 0, abre: 0, aZ: 0, b: 0, orig: 0, bs: 0, c: 0, cs: 0, d: 0, cor: 0, ds: 0, e: 0, es: 0, f: 0, avance: 0, fs: 0, g: 0, rec: [0, 0, 0], gs: 0, h: 0, llena: 0, toca: 0, chat: 0, hs: 0, i: 0, trazo: 0, letras: 0, destello: 0 };
  const tl = gsap.timeline({ paused: true }), a = (v, t, d, ease = 'power3.out') => tl.to(S, { ...v, duration: d, ease }, t);
  const texto = (n, entra, sale) => { const l = $(`[data-l="${n}"]`); tl.fromTo(l, { yPercent: 125 }, { yPercent: 0, duration: .6, ease: 'expo.out', immediateRender: true }, entra); if (sale) tl.to(l, { yPercent: -125, duration: .32, ease: 'power3.in' }, sale); };
  const flash = (t, f = .8) => { a({ destello: f }, t - .16, .16, 'power2.in'); a({ destello: 0 }, t, .5); };
  // 1 · el local cerrado se enciende y abre
  a({ fondo: 1 }, .1, 1.4); a({ a: 1 }, .1, 1.5, 'expo.out'); a({ luz: 1 }, 1.7, .5, 'none'); a({ abre: 1 }, 2.1, 1.4, 'power3.inOut'); texto('a1', .7, 5); texto('a2', 2.4, 5.05); a({ aZ: 1 }, 4.7, .65, 'power2.in'); flash(5.32, .75);
  // 2 · las marcas
  a({ b: 1 }, 5.25, 1.3, 'expo.out'); texto('b1', 5.6, 9.75); texto('b2', 6.9, 9.8); a({ orig: 1 }, 8.1, .6, 'back.out(1.6)'); a({ bs: 1 }, 9.6, .5, 'power3.in');
  // 3 · ¿qué negocio tienes?
  a({ c: 1 }, 10, 1.3, 'expo.out'); texto('c1', 10.15, 12.7); texto('c2', 10.7, 12.65); a({ cs: 1 }, 12.65, .75, 'power3.inOut'); flash(13.32, .85);
  // 4 · tu local, abastecido
  a({ d: 1 }, 13.25, 1.1, 'expo.out'); a({ cor: 1 }, 13.75, .75, 'bounce.out'); texto('d1', 13.3, 17.3); texto('d2', 14, 17.35); a({ ds: 1 }, 17.2, .5, 'power3.in');
  // 5 · elige tu sabor
  a({ e: 1 }, 17.5, 1.1, 'expo.out'); texto('e1', 17.65, 20.5); texto('e2', 18.2, 20.45); a({ es: 1 }, 20.15, .75, 'power3.inOut'); flash(20.86, .7);
  // 6 · el pedido viaja hasta el local
  a({ f: 1 }, 20.88, 1.1, 'expo.out'); a({ avance: 1 }, 20.8, 4.3, 'power1.inOut'); texto('f1', 20.95, 25); texto('f2', 22.7, 25.05); a({ fs: 1 }, 24.9, .45, 'power3.in');
  // 7 · lo que recibes
  a({ g: 1 }, 25.15, 1, 'expo.out'); texto('g1', 25.3, 28.8); [25.7, 27.2, 28].forEach((t, i) => tl.to(S.rec, { [i]: 1, duration: .6, ease: 'back.out(1.5)' }, t)); a({ gs: 1 }, 28.75, .45, 'power3.in');
  // 8 · el registro
  a({ h: 1 }, 29, 1, 'expo.out'); texto('h1', 29.15, 32.5); texto('h2', 30.6, 32.55); a({ llena: 1 }, 29.5, 1.3, 'none'); a({ toca: 1 }, 30.95, .1, 'none'); a({ toca: 0 }, 31.15, .2, 'none'); a({ chat: 1 }, 31.2, .5, 'back.out(1.4)'); a({ hs: 1 }, 32.45, .45, 'power3.in');
  // 9 · cierre
  a({ i: 1 }, 32.8, 1.2, 'expo.out'); a({ trazo: 1 }, 32.8, 1, 'power2.inOut'); a({ letras: 1 }, 33, .8, 'expo.out'); texto('i1', 33.2); texto('i2', 34.5); tl.to({}, { duration: .01 }, DURACION_RED);

  /* ---------- Pintar un instante ---------- */
  let P = true, asp = 1, U = 3.75, X = 3, tAct = 0, vivo = 0, W = 1, H = 1, px_ = 0, py_ = 0, mx = 0, my = 0; const v = new THREE.Vector3(), en = (f) => U * (1 - 2 * f), L = (l, p) => (P ? p : l);
  const alza = (k) => 1 - Math.pow(1 - clamp(k, 0, 1), 3), subs = $('.cine-sub'), subT = $('.cine-sub span'), dest = $('.cine-destello'); let subI = '';
  // Zona de cada escena: en horizontal el texto va a la izquierda; en vertical, arriba
  const zona = () => (P ? { x: 0, y: en(.555), w: X * 2 * .9, h: U * 2 * .55 } : { x: X * .47, y: en(.49), w: X * .94, h: U * 2 * .7 });
  const abajo = () => (P ? { x: 0, y: en(.58), w: X * 2 * .94, h: U * 2 * .56 } : { x: 0, y: en(.58), w: X * 2 * .9, h: U * 2 * .5 }); // para las filas de opciones
  const poner = (b, o, w, h) => { v.copy(o).project(camara); const x = (v.x * .5 + .5) * W, y = (.5 - v.y * .5) * H, k = H / 2 / U; b.style.transform = `translate(${(x - w * k / 2).toFixed(1)}px,${(y - h * k / 2).toFixed(1)}px)`; b.style.width = (w * k).toFixed(1) + 'px'; b.style.height = (h * k).toFixed(1) + 'px'; };

  function pintar(t) {
    tAct = t; tl.time(Math.min(t, DURACION_RED), true); const n = NEG[eleccion.negocio];
    camara.position.set(mx * .9 + Math.sin(vivo * .5) * .14, my * .5 + Math.sin(vivo * .4) * .1, 14); camara.lookAt(0, 0, 0); camara.updateMatrixWorld();
    fondo.material.opacity = S.fondo * .85; const pp = polvoG.attributes.position; for (let i = 0; i < NP; i++) pp.setXYZ(i, (sem[i * 3] - .5) * 20 + Math.sin(vivo * .3 + i) * .3, ((sem[i * 3 + 1] + vivo * (.012 + sem[i * 3 + 2] * .03)) % 1 - .5) * 11, -6 + sem[i * 3 + 2] * 13); pp.needsUpdate = true;
    const z = zona(), q = abajo();

    // El local: escena 1 (cerrado que abre), escena 4 (el del visitante) y llegada del camión
    const e1 = t < 5.35, e4 = t > 13.2 && t < 17.75; local.visible = e1 || e4;
    if (local.visible) {
      const esc = Math.min(z.w / 4.75, z.h / (e4 ? 4.35 : 3.5)), k = e1 ? S.a : S.d, s = e1 ? S.aZ : 0;
      local.scale.setScalar(esc * (e1 ? lerp(.8, 1, k) + s * 1.5 : lerp(1.5, 1, k))); const alto = (e4 ? 4.1 : 3.2) * local.scale.x;
      local.position.set(lerp(z.x, 0, s) - (e4 ? S.ds * (X * 2 + 2) : 0), z.y - alto / 2 - s * .6 * esc, 0); local.rotation.set(.05, (e1 ? lerp(-.75, -.2, k) : lerp(.6, .2, k)) * (1 - s) + mx * .16 + Math.sin(vivo * .6) * .03, 0);
      const parpadeo = S.luz < .999 && S.luz > 0 ? (Math.sin(S.luz * 40) > -.2 ? 1 : .25) : 1, l = e1 ? S.luz * parpadeo : 1; matInt.color.setScalar(.04 + l * .96); luzLocal.material.opacity = l * .5; letrero.material.color.setScalar(.18 + l * .82);
      persiana.scale.y = e1 ? lerp(1, .07, S.abre) : .07; rotular(e1 ? 'TU NEGOCIO' : (nombrePropio() || n.titulo).toUpperCase()); corona.visible = e4 && S.cor > .001; corona.position.y = AL + .07 + (1 - S.cor) * 1.7; corona.rotation.y = Math.sin(vivo * 1.1) * .35;
    }

    // Latas: marcas y sabores
    const [f1, f2] = filas; f1.g.visible = S.b > .001 && S.bs < .999; f2.g.visible = S.e > .001 && S.es < .999;
    if (f1.g.visible) {
      const esc = Math.min(z.w / L(5.4, 4.9), z.h / 3.4); f1.g.position.set(z.x, z.y - 1.35 * esc, 0); f1.g.scale.setScalar(esc); f1.g.rotation.y = mx * .2;
      f1.l.forEach((o, i) => { const k = clamp(S.b * 1.45 - i * .15, 0, 1), d = i - 1.5; o.o.position.set(d * 1.18 + (1 - k) * 9 - S.bs * 12, [.1, .42, .42, .1][i] * k + Math.sin(vivo * 1.4 + i) * .05, [0, .7, .7, 0][i]); o.o.rotation.set(0, (1 - k) * 2.6 - d * .1, (1 - k) * -.5 - d * .035); o.base.visible = false; o.luz.material.opacity = .4 * k; });
    }
    original.visible = S.orig > .01 && S.bs < .999; if (original.visible) { const h = Math.min(.62, z.w / original.userData.w * .72); original.scale.setScalar(h * lerp(.5, 1, S.orig)); original.position.set(z.x - S.bs * 12, z.y - z.h * L(.4, .37), 2); original.material.opacity = clamp(S.orig * 1.5, 0, 1); }
    if (f2.g.visible) {
      const cw = q.w / 4, esc = Math.min(cw / 1.42, q.h / 3.5, 1.35), cW = Math.min(cw, 1.75 * esc); f2.g.position.set(0, q.y - 1.45 * esc, 0); f2.g.scale.setScalar(esc);
      f2.l.forEach((o, i) => { const k = alza(S.e * 1.5 - i * .14), yo = eleccion.sabor === i && dada.sabor, s = S.es, x = (i - 1.5) * cW / esc; o.enc = lerp(o.enc || 0, encima === 's' + i ? 1 : 0, .18); o.base.visible = true;
        o.o.position.set(lerp(x, yo ? 0 : x, s), -(1 - k) * 5 - (yo ? 0 : s * 7) + (yo ? Math.sin(s * Math.PI) * .7 : 0), yo ? s * 5 : o.enc * .5); o.lata.position.y = 1.38 + Math.sin(vivo * 2 + i * 1.2) * .06 * k + o.enc * .16; o.lata.rotation.set(0, yo ? s * Math.PI * 2 : (1 - k) * 2, Math.sin(vivo * 1.5 + i) * .025); o.luz.material.opacity = k * (.34 + o.enc * .35 + Math.max(0, Math.sin(vivo * 2.4 - i * .9)) * .2);
        if (!gSab.hidden) { o.o.updateWorldMatrix(true, false); poner(gSab.children[i], v.set(0, 1.35, 0).applyMatrix4(o.o.matrixWorld), cW * .96, 3.1 * esc); } });
    }

    // Tarjetas de negocio
    const col_ = P ? 3 : 6, fil = NEG.length / col_, tw = q.w / col_, th = q.h / fil, eT = Math.min(tw / (CW + .22), th / (CH + .26), 1.35), dx = P ? tw : Math.min(tw, (CW + .3) * eT), dy = Math.min(th, (CH + .3) * eT);
    tarjetas.forEach((g, i) => {
      const k = alza(S.c * 1.6 - i * .1), s = S.cs, yo = dada.negocio && eleccion.negocio === i, u = g.userData; g.visible = S.c > .001 && s < .999; if (!g.visible) return; u.enc = lerp(u.enc, encima === 'n' + i ? 1 : 0, .18);
      const x = (i % col_ - (col_ - 1) / 2) * dx, y = q.y + ((fil - 1) / 2 - Math.floor(i / col_)) * dy, pulso = Math.max(0, Math.sin(vivo * 2.2 - i * .8)) * .04;
      if (yo) { g.position.set(lerp(x, 0, s), lerp(y, en(.5), s), s * 7); g.rotation.set(0, s * Math.PI * 2, 0); g.scale.setScalar(eT * (1 + s * .6)); }
      else { g.position.set(x + (1 - k) * 1.5 + s * Math.sign(x || .5) * 7, y - (1 - k) * 8 + Math.sin(vivo * 1.2 + i * 1.6) * .03, u.enc * .7 - s * 2); g.rotation.set(Math.sin(vivo * .9 + i) * .04 - u.enc * .1, (1 - k) * 2.2 - x / X * .16 + Math.sin(vivo * .8 + i * 2) * .06, s * Math.sign(x || 1) * -.6); g.scale.setScalar(eT * (1 + pulso + u.enc * .07)); }
      u.ico.rotation.y = Math.sin(vivo * 1.1 + i) * .4 + u.enc * .5; u.ico.position.z = .42 + u.enc * .2; if (!gNeg.hidden) poner(gNeg.children[i], v.set(g.position.x, y, 0), CW * eT, CH * eT);
    });

    // Viaje
    viaje.visible = S.f > .001 && S.fs < .999;
    if (viaje.visible) {
      const esc = L(1.35, Math.min(1.15, X * 2 / 4.9)), km = S.avance * 26, lento = 1 - smoothstep(S.avance, .8, 1); viaje.scale.setScalar(esc); viaje.position.set(0, en(L(.8, .72)), 0); viaje.rotation.set(.13, L(-.24, -.3) + mx * .12, 0);
      camion.position.set(lerp(-11, L(2, 0), S.f) + S.fs * 10, Math.abs(Math.sin(km * 3)) * .02 * lento, 0); camion.rotation.z = Math.sin(vivo * 9) * .004 + (1 - S.f) * .03; ruedas.forEach((r) => { r.rotation.z = -(km + S.f * 11 + S.fs * 10) / .38; });
      rayas.forEach((r, i) => { r.position.x = ((i * 2.4 - km) % 33.6 + 33.6) % 33.6 - 16.8; }); cerros.forEach(({ g, vel }) => { g.position.x = -10 - (km * vel) % 20; });
    }

    // Lo que recibes
    premio.visible = S.g > .001 && S.gs < .999; const bx = L(-X * .45, 0), by = P ? en(.42) : en(.5);
    if (premio.visible) { const esc = Math.min(L(X * .95, X * 1.75) / 4.2, 1.25); premio.scale.setScalar(esc * lerp(.6, 1, S.g)); premio.position.set(bx - (1 - S.g) * 6 - S.gs * 12, by + Math.sin(vivo * 1.3) * .06, 0); premio.rotation.set(0, (1 - S.g) * -1.2 + .12 + mx * .25, -.03); luzCaja.material.color.set(SABORES[eleccion.sabor].c); luzCaja.material.opacity = .55; }
    recibes.forEach((m, i) => { const k = S.rec[i]; m.visible = k > .001 && S.gs < .999; if (!m.visible) return; const h = Math.min(L(.78, .62), L(X * .92, X * 1.62) / recibes[0].userData.w), y = L(en(.4 + i * .155), en(.61 + i * .105)); m.scale.setScalar(h * lerp(.4, 1, k)); m.position.set(L(X * .46, 0) + [-.12, .12, -.05][i] + S.gs * 10, y + Math.sin(vivo * 1.5 + i * 1.4) * .04 - (1 - k) * 1.2, 1.2); m.rotation.y = L(-.14, 0); m.material.opacity = clamp(k * 1.5, 0, 1); });

    // Teléfono
    tel.visible = S.h > .001 && S.hs < .999;
    if (tel.visible) { tel.scale.setScalar(Math.min(z.h / 4.8, 1.3) * L(1.08, 1.2)); tel.position.set(z.x, lerp(-9, z.y, S.h) + Math.sin(vivo * 1.3) * .05 + S.hs * 11, 0); tel.rotation.set(lerp(-.7, -.03, S.h), lerp(-1.1, L(-.24, .1), S.h) + mx * .25 + Math.sin(vivo * .7) * .04, 0); dibujarTel(S.llena, S.toca, S.chat); }

    // Cierre
    logo.visible = S.i > .001;
    if (logo.visible) { const eI = L(.52, .62), eP = L(1.25, .95), k = Math.min(1, X * 2 * .86 / (anchoP * eP)); logo.scale.setScalar(k * lerp(1.5, 1, S.i)); logo.position.set(0, en(L(.36, .4)), 0); logo.rotation.set((1 - S.i) * -.25, (1 - S.i) * -.9 + mx * .3 + Math.sin(vivo * .7) * .06, 0);
      icono.scale.setScalar(eI); palabra.scale.setScalar(eP); if (P) { icono.position.set(0, .95, 0); palabra.position.set(-anchoP * eP / 2, -1.2 - (1 - S.letras) * 1.6, 0); } else { const tot = 4.5 * eI + .5 + anchoP * eP; icono.position.set(-tot / 2 + 2.25 * eI, 0, 0); palabra.position.set(-tot / 2 + 4.5 * eI + .5, -(1 - S.letras) * 1.6, 0); }
      trazos.forEach((m, i) => m.geometry.setDrawRange(0, Math.floor(m.userData.n * clamp(S.trazo * 1.5 - i * .1, 0, 1) / 48) * 48)); }

    vivas.forEach((o, i) => { const k = clamp(o.v / o.d, 0, 1); guia.position.copy(o.p); guia.scale.setScalar(k >= 1 ? 0 : o.r * Math.min(1, k * 9) * (k > .86 ? 1 + (k - .86) * 6 : 1)); guia.updateMatrix(); perlas.setMatrixAt(i, guia.matrix); }); perlas.instanceMatrix.needsUpdate = true;
    dest.style.opacity = S.destello.toFixed(3);
    const s = SUBTITULOS.find(([x, y]) => t >= x && t < y), txt = s ? s[2] || n.frase : ''; if (txt !== subI) { subI = txt; if (txt) subT.textContent = txt; subs.classList.toggle('is-on', !!txt); }
    renderer.render(escena, camara);
  }

  /* ---------- Interacción libre: mover la cámara y reventar perlas donde se toque ---------- */
  let encima = '', bajo = null;
  [[gNeg, 'n'], [gSab, 's']].forEach(([g, l]) => [...g.children].forEach((b, i) => { b.addEventListener('pointerenter', () => { encima = l + i; }); b.addEventListener('focus', () => { encima = l + i; }); ['pointerleave', 'blur'].forEach((e) => b.addEventListener(e, () => { encima = ''; })); }));
  raiz.addEventListener('pointermove', (e) => { const c = raiz.getBoundingClientRect(); if (e.pointerType === 'mouse' || bajo) { px_ = clamp((e.clientX - c.left) / c.width * 2 - 1, -1, 1); py_ = clamp(1 - (e.clientY - c.top) / c.height * 2, -1, 1); } });
  raiz.addEventListener('pointerleave', () => { px_ = py_ = 0; });
  raiz.addEventListener('pointerdown', (e) => { bajo = [e.clientX, e.clientY]; });
  raiz.addEventListener('pointercancel', () => { bajo = null; px_ = py_ = 0; });
  raiz.addEventListener('pointerup', (e) => { if (bajo && Math.hypot(e.clientX - bajo[0], e.clientY - bajo[1]) < 9 && activo && !e.target.closest('button')) { const c = raiz.getBoundingClientRect(); explotar(((e.clientX - c.left) / c.width * 2 - 1) * X * .86, (1 - (e.clientY - c.top) / c.height * 2) * U * .86, 2, SABORES[turno % 4].p, 9, .6); } bajo = null; if (e.pointerType !== 'mouse') px_ = py_ = 0; });

  /* ---------- Reloj, voz y esperas ---------- */
  let dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, antes = 0, activo = false, conVoz = false, reloj = 0, lentos = 0, dicha = -1, alFin = null, pedido = 0;
  function medir() {
    W = raiz.clientWidth; H = raiz.clientHeight; if (!W || !H) return; asp = W / H; P = asp < 1.05; capa.classList.toggle('is-vertical', P);
    U = Math.max(3.75, (P ? 4.6 : 12.4) / 2 / asp); X = U * asp; camara.fov = 2 * Math.atan(U / 14) * 180 / Math.PI; camara.aspect = asp; camara.updateProjectionMatrix(); renderer.setPixelRatio(op.dpr || dpr); renderer.setSize(W, H, false); pintar(tAct);
  }
  const nueva = () => { dada.negocio = dada.sabor = false; espera = 0; vivas.forEach((o) => { o.v = 9; }); };
  function avanzar(dt) {
    vivo += dt; mx += (px_ - mx) * (1 - Math.exp(-dt * 5)); my += (py_ - my) * (1 - Math.exp(-dt * 5)); for (const o of vivas) if (o.v < o.d) { o.v += dt; o.q.y -= 5.5 * dt; o.p.addScaledVector(o.q, dt); }
    let sig = reloj + dt;
    for (const c in PREGUNTAS) { const q = PREGUNTAS[c]; if (dada[c]) continue; const g = c === 'negocio' ? gNeg : gSab; g.hidden = !(sig >= q.abre && sig <= q.t + .5); if (reloj <= q.t && sig >= q.t) { sig = q.t; espera += dt; if (espera > esperaMax()) { reloj = q.t; responder(c, c === 'negocio' ? ronda++ % NEG.length : ronda % 4); sig = reloj; } } }
    if (sig < PREGUNTAS.negocio.abre || sig > PREGUNTAS.negocio.t + .1) gNeg.hidden = true; if (sig < PREGUNTAS.sabor.abre || sig > PREGUNTAS.sabor.t + .1) gSab.hidden = true;
    reloj = sig;
    if (conVoz) { const i = GUION.findLastIndex(([s]) => reloj >= s); if (i > dicha) { dicha = i; const f = GUION[i][1]; sonido.hablar(f === null ? PROPIA + eleccion.negocio : f, reloj - GUION[i][0] > .4 ? reloj - GUION[i][0] : 0); } }
  }
  function paso(ahora) {
    if (!activo) return; const real = ahora - antes, dt = Math.min(conVoz ? .25 : .1, real / 1000); antes = ahora; if (real > 30 && real < 100) { if (++lentos > 40 && dpr > 1) { dpr = Math.max(1, dpr * .75); lentos = 0; medir(); } } else lentos = Math.max(0, lentos - 1);
    avanzar(dt); pintar(reloj); if (reloj >= DURACION_RED) { activo = false; if (conVoz) sonido.bajar(); if (alFin) alFin(conVoz); return; } raf = requestAnimationFrame(paso);
  }
  const api = {
    get tiempo() { return tAct; }, duracion: DURACION_RED, get activo() { return activo; }, get conVoz() { return conVoz; }, set alTerminar(f) { alFin = f; }, medir, irA: (t) => { reloj = t; pintar(t); },
    get eleccion() { return eleccion; }, responder, avanzar(s, k = Math.ceil(s * 60)) { for (let i = 0; i < k; i++) avanzar(s / k); pintar(reloj); }, // para pruebas
    async reproducir({ voz = false, desde } = {}) {
      const yo = ++pedido; if (desde !== undefined || reloj >= DURACION_RED) { reloj = desde || 0; nueva(); gNeg.hidden = gSab.hidden = true; } vestir(); const cambia = voz !== conVoz; conVoz = voz;
      if (voz) { await sonido.preparar().catch(() => {}); if (yo !== pedido) return; if (cambia || desde !== undefined) { sonido.callar(); sonido.musica(true); dicha = GUION.findLastIndex(([s]) => reloj > s + .5); } } else { sonido.callar(); sonido.musica(false); }
      cancelAnimationFrame(raf); activo = true; antes = performance.now(); raf = requestAnimationFrame(paso);
    },
    pausar() { pedido++; activo = false; cancelAnimationFrame(raf); if (conVoz) sonido.pausar(); },
    destruir() { api.pausar(); ro.disconnect(); renderer.dispose(); renderer.forceContextLoss(); [canvas, capa, gNeg, gSab].forEach((x) => x.remove()); }
  };
  const ro = new ResizeObserver(medir); ro.observe(raiz); medir(); await renderer.compileAsync(escena, camara).catch(() => {});
  return api;
}
