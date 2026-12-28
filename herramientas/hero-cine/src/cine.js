/* Animación cinemática del hero de FYP CORP · 70 s, Three.js + GSAP.
   Todo depende de un solo reloj (segundos), así imagen, voz y subtítulos no se separan.
   Los títulos y subtítulos por idioma y los videos o fotos reales vienen de assets/cine/contenido.js.
   Uso: FypCine.montar(contenedor, { base: 'assets/', contenido, idioma })  ->  { reproducir, pausar, irA, idioma, medir, destruir } */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import gsap from 'gsap';
import LETRAS from './letras.json';
import MAPA from './mapa.json';
import MUNDO from './mundo.json';
import { CORTES, DURACION, aAnimacion } from './tiempos.js';
import { montarMedios } from './medios.js';
import { idiomaVideo, crearLocutor } from './idiomas.js';

export { DURACION };
const ORO = '#D4AF37', CLARO = '#F1D27A', CREMA = '#FAF6EC', NEGRO = '#0A0A0A';
const FUENTE = '"Plus Jakarta Sans", Arial, sans-serif';
const { lerp, clamp, smoothstep } = THREE.MathUtils;

const PRODUCTOS = [
  { n: 'Mango Maracuyá', s: 'Popping Jacky', img: 'img/lata-mango.webp', c: '#F6B24A' },
  { n: 'Lychee', s: 'Popping Jacky', img: 'img/lata-lychee.webp', c: '#6FC4EE' },
  { n: 'Fresa Pitahaya', s: 'Popping Jacky', img: 'img/lata-fresa.webp', c: '#F08A92' },
  { n: 'Durazno', s: 'Popping Jacky', img: 'img/lata-durazno.webp', c: '#B5DC63' },
  { n: '2027', s: '', secreta: true }, // la marca que viene: solo el año, a la derecha porque la lata tapa el otro lado
  { n: 'Caja x 24', s: 'Popping Jacky', img: 'img/caja-mango.png', c: '#F3C98A', caja: true }
];
const SECRETA = 4, ESTRELLA = 2; // la tarjeta que se acerca en la escena 3
// Rutas del globo: salen de todos los continentes y llegan al Perú
const ORIGENES = [[139.7, 35.7], [100.5, 13.7], [77.2, 28.6], [28.9, 41], [12.5, 41.9], [-3.7, 40.4], [18.4, -33.9], [-46.6, -23.5], [-74, 40.7], [-99.1, 19.4], [-118, 34]];
const CONTINENTES = [[100, 34], [12, 50], [20, 5], [-98, 42], [-75.5, -10]]; // Asia, Europa, África, América y Perú
const CIUDADES = [['Huancayo', -75.2, -12.07], ['Lima', -76.9, -12.0], ['Trujillo', -78.9, -8.1], ['Tarapoto', -76.4, -6.5], ['Cusco', -72, -13.5], ['Arequipa', -71.5, -16.3]];

/* ---------- Dibujo 2D para texturas ---------- */
export function lienzo(w, h, dibujar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); dibujar(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
export const degradado = (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h);
  [[0, '#9C7A23'], [.35, ORO], [.55, CLARO], [.78, '#C9A13B'], [1, '#9C7A23']].forEach(([p, c]) => g.addColorStop(p, c));
  return g;
};
export const caja = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
export const letra = (x, peso, px, color, alin = 'left') => { x.font = `${peso} ${px}px ${FUENTE}`; x.fillStyle = color; x.textAlign = alin; x.textBaseline = 'middle'; };
export const cabe = (x, img, a, b, w, h) => { const k = Math.min(w / img.width, h / img.height); x.drawImage(img, a + (w - img.width * k) / 2, b + (h - img.height * k) / 2, img.width * k, img.height * k); };

/* El ícono de la tienda del logo, en coordenadas de logo-fyp-tienda.png */
const ondas = () => { let d = 'M98 80L42 160Q36 186 58 187'; for (let i = 0; i < 10; i++) { const a = 80 + i * 36.4; d += `Q${a - 2} 187 ${a} 172Q${a + 3} 188 ${a + 18.2} 188Q${a + 33} 188 ${a + 36.4} 172`; } return d + 'Q446 187 466 187Q488 186 482 160L426 80'; };
export const TIENDA = [
  { p: [[87, 58], [87, 41], [437, 41], [437, 75], [87, 75], [87, 58]], r: 16.9 },
  { d: ondas() },
  { p: [[83, 186], [83, 409], [439, 409], [439, 186]], r: 6 },
  { p: [[182, 230], [233, 230], [233, 323], [132, 323], [132, 230], [182, 230]], r: 6 },
  { p: [[291, 405], [291, 230], [388, 230], [388, 405]], r: 6 },
  { p: [[340, 251], [367, 251], [367, 319], [311, 319], [311, 251], [340, 251]], r: 6 }
];
/* Cada trazo como curva 3D (centro en 262,225 y 1 unidad = 100 px) */
export function curvaTrazo({ p, r, d }) {
  const v = (x, y) => new THREE.Vector3((x - 262) / 100, (225 - y) / 100, 0);
  const c = new THREE.CurvePath();
  if (d) {
    let a = null;
    for (const [, op, n] of d.matchAll(/([MLQ])([^MLQ]+)/g)) {
      const k = n.trim().split(/\s+/).map(Number);
      if (op === 'M') a = v(k[0], k[1]);
      else if (op === 'L') { const b = v(k[0], k[1]); c.add(new THREE.LineCurve3(a, b)); a = b; }
      else { const b = v(k[2], k[3]); c.add(new THREE.QuadraticBezierCurve3(a, v(k[0], k[1]), b)); a = b; }
    }
    return c;
  }
  const q = p.map(([x, y]) => v(x, y)); let a = q[0];
  for (let i = 1; i < q.length; i++) {
    if (i === q.length - 1) { c.add(new THREE.LineCurve3(a, q[i])); break; }
    const e = q[i].clone().lerp(q[i - 1], Math.min(.5, r / 100 / q[i].distanceTo(q[i - 1])));
    const s = q[i].clone().lerp(q[i + 1], Math.min(.5, r / 100 / q[i].distanceTo(q[i + 1])));
    if (a.distanceTo(e) > 1e-4) c.add(new THREE.LineCurve3(a, e));
    c.add(new THREE.QuadraticBezierCurve3(e, q[i], s)); a = s;
  }
  return c;
}
export function tienda2D(x, cx, cy, k, color) {
  x.save(); x.translate(cx - 262 * k, cy - 225 * k); x.scale(k, k);
  x.strokeStyle = color; x.lineWidth = 14; x.lineJoin = x.lineCap = 'round';
  TIENDA.forEach((t) => {
    if (t.d) { x.stroke(new Path2D(t.d)); return; }
    x.beginPath(); x.moveTo(...t.p[0]);
    for (let i = 1; i < t.p.length - 1; i++) x.arcTo(...t.p[i], ...t.p[i + 1], t.r);
    x.lineTo(...t.p[t.p.length - 1]); x.stroke();
  });
  x.beginPath(); x.arc(365, 346, 9, 0, 7); x.fillStyle = color; x.fill(); x.restore();
}

/* ---------- Geometrías ---------- */
function planoRedondo(w, h, r) {
  const s = new THREE.Shape(), a = w / 2, b = h / 2;
  s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.absarc(a - r, -b + r, r, -Math.PI / 2, 0); s.lineTo(a, b - r); s.absarc(a - r, b - r, r, 0, Math.PI / 2);
  s.lineTo(-a + r, b); s.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI); s.lineTo(-a, -b + r); s.absarc(-a + r, -b + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export function lamina(w, h, r) {
  const g = new THREE.ShapeGeometry(planoRedondo(w, h, r), 10), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
}
export const bloque = (w, h, r, d, b = .03) => new THREE.ExtrudeGeometry(planoRedondo(w - 2 * b, h - 2 * b, r - b), { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 12 }).translate(0, 0, -d);

export function texto3D(txt) {
  const formas = []; let x = 0;
  for (const c of txt) {
    if (c === ' ') { x += .24; continue; }
    const l = LETRAS[c], p = new THREE.ShapePath();
    for (const [op, ...n] of l.d) {
      const k = n.map((v, i) => (i % 2 ? v : v + x));
      if (op === 'M') p.moveTo(...k); else if (op === 'L') p.lineTo(...k); else if (op === 'Q') p.quadraticCurveTo(...k); else p.bezierCurveTo(...k);
    }
    formas.push(...p.toShapes()); x += l.a - .015;
  }
  return new THREE.ExtrudeGeometry(formas, { depth: .12, bevelEnabled: true, bevelSize: .012, bevelThickness: .02, bevelSegments: 3, curveSegments: 10 }).translate(0, -.35, -.06);
}

/* Reflejos: un estudio oscuro con paneles de luz cálida, para que el oro brille como metal */
export function entorno(renderer) {
  const e = new THREE.Scene(), luz = (w, h, p, c, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(...p); m.lookAt(0, 0, 0); e.add(m);
  };
  e.background = new THREE.Color('#1a140a');
  luz(9, 3, [0, 8, 3], '#fff3d6', 7); luz(2.2, 10, [-9, 1, 4], '#ffd98a', 6); luz(1.4, 10, [9, 0, 5], '#fff6e2', 7);
  luz(8, 1.2, [0, -7, 5], '#c98f2a', 2.4); luz(6, 6, [2, 2, 11], '#fff0cf', 1.3); luz(12, 1, [0, 3, -9], '#ffd37a', 5);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(e, .03).texture; g.dispose();
  return t;
}

export const cargar = (url) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = url; });

export async function montar(raiz, op = {}) {
  const base = op.base || 'assets/';
  const [imgs] = await Promise.all([
    Promise.all(PRODUCTOS.map((p) => (p.img ? cargar(base + p.img) : null))),
    Promise.all(['300', '500', '700', '800'].map((w) => document.fonts.load(`${w} 40px "Plus Jakarta Sans"`))).catch(() => {})
  ]);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.captura });
  renderer.setClearColor(NEGRO, 0); // transparente: detrás van los videos reales (medios.js) sobre #0A0A0A
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08; renderer.localClippingEnabled = true;
  const canvas = renderer.domElement; canvas.className = 'cine-lienzo'; canvas.setAttribute('aria-hidden', 'true');
  const capa = document.createElement('div'); capa.className = 'cine-capa notranslate'; capa.setAttribute('aria-hidden', 'true');
  // Los textos se escriben en ponerIdioma(); aquí solo van sus lugares: data-l="escena.línea"
  const linea = (n, c = '', antes = '') => `<span class="cine-m"><span class="cine-l ${c}" data-l="${n}">${antes}<span></span></span></span>`;
  const toma = (n, resto = '') => `<div class="cine-rot cine-rot-toma" data-ancho=".88">${linea(n + '.0', 'cine-fina cine-oro')}${linea(n + '.1')}${resto}</div>`;
  const fichas = (n) => `<div class="cine-fichas" data-fichas="${n}"></div>`;
  capa.innerHTML = `<div class="cine-rot cine-rot-a" data-ancho=".88">${linea('somos.0', 'cine-fina', `<img src="${base}img/banderas/pe.svg" alt="">`)}${linea('somos.1')}${linea('somos.2', 'cine-oro')}</div>
    ${toma('mision', linea('mision.2'))}${toma('directo', linea('directo.2'))}${toma('ferias', fichas('ferias'))}
    <div class="cine-rot cine-rot-b" data-ancho=".46">${linea('paises.0')}${linea('paises.1', 'cine-oro')}${linea('paises.2')}</div>
    <div class="cine-rot cine-rot-c" data-ancho=".44">${linea('marca', 'cine-oro')}${linea('producto.0', 'cine-fina')}${linea('producto.1', 'cine-fina')}${linea('producto.2')}</div>
    <div class="cine-rot cine-rot-d" data-ancho=".46">${linea('garantia.0')}</div>
    <div class="cine-rot cine-rot-toma" data-ancho=".88">${linea('clientes.0')}${fichas('clientes')}</div>
    <div class="cine-rot cine-rot-f" data-ancho=".5">${linea('sede.0')}${linea('sede.1', 'cine-oro')}</div>
    <div class="cine-rot cine-rot-f" data-ancho=".5">${linea('envios.0')}${linea('envios.1', 'cine-oro')}</div>
    <div class="cine-rot cine-rot-eventos" data-ancho=".36">${linea('eventos.0', 'cine-fina cine-oro')}${linea('eventos.1')}${linea('eventos.2')}</div>
    ${toma('vision', linea('vision.2'))}
    <div class="cine-noche"><div class="cine-valores">${[0, 1, 2, 3].map((i) => `<b class="cine-oro" data-valor="${i}"></b>`).join('')}</div></div>
    <small class="cine-ref"></small><p class="cine-sub"><span></span></p>`;
  const medios = montarMedios(op.contenido);
  raiz.append(medios.fondo, canvas, medios.frente, capa);
  const $ = (s) => capa.querySelector(s);

  const escena = new THREE.Scene(); escena.environment = entorno(renderer);
  const camara = new THREE.PerspectiveCamera(30, 16 / 9, .1, 80);
  const foco = new THREE.DirectionalLight('#ffe9b8', 1.6); foco.position.set(-4, 6, 8); escena.add(foco);

  /* Materiales */
  const uBarrido = { value: -9 };
  const oro = new THREE.MeshStandardMaterial({ color: '#E0B63C', metalness: 1, roughness: .24 });
  const oroLogo = oro.clone();
  oroLogo.onBeforeCompile = (s) => {
    s.uniforms.uBarrido = uBarrido;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMundo;').replace('#include <project_vertex>', '#include <project_vertex>\nvMundo=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMundo; uniform float uBarrido;')
      .replace('#include <emissivemap_fragment>', 'float bz=(vMundo.x+vMundo.y*.45-uBarrido); totalEmissiveRadiance+=vec3(1.,.8,.42)*(exp(-bz*bz*5.)*.95+.05)+vec3(1.,.95,.8)*exp(-bz*bz*60.)*.9;');
  };
  const oscuro = new THREE.MeshStandardMaterial({ color: '#17130c', metalness: .85, roughness: .34 });
  const plano = (map, extra) => new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false, ...extra });
  const halo = lienzo(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(.18, 'rgba(255,205,105,.6)'); g.addColorStop(.5, 'rgba(212,160,50,.14)'); g.addColorStop(1, 'rgba(212,160,50,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const raya = lienzo(512, 32, (x) => { const g = x.createRadialGradient(256, 256, 0, 256, 256, 256); g.addColorStop(0, '#fff'); g.addColorStop(.25, 'rgba(255,220,130,.9)'); g.addColorStop(1, 'rgba(212,160,50,0)'); x.setTransform(1, 0, 0, 1 / 16, 0, 0); x.fillStyle = g; x.fillRect(0, 0, 512, 512); });
  const brillo = (map, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false })); m.renderOrder = 20; return m; };

  /* Fondo y polvo dorado, presentes en toda la pieza */
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), new THREE.MeshBasicMaterial({ map: lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(150,108,30,.55)'); g.addColorStop(.45, 'rgba(90,64,18,.2)'); g.addColorStop(1, 'rgba(10,10,10,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, toneMapped: false }));
  fondo.position.z = -11; fondo.renderOrder = -5; escena.add(fondo);
  const NP = 240, polvoG = new THREE.BufferGeometry(), semilla = new Float32Array(NP * 3).map((_, i) => (Math.abs(Math.sin(i * 91.7 + 3) * 43758.5) % 1));
  polvoG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
  const polvo = new THREE.Points(polvoG, new THREE.PointsMaterial({ map: halo, size: .13, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .5, toneMapped: false })); polvo.frustumCulled = false; escena.add(polvo);

  /* ---- Logo (escenas 1 y 6) ---- */
  const logo = new THREE.Group(), icono = new THREE.Group(); escena.add(logo); logo.add(icono);
  const trazos = TIENDA.map((t) => { const g = new THREE.TubeGeometry(curvaTrazo(t), t.d ? 340 : 180, .07, 8, false); const m = new THREE.Mesh(g, oroLogo); m.userData.n = g.index.count; icono.add(m); return m; });
  const pomo = new THREE.Mesh(new THREE.SphereGeometry(.09, 16, 12), oroLogo); pomo.position.set(1.03, -1.21, 0); icono.add(pomo);
  const palabraG = texto3D('FYP CORP'); palabraG.computeBoundingBox();
  const anchoP = palabraG.boundingBox.max.x, palabra = new THREE.Mesh(palabraG, oroLogo); logo.add(palabra);
  const corteA = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), corteB = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  oroLogo.clippingPlanes = [corteA, corteB]; oroLogo.transparent = true;
  const linea1 = brillo(raya, 13, .16), linea2 = brillo(raya, 13, .16), nucleo = brillo(halo, 3, 3); escena.add(linea1, linea2, nucleo);

  /* ---- Tarjetas de producto ---- */
  const CW = 1.5, CH = 2.06, marcoG = bloque(CW + .05, CH + .05, .17, .05, .02), frenteG = lamina(CW, CH, .15);
  const caraTarjeta = (p, i) => lienzo(720, 990, (x, W, H) => {
    x.fillStyle = p.secreta ? '#120f09' : CREMA; x.fillRect(0, 0, W, H);
    if (p.secreta) {
      const r = x.createRadialGradient(W / 2, 380, 10, W / 2, 380, 420); r.addColorStop(0, 'rgba(212,175,55,.5)'); r.addColorStop(1, 'rgba(212,175,55,0)'); x.fillStyle = r; x.fillRect(0, 0, W, 790);
      letra(x, 800, 430, degradado(x, W, 600), 'center'); x.fillText('?', W / 2, 400);
    } else {
      const r = x.createRadialGradient(W / 2, 330, 20, W / 2, 380, 560); r.addColorStop(0, '#fff'); r.addColorStop(.25, p.c); r.addColorStop(1, p.c); x.fillStyle = r; caja(x, 30, 30, W - 60, 740, 52); x.fill();
      if (imgs[i] && i !== ESTRELLA) { x.save(); x.shadowColor = 'rgba(60,30,0,.45)'; x.shadowBlur = 40; x.shadowOffsetY = 24; cabe(x, imgs[i], p.caja ? 60 : 120, 70, p.caja ? W - 120 : W - 240, 660); x.restore(); }
    }
    if (p.secreta) { letra(x, 800, 120, CLARO, 'right'); x.fillText(p.n, W - 46, 850); return; }
    letra(x, 800, 62, '#1A1A1A'); x.fillText(p.n, 46, 842, W - 92); letra(x, 500, 44, '#6B5310'); x.fillText(p.s, 46, 912, W - 92);
  });
  const tarjetas = PRODUCTOS.map((p, i) => {
    const g = new THREE.Group(), tex = caraTarjeta(p, i);
    const frente = new THREE.Mesh(frenteG, plano(tex)); frente.position.z = .025; g.add(new THREE.Mesh(marcoG, oro), frente);
    if (i === ESTRELLA && imgs[i]) { // la lata de la tarjeta estrella es otra capa: sale del marco al acercarse
      const t = new THREE.Texture(imgs[i]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
      const h = 1.36, lata = new THREE.Mesh(new THREE.PlaneGeometry(h * imgs[i].width / imgs[i].height, h), plano(t)); lata.position.set(0, .2, .04); lata.renderOrder = 3; g.add(lata); g.userData.lata = lata;
    }
    escena.add(g); return g;
  });

  /* ---- Pastillas de garantía ---- */
  const caraPastilla = (txt) => {
    const med = document.createElement('canvas').getContext('2d'); letra(med, 800, 64, '#000'); const w = Math.ceil(med.measureText(txt).width) + 170;
    return lienzo(w, 136, (x, _, h) => {
      caja(x, 3, 3, w - 6, h - 6, 65); x.fillStyle = degradado(x, w, h); x.fill(); x.lineWidth = 3; x.strokeStyle = '#FCEBB4'; x.stroke();
      x.fillStyle = '#1A1A1A'; x.beginPath(); x.arc(72, h / 2, 27, 0, 7); x.fill(); x.strokeStyle = CLARO; x.lineWidth = 8; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(60, 69); x.lineTo(69, 78); x.lineTo(85, 58); x.stroke();
      letra(x, 800, 64, '#1A1A1A'); x.fillText(txt, 118, h / 2 + 3);
    });
  };
  const pastillas = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), plano(null)); m.renderOrder = 6; escena.add(m); return m; });
  const anilloG = new THREE.RingGeometry(.965, 1, 80), anilloM = new THREE.MeshBasicMaterial({ color: CLARO, transparent: true, depthTest: false, toneMapped: false, blending: THREE.AdditiveBlending });

  /* ---- Perlas de jugo: salen de la lata y explotan ---- */
  const perlaG = new THREE.SphereGeometry(1, 28, 20), perlas = Array.from({ length: 13 }, (_, i) => {
    const m = new THREE.Mesh(perlaG, new THREE.MeshStandardMaterial({ color: ['#F2707E', '#F6A04A', '#F08A92'][i % 3], roughness: .12, metalness: .15, transparent: true, emissive: '#5a1520', emissiveIntensity: .5 }));
    const o = new THREE.Mesh(anilloG, anilloM.clone()); o.renderOrder = 21; escena.add(m, o); const g = i / 13 * Math.PI * 2 + .4;
    return { m, o, g, r: 1.75 + (i * 7 % 5) * .17, tam: .13 + (i * 5 % 4) * .035, cuando: (i * 5 % 13) / 13 };
  });

  /* ---- Globo: tierra firme en puntos y rutas que llegan al Perú ---- */
  const globo = new THREE.Group(), esfera = new THREE.Group(), RG = 2.5; globo.add(esfera); escena.add(globo);
  const enGlobo = (lon, lat, r = RG) => { const a = lat * Math.PI / 180, b = lon * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r); };
  const mar = new THREE.Mesh(new THREE.SphereGeometry(RG * .992, 64, 48), new THREE.ShaderMaterial({
    vertexShader: 'varying float vN; void main(){vec4 p=modelViewMatrix*vec4(position,1.); vN=dot(normalize(normalMatrix*normal),normalize(-p.xyz)); gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying float vN; void main(){float b=pow(1.-clamp(vN,0.,1.),3.); gl_FragColor=vec4(vec3(.035,.028,.016)+vec3(.95,.68,.22)*b*.75,1.);}'
  })); esfera.add(mar);
  const puntos = new THREE.InstancedMesh(new THREE.CircleGeometry(.03, 7), new THREE.MeshBasicMaterial({ color: '#E3BC4A', toneMapped: false }), MUNDO.tierra.length), guia = new THREE.Object3D();
  MUNDO.tierra.forEach((k, i) => { const lat = Math.asin(1 - 2 * (k + .5) / MUNDO.n) * 180 / Math.PI, p = enGlobo(k * 180 * (3 - Math.sqrt(5)), lat); guia.position.copy(p); guia.lookAt(p.multiplyScalar(2)); guia.updateMatrix(); puntos.setMatrixAt(i, guia.matrix); });
  puntos.frustumCulled = false; esfera.add(puntos);
  const PERU = [-75.5, -10];
  const rutas = ORIGENES.map(([lon, lat], i) => {
    const a = enGlobo(lon, lat, 1), b = enGlobo(...PERU, 1), giroA = a.angleTo(b), eje = a.clone().cross(b).normalize(), alto = .1 + giroA * .13;
    const c = new THREE.CatmullRomCurve3(Array.from({ length: 41 }, (_, j) => a.clone().applyAxisAngle(eje, giroA * j / 40).multiplyScalar(RG * (1.004 + Math.sin(Math.PI * j / 40) * alto))));
    const u = { value: 0 }, punta = brillo(halo, .5, .5); punta.material.depthTest = true; esfera.add(punta); return { c, u, punta, i };
  });
  const marca = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, transparent: true, toneMapped: false, depthTest: false })); marca.position.copy(enGlobo(...PERU, RG * 1.01)); esfera.add(marca);
  const caraContinente = (n) => lienzo(420, 130, (x, w) => { letra(x, 800, 78, CREMA, 'center'); x.shadowColor = '#000'; x.shadowBlur = 16; x.fillText(n, w / 2, 66, w - 20); x.fillText(n, w / 2, 66, w - 20); });
  const rotGlobo = CONTINENTES.map(([lon, lat], i) => {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, toneMapped: false })); m.renderOrder = 24; m.position.copy(enGlobo(lon, lat, RG * 1.03)); if (i === CONTINENTES.length - 1) m.position.y += .32; m.scale.set(1.5, .464, 1); esfera.add(m); return m;
  });

  /* ---- Mapa del Perú ---- */
  const mapa = new THREE.Group(), giro = new THREE.Group(), suelo = new THREE.Group(); escena.add(mapa); mapa.add(giro); giro.add(suelo);
  const K = .52, aMapa = (lon, lat, y = 0) => new THREE.Vector3((lon + 75) * K, y, -(lat + 9.4) * K);
  const alturaEn = (lon, lat) => MAPA.hex.reduce((m, h) => { const d = Math.hypot(h[0] - lon, h[1] - lat); return d < m[0] ? [d, h[2]] : m; }, [9, 0])[1] * K;
  const pies = CIUDADES.map(([, a, b]) => aMapa(a, b, alturaEn(a, b) + .04)), ruta = new THREE.CurvePath();
  pies.slice(1).forEach((b, i) => { const a = pies[i], d = a.distanceTo(b), m = a.clone().lerp(b, .5); m.y += .35 + d * .5; ruta.add(new THREE.QuadraticBezierCurve3(a, m, b)); });
  const largos = ruta.getCurveLengths(), total = largos[largos.length - 1], llegadas = [0, ...largos.map((l) => l / total)];
  const muestras = Array.from({ length: 221 }, (_, i) => ruta.getPointAt(i / 220));
  const uCabeza = { value: 0 }, uVelo = { value: 1 }, uOla = { value: 0 };
  const nH = MAPA.hex.length, aP = new Float32Array(nH), aD = new Float32Array(nH), aH = new Float32Array(nH), mtx = new THREE.Matrix4();
  const hexG = new THREE.CylinderGeometry(MAPA.r * K * .95, MAPA.r * K * .95, 1, 6).translate(0, .5, 0);
  const hexM = new THREE.MeshStandardMaterial({ color: '#2b2416', metalness: .75, roughness: .42 });
  hexM.onBeforeCompile = (s) => {
    s.uniforms.uCabeza = uCabeza; s.uniforms.uVelo = uVelo; s.uniforms.uOla = uOla;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aP; attribute float aD; attribute float aH; varying float vH; varying float vP; varying float vD; varying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=aP; vD=aD; vH=aH; vL=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCabeza; uniform float uVelo; uniform float uOla; varying float vH; varying float vP; varying float vD; varying vec3 vL;')
      .replace('#include <emissivemap_fragment>', `float an=atan(vL.x,vL.z), ap=${(MAPA.r * K * .95 * Math.cos(Math.PI / 6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));
        float ola=smoothstep(0.,.15,uOla)*smoothstep(6.4,5.,uOla), fr=vH-uOla;
        totalEmissiveRadiance+=vec3(.95,.7,.22)*step(.999,vL.y)*ola*(exp(-fr*fr*9.)*(.45+filo*1.4)+step(vH,uOla)*filo*.35);`)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb*=uVelo;');
  };
  const hexs = new THREE.InstancedMesh(hexG, hexM, nH);
  MAPA.hex.forEach(([lon, lat, h], i) => {
    const p = aMapa(lon, lat); hexs.setMatrixAt(i, mtx.makeScale(1, h * K, 1).setPosition(p));
    let m = 99; muestras.forEach((q, j) => { const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < m) { m = d; aP[i] = j / 220; } }); aD[i] = m; aH[i] = Math.hypot(p.x - pies[0].x, p.z - pies[0].z);
  });
  hexG.setAttribute('aP', new THREE.InstancedBufferAttribute(aP, 1)); hexG.setAttribute('aH', new THREE.InstancedBufferAttribute(aH, 1)); hexG.setAttribute('aD', new THREE.InstancedBufferAttribute(aD, 1)); hexs.frustumCulled = false; suelo.add(hexs);
  const estela = (r, fuerza, curva = ruta, padre = suelo, uCabeza_ = uCabeza, uVelo_ = uVelo) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(curva, 260, r, 8, false), new THREE.ShaderMaterial({
      uniforms: { uCabeza: uCabeza_, f: { value: fuerza }, uVelo: uVelo_ }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      vertexShader: 'varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}',
      fragmentShader: 'uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}'
    })); m.renderOrder = 10; padre.add(m);
  };
  estela(.028, 1); estela(.11, .3);
  const uno = { value: 1 }; rutas.forEach(({ c, u }) => { estela(.016, 1.1, c, esfera, u, uno); estela(.05, .3, c, esfera, u, uno); });
  const cabeza = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, depthTest: false, transparent: true, toneMapped: false })); cabeza.renderOrder = 12; suelo.add(cabeza);
  const rotulos = CIUDADES.map(([n], i) => {
    const t = lienzo(420, 110, (x, w) => { letra(x, 700, 58, CREMA, 'center'); x.shadowColor = '#000'; x.shadowBlur = 14; x.fillText(n, w / 2, 58); x.fillText(n, w / 2, 58); });
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false })), p = new THREE.Sprite(cabeza.material.clone());
    s.renderOrder = 14; p.renderOrder = 11; s.position.copy(pies[i]).add(new THREE.Vector3(0, .32, 0)); p.position.copy(pies[i]); suelo.add(s, p); return { s, p, u: llegadas[i] };
  });
  // Sede central: la tienda del logo sobre Huancayo
  const sede = new THREE.Sprite(new THREE.SpriteMaterial({ map: lienzo(256, 320, (x) => { x.beginPath(); x.moveTo(128, 312); x.lineTo(84, 220); x.lineTo(172, 220); x.closePath(); x.fillStyle = '#C9A13B'; x.fill(); x.beginPath(); x.arc(128, 122, 114, 0, 7); x.fillStyle = degradado(x, 256, 256); x.fill(); x.beginPath(); x.arc(128, 122, 98, 0, 7); x.fillStyle = '#14100a'; x.fill(); tienda2D(x, 128, 122, .32, CLARO); }), transparent: true, depthTest: false, toneMapped: false }));
  sede.center.set(.5, .02); sede.renderOrder = 15; sede.position.copy(pies[0]); suelo.add(sede);
  const cajaG = new THREE.Group(), LADO = .62; suelo.add(cajaG); cajaG.position.copy(pies[pies.length - 1]);
  const cuerpo = new THREE.Group(); cuerpo.position.y = LADO / 2; cajaG.add(cuerpo);
  const cinta = new THREE.MeshStandardMaterial({ color: '#14110a', metalness: .3, roughness: .45 });
  const oroCaja = new THREE.MeshStandardMaterial({ color: '#D9AE36', metalness: .92, roughness: .36 });
  const sello = plano(lienzo(1024, 1024, (x) => { tienda2D(x, 512, 400, 1.12, '#171207'); letra(x, 800, 136, '#171207', 'center'); x.fillText('FYP CORP', 512, 790); }), { depthWrite: false });
  cuerpo.add(new THREE.Mesh(new RoundedBoxGeometry(LADO * 1.15, LADO, LADO, 4, .022), oroCaja), new THREE.Mesh(new THREE.BoxGeometry(LADO * 1.154, .004, LADO * .16).translate(0, LADO / 2 + .001, 0), cinta));
  [-1, 1].forEach((k) => cuerpo.add(new THREE.Mesh(new THREE.BoxGeometry(.004, LADO * .3, LADO * .16).translate(k * (LADO * .575 + .001), LADO * .35, 0), cinta)));
  const frenteCaja = new THREE.Mesh(new THREE.PlaneGeometry(LADO * .86, LADO * .86), sello); frenteCaja.position.z = LADO / 2 + .003; cuerpo.add(frenteCaja);
  const aro = new THREE.Mesh(new THREE.RingGeometry(.975, 1, 90).rotateX(-Math.PI / 2), anilloM.clone()); aro.material.depthTest = true; aro.position.copy(cajaG.position).y += .03; suelo.add(aro);

  /* ---- Destello final ---- */
  const flareA = brillo(raya, 9, .3), flareB = brillo(raya, 4, .22), flareC = brillo(halo, 2.6, 2.6); flareB.rotation.z = Math.PI / 2; const flare = new THREE.Group(); flare.add(flareA, flareB, flareC); escena.add(flare);

  /* ---------- Línea de tiempo: solo cambia números; pintar() los convierte en imagen ---------- */
  const S = { fondo: 0, linea: 0, lineaA: 0, abre: 0, trazo: 0, letras: 0, logoA: 0, logoZ: 0, barrido: -9, out: PRODUCTOS.map(() => 0), sale: 0, acerca: 0, lata: 0, past: [0, 0, 0], fin3: 0, sube: 0, globo: 0, rutas: 0, perlas: 0, pop: 0, mapa: 0, sede: 0, ola: 0, nueva: 0, ruta: 0, caja: 0, aro: 0, zoom: 0, fin: 0, finZ: 0, flare: 0, flareX: 0 };
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  const a = (v, t, d, ease, extra) => tl.to(S, { ...v, duration: d, ease: ease || 'power3.out', ...extra }, t);
  // 1 · quiénes somos: línea de luz, logo y a qué nos dedicamos
  a({ linea: 1 }, .05, .8, 'power4.inOut'); a({ lineaA: 1 }, .05, .3); a({ fondo: .7 }, .3, 1.2);
  a({ logoA: 1 }, .6, .05, 'none'); a({ abre: 1 }, .62, .75, 'expo.out'); a({ trazo: 1 }, .55, .9, 'power2.inOut'); a({ letras: 1 }, .62, .8); a({ lineaA: 0 }, .95, .5, 'power2.in'); a({ barrido: 6 }, .85, 1.2, 'power2.inOut');
  a({ sube: 1 }, 2.15, .8, 'power3.inOut');
  a({ logoZ: 1 }, 5.95, .6, 'power2.in'); a({ logoA: 0 }, 6.05, .4, 'power1.in');
  // 2 · qué hacemos: rutas de todos los continentes al Perú
  a({ globo: 1 }, 6.42, 1, 'expo.out'); a({ rutas: 1 }, 6.7, 3.3, 'sine.inOut');
  a({ globo: 2 }, 10.3, .6, 'power3.in');
  // 3 · lo que distribuimos hoy (la lata y sus perlas) y la marca que viene
  a({ fondo: 1 }, 10.55, .8);
  PRODUCTOS.forEach((_, i) => tl.to(S.out, { [i]: 1, duration: .9, ease: 'back.out(1.25)' }, 11.25 + [0, .1, .22, .06, .16, .28][i]));
  a({ sale: 1 }, 12.3, .7, 'power3.in'); a({ acerca: 1 }, 12.3, .85, 'power3.inOut'); a({ lata: 1 }, 12.8, .7, 'back.out(1.8)');
  a({ perlas: 1 }, 13.1, 1, 'back.out(1.3)'); a({ pop: 1 }, 14.2, 1.1, 'none');
  a({ nueva: 1 }, 15.3, .8, 'back.out(1.2)'); a({ nueva: 0 }, 17.15, .55, 'power3.inOut');
  // 4 · garantías, cada una cuando se nombra
  [18.1, 19.35, 20.65].forEach((t, i) => tl.to(S.past, { [i]: 1, duration: .6, ease: 'back.out(1.5)' }, t));
  a({ fin3: 1 }, 22, .5, 'power3.in');
  // 5 · sede central en Huancayo y envíos
  a({ mapa: 1 }, 27.75, .9, 'expo.out'); a({ sede: 1 }, 28.8, .7, 'back.out(1.8)');
  a({ ola: 6.5 }, 30.9, 2.7, 'sine.inOut');
  a({ ruta: 1 }, 33.45, 1.75, 'sine.inOut');
  a({ zoom: 1 }, 34.95, .9, 'power3.inOut'); a({ sede: 0 }, 34.95, .3, 'power2.in'); a({ caja: 1 }, 35.15, .5, 'bounce.out'); a({ aro: 1 }, 35.32, .8, 'power2.out');
  a({ mapa: 2 }, 36.41, .01, 'none'); a({ zoom: 1.35 }, 35.95, .46, 'power2.in');
  // 6 · cierre
  a({ trazo: 0, letras: 0, barrido: -9, logoZ: 0, sube: 0 }, 39.45, .01, 'none'); a({ fin: 1 }, 39.7, .05, 'none'); a({ trazo: 1 }, 39.7, .75, 'power2.inOut'); a({ letras: 1 }, 39.75, .75, 'expo.out'); a({ finZ: 1 }, 39.7, 1.5, 'expo.out');
  a({ barrido: 6 }, 40.5, 1.15, 'power2.inOut'); a({ barrido: -9 }, 41.75, .01, 'none'); a({ barrido: 6 }, 41.85, 1.4, 'power2.inOut'); a({ flareX: 1 }, 41.85, 1.1, 'power2.inOut'); a({ flare: 1 }, 42, .6, 'power2.out'); a({ flare: 0 }, 42.7, .7, 'power2.inOut');
  tl.to({}, { duration: .01 }, 44);

  /* ---------- Títulos: su línea de tiempo va en segundos del video ---------- */
  const tv = gsap.timeline({ paused: true });
  const D = (s, de, hasta, t, d, ease) => tv.fromTo(capa.querySelectorAll(s), de, { ...hasta, duration: d, ease: ease || 'expo.out', immediateRender: true }, t);
  // Cada línea sube desde su máscara, una tras otra, y se va por arriba al terminar su frase
  const titulo = (lineas, i, entra = .25, paso = .45, hasta = CORTES[i + 1]) => lineas.forEach((n, j) => {
    D(`[data-l="${n}"]`, { yPercent: 125 }, { yPercent: 0 }, CORTES[i] + entra + j * paso, .6);
    tv.to($(`[data-l="${n}"]`), { yPercent: -125, duration: .3, ease: 'power3.in' }, hasta - .38 + j * .03);
  });
  const lista = (n, i, tiempos) => { tiempos.forEach((t, j) => D(`[data-fichas="${n}"] > :nth-child(${j + 1})`, { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, CORTES[i] + t, .45, 'power3.out')); tv.to($(`[data-fichas="${n}"]`), { opacity: 0, duration: .25 }, CORTES[i + 1] - .3); };
  const tres = (n) => [n + '.0', n + '.1', n + '.2'];
  const ponerTitulos = () => {
    titulo(tres('somos'), 0, .6, .9); titulo(tres('mision'), 1); titulo(tres('directo'), 2); titulo(tres('paises'), 3, .3, .6); titulo(['ferias.0', 'ferias.1'], 4); lista('ferias', 4, [1.3, 2.3, 3]);
    titulo(['marca', 'producto.0', 'producto.1'], 5, .7, .5); titulo(['producto.2'], 5, 4.1); titulo(['garantia.0'], 6); titulo(['clientes.0'], 7); lista('clientes', 7, [.8, 1.3, 1.9, 3, 4]);
    titulo(['sede.0', 'sede.1'], 8, .3, .35, CORTES[8] + 2.4); titulo(['envios.0', 'envios.1'], 8, 2.35, .3, CORTES[9] - .7); titulo(tres('eventos'), 9, .2, .3); titulo(tres('vision'), 10);
    tv.fromTo($('.cine-noche'), { opacity: 0 }, { opacity: 1, duration: .35 }, CORTES[11] - .1); tv.to($('.cine-noche'), { opacity: 0, duration: .35 }, CORTES[12] - .35);
    [0, 1, 2, 3].forEach((j) => D(`[data-valor="${j}"]`, { opacity: 0, scale: .86 }, { opacity: 1, scale: 1 }, CORTES[11] + .15 + j * .65, .5, 'power3.out'));
    tv.to({}, { duration: .01 }, DURACION);
  };

  /* ---------- Pintar un instante ---------- */
  let activo = false, P = false, asp = 16 / 9, tAct = 0; const v = new THREE.Vector3(), foc = new THREE.Vector3(), CENTRO = new THREE.Vector3(), EJE_Y = new THREE.Vector3(0, 1, 0);
  const L = (l, p) => (P ? p : l);
  // En vertical el alto visible cambia con la barra del navegador: las escenas se colocan por franjas de la pantalla
  // (0 = arriba, 1 = abajo), las mismas que usan los textos en CSS, para que nunca se encimen
  let U = 3.75; const en = (f, z = 0) => U * (1 - 2 * f) * (14 - z) / 14;
  const SLOTS = [[[-3, 1.7, -1], [-1.55, 2.05, -.4]], [[3, 1.6, .3], [1.55, 2.0, .3]], [[-2.95, -1.3, 1], [-1.5, -1.55, 1]], [[5.3, .1, -.8], [1.7, .2, -.5]], [[-5.1, .1, .2], [-1.75, .25, .2]], [[2.95, -1.35, .8], [1.5, -1.6, .9]]];
  const subs = $('.cine-sub'), subT = $('.cine-sub span'), ref = $('.cine-ref'); let subI = null;
  const textos = op.contenido?.SUBTITLES_I18N || {}, titulos = op.contenido?.TITULOS_I18N || {}; let idioma = '', subtitulos = [];
  const cambiarCara = (m, t) => { m.map?.dispose(); m.map = t; m.needsUpdate = true; };
  /** Subtítulos, títulos y rótulos 3D, todo en el idioma elegido */
  function ponerIdioma(l) {
    const nuevo = idiomaVideo(l, textos); if (nuevo === idioma) return; idioma = nuevo; subtitulos = textos[idioma] || []; capa.lang = subs.lang = idioma;
    const t = titulos[idioma] || titulos.es; if (!t) return; // sin contenido.js queda la animación sin textos
    capa.querySelectorAll('[data-l]').forEach((e) => { const [n, i] = e.dataset.l.split('.'); e.lastElementChild.textContent = n === 'marca' ? 'Popping Jacky' : t[n][i]; });
    const poner = (n, lista) => { const c = $(`[data-fichas="${n}"]`); if (!c.children.length) c.innerHTML = lista.map(() => '<span></span>').join(''); lista.forEach((x, i) => { if (c.children[i]) c.children[i].textContent = x; }); };
    poner('ferias', op.contenido.FERIAS || []); poner('clientes', t.clientes[1]);
    capa.querySelectorAll('[data-valor]').forEach((e, i) => { e.textContent = t.valores[i]; }); ref.textContent = t.referencial;
    pastillas.forEach((m, i) => { const c = caraPastilla(t.sellos[i]); cambiarCara(m.material, c); m.userData.w = c.image.width / c.image.height; });
    rotGlobo.forEach((m, i) => cambiarCara(m.material, caraContinente(t.continentes[i])));
  }
  // Un idioma puede necesitar más espacio que otro: si una línea no entra, su bloque se achica
  function ajustar() {
    const W = raiz.clientWidth; capa.querySelectorAll('[data-ancho]').forEach((b) => {
      b.style.fontSize = ''; const cabeEn = W * (P ? .9 : +b.dataset.ancho), w = Math.max(...[...b.querySelectorAll('.cine-l')].map((e) => e.offsetWidth));
      if (w > cabeEn) b.style.fontSize = `${parseFloat(getComputedStyle(b).fontSize) * cabeEn / w}px`;
    });
  }
  ponerIdioma(op.idioma); if (subtitulos.length) ponerTitulos();

  function pintar(seg) {
    tAct = seg; const t = aAnimacion(seg); tl.time(Math.min(t, tl.duration()), true); tv.time(Math.min(seg, tv.duration()), true);
    const hayFoto = medios.pintar(seg, activo, S.nueva); // cuánto se ve cada video o foto real (0 si no hay archivo)
    const deriva = Math.sin(seg * .55);
    camara.position.set(deriva * .35, Math.sin(seg * .4) * .15, 14); camara.lookAt(0, 0, 0);
    fondo.material.opacity = S.fondo * (S.mapa > 0 && S.mapa < 2 ? .55 : 1) * .85 * (1 - hayFoto.film * .75); fondo.position.set(0, S.mapa === 1 ? 2 : -1.5, -11);
    const pp = polvoG.attributes.position;
    for (let i = 0; i < NP; i++) { const q = semilla[i * 3], r = semilla[i * 3 + 1], z = semilla[i * 3 + 2]; pp.setXYZ(i, (q - .5) * 20 + Math.sin(seg * .3 + i) * .3, ((r + seg * (.012 + z * .03)) % 1 - .5) * 11, -6 + z * 13); }
    pp.needsUpdate = true; polvo.material.opacity = .12 + S.fondo * .4;

    // Logo
    const hayLogo = S.logoA > .01 || S.fin > 0; logo.visible = hayLogo;
    if (hayLogo) {
      const esc = L(1, asp < .7 ? .62 : .78), fin = S.fin > 0;
      const eI = L(.62, .72), eT = L(1.5, 1.02), anchoI = 4.5 * eI, sep = .55, totalL = anchoI + sep + anchoP * eT;
      icono.scale.setScalar(eI); palabra.scale.setScalar(eT);
      if (P) { icono.position.set(0, 1.05, 0); palabra.position.set(-anchoP * eT / 2, -1.35, 0); } else { icono.position.set(-totalL / 2 + anchoI / 2, 0, 0); palabra.position.set(-totalL / 2 + anchoI + sep, 0, 0); }
      palabra.position.y += (1 - S.letras) * -1.6;
      trazos.forEach((m, i) => { const k = clamp(S.trazo * 1.5 - i * .1, 0, 1); m.geometry.setDrawRange(0, Math.floor(m.userData.n * k / 48) * 48); }); pomo.scale.setScalar(clamp(S.trazo * 4 - 3, .001, 1));
      const ent = fin ? 1 - S.finZ : 0;
      logo.scale.setScalar(esc * (fin ? 1 + ent * .5 : 1)); logo.scale.multiplyScalar(lerp(1, L(.6, .74), S.sube)); logo.position.set(0, .15 + S.sube * L(1.75, en(.3) - .15) + (fin ? 0 : S.logoZ * 1.1), (fin ? 0 : -S.logoZ * 7)); logo.rotation.set(ent * -.25, fin ? ent * -.9 + deriva * .05 : Math.sin(t * 1.2) * .05, 0);
      const h = fin ? 9 : S.abre * 3.2 + S.sube * 6; corteA.constant = .15 + h; corteB.constant = -.15 + h; oroLogo.opacity = fin ? 1 : S.logoA; uBarrido.value = S.barrido * L(1, .55);
    }
    [linea1, linea2].forEach((l, i) => { l.visible = S.lineaA > .01; l.scale.set(Math.max(.001, S.linea * L(1, .55)), 1 + S.linea * .3, 1); l.position.set(0, .15 + (i ? -1 : 1) * S.abre * 2, .6); l.material.opacity = S.lineaA; });
    nucleo.visible = S.lineaA > .01 && t < 1.4; nucleo.position.set(0, .15, .5); nucleo.scale.set(1 + S.linea, .6, 1); nucleo.material.opacity = S.lineaA * (1 - S.abre) * .9;

    // Tarjetas
    tarjetas.forEach((g, i) => {
      const o = S.out[i], est = i === ESTRELLA; g.visible = o > .001 && (est ? S.fin3 < .999 : S.sale < .999 || (i === SECRETA && S.nueva > .001)); if (!g.visible) return;
      const s = SLOTS[i][P ? 1 : 0], e = L(1.14, .8), k = clamp(o, 0, 1);
      v.set(lerp(0, s[0], o), lerp(.1, s[1], o) + Math.sin(t * 1.1 + i * 1.7) * .09 * k, lerp(-.3, s[2], o) + Math.sin(Math.PI * k) * 1.6);
      let rx = Math.sin(t * .9 + i) * .06, ry = lerp(1.4 * Math.sign(s[0]), -Math.sign(s[0]) * .3, k) + Math.sin(t * .8 + i * 2) * .08, rz = Math.sin(t * .7 + i * 1.3) * .04, sc = lerp(.15, 1, o) * e;
      if (est) {
        const q = S.acerca; v.lerp(new THREE.Vector3(L(-2.75 - S.nueva * .95, -S.nueva * .7), L(.15, en(.4, 1.2)), 1.2), q); sc = lerp(sc, L(2, Math.min(1.2, U * .285)), q); rx = lerp(rx, .02, q); ry = lerp(ry, L(.3, .16) + deriva * .1, q) + Math.sin(q * Math.PI) * .5; rz = lerp(rz, -.03, q);
        v.x -= S.fin3 * L(7, 5); ry += S.fin3 * 1.2; sc *= Math.max(.0001, 1 - (hayFoto.producto || 0)); // la foto real toma su lugar
        const la = g.userData.lata; if (la) { la.position.z = .04 + S.lata * .32; la.scale.setScalar(1 + S.lata * .2); la.position.y = .2 + S.lata * .1; la.rotation.z = S.lata * -.09; }
      } else { v.x += Math.sign(s[0]) * S.sale * 5; v.z += S.sale * 5; ry += S.sale * Math.sign(s[0]) * -.8; }
      if (i === SECRETA && S.sale > .999) { // vuelve detrás de la lata: las marcas que vienen
        const q = S.nueva; v.set(lerp(L(-3.6, 0), L(-1.75, .85), q), L(.25, en(.4, 0)), -.2 + deriva * .05); rx = 0; ry = L(-.22, -.18) + (1 - q) * .8; rz = -.07 * q; sc = L(1.75, Math.min(1.1, U * .265)) * clamp(q, .001, 1.1);
      }
      g.position.copy(v); g.rotation.set(rx, ry, rz); g.scale.setScalar(sc);
    });
    // Pastillas
    const e3 = S.fin3; pastillas.forEach((m, i) => {
      const k = S.past[i]; m.visible = k > .001 && e3 < .999; if (!m.visible) return;
      const h = L(.82, Math.min(.5, U * .11)), x = L(2.55 + [-.35, .3, -.1][i], [-.35, .3, -.15][i]), y = L([1.3, .25, -.8][i], en([.635, .71, .785][i], 1.6));
      const cabeEn = Math.min(1, L(5.4, 4.1) / (m.userData.w * h)); m.scale.set(m.userData.w, 1, 1).multiplyScalar(h * cabeEn * lerp(.4, 1, k)); m.position.set(x + (1 - k) * L(3, 0) + e3 * 6, y + Math.sin(t * 1.5 + i * 1.4) * .05 - (1 - k) * L(0, 2), 1.4 + [.3, .1, .25][i]); m.rotation.set(0, L(-.16, -.05) + Math.sin(t + i) * .04, 0); m.material.opacity = clamp(k * 1.5, 0, 1);
    });
    // Perlas de jugo alrededor de la lata
    perlas.forEach(({ m, o, g, r, tam, cuando }) => {
      const k = S.perlas, b = clamp((S.pop - cuando * .72) / .28, 0, 1); m.visible = k > .01 && b < .999; o.visible = b > .01 && b < .99;
      if (!m.visible && !o.visible) return; const e = L(1, Math.min(.62, U * .14)), an = g + t * .35;
      m.position.set(L(-2.75, 0) + Math.cos(an) * r * k * e * 1.05, L(.4, en(.385, 2.4)) + Math.sin(an) * r * k * e, 2.4 + Math.sin(g * 3) * .4); m.scale.setScalar(Math.max(.001, tam * k * e * (1.1 + b * .9))); m.material.opacity = 1 - b * b;
      o.position.copy(m.position); o.scale.setScalar(tam * (1 + b * 3.4) * e); o.material.opacity = 1 - b;
    });
    // Globo
    globo.visible = S.globo > .001 && S.globo < 1.999;
    if (globo.visible) {
      const k = Math.min(1, S.globo), s = Math.max(0, S.globo - 1), q = clamp(S.rutas, 0, 1);
      globo.position.set(L(3.65, 0), L(.1, en(.575)) - (1 - k) * 2, -(1 - k) * 8 + s * 6); globo.scale.setScalar(L(1.06, Math.min(.8, U * .182)) * (.5 + .5 * k) * (1 + s * 1.2)); globo.position.x -= s * L(3.65, 0);
      esfera.rotation.y = -lerp(118, -72, q) * Math.PI / 180; globo.rotation.x = .12;
      rutas.forEach(({ c, u, punta, i }) => { const w = clamp((q - i * .035) / .62, 0, 1); u.value = w; punta.visible = w > .01 && w < .99; c.getPointAt(w, punta.position); punta.quaternion.copy(esfera.quaternion).invert(); });
      const fijo = clamp((q - .72) * 6, 0, 1); marca.scale.setScalar(.01 + fijo * (.8 + Math.sin(t * 7) * .12)); rotGlobo.forEach((m, i) => { // cada continente se nombra cuando mira a la cámara
        const cara = v.copy(m.position).normalize().applyAxisAngle(EJE_Y, esfera.rotation.y).z, peru = i === rotGlobo.length - 1; m.scale.set(L(1.5, 1.8), L(.464, .557), 1);
        m.material.opacity = clamp((cara - .55) * 5, 0, 1) * (1 - s) * (peru ? fijo : clamp(k * 2 - 1, 0, 1));
      });
    }

    // Mapa
    mapa.visible = S.mapa > .001 && S.mapa < 2;
    if (mapa.visible) {
      const m = S.mapa, z = Math.min(1, S.zoom), ex = Math.max(0, S.zoom - 1), pc = cajaG.position;
      uCabeza.value = S.ruta; uOla.value = S.ola; uVelo.value = lerp(1, .5, z) * clamp(m * 1.4, 0, 1);
      foc.copy(CENTRO).lerp(v.set(pc.x, pc.y + LADO * .5, pc.z), z); suelo.position.copy(foc).negate();
      giro.rotation.y = lerp(L(.62, .1), .5, z) + (1 - m) * -.7 + (t - 32) * .03; mapa.rotation.x = lerp(L(.98, .85), .36, z);
      const esc = lerp(L(.92, Math.min(.7, U * .137)), L(5.6, asp < .7 ? 3.9 : 4.7), z) * (1 + ex * 4); mapa.scale.setScalar(esc); mapa.position.set(lerp(L(1.75, -.3), 0, z), lerp(L(-.1, en(.545)), .3, z) - (1 - m) * 3, 0);
      ruta.getPointAt(clamp(S.ruta, 0, 1), cabeza.position); cabeza.visible = S.ruta > .001 && S.ruta < .999; cabeza.scale.setScalar(.95 + Math.sin(t * 30) * .06);
      rotulos.forEach(({ s, p, u }, i) => { const k = clamp((S.ruta - u + .015) * 16, 0, 1) * clamp(1 - z * 3, 0, 1) * m; p.visible = k > .01; s.visible = i > 0 && k > .01; const w = L(1.5, 1.9) * (.7 + .3 * k); s.scale.set(w, w * .262, 1); s.material.opacity = k; s.position.y = pies[i].y + L(.3, .36); p.scale.setScalar(.42 * k); });
      if (S.ruta < .001 && S.ola > 0) rotulos.forEach(({ p }, i) => { // la expansión enciende puntos por todo el mapa
        const k = clamp((S.ola - Math.hypot(pies[i].x - pies[0].x, pies[i].z - pies[0].z)) * 3, 0, 1); p.visible = k > .01; p.scale.setScalar(.5 * k); });
      sede.visible = S.sede > .001; sede.scale.set(L(.95, 1.25) * S.sede, L(1.19, 1.56) * S.sede, 1);
      cajaG.visible = S.caja > .001; cuerpo.position.y = LADO / 2 + (1 - S.caja) * 2.2; cuerpo.rotation.set(0, -.2 + (1 - S.caja) * 1.6, (1 - S.caja) * .3);
      aro.visible = S.aro > .001 && S.aro < .999; aro.scale.setScalar(.2 + S.aro * 2.2); aro.material.opacity = 1 - S.aro;
    }

    flare.visible = S.flare > .004; const fx = (S.flareX - .5) * L(8.6, 4); flare.position.set(fx, L(.75, -.7) + .1, 1); flare.scale.setScalar(.5 + S.flare * .7); [flareA, flareB, flareC].forEach((f) => { f.material.opacity = S.flare; });
    ref.style.opacity = hayFoto.referencial.toFixed(2);
    const i = subtitulos.findIndex((x) => seg >= x.start && seg < x.end), clave = i < 0 ? '' : idioma + i;
    if (clave !== subI) { subI = clave; if (i >= 0) subT.textContent = subtitulos[i].text; subs.classList.toggle('is-on', i >= 0); }
    subs.classList.toggle('is-limpio', seg < 2); // al repetir, el último subtítulo no se queda sobre el arranque en negro
    renderer.render(escena, camara);
  }

  /* ---------- Tamaño, reloj y voz ---------- */
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  function medir() {
    const w = raiz.clientWidth, h = raiz.clientHeight; if (!w || !h) return;
    asp = w / h; P = asp < 1; capa.classList.toggle('is-vertical', P); [medios.fondo, medios.frente].forEach((m) => m.classList.toggle('is-vertical-medios', P));
    const mitad = Math.max(3.75, (P ? 4.6 : 12.4) / 2 / asp); U = mitad; camara.fov = 2 * Math.atan(mitad / 14) * 180 / Math.PI; camara.aspect = asp; camara.updateProjectionMatrix(); ajustar();
    renderer.setPixelRatio(op.dpr || dpr); renderer.setSize(w, h, false); pintar(tAct);
  }
  let raf = 0, antes = 0, pedido = 0, conVoz = false, reloj = 0, lentos = 0, alFin = null;
  // Con voz grabada (op.voces) suena ese MP3; en los demás idiomas, la música y la voz del navegador
  const audio = new Audio(); audio.preload = 'none'; let audioMal = false; audio.addEventListener('error', () => { audioMal = true; });
  const locutor = crearLocutor(); let grabada = false;
  function ponerAudio() {
    const voz = op.voces?.[idioma]; grabada = !!voz; audioMal = false; audio.src = voz || op.musica || '';
  }
  ponerAudio();
  const FIN = DURACION + .6; // la voz termina de apagarse con el logo quieto
  function paso(ahora) {
    if (!activo) return; const dt = Math.min(.1, (ahora - antes) / 1000); antes = ahora; reloj += dt;
    if (conVoz && !audioMal) { const e = audio.currentTime - reloj; if (!audio.ended && Math.abs(e) > .12) reloj = audio.currentTime; else if (!audio.ended) reloj += e * .1; }
    if (conVoz && (!grabada || audioMal)) locutor.hablar(reloj, subtitulos, idioma);
    if (dt > .03 && dt < .1) { if (++lentos > 40 && dpr > 1) { dpr = Math.max(1, dpr * .75); lentos = 0; medir(); } } else lentos = Math.max(0, lentos - 1);
    pintar(Math.min(reloj, FIN));
    if (reloj >= FIN) { activo = false; medios.pausar(); if (alFin) alFin(conVoz); return; }
    raf = requestAnimationFrame(paso);
  }
  const api = {
    get tiempo() { return tAct; }, duracion: DURACION, get activo() { return activo; }, get conVoz() { return conVoz; }, get lengua() { return idioma; },
    set alTerminar(f) { alFin = f; }, medir, irA: (t) => { reloj = t; pintar(t); },
    /** Cambia subtítulos y voz en el momento, sin reiniciar el video. */
    idioma(l) {
      const antes = idioma; ponerIdioma(l); if (idioma === antes) return; ajustar();
      const sigue = activo && conVoz; if (sigue) api.pausar();
      ponerAudio(); if (sigue) api.reproducir({ voz: true }); else pintar(tAct);
    },
    async reproducir({ voz = false, desde } = {}) {
      if (desde !== undefined) reloj = desde; else if (reloj >= FIN) reloj = 0;
      const yo = ++pedido; conVoz = voz; if (voz) locutor.preparar(reloj, subtitulos, !grabada); // dentro del toque: el iPhone solo deja hablar así
      if (voz && !audioMal) { audio.currentTime = reloj; try { await audio.play(); } catch (e) { if (e.name !== 'AbortError') audioMal = true; } } else audio.pause();
      if (yo !== pedido) return; // se pausó o se reinició mientras cargaba el audio
      cancelAnimationFrame(raf); activo = true; antes = performance.now(); raf = requestAnimationFrame(paso);
    },
    pausar() { pedido++; activo = false; cancelAnimationFrame(raf); audio.pause(); locutor.callar(); medios.pausar(); },
    destruir() { api.pausar(); ro.disconnect(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); capa.remove(); medios.fondo.remove(); medios.frente.remove(); }
  };
  const ro = new ResizeObserver(medir); ro.observe(raiz); medir();
  await renderer.compileAsync(escena, camara).catch(() => {});
  return api;
}
