/* Animación cinemática del hero de FYP CORP · 14 s, Three.js + GSAP.
   Todo depende de un solo reloj (segundos), así imagen, voz y subtítulos no se separan.
   Uso: FypCine.montar(contenedor, { base: 'assets/' })  ->  { reproducir, pausar, irA, medir, destruir } */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import gsap from 'gsap';
import LETRAS from './letras.json';
import MAPA from './mapa.json';

export const DURACION = 14;
const ORO = '#D4AF37', CLARO = '#F1D27A', CREMA = '#FAF6EC', NEGRO = '#0A0A0A';
const FUENTE = '"Plus Jakarta Sans", Arial, sans-serif';
const { lerp, clamp, smoothstep } = THREE.MathUtils;

/* Voz en off: [inicio, texto]. voz.mp3 ya trae estas frases en estos segundos (audio.py);
   si el MP3 no carga, las dice el navegador con Web Speech */
const VOZ = [
  [0.15, 'Todo lo que buscas en tendencia internacional, en un solo lugar.'],
  [3.45, 'Productos cien por ciento originales, con registro sanitario y boleta o factura.'],
  [7.85, 'Al por mayor o menor, enviamos directo a todo el Perú.'],
  [11.15, 'Efe ye pe Corp. Cotiza hoy por WhatsApp.']
];
const SUBTITULOS = [
  [0.15, 2.2, 'Todo lo que buscas en tendencia internacional'], [2.28, 3.4, 'en un solo lugar'],
  [3.45, 5.25, 'Productos 100% originales'], [5.32, 7.75, 'con registro sanitario y boleta o factura'],
  [7.85, 9.08, 'Al por mayor o menor'], [9.18, 11.08, 'enviamos directo a todo el Perú'],
  [11.15, 12.55, 'FYP CORP'], [12.75, 14.6, 'Cotiza hoy por WhatsApp']
];
const PRODUCTOS = [
  { n: 'Mango Maracuyá', s: 'Popping Jacky', img: 'img/lata-mango.webp', c: '#F6B24A', b: 'tw' },
  { n: 'Lychee', s: 'Popping Jacky', img: 'img/lata-lychee.webp', c: '#6FC4EE', b: 'tw' },
  { n: 'Fresa Pitahaya', s: 'Popping Jacky', img: 'img/lata-fresa.webp', c: '#F08A92', b: 'tw' },
  { n: 'Durazno', s: 'Popping Jacky', img: 'img/lata-durazno.webp', c: '#B5DC63', b: 'tw' },
  { n: 'Marca secreta', s: 'Llega en 2027', secreta: true },
  { n: 'Caja x 24', s: 'Popping Jacky', img: 'img/caja-mango.png', c: '#F3C98A', b: 'tw', caja: true }
];
const ESTRELLA = 2; // la tarjeta que se acerca en la escena 3
const CIUDADES = [['Huancayo', -75.2, -12.07], ['Lima', -76.9, -12.0], ['Trujillo', -78.9, -8.1], ['Tarapoto', -76.4, -6.5], ['Cusco', -72, -13.5], ['Arequipa', -71.5, -16.3]];

/* ---------- Dibujo 2D para texturas ---------- */
function lienzo(w, h, dibujar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); dibujar(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
const degradado = (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h);
  [[0, '#9C7A23'], [.35, ORO], [.55, CLARO], [.78, '#C9A13B'], [1, '#9C7A23']].forEach(([p, c]) => g.addColorStop(p, c));
  return g;
};
const caja = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
const letra = (x, peso, px, color, alin = 'left') => { x.font = `${peso} ${px}px ${FUENTE}`; x.fillStyle = color; x.textAlign = alin; x.textBaseline = 'middle'; };
const cabe = (x, img, a, b, w, h) => { const k = Math.min(w / img.width, h / img.height); x.drawImage(img, a + (w - img.width * k) / 2, b + (h - img.height * k) / 2, img.width * k, img.height * k); };

/* El ícono de la tienda del logo, en coordenadas de logo-fyp-tienda.png */
const ondas = () => { let d = 'M98 80L42 160Q36 186 58 187'; for (let i = 0; i < 10; i++) { const a = 80 + i * 36.4; d += `Q${a - 2} 187 ${a} 172Q${a + 3} 188 ${a + 18.2} 188Q${a + 33} 188 ${a + 36.4} 172`; } return d + 'Q446 187 466 187Q488 186 482 160L426 80'; };
const TIENDA = [
  { p: [[87, 58], [87, 41], [437, 41], [437, 75], [87, 75], [87, 58]], r: 16.9 },
  { d: ondas() },
  { p: [[83, 186], [83, 409], [439, 409], [439, 186]], r: 6 },
  { p: [[182, 230], [233, 230], [233, 323], [132, 323], [132, 230], [182, 230]], r: 6 },
  { p: [[291, 405], [291, 230], [388, 230], [388, 405]], r: 6 },
  { p: [[340, 251], [367, 251], [367, 319], [311, 319], [311, 251], [340, 251]], r: 6 }
];
/* Cada trazo como curva 3D (centro en 262,225 y 1 unidad = 100 px) */
function curvaTrazo({ p, r, d }) {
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
function tienda2D(x, cx, cy, k, color) {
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
function lamina(w, h, r) {
  const g = new THREE.ShapeGeometry(planoRedondo(w, h, r), 10), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
}
const bloque = (w, h, r, d, b = .03) => new THREE.ExtrudeGeometry(planoRedondo(w - 2 * b, h - 2 * b, r - b), { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 12 }).translate(0, 0, -d);

function texto3D(txt) {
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
function entorno(renderer) {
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

const cargar = (url) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = url; });

export async function montar(raiz, op = {}) {
  const base = op.base || 'assets/';
  const [imgs, bandera] = await Promise.all([
    Promise.all(PRODUCTOS.map((p) => (p.img ? cargar(base + p.img) : null))), cargar(base + 'img/banderas/tw.svg'),
    Promise.all(['300', '500', '700', '800'].map((w) => document.fonts.load(`${w} 40px "Plus Jakarta Sans"`))).catch(() => {})
  ]);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.captura });
  renderer.setClearColor(NEGRO); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08; renderer.localClippingEnabled = true;
  const canvas = renderer.domElement; canvas.className = 'cine-lienzo'; canvas.setAttribute('aria-hidden', 'true');
  const capa = document.createElement('div'); capa.className = 'cine-capa notranslate'; capa.setAttribute('aria-hidden', 'true');
  capa.innerHTML = `<div class="cine-tipo cine-tipo-a"><span class="cine-m"><b data-a="1">Productos</b></span><span class="cine-m"><i data-a="2">internacionales</i></span><span class="cine-m"><b class="cine-oro" data-a="3">en tendencia</b></span></div>
    <div class="cine-tipo cine-tipo-b"><span class="cine-m"><i data-b="1">Al por</i></span><span class="cine-m cine-grande"><b class="cine-oro" data-b="2">mayor</b></span><span class="cine-m cine-chico"><i data-b="3">y menor</i></span></div>
    <div class="cine-destello"></div><p class="cine-sub"><span></span></p>`;
  raiz.append(canvas, capa);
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

  /* ---- Teléfono (escena 2) ---- */
  const tel = new THREE.Group(); escena.add(tel);
  tel.add(new THREE.Mesh(bloque(2.3, 4.7, .36, .2, .05), oro), new THREE.Mesh(bloque(2.24, 4.64, .33, .02, .03).translate(0, 0, .065), oscuro));
  const pant = document.createElement('canvas'); pant.width = 640; pant.height = 1340; const px = pant.getContext('2d');
  const pantT = new THREE.CanvasTexture(pant); pantT.colorSpace = THREE.SRGBColorSpace; pantT.anisotropy = 8;
  const pantalla = new THREE.Mesh(lamina(2.14, 4.5, .28), plano(pantT)); pantalla.position.z = .1; tel.add(pantalla);
  const FRASE = 'Productos en tendencia'; let pantClave = '';
  function dibujarPantalla(nLetras, mosaicos, cursor) {
    const clave = `${nLetras}|${mosaicos.toFixed(2)}|${cursor}`; if (clave === pantClave) return; pantClave = clave;
    const g = px.createLinearGradient(0, 0, 0, 1340); g.addColorStop(0, '#2a2010'); g.addColorStop(.4, '#141009'); g.addColorStop(1, NEGRO);
    px.fillStyle = g; px.fillRect(0, 0, 640, 1340);
    px.fillStyle = '#000'; caja(px, 230, 26, 180, 46, 23); px.fill();
    tienda2D(px, 92, 150, .16, CLARO); letra(px, 800, 38, CREMA); px.fillText('FYP CORP', 150, 152);
    caja(px, 40, 215, 560, 96, 48); px.fillStyle = 'rgba(250,246,236,.08)'; px.fill(); px.lineWidth = 3; px.strokeStyle = ORO; px.stroke();
    px.lineWidth = 6; px.strokeStyle = CLARO; px.beginPath(); px.arc(90, 260, 15, 0, 7); px.moveTo(101, 271); px.lineTo(113, 283); px.stroke();
    const t = FRASE.slice(0, nLetras); letra(px, 700, 35, CREMA); px.fillText(t, 134, 264);
    if (cursor) { px.fillStyle = CLARO; px.fillRect(138 + px.measureText(t).width, 242, 4, 44); }
    [0, 1, 3, 5].forEach((k, i) => {
      const a = clamp(mosaicos * 2.2 - i * .3, 0, 1); if (a <= 0) return;
      const x = 40 + (i % 2) * 290, y = 360 + Math.floor(i / 2) * 460 + (1 - a) * 60; px.globalAlpha = a;
      px.fillStyle = CREMA; caja(px, x, y, 270, 430, 34); px.fill();
      px.fillStyle = PRODUCTOS[k].c; caja(px, x + 14, y + 14, 242, 310, 24); px.fill();
      if (imgs[k]) cabe(px, imgs[k], x + 34, y + 34, 202, 270);
      letra(px, 800, 27, '#1A1A1A'); px.fillText(PRODUCTOS[k].n, x + 20, y + 362); letra(px, 500, 22, '#6B5310'); px.fillText(PRODUCTOS[k].s, x + 20, y + 397); px.globalAlpha = 1;
    });
    pantT.needsUpdate = true;
  }

  /* ---- Tarjetas (escenas 2 y 3) ---- */
  const CW = 1.5, CH = 2.06, marcoG = bloque(CW + .05, CH + .05, .17, .05, .02), frenteG = lamina(CW, CH, .15);
  const tarjetas = PRODUCTOS.map((p, i) => {
    const g = new THREE.Group(), W = 720, H = 990;
    const tex = lienzo(W, H, (x) => {
      x.fillStyle = p.secreta ? '#120f09' : CREMA; x.fillRect(0, 0, W, H);
      if (p.secreta) {
        const r = x.createRadialGradient(W / 2, 380, 10, W / 2, 380, 420); r.addColorStop(0, 'rgba(212,175,55,.5)'); r.addColorStop(1, 'rgba(212,175,55,0)'); x.fillStyle = r; x.fillRect(0, 0, W, 790);
        letra(x, 800, 430, degradado(x, W, 600), 'center'); x.fillText('?', W / 2, 400);
      } else {
        const r = x.createRadialGradient(W / 2, 330, 20, W / 2, 380, 560); r.addColorStop(0, '#fff'); r.addColorStop(.25, p.c); r.addColorStop(1, p.c); x.fillStyle = r; caja(x, 30, 30, W - 60, 740, 52); x.fill();
        if (imgs[i] && i !== ESTRELLA) { x.save(); x.shadowColor = 'rgba(60,30,0,.45)'; x.shadowBlur = 40; x.shadowOffsetY = 24; cabe(x, imgs[i], p.caja ? 60 : 120, 70, p.caja ? W - 120 : W - 240, 660); x.restore(); }
        if (bandera) { x.save(); caja(x, W - 150, 826, 100, 74, 12); x.clip(); x.drawImage(bandera, W - 150, 826, 100, 75); x.restore(); }
      }
      letra(x, 800, 62, p.secreta ? CLARO : '#1A1A1A'); x.fillText(p.n, 46, 842, W - 210); letra(x, 500, 44, p.secreta ? CREMA : '#6B5310'); x.fillText(p.s, 46, 912);
    });
    const frente = new THREE.Mesh(frenteG, plano(tex)); frente.position.z = .025; g.add(new THREE.Mesh(marcoG, oro), frente);
    if (i === ESTRELLA && imgs[i]) { // la lata de la tarjeta estrella es otra capa: sale del marco al acercarse
      const t = new THREE.Texture(imgs[i]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
      const h = 1.36, lata = new THREE.Mesh(new THREE.PlaneGeometry(h * imgs[i].width / imgs[i].height, h), plano(t)); lata.position.set(0, .2, .04); lata.renderOrder = 3; g.add(lata); g.userData.lata = lata;
    }
    escena.add(g); return g;
  });

  /* ---- Pastillas y botón (escena 3) ---- */
  const pastilla = (txt) => {
    const med = document.createElement('canvas').getContext('2d'); letra(med, 800, 64, '#000'); const w = Math.ceil(med.measureText(txt).width) + 170, h = 136;
    const t = lienzo(w, h, (x) => {
      caja(x, 3, 3, w - 6, h - 6, 65); x.fillStyle = degradado(x, w, h); x.fill(); x.lineWidth = 3; x.strokeStyle = '#FCEBB4'; x.stroke();
      x.fillStyle = '#1A1A1A'; x.beginPath(); x.arc(72, h / 2, 27, 0, 7); x.fill(); x.strokeStyle = CLARO; x.lineWidth = 8; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(60, 69); x.lineTo(69, 78); x.lineTo(85, 58); x.stroke();
      letra(x, 800, 64, '#1A1A1A'); x.fillText(txt, 118, h / 2 + 3);
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w / h, 1), plano(t)); m.userData.w = w / h; m.renderOrder = 6; escena.add(m); return m;
  };
  const pastillas = ['100% originales', 'Registro sanitario', 'Boleta o factura'].map(pastilla);
  const WA = 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z';
  const cara = (viva) => lienzo(1240, 220, (x, w, h) => {
    caja(x, 5, 5, w - 10, h - 10, 105); x.fillStyle = viva ? degradado(x, w, h) : '#1b160c'; x.fill(); x.lineWidth = 6; x.strokeStyle = viva ? '#FFF1C4' : ORO; x.stroke();
    letra(x, 800, 66, viva ? '#1A1A1A' : CLARO); x.letterSpacing = '3px'; x.fillText('COTIZAR POR WHATSAPP', 74, h / 2 + 4);
    x.fillStyle = viva ? '#1A1A1A' : ORO; x.beginPath(); x.arc(w - 112, h / 2, 74, 0, 7); x.fill(); x.translate(w - 160, h / 2 - 48); x.scale(4, 4); x.fillStyle = viva ? CLARO : '#1A1A1A'; x.fill(new Path2D(WA));
  });
  const boton = new THREE.Group(), BW = 1240 / 220, botonG = new THREE.PlaneGeometry(BW, 1);
  const apagado = new THREE.Mesh(botonG, plano(cara(false))), vivo = new THREE.Mesh(botonG, plano(cara(true))); vivo.position.z = .01; apagado.renderOrder = 6; vivo.renderOrder = 7;
  const luzBoton = brillo(halo, BW * 1.7, 4); luzBoton.renderOrder = 5; boton.add(luzBoton, apagado, vivo); escena.add(boton);
  const dedo = new THREE.Mesh(new THREE.CircleGeometry(.2, 40), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .8, depthTest: false, toneMapped: false })); dedo.renderOrder = 22;
  const onda = new THREE.Mesh(new THREE.RingGeometry(.965, 1, 80), new THREE.MeshBasicMaterial({ color: CLARO, transparent: true, depthTest: false, toneMapped: false, blending: THREE.AdditiveBlending })); onda.renderOrder = 21; escena.add(dedo, onda);

  /* ---- Mapa del Perú (escena 4) ---- */
  const mapa = new THREE.Group(), giro = new THREE.Group(), suelo = new THREE.Group(); escena.add(mapa); mapa.add(giro); giro.add(suelo);
  const K = .52, aMapa = (lon, lat, y = 0) => new THREE.Vector3((lon + 75) * K, y, -(lat + 9.4) * K);
  const alturaEn = (lon, lat) => MAPA.hex.reduce((m, h) => { const d = Math.hypot(h[0] - lon, h[1] - lat); return d < m[0] ? [d, h[2]] : m; }, [9, 0])[1] * K;
  const pies = CIUDADES.map(([, a, b]) => aMapa(a, b, alturaEn(a, b) + .04)), ruta = new THREE.CurvePath();
  pies.slice(1).forEach((b, i) => { const a = pies[i], d = a.distanceTo(b), m = a.clone().lerp(b, .5); m.y += .35 + d * .5; ruta.add(new THREE.QuadraticBezierCurve3(a, m, b)); });
  const largos = ruta.getCurveLengths(), total = largos[largos.length - 1], llegadas = [0, ...largos.map((l) => l / total)];
  const muestras = Array.from({ length: 221 }, (_, i) => ruta.getPointAt(i / 220));
  const uCabeza = { value: 0 }, uVelo = { value: 1 };
  const nH = MAPA.hex.length, aP = new Float32Array(nH), aD = new Float32Array(nH), mtx = new THREE.Matrix4();
  const hexG = new THREE.CylinderGeometry(MAPA.r * K * .95, MAPA.r * K * .95, 1, 6).translate(0, .5, 0);
  const hexM = new THREE.MeshStandardMaterial({ color: '#2b2416', metalness: .75, roughness: .42 });
  hexM.onBeforeCompile = (s) => {
    s.uniforms.uCabeza = uCabeza; s.uniforms.uVelo = uVelo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aP; attribute float aD; varying float vP; varying float vD; varying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=aP; vD=aD; vL=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCabeza; uniform float uVelo; varying float vP; varying float vD; varying vec3 vL;')
      .replace('#include <emissivemap_fragment>', `float an=atan(vL.x,vL.z), ap=${(MAPA.r * K * .95 * Math.cos(Math.PI / 6)).toFixed(4)};
        float bor=cos(mod(an,1.0471976)-.5235988)*length(vL.xz)/ap; float filo=smoothstep(.86,.97,bor)*step(.999,vL.y);
        float ya=smoothstep(vP-.012,vP+.012,uCabeza), chispa=ya*exp(-max(uCabeza-vP,0.)*14.), cerca=exp(-vD*vD*7.);
        totalEmissiveRadiance+=vec3(.83,.6,.17)*(filo*(.1+ya*cerca*.7+chispa*cerca*2.2)+step(.999,vL.y)*cerca*(ya*.09+chispa*.6));`)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb*=uVelo;');
  };
  const hexs = new THREE.InstancedMesh(hexG, hexM, nH);
  MAPA.hex.forEach(([lon, lat, h], i) => {
    const p = aMapa(lon, lat); hexs.setMatrixAt(i, mtx.makeScale(1, h * K, 1).setPosition(p));
    let m = 99; muestras.forEach((q, j) => { const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < m) { m = d; aP[i] = j / 220; } }); aD[i] = m;
  });
  hexG.setAttribute('aP', new THREE.InstancedBufferAttribute(aP, 1)); hexG.setAttribute('aD', new THREE.InstancedBufferAttribute(aD, 1)); hexs.frustumCulled = false; suelo.add(hexs);
  const estela = (r, fuerza) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(ruta, 260, r, 8, false), new THREE.ShaderMaterial({
      uniforms: { uCabeza, f: { value: fuerza }, uVelo }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      vertexShader: 'varying vec2 vU; varying float vN; void main(){vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}',
      fragmentShader: 'uniform float uCabeza,f,uVelo; varying vec2 vU; varying float vN; void main(){float d=uCabeza-vU.x; if(d<0.)discard; float k=.3+exp(-d*9.)*1.6; gl_FragColor=vec4(mix(vec3(1.,.68,.2),vec3(1.,.95,.78),exp(-d*30.)),k*f*pow(vN,2.)*uVelo);}'
    })); m.renderOrder = 10; suelo.add(m);
  };
  estela(.028, 1); estela(.11, .3);
  const cabeza = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, depthTest: false, transparent: true, toneMapped: false })); cabeza.renderOrder = 12; suelo.add(cabeza);
  const rotulos = CIUDADES.map(([n], i) => {
    const t = lienzo(420, 110, (x, w) => { letra(x, 700, 58, CREMA, 'center'); x.shadowColor = '#000'; x.shadowBlur = 14; x.fillText(n, w / 2, 58); x.fillText(n, w / 2, 58); });
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false })), p = new THREE.Sprite(cabeza.material.clone());
    s.renderOrder = 14; p.renderOrder = 11; s.position.copy(pies[i]).add(new THREE.Vector3(0, .32, 0)); p.position.copy(pies[i]); suelo.add(s, p); return { s, p, u: llegadas[i] };
  });
  const cajaG = new THREE.Group(), LADO = .62; suelo.add(cajaG); cajaG.position.copy(pies[pies.length - 1]);
  const cuerpo = new THREE.Group(); cuerpo.position.y = LADO / 2; cajaG.add(cuerpo);
  const cinta = new THREE.MeshStandardMaterial({ color: '#14110a', metalness: .3, roughness: .45 });
  const oroCaja = new THREE.MeshStandardMaterial({ color: '#D9AE36', metalness: .92, roughness: .36 });
  const sello = plano(lienzo(1024, 1024, (x) => { tienda2D(x, 512, 400, 1.12, '#171207'); letra(x, 800, 136, '#171207', 'center'); x.fillText('FYP CORP', 512, 790); }), { depthWrite: false });
  cuerpo.add(new THREE.Mesh(new RoundedBoxGeometry(LADO * 1.15, LADO, LADO, 4, .022), oroCaja), new THREE.Mesh(new THREE.BoxGeometry(LADO * 1.154, .004, LADO * .16).translate(0, LADO / 2 + .001, 0), cinta));
  [-1, 1].forEach((k) => cuerpo.add(new THREE.Mesh(new THREE.BoxGeometry(.004, LADO * .3, LADO * .16).translate(k * (LADO * .575 + .001), LADO * .35, 0), cinta)));
  const frenteCaja = new THREE.Mesh(new THREE.PlaneGeometry(LADO * .86, LADO * .86), sello); frenteCaja.position.z = LADO / 2 + .003; cuerpo.add(frenteCaja);
  const aro = new THREE.Mesh(new THREE.RingGeometry(.975, 1, 90).rotateX(-Math.PI / 2), onda.material.clone()); aro.material.depthTest = true; aro.position.copy(cajaG.position).y += .03; suelo.add(aro);

  /* ---- Destello final ---- */
  const flareA = brillo(raya, 9, .3), flareB = brillo(raya, 4, .22), flareC = brillo(halo, 2.6, 2.6); flareB.rotation.z = Math.PI / 2; const flare = new THREE.Group(); flare.add(flareA, flareB, flareC); escena.add(flare);

  /* ---------- Línea de tiempo: solo cambia números; pintar() los convierte en imagen ---------- */
  const S = { fondo: 0, linea: 0, lineaA: 0, abre: 0, trazo: 0, letras: 0, logoA: 0, logoZ: 0, barrido: -9, tel: 0, telA: 1, telGiro: 0, letrasBusca: 0, mosaicos: 0, out: PRODUCTOS.map(() => 0), sale: 0, acerca: 0, lata: 0, past: [0, 0, 0], boton: 0, dedo: 0, toca: 0, vivo: 0, onda: 0, fin3: 0, mapa: 0, ruta: 0, caja: 0, aro: 0, zoom: 0, destello: 0, fin: 0, finZ: 0, flare: 0, flareX: 0 };
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  const a = (v, t, d, ease, extra) => tl.to(S, { ...v, duration: d, ease: ease || 'power3.out', ...extra }, t);
  // 1 · línea de luz y logo
  a({ linea: 1 }, .05, .8, 'power4.inOut'); a({ lineaA: 1 }, .05, .3); a({ fondo: .7 }, .3, 1.2);
  a({ logoA: 1 }, .6, .05, 'none'); a({ abre: 1 }, .62, .75, 'expo.out'); a({ trazo: 1 }, .55, .9, 'power2.inOut'); a({ letras: 1 }, .62, .8); a({ lineaA: 0 }, .95, .5, 'power2.in'); a({ barrido: 6 }, .85, 1.2, 'power2.inOut');
  a({ logoZ: 1 }, 1.85, .75, 'power2.in'); a({ logoA: 0 }, 2.05, .5, 'power1.in');
  // 2 · teléfono y tarjetas
  a({ tel: 1 }, 1.95, 1.05, 'expo.out'); a({ telGiro: 1 }, 1.95, 3, 'power1.inOut'); a({ fondo: 1 }, 2, .8);
  a({ letrasBusca: 22 }, 2.4, .75, 'none'); a({ mosaicos: 1 }, 3.1, .6, 'none');
  PRODUCTOS.forEach((_, i) => tl.to(S.out, { [i]: 1, duration: .95, ease: 'back.out(1.25)' }, 3.25 + [0, .1, .22, .06, .16, .28][i]));
  // 3 · acercamiento, garantías y toque
  a({ sale: 1 }, 4.72, .7, 'power3.in'); a({ acerca: 1 }, 4.72, .85, 'power3.inOut'); a({ lata: 1 }, 5.2, .7, 'back.out(1.8)');
  [0, 1, 2].forEach((i) => tl.to(S.past, { [i]: 1, duration: .6, ease: 'back.out(1.5)' }, 5.25 + i * .14)); a({ boton: 1 }, 5.55, .55, 'expo.out');
  a({ dedo: 1 }, 5.8, .5, 'power2.inOut'); a({ toca: 1 }, 6.24, .1, 'power2.in'); a({ toca: 0 }, 6.36, .3); a({ vivo: 1 }, 6.3, .16, 'none'); a({ onda: 1 }, 6.3, .8, 'power2.out'); a({ dedo: 2 }, 6.5, .3, 'power2.in');
  a({ fin3: 1 }, 6.72, .45, 'power3.in'); a({ destello: .85 }, 6.92, .2, 'power2.in'); a({ destello: 0 }, 7.12, .5);
  // 4 · mapa, estela y caja
  a({ mapa: 1 }, 7.05, .9, 'expo.out'); a({ ruta: 1 }, 7.3, 1.75, 'sine.inOut'); a({ zoom: 1 }, 8.6, .95, 'power3.inOut'); a({ caja: 1 }, 8.85, .5, 'bounce.out'); a({ aro: 1 }, 9.02, .8, 'power2.out');
  a({ destello: 1 }, 9.86, .16, 'power2.in'); a({ mapa: 2 }, 10.02, .01, 'none'); a({ destello: 0 }, 10.03, .55); a({ zoom: 1.35 }, 9.55, .47, 'power2.in');
  // 5 · tipografía
  const D = (s, de, hasta, t, d, ease) => tl.fromTo($(s), de, { ...hasta, duration: d, ease: ease || 'expo.out', immediateRender: true }, t);
  D('[data-a="1"]', { yPercent: 115 }, { yPercent: 0 }, 10.05, .55); D('[data-a="2"]', { yPercent: 115 }, { yPercent: 0 }, 10.19, .55); D('[data-a="3"]', { yPercent: 115 }, { yPercent: 0 }, 10.33, .6);
  ['1', '2', '3'].forEach((n, i) => tl.to($(`[data-a="${n}"]`), { yPercent: -115, duration: .3, ease: 'power3.in' }, 10.98 + i * .04));
  D('[data-b="1"]', { yPercent: 115 }, { yPercent: 0 }, 11.2, .4); D('[data-b="2"]', { yPercent: 115 }, { yPercent: 0 }, 11.26, .45); D('[data-b="3"]', { yPercent: 115 }, { yPercent: 0 }, 11.38, .45);
  tl.fromTo($('.cine-tipo-b'), { scale: 1, opacity: 1 }, { scale: 1.25, opacity: 0, duration: .32, ease: 'power2.in' }, 11.8);
  // 6 · cierre
  a({ trazo: 0, letras: 0, barrido: -9, logoZ: 0 }, 11.7, .01, 'none'); a({ fin: 1 }, 11.95, .05, 'none'); a({ trazo: 1 }, 11.95, .75, 'power2.inOut'); a({ letras: 1 }, 12, .75, 'expo.out'); a({ finZ: 1 }, 11.95, 1.5, 'expo.out');
  a({ barrido: 6 }, 12.65, 1.15, 'power2.inOut'); a({ flareX: 1 }, 12.65, .95, 'power2.inOut'); a({ flare: 1 }, 12.8, .55, 'power2.out'); a({ flare: 0 }, 13.4, .6, 'power2.inOut');
  tl.to({}, { duration: .01 }, DURACION);

  /* ---------- Pintar un instante ---------- */
  let P = false, asp = 16 / 9, tAct = 0; const v = new THREE.Vector3(), foc = new THREE.Vector3(), CENTRO = new THREE.Vector3();
  const L = (l, p) => (P ? p : l);
  const SLOTS = [[[-3, 1.7, -1], [-1.55, 2.05, -.4]], [[3, 1.6, .3], [1.55, 2.0, .3]], [[-2.95, -1.3, 1], [-1.5, -1.55, 1]], [[5.3, .1, -.8], [1.7, .2, -.5]], [[-5.1, .1, .2], [-1.75, .25, .2]], [[2.95, -1.35, .8], [1.5, -1.6, .9]]];
  const subs = $('.cine-sub'), subT = $('.cine-sub span'), dest = $('.cine-destello'); let subI = -2;

  function pintar(t) {
    tAct = t; tl.time(Math.min(t, DURACION), true);
    const deriva = Math.sin(t * .55);
    camara.position.set(deriva * .35, Math.sin(t * .4) * .15, 14); camara.lookAt(0, 0, 0);
    fondo.material.opacity = S.fondo * (S.mapa > 0 && S.mapa < 2 ? .55 : 1) * .85; fondo.position.set(0, S.mapa === 1 ? 2 : -1.5, -11);
    const pp = polvoG.attributes.position;
    for (let i = 0; i < NP; i++) { const q = semilla[i * 3], r = semilla[i * 3 + 1], z = semilla[i * 3 + 2]; pp.setXYZ(i, (q - .5) * 20 + Math.sin(t * .3 + i) * .3, ((r + t * (.012 + z * .03)) % 1 - .5) * 11, -6 + z * 13); }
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
      logo.scale.setScalar(esc * (fin ? 1 + ent * .5 : 1)); logo.position.set(0, .15 + (fin ? 0 : S.logoZ * 1.1), (fin ? 0 : -S.logoZ * 7)); logo.rotation.set(ent * -.25, fin ? ent * -.9 + deriva * .05 : Math.sin(t * 1.2) * .05, 0);
      const h = fin ? 9 : S.abre * 3.2; corteA.constant = .15 + h; corteB.constant = -.15 + h; oroLogo.opacity = fin ? 1 : S.logoA; uBarrido.value = S.barrido * L(1, .55);
    }
    [linea1, linea2].forEach((l, i) => { l.visible = S.lineaA > .01; l.scale.set(Math.max(.001, S.linea * L(1, .55)), 1 + S.linea * .3, 1); l.position.set(0, .15 + (i ? -1 : 1) * S.abre * 2, .6); l.material.opacity = S.lineaA; });
    nucleo.visible = S.lineaA > .01 && t < 1.4; nucleo.position.set(0, .15, .5); nucleo.scale.set(1 + S.linea, .6, 1); nucleo.material.opacity = S.lineaA * (1 - S.abre) * .9;

    // Teléfono
    const eTel = L(1.16, .8); tel.visible = S.tel > .001 && S.sale < .999;
    if (tel.visible) {
      tel.scale.setScalar(eTel); tel.position.set(S.sale * L(3, 1.5), lerp(-8, .2, S.tel) + Math.sin(t * 1.3) * .06 - S.sale * 9, -S.sale * 3);
      tel.rotation.set(lerp(-.7, -.04, S.tel) + S.sale * .8, lerp(-.75, .32, S.telGiro) * (1 - .25 * S.tel), lerp(.2, 0, S.tel));
      dibujarPantalla(Math.round(S.letrasBusca), S.mosaicos, S.letrasBusca < 22 || Math.floor(t * 3) % 2 === 0);
    }
    // Tarjetas
    tarjetas.forEach((g, i) => {
      const o = S.out[i], est = i === ESTRELLA; g.visible = o > .001 && (est ? S.fin3 < .999 && S.acerca >= 0 && t < 7.15 : S.sale < .999); if (!g.visible) return;
      const s = SLOTS[i][P ? 1 : 0], e = L(1.14, .8), k = clamp(o, 0, 1);
      v.set(lerp(0, s[0], o), lerp(.1, s[1], o) + Math.sin(t * 1.1 + i * 1.7) * .09 * k, lerp(-.3, s[2], o) + Math.sin(Math.PI * k) * 1.6);
      let rx = Math.sin(t * .9 + i) * .06, ry = lerp(1.4 * Math.sign(s[0]), -Math.sign(s[0]) * .3, k) + Math.sin(t * .8 + i * 2) * .08, rz = Math.sin(t * .7 + i * 1.3) * .04, sc = lerp(.15, 1, o) * e;
      if (est) {
        const q = S.acerca; v.lerp(new THREE.Vector3(L(-2.75, 0), L(.15, 1.78), 1.2), q); sc = lerp(sc, L(2, 1.2), q); rx = lerp(rx, .02, q); ry = lerp(ry, L(.3, .16) + deriva * .1, q) + Math.sin(q * Math.PI) * .5; rz = lerp(rz, -.03, q);
        v.x -= S.fin3 * L(7, 5); ry += S.fin3 * 1.2;
        const la = g.userData.lata; if (la) { la.position.z = .04 + S.lata * .32; la.scale.setScalar(1 + S.lata * .2); la.position.y = .2 + S.lata * .1; la.rotation.z = S.lata * -.09; }
      } else { v.x += Math.sign(s[0]) * S.sale * 5; v.z += S.sale * 5; ry += S.sale * Math.sign(s[0]) * -.8; }
      g.position.copy(v); g.rotation.set(rx, ry, rz); g.scale.setScalar(sc);
    });
    // Pastillas, botón y toque
    const e3 = S.fin3; pastillas.forEach((m, i) => {
      const k = S.past[i]; m.visible = k > .001 && e3 < .999; if (!m.visible) return;
      const h = L(.74, asp < .7 ? .46 : .56), x = L(2.55 + [-.35, .3, -.1][i], [-.35, .3, -.15][i]), y = L([1.95, .98, .01][i], [.05, -.6, -1.25][i]);
      m.scale.setScalar(h * lerp(.4, 1, k)); m.position.set(x + (1 - k) * L(3, 0) + e3 * 6, y + Math.sin(t * 1.5 + i * 1.4) * .05 - (1 - k) * L(0, 2), 1.4 + [.3, .1, .25][i]); m.rotation.set(0, L(-.16, -.05) + Math.sin(t + i) * .04, 0); m.material.opacity = clamp(k * 1.5, 0, 1);
    });
    boton.visible = S.boton > .001 && t < 7.12;
    if (boton.visible) {
      const by = L(-1.45, -2.05), bx = L(2.55, 0), h = L(.86, asp < .7 ? .64 : .78);
      boton.position.set(lerp(bx, 0, e3), lerp(by, 0, e3) - (1 - S.boton) * 2, 1.6 + e3 * 8); boton.scale.setScalar(h * (1 - S.toca * .07) * lerp(.7, 1, S.boton)); boton.rotation.y = L(-.1, 0) * (1 - e3);
      apagado.material.opacity = S.boton; vivo.material.opacity = S.vivo; luzBoton.material.opacity = S.vivo * .75;
      dedo.visible = S.dedo > .01 && S.dedo < 1.99; const f = Math.min(1, S.dedo), sal = Math.max(0, S.dedo - 1);
      dedo.position.set(bx + L(1.1, .7) + (1 - f) * 2.4 + sal * .8, by - .05 - (1 - f) * 2.2 - sal, 2.2); dedo.scale.setScalar(1.15 - S.toca * .4); dedo.material.opacity = .75 * f * (1 - sal);
      onda.visible = S.onda > .001 && S.onda < .999; onda.position.set(bx + L(1.1, .7), by - .05, 2.1); onda.scale.setScalar(.2 + S.onda * 1.9); onda.material.opacity = 1 - S.onda;
    } else dedo.visible = onda.visible = false;

    // Mapa
    mapa.visible = S.mapa > .001 && S.mapa < 2;
    if (mapa.visible) {
      const m = S.mapa, z = Math.min(1, S.zoom), ex = Math.max(0, S.zoom - 1), pc = cajaG.position;
      uCabeza.value = S.ruta; uVelo.value = lerp(1, .5, z) * clamp(m * 1.4, 0, 1);
      foc.copy(CENTRO).lerp(v.set(pc.x, pc.y + LADO * .5, pc.z), z); suelo.position.copy(foc).negate();
      giro.rotation.y = lerp(L(.62, .1), .5, z) + (1 - m) * -.7 + (t - 8.5) * .045; mapa.rotation.x = lerp(L(.98, .85), .36, z);
      const esc = lerp(L(1.05, asp < .7 ? .64 : .76), L(5.6, asp < .7 ? 3.9 : 4.7), z) * (1 + ex * 4); mapa.scale.setScalar(esc); mapa.position.set(lerp(L(-.15, -.35), 0, z), lerp(L(-.1, .3), .3, z) - (1 - m) * 3, 0);
      ruta.getPointAt(clamp(S.ruta, 0, 1), cabeza.position); cabeza.visible = S.ruta > .001 && S.ruta < .999; cabeza.scale.setScalar(.95 + Math.sin(t * 30) * .06);
      rotulos.forEach(({ s, p, u }, i) => { const k = clamp((S.ruta - u + .015) * 16, 0, 1) * clamp(1 - z * 3, 0, 1) * m; s.visible = p.visible = k > .01; const w = L(1.5, 1.9) * (.7 + .3 * k); s.scale.set(w, w * .262, 1); s.material.opacity = k; s.position.y = pies[i].y + L(.3, .36); p.scale.setScalar(.42 * k); });
      cajaG.visible = S.caja > .001; cuerpo.position.y = LADO / 2 + (1 - S.caja) * 2.2; cuerpo.rotation.set(0, -.2 + (1 - S.caja) * 1.6, (1 - S.caja) * .3);
      aro.visible = S.aro > .001 && S.aro < .999; aro.scale.setScalar(.2 + S.aro * 2.2); aro.material.opacity = 1 - S.aro;
    }

    flare.visible = S.flare > .004; const fx = (S.flareX - .5) * L(8.6, 4); flare.position.set(fx, L(.75, -.7) + .1, 1); flare.scale.setScalar(.5 + S.flare * .7); [flareA, flareB, flareC].forEach((f) => { f.material.opacity = S.flare; });
    dest.style.opacity = S.destello.toFixed(3);
    const i = SUBTITULOS.findIndex(([x, y]) => t >= x && t < y);
    if (i !== subI) { subI = i; if (i >= 0) subT.textContent = SUBTITULOS[i][2]; subs.classList.toggle('is-on', i >= 0); }
    renderer.render(escena, camara);
  }

  /* ---------- Tamaño, reloj y voz ---------- */
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  function medir() {
    const w = raiz.clientWidth, h = raiz.clientHeight; if (!w || !h) return;
    asp = w / h; P = asp < 1; capa.classList.toggle('is-vertical', P);
    const mitad = Math.max(3.75, (P ? 4.6 : 12.4) / 2 / asp); camara.fov = 2 * Math.atan(mitad / 14) * 180 / Math.PI; camara.aspect = asp; camara.updateProjectionMatrix();
    renderer.setPixelRatio(op.dpr || dpr); renderer.setSize(w, h, false); pintar(tAct);
  }
  let raf = 0, antes = 0, pedido = 0, activo = false, conVoz = false, reloj = 0, lentos = 0, hablo = -1, alFin = null;
  const audio = new Audio(); audio.preload = 'none'; let audioMal = false; audio.addEventListener('error', () => { audioMal = true; });
  audio.src = op.voz || base + 'cine/voz.mp3';
  const FIN = DURACION + .6; // la voz termina de apagarse con el logo quieto
  function hablar(t) { // respaldo sin MP3
    if (!('speechSynthesis' in window)) return;
    const i = VOZ.findLastIndex(([s]) => t >= s); if (i <= hablo) return; hablo = i;
    const u = new SpeechSynthesisUtterance(VOZ[i][1]); u.lang = 'es-PE'; u.rate = 1.2; u.pitch = 1.05;
    const vs = speechSynthesis.getVoices().filter((x) => /^es/i.test(x.lang)); u.voice = vs.find((x) => /paulina|sabina|dalia|camila|monica|mónica|elena|female|google español/i.test(x.name)) || vs[0] || null;
    speechSynthesis.speak(u);
  }
  function paso(ahora) {
    if (!activo) return; const dt = Math.min(.1, (ahora - antes) / 1000); antes = ahora; reloj += dt;
    if (conVoz && !audioMal) { const e = audio.currentTime - reloj; if (!audio.ended && Math.abs(e) > .12) reloj = audio.currentTime; else if (!audio.ended) reloj += e * .1; } else if (conVoz) hablar(reloj);
    if (dt > .03 && dt < .1) { if (++lentos > 40 && dpr > 1) { dpr = Math.max(1, dpr * .75); lentos = 0; medir(); } } else lentos = Math.max(0, lentos - 1);
    pintar(Math.min(reloj, FIN));
    if (reloj >= FIN) { activo = false; if (alFin) alFin(conVoz); return; }
    raf = requestAnimationFrame(paso);
  }
  const api = {
    get tiempo() { return tAct; }, get activo() { return activo; }, get conVoz() { return conVoz; },
    set alTerminar(f) { alFin = f; }, medir, irA: (t) => { reloj = t; pintar(t); },
    async reproducir({ voz = false, desde } = {}) {
      if (desde !== undefined) reloj = desde; else if (reloj >= FIN) reloj = 0;
      const yo = ++pedido; conVoz = voz; hablo = VOZ.findLastIndex(([s]) => reloj > s + .5);
      if (voz && !audioMal) { audio.currentTime = reloj; try { await audio.play(); } catch (e) { if (e.name !== 'AbortError') audioMal = true; } } else audio.pause();
      if (yo !== pedido) return; // se pausó o se reinició mientras cargaba el audio
      cancelAnimationFrame(raf); activo = true; antes = performance.now(); raf = requestAnimationFrame(paso);
    },
    pausar() { pedido++; activo = false; cancelAnimationFrame(raf); audio.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); },
    destruir() { api.pausar(); ro.disconnect(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); capa.remove(); }
  };
  const ro = new ResizeObserver(medir); ro.observe(raiz); medir();
  await renderer.compileAsync(escena, camara).catch(() => {});
  return api;
}
