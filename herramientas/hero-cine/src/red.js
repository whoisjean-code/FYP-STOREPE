/* Red de distribución en 3D e interactiva (sección "Para negocios" de index.html).
   Una maqueta giratoria: la sede al centro, seis negocios alrededor y camiones que reparten.
   Uso: FypCine.montarRed(contenedor, { base, negocios })  ->  { activar, pausar, enviar, enviarATodos, negocio, medir } */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lienzo, degradado, letra, TIENDA, curvaTrazo, tienda2D, bloque, texto3D, entorno, cargar } from './cine.js';

const ORO = '#D4AF37', CLARO = '#F1D27A', CREMA = '#FAF6EC';
const { lerp, clamp, smoothstep } = THREE.MathUtils;
const PASO = Math.PI / 3, R = 3.05; // seis lugares alrededor de la sede
const lugar = (i) => PASO / 2 + PASO * i; // así dos negocios quedan al frente y ninguno detrás de la sede
const sube = (k) => 1 - Math.pow(1 - k, 3), rebote = (k) => { const q = k - 1; return 1 + 2.4 * q * q * q + 1.4 * q * q; };

// Tiempos de un reparto, en segundos
const CAM = 1.5; // tamaño del camión
const IDA = 1.5, SALTO = .5, GIRO = .4, VUELTA = 1.2, VIAJE = IDA + SALTO + GIRO + VUELTA;
const SABORES = [
  { img: 'img/lata-fresa.webp', c: ['#F2707E', '#F08A92', '#FFB3B8'] }, { img: 'img/lata-mango.webp', c: ['#F6A04A', '#F6B24A', '#FFD27A'] },
  { img: 'img/lata-lychee.webp', c: ['#6FC4EE', '#A6DDF7', '#4FA9DB'] }, { img: 'img/lata-durazno.webp', c: ['#B5DC63', '#D3EB92', '#F3B77A'] }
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

/* Un local: cuerpo, vitrina encendida, puerta y toldo a rayas */
function local(m, { w = 1.05, h = .72, d = .78, cuerpo = m.oscuro, pisos = 1, extra = [] }) {
  const p = [[m.oro, cubo(w + .12, .05, d + .12, 0, .025, 0, .015)], [cuerpo, cubo(w, h, d, 0, h / 2 + .04, 0, .05)], [m.oro, cubo(w + .05, .06, d + .05, 0, h + .05, 0, .02)]];
  const z = d / 2 + .006, wv = w * .5;
  p.push([m.luz, cubo(wv, .27, .02, -w * .17, .25, z, .01)], [m.luz, cubo(w * .2, .36, .02, w * .3, .22, z, .01)], [m.oro, cubo(.02, .27, .03, -w * .17, .25, z, .005)]);
  for (let f = 1; f < pisos; f++) [-.28, 0, .28].forEach((x) => p.push([m.luz, cubo(w * .18, .17, .02, x * w, h - .17, z, .01)]));
  const n = 7, a = (w + .1) / n, yT = .5;
  for (let i = 0; i < n; i++) { const t = cubo(a * .98, .035, .3, 0, 0, 0, .012); mover(t, -(w + .1) / 2 + a * (i + .5), yT, d / 2 + .12, 0, .5); p.push([i % 2 ? m.crema : m.oro, t]); }
  return [...p, ...extra];
}

export async function montarRed(raiz, op = {}) {
  const base = op.base || 'assets/', NEG = op.negocios, quieto = !!op.quieto; // negocios: [{ id, nombre, adorno, tuyo }]
  const [latas] = await Promise.all([Promise.all(SABORES.map((s) => cargar(base + s.img))), document.fonts.load('800 40px "Plus Jakarta Sans"').catch(() => {})]);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.captura });
  renderer.setClearColor(0, 0); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  const canvas = renderer.domElement; canvas.className = 'red-lienzo'; canvas.setAttribute('aria-hidden', 'true');
  const capa = document.createElement('div'); capa.className = 'red-capa';
  raiz.append(canvas, capa);

  const escena = new THREE.Scene(); escena.environment = entorno(renderer); escena.environmentRotation.x = -.55; // la cámara mira desde arriba: así los techos reflejan luz
  const camara = new THREE.PerspectiveCamera(26, 1, .1, 90);
  const foco = new THREE.DirectionalLight('#ffe9b8', 1.8); foco.position.set(-4, 7, 6); escena.add(foco);

  /* Materiales */
  const met = (color, metalness, roughness, extra) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  const M = {
    oro: met('#E6BD45', 1, .33), oscuro: met('#2a2113', .6, .45), crema: met('#F3EAD2', .05, .5), cinta: met('#14110a', .3, .45),
    jugo: met('#F2707E', .1, .15, { emissive: '#7a1f2c', emissiveIntensity: .7 }), cafe: met('#4a2a12', .1, .3)
  };
  const oroVivo = met('#F1CB55', .9, .3, { emissive: '#8a6212', emissiveIntensity: .75 }); // logo y letrero: se leen siempre
  const halo = lienzo(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(.2, 'rgba(255,205,105,.55)'); g.addColorStop(.55, 'rgba(212,160,50,.13)'); g.addColorStop(1, 'rgba(212,160,50,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const suma = (extra) => ({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, ...extra });
  const brillo = () => new THREE.Sprite(new THREE.SpriteMaterial(suma({ map: halo })));

  /* ---- Plataforma giratoria ---- */
  const mundo = new THREE.Group(); escena.add(mundo);
  const RP = R + 1.05;
  mundo.add(new THREE.Mesh(new THREE.CylinderGeometry(RP, RP * .95, .2, 96).translate(0, -.14, 0), M.oscuro));
  mundo.add(new THREE.Mesh(new THREE.TorusGeometry(RP, .035, 10, 120).rotateX(Math.PI / 2).translate(0, -.04, 0), M.oro));
  const pisoT = lienzo(1024, 1024, (x) => {
    const g = x.createRadialGradient(512, 512, 0, 512, 512, 512); g.addColorStop(0, '#6b5118'); g.addColorStop(.35, '#2c220d'); g.addColorStop(1, '#100d07'); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
    x.strokeStyle = 'rgba(212,175,55,.13)'; x.lineWidth = 2; for (let i = 0; i <= 1024; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 1024); x.moveTo(0, i); x.lineTo(1024, i); x.stroke(); }
    [.3, .74, .93].forEach((r, i) => { x.strokeStyle = `rgba(232,199,102,${[.5, .4, .22][i]})`; x.lineWidth = 3; x.setLineDash(i === 1 ? [14, 14] : []); x.beginPath(); x.arc(512, 512, 512 * r, 0, 7); x.stroke(); });
  });
  mundo.add(new THREE.Mesh(new THREE.CircleGeometry(RP - .02, 96).rotateX(-Math.PI / 2).translate(0, -.035, 0), new THREE.MeshBasicMaterial({ map: pisoT, toneMapped: false })));

  /* ---- Sede ---- */
  const luzSede = new THREE.MeshBasicMaterial({ color: '#ffd98a', toneMapped: false });
  const sede = new THREE.Group(); escena.add(sede);
  sede.add(armar([
    [M.oro, cubo(1.75, .07, 1.25, 0, .035, 0, .02)], [M.oscuro, cubo(1.6, .74, 1.1, 0, .42, 0, .06)], [M.oro, cubo(1.66, .07, 1.16, 0, .81, 0, .02)],
    ...[-.5, 0, .5].flatMap((x) => [[luzSede, cubo(.38, .3, .02, x, .24, .556, .01)], ...[.18, .25, .32].map((y) => [M.oscuro, cubo(.38, .018, .03, x, y, .556, .005)])])
  ]));
  const letreroG = texto3D('FYP CORP'); letreroG.computeBoundingBox(); const anchoL = letreroG.boundingBox.max.x, letrero = new THREE.Mesh(letreroG, oroVivo), kL = 1.36 / anchoL;
  letrero.scale.setScalar(kL); letrero.position.set(-.68, .6, .58); sede.add(letrero);
  const logo = new THREE.Group(), trazos = TIENDA.map((t) => { const g = new THREE.TubeGeometry(curvaTrazo(t), t.d ? 220 : 110, .09, 7, false), m = new THREE.Mesh(g, oroVivo); m.userData.n = g.index.count; logo.add(m); return m; });
  logo.scale.setScalar(.3); logo.position.set(0, 1.5, 0); sede.add(logo);
  const haloSede = brillo(); haloSede.scale.setScalar(4.4); haloSede.position.set(0, 1.1, -.8); haloSede.material.opacity = .4; sede.add(haloSede);

  /* ---- Negocios ---- */
  const FORMAS = {
    cajas: { w: 1.1, h: .7 }, carrito: { w: 1.3, h: .66 }, copa: { w: .92, h: 1, pisos: 2 }, taza: { w: 1, h: .74 }, bolsa: { w: 1, h: 1, pisos: 2 }
  };
  const terreno = new THREE.MeshBasicMaterial(suma({ map: lienzo(256, 256, (x) => { x.strokeStyle = CLARO; x.lineWidth = 7; x.setLineDash([20, 15]); x.beginPath(); x.roundRect(26, 46, 204, 164, 18); x.stroke(); x.fillStyle = 'rgba(212,175,55,.16)'; x.fill(); }), side: THREE.DoubleSide }));
  const negocios = NEG.map((n, i) => {
    const luz = new THREE.MeshBasicMaterial({ color: '#ffd98a', toneMapped: false }), m = { ...M, luz };
    const g = new THREE.Group(), casa = new THREE.Group(), techo = new THREE.Group(); escena.add(g); g.add(casa);
    const f = n.tuyo ? { w: 1.12, h: .74, cuerpo: M.oro } : FORMAS[n.adorno];
    casa.add(armar(local(m, f))); techo.position.y = f.h + .08; casa.add(techo);
    const losa = new THREE.Mesh(new THREE.CylinderGeometry(.84, .88, .05, 6).translate(0, -.01, 0), n.tuyo ? M.oro : M.oscuro); losa.rotation.y = PASO / 2; g.add(losa);
    const luzPiso = new THREE.Mesh(new THREE.PlaneGeometry(3, 3).rotateX(-Math.PI / 2).translate(0, .03, 0), new THREE.MeshBasicMaterial(suma({ map: halo }))); g.add(luzPiso);
    const aro = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 60).rotateX(-Math.PI / 2).translate(0, .05, 0), new THREE.MeshBasicMaterial(suma({ color: CLARO }))); g.add(aro);
    const toque = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 1.3).translate(0, .9, 0), new THREE.MeshBasicMaterial({ visible: false })); toque.userData.i = i; g.add(toque);
    const o = { ...n, i, g, casa, techo, luz, luzPiso, aro, toque, alto: f.h, z: 0, brilla: 0, salta: 9, mira: 0, obra: n.tuyo ? 0 : 1, enObra: false };
    if (n.tuyo) { // un terreno libre con un "+" hasta que el visitante lo elige
      const s = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2).translate(0, .06, 0), terreno); g.add(s); o.lote = s;
      o.mas = armar(ADORNOS.mas(m)); g.add(o.mas);
    }
    return o;
  });
  const ponerAdorno = (o, cual) => { if (o.puesto === cual) return; o.puesto = cual; o.techo.clear(); o.techo.add(armar(ADORNOS[cual](M))); };
  negocios.forEach((o) => ponerAdorno(o, o.adorno === 'mas' ? 'cajas' : o.adorno));

  /* Etiquetas: botones de verdad, también sirven con teclado y lector de pantalla */
  negocios.forEach((o) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'red-tag' + (o.tuyo ? ' red-tag-tu' : ''); b.textContent = o.nombre;
    b.addEventListener('click', () => { if (!arrastro) tocar(o.i); }); capa.append(b); o.tag = b;
  });

  /* ---- Rutas y camiones ---- */
  const uT = { value: 0 }, D0 = 1.2, D1 = R - .86;
  const camionBase = [
    [M.oro, cubo(.3, .3, .24, 0, .24, .3, .05)], [M.oscuro, cubo(.26, .12, .02, 0, .3, .425, .01)], [M.oro, cubo(.36, .06, .5, 0, .12, -.08, .02)],
    ...[-.16, .16].flatMap((x) => [.27, -.2].map((z) => [M.cinta, mover(new THREE.CylinderGeometry(.085, .085, .07, 16), x, .085, z, 0, 0, Math.PI / 2)]))
  ];
  const cajaT = lienzo(256, 256, (x, w) => { x.fillStyle = degradado(x, w, w); x.fillRect(0, 0, w, w); tienda2D(x, 128, 100, .32, '#171207'); letra(x, 800, 38, '#171207', 'center'); x.fillText('FYP CORP', 128, 206); });
  const rutas = negocios.map((o, i) => {
    const eje = new THREE.Group(); eje.rotation.y = lugar(i); mundo.add(eje);
    const u = { value: -1 }, largo = D1 - .7;
    const via = new THREE.Mesh(new THREE.PlaneGeometry(.62, largo).rotateX(-Math.PI / 2).translate(0, .005, (D1 + .7) / 2 + .15), new THREE.ShaderMaterial({
      uniforms: { u, t: uT }, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float u,t; varying vec2 vU; void main(){ float y=1.-vU.y, x=abs(vU.x-.5)*2.; float b=smoothstep(.1,.0,abs(x-.86)); float r=smoothstep(.16,.06,x)*smoothstep(.12,.2,abs(fract(y*5.-t*.7)-.5));
        float pasa=step(0.,u)*step(y,u)*(.35+1.4*exp(-(u-y)*5.)); vec3 c=vec3(.05,.04,.02)+vec3(.95,.72,.25)*(b*(.32+pasa)+r*(.5+pasa)+pasa*.12); gl_FragColor=vec4(c,smoothstep(1.,.94,x)); }`
    })); eje.add(via);
    const s = SABORES[i % 4], camion = new THREE.Group(); camion.add(armar(camionBase)); camion.visible = false; eje.add(camion);
    const faro = brillo(); faro.scale.setScalar(.75); faro.position.set(0, .2, .5); faro.material.opacity = .8; camion.add(faro);
    // Unos llevan una lata gigante y otros una caja de FYP CORP
    let carga; const img = latas[i % 4], esLata = i % 2 === 0 && img;
    if (esLata) { const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; carga = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, toneMapped: false })); carga.center.set(.5, 0); carga.userData.s = [.74 * img.width / img.height, .74]; }
    else { carga = new THREE.Mesh(new RoundedBoxGeometry(.42, .42, .42, 3, .03).translate(0, .21, 0), new THREE.MeshStandardMaterial({ map: cajaT, metalness: .35, roughness: .4, emissive: '#6b4d10', emissiveIntensity: .45 })); carga.userData.s = [1, 1]; }
    carga.visible = false; escena.add(carga);
    return { eje, u, camion, carga, colores: s.c, t: -1 };
  });

  /* ---- Perlas de jugo: explotan cuando llega el pedido ---- */
  const NPER = 72, perlas = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 14), met('#fff', .15, .14), NPER), vivas = Array.from({ length: NPER }, () => ({ v: 9, d: 1, p: new THREE.Vector3(), q: new THREE.Vector3(), r: 0 })); let turno = 0;
  perlas.frustumCulled = false; perlas.instanceMatrix.setUsage(THREE.DynamicDrawUsage); const guia = new THREE.Object3D(), col = new THREE.Color();
  for (let i = 0; i < NPER; i++) { guia.scale.setScalar(0); guia.updateMatrix(); perlas.setMatrixAt(i, guia.matrix); perlas.setColorAt(i, col.set('#fff')); } escena.add(perlas);
  function explotar(p, colores, n = 12) {
    for (let k = 0; k < n; k++) {
      const i = turno++ % NPER, o = vivas[i], a = k / n * Math.PI * 2 + Math.random() * .5, f = .9 + Math.random() * .9;
      o.v = 0; o.d = .85 + Math.random() * .5; o.p.copy(p); o.q.set(Math.cos(a) * f, 2.3 + Math.random() * 1.5, Math.sin(a) * f * .7 + .5); o.r = .055 + Math.random() * .06; perlas.setColorAt(i, col.set(colores[k % colores.length]));
    }
    perlas.instanceColor.needsUpdate = true;
  }

  /* ---- Polvo dorado ---- */
  const NP = 90, polvoG = new THREE.BufferGeometry(); polvoG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
  const sem = Array.from({ length: NP * 3 }, (_, i) => Math.abs(Math.sin(i * 91.7 + 3) * 43758.5) % 1);
  const polvo = new THREE.Points(polvoG, new THREE.PointsMaterial(suma({ map: halo, size: .12, opacity: .5 }))); polvo.frustumCulled = false; escena.add(polvo);

  /* ---------- Estado ---------- */
  let reloj = 0, entrada = quieto ? 9 : 0, ang = quieto ? 0 : -1.1, vel = 0, meta = 0, acerca = 0, elegido = -1, suelta = 0, auto = 1.4, sig = 1, arrastrando = false, arrastro = false, encima = -1, marcha = false, sedeSalta = 9, avisar = op.alCambiar || (() => {});
  const v = new THREE.Vector3(), w = new THREE.Vector3(), mira = new THREE.Vector3(), desvio = new THREE.Vector3();
  const giroMas = (a) => Math.round(a / PASO) * PASO;
  // El negocio elegido pasa al frente por el camino más corto
  const alFrente = (i) => { const op1 = [PASO / 2, -PASO / 2].map((d) => { const a = d - lugar(i); return a + Math.round((ang - a) / (Math.PI * 2)) * Math.PI * 2; }); return Math.abs(op1[0] - ang) < Math.abs(op1[1] - ang) ? op1[0] : op1[1]; };

  function enviar(i) {
    const r = rutas[i], o = negocios[i]; if (r.t >= 0) return false;
    if (o.tuyo && !o.enObra) construir();
    r.t = o.tuyo && o.obra < .5 ? -.7 : 0; r.espera = true; r.llego = false; sedeSalta = 0; return true;
  }
  function construir() { negocios.forEach((o) => { if (o.tuyo) { o.enObra = true; } }); }
  function tocar(i) {
    elegido = i; suelta = 7; auto = 5; if (!quieto) meta = alFrente(i);
    const nuevo = enviar(i); avisar({ tipo: nuevo ? 'camino' : 'elegido', i }); despertar();
  }
  function llega(i) {
    const o = negocios[i], r = rutas[i]; o.salta = 0; o.brilla = 1;
    explotar(w.set(o.g.position.x, o.alto * 1.2 + .5, o.g.position.z + .2), r.colores, 12); avisar({ tipo: 'llega', i, elegido: elegido === i, todos });
    if (todos && --todos === 0) { suelta = 5; avisar({ tipo: 'completa' }); } // luego vuelve la invitación
  }
  let todos = 0;
  function enviarATodos() {
    elegido = -1; suelta = 0; auto = 8; todos = 0; let k = 0;
    rutas.forEach((r, i) => { if (r.t >= 0 && !r.llego) { todos++; return; } if (r.t >= 0) r.t = -1; if (enviar(i)) { r.t = Math.min(r.t, -.12 * k++); todos++; } });
    explotar(w.set(0, 1.6, .3), [ORO, CLARO, '#F2707E', '#6FC4EE', '#B5DC63'], 14); avisar({ tipo: 'todos' }); despertar();
  }

  /* ---------- Un paso de tiempo ---------- */
  function avanzar(dt) {
    reloj += dt; entrada += dt; uT.value = reloj;
    if (marcha && !quieto && !arrastrando && entrada > 2.2) { auto -= dt; if (auto <= 0) { auto = 1.9; enviar(sig); sig = (sig + (negocios[(sig + 1) % 6].tuyo && !negocios[(sig + 1) % 6].enObra ? 2 : 1)) % 6; } }
    if (suelta > 0 && !arrastrando) { suelta -= dt; if (suelta <= 0) { elegido = -1; avisar({ tipo: 'libre' }); } }
    // Resorte del giro
    if (!arrastrando) { const obj = meta + (marcha && !quieto && elegido < 0 ? Math.sin(reloj * .45) * .16 : 0), k = 26, c = 9; vel += ((obj - ang) * k - vel * c) * dt; ang += vel * dt; }
    acerca += ((elegido >= 0 && !quieto ? 1 : 0) - acerca) * (1 - Math.exp(-dt * 4)); sedeSalta += dt;
    negocios.forEach((o) => {
      if (o.enObra && o.obra < 1) o.obra = Math.min(1, o.obra + dt / .8);
      o.salta += dt; o.brilla = Math.max(0, o.brilla - dt / 5); o.mira += ((encima === o.i || elegido === o.i ? 1 : 0) - o.mira) * (1 - Math.exp(-dt * 12));
    });
    rutas.forEach((r, i) => {
      if (!r.espera) return; r.t += dt;
      if (r.t >= IDA + SALTO && !r.llego) { r.llego = true; llega(i); }
      if (r.t >= VIAJE) { r.t = -1; r.espera = false; }
    });
    for (const o of vivas) { if (o.v >= o.d) continue; o.v += dt; o.q.y -= 6.2 * dt; o.p.addScaledVector(o.q, dt); if (o.p.y < .1 && o.q.y < 0) { o.p.y = .1; o.q.y *= -.5; } }
  }

  /* ---------- Dibujar ---------- */
  const cam = { d: 20, e: .7, y: 0 }; let W = 1, H = 1;
  function pintar() {
    mundo.rotation.y = ang; const e0 = sube(clamp(entrada / .9, 0, 1)); mundo.scale.setScalar(lerp(.86, 1, e0)); mundo.position.y = (1 - e0) * -.8;
    // Sede: el logo se traza como en la animación del inicio
    const sE = clamp((entrada - .15) / .7, 0, 1); sede.scale.set(1, Math.max(.001, rebote(sE)), 1); sede.visible = sE > 0; sede.rotation.y = Math.sin(ang * 3) * .06;
    const tr = clamp((entrada - .6) / 1.1, 0, 1); trazos.forEach((m, i) => m.geometry.setDrawRange(0, Math.floor(m.userData.n * clamp(tr * 1.5 - i * .1, 0, 1) / 42) * 42));
    logo.position.y = 1.5 + Math.sin(reloj * 1.6) * .03 + Math.sin(Math.PI * clamp(sedeSalta / .4, 0, 1)) * .14; logo.rotation.y = Math.sin(reloj * .8) * .22;
    haloSede.material.opacity = e0 * (.34 + Math.sin(Math.PI * clamp(sedeSalta / .7, 0, 1)) * .3);

    negocios.forEach((o, i) => {
      const a = lugar(i) + ang, x = Math.sin(a) * R, z = Math.cos(a) * R, k = clamp((entrada - .5 - i * .08) / .65, 0, 1);
      o.g.position.set(x, mundo.position.y, z); o.g.visible = k > 0; o.g.rotation.y = -x / R * .38; // siempre de cara al visitante
      const s = Math.sin(Math.PI * clamp(o.salta / .45, 0, 1)), ob = o.obra, ap = rebote(k) * (o.tuyo ? rebote(ob) : 1);
      const e = 1.2 + o.mira * .08; o.casa.visible = ob > .01; o.casa.scale.set(e * (1 + s * .07), Math.max(.001, ap * e * (1 - s * .1)), e * (1 + s * .07));
      o.techo.position.y = o.alto + .08 + s * .22; o.techo.scale.setScalar(1.12); o.techo.rotation.y = Math.sin(reloj * .9 + i * 1.3) * .28 + sube(clamp(o.salta / .9, 0, 1)) * Math.PI * 2;
      const b = .42 + o.brilla * .5 + o.mira * .25; o.luz.color.setRGB(b * 1.15, b * .86, b * .46);
      o.luzPiso.material.opacity = (.1 + o.brilla * .55 + o.mira * .3) * k; const q = clamp(o.salta / .8, 0, 1); o.aro.visible = q < 1; o.aro.scale.setScalar(.7 + sube(q) * .85); o.aro.material.opacity = 1 - q;
      if (o.tuyo) { const l = (1 - ob) * k; o.lote.visible = o.mas.visible = l > .01; o.lote.material.opacity = l * (.75 + Math.sin(reloj * 3) * .25); o.mas.scale.setScalar(Math.max(.001, .95 * l * (1 + o.mira * .12))); o.mas.position.y = .28 + Math.sin(reloj * 2.2) * .07; o.mas.rotation.y = reloj * .9; }
    });

    rutas.forEach((r, i) => {
      const on = r.espera && r.t >= 0; r.camion.visible = on; r.carga.visible = on && r.t < IDA + SALTO; if (!on) { r.u.value = -1; return; }
      const t = r.t; let k, g = 0;
      if (t < IDA) k = smoothstep(t / IDA, 0, 1); else if (t < IDA + SALTO) k = 1; else if (t < IDA + SALTO + GIRO) { k = 1; g = smoothstep((t - IDA - SALTO) / GIRO, 0, 1); } else { k = 1 - smoothstep((t - IDA - SALTO - GIRO) / VUELTA, 0, 1); g = 1; }
      const sc = Math.min(clamp(t / .2, 0, 1), clamp((VIAJE - t) / .2, 0, 1)); r.camion.scale.setScalar(Math.max(.001, sc * CAM)); r.camion.position.set(0, Math.abs(Math.sin(t * 16)) * .012, lerp(D0, D1, k)); r.camion.rotation.y = g * Math.PI;
      r.u.value = t < IDA + SALTO ? k : (g < 1 ? 1 : k) * clamp((VIAJE - t) / .3, 0, 1);
      if (r.carga.visible) {
        const a = lugar(i) + ang, d = lerp(D0, D1, k), j = clamp((t - IDA) / SALTO, 0, 1), o = negocios[i], es = Math.min(sc, sube(clamp((t - .12) / .3, 0, 1))) * (1 - Math.max(0, j - .75) * 3.2) * CAM, [cx, cy] = r.carga.userData.s;
        const dz = d - .12 * CAM; r.carga.position.set(lerp(Math.sin(a) * dz, o.g.position.x, j), lerp(.14 * CAM, o.alto * 1.2 + .1, j) + Math.sin(Math.PI * j) * .9, lerp(Math.cos(a) * dz, o.g.position.z + .1, j));
        r.carga.scale.set(cx * es, cy * es, r.carga.isSprite ? 1 : es); if (!r.carga.isSprite) r.carga.rotation.y = j * 3 + a * .2; else r.carga.material.rotation = Math.sin(t * 9) * .04 + j * -.5;
      }
    });

    vivas.forEach((o, i) => { const k = clamp(o.v / o.d, 0, 1); guia.position.copy(o.p); guia.scale.setScalar(k >= 1 ? 0 : o.r * Math.min(1, k * 8) * (k > .86 ? 1 + (k - .86) * 5 : 1)); guia.updateMatrix(); perlas.setMatrixAt(i, guia.matrix); }); perlas.instanceMatrix.needsUpdate = true;
    const pp = polvoG.attributes.position; for (let i = 0; i < NP; i++) pp.setXYZ(i, (sem[i * 3] - .5) * 12 + Math.sin(reloj * .3 + i) * .3, ((sem[i * 3 + 1] + reloj * (.01 + sem[i * 3 + 2] * .025)) % 1) * 6 - 1, (sem[i * 3 + 2] - .5) * 9); pp.needsUpdate = true;

    // Cámara: se acerca un poco al negocio elegido
    if (elegido >= 0) desvio.copy(negocios[elegido].g.position); mira.set(desvio.x * .14 * acerca, .35, desvio.z * .22 * acerca);
    const d = cam.d * (1 - .12 * acerca); camara.position.set(mira.x, mira.y + Math.sin(cam.e) * d, mira.z + Math.cos(cam.e) * d); camara.lookAt(mira); camara.updateMatrixWorld();
    negocios.forEach((o) => {
      const p = o.g.position; v.set(p.x, 0, p.z + .74).project(camara); const x = (v.x * .5 + .5) * W, y = (.5 - v.y * .5) * H, k = clamp((entrada - 1.1 - o.i * .08) / .4, 0, 1), m = o.tag.offsetWidth / 2 + 6;
      o.tag.style.transform = `translate(${clamp(x, m, Math.max(m, W - m)).toFixed(1)}px, ${(y - 10).toFixed(1)}px) translateX(-50%)`; o.tag.style.opacity = k; o.tag.style.zIndex = Math.round(50 + p.z * 10);
    });
    renderer.render(escena, camara);
  }

  /* La maqueta siempre cabe entera: se busca la inclinación y la distancia que mejor llenan el recuadro */
  function medir() {
    W = raiz.clientWidth; H = raiz.clientHeight; if (!W || !H) return;
    const pie = op.pie ? op.pie() : 0, libre = H - pie; camara.aspect = W / H; camara.clearViewOffset(); camara.updateProjectionMatrix();
    const caja = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; caja.push([Math.sin(a) * (R + .85), 0, Math.cos(a) * (R + .85)], [Math.sin(a) * (R + .3), 1.55, Math.cos(a) * (R + .3)]); } caja.push([0, 2.1, 0]);
    let mejor = null;
    for (let e = .46; e <= .84; e += .04) {
      let a = 8, b = 60, lim;
      const bordes = (d) => { camara.position.set(0, .35 + Math.sin(e) * d, Math.cos(e) * d); camara.lookAt(0, .35, 0); camara.updateMatrixWorld(); let x = 0, y0 = 9, y1 = -9; caja.forEach((p) => { v.set(...p).project(camara); x = Math.max(x, Math.abs(v.x)); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }); return [x, y0, y1]; };
      for (let k = 0; k < 18; k++) { const m = (a + b) / 2; lim = bordes(m); if (lim[0] <= 1.0 && (lim[2] - lim[1]) / 2 * H <= libre - 26) b = m; else a = m; }
      lim = bordes(b); if (!mejor || b < mejor.d * 1.004) mejor = { d: b, e, y: (lim[1] + lim[2]) / 2 };
    }
    cam.d = mejor.d; cam.e = mejor.e; const centro = (.5 - mejor.y * .5) * H; camara.setViewOffset(W, H, 0, centro - (libre / 2 - 3), W, H);
    renderer.setPixelRatio(op.dpr || dpr); renderer.setSize(W, H, false); pintar();
  }

  /* ---------- Arrastrar para girar, tocar para enviar ---------- */
  const rayo = new THREE.Raycaster(), raton = new THREE.Vector2(), blancos = negocios.map((o) => o.toque), toqueSede = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.1, 1.2).translate(0, 1.05, 0), new THREE.MeshBasicMaterial({ visible: false })); toqueSede.userData.i = -2; sede.add(toqueSede); blancos.push(toqueSede);
  const apunta = (e) => { const c = canvas.getBoundingClientRect(); raton.set((e.clientX - c.left) / c.width * 2 - 1, 1 - (e.clientY - c.top) / c.height * 2); rayo.setFromCamera(raton, camara); const h = rayo.intersectObjects(blancos, false)[0]; return h ? h.object.userData.i : -1; };
  let x0 = 0, y0 = 0, xa = 0, ta = 0, dedo = null;
  capa.addEventListener('pointerdown', (e) => { if (e.button || dedo !== null) return; dedo = e.pointerId; x0 = xa = e.clientX; y0 = e.clientY; ta = e.timeStamp; arrastro = false; });
  capa.addEventListener('pointermove', (e) => {
    if (dedo === null) { if (e.pointerType === 'mouse') { const i = e.target === capa ? apunta(e) : negocios.findIndex((o) => o.tag === e.target); if (i !== encima) { encima = i; capa.classList.toggle('is-toca', i !== -1); despertar(); } } return; }
    if (e.pointerId !== dedo) return;
    if (!arrastro && Math.abs(e.clientX - x0) > 7) { arrastro = arrastrando = true; elegido = -1; suelta = 0; avisar({ tipo: 'gira' }); capa.setPointerCapture(dedo); capa.classList.add('is-gira'); despertar(); }
    if (arrastrando) { const g = (e.clientX - xa) / W * 2.6, dt = Math.max(8, e.timeStamp - ta) / 1000; ang += g; vel = lerp(vel, g / dt, .4); } xa = e.clientX; ta = e.timeStamp;
  });
  const soltar = (e) => {
    if (e.pointerId !== dedo) return; dedo = null;
    if (arrastrando) { arrastrando = false; capa.classList.remove('is-gira'); if (e.timeStamp - ta > 90) vel = 0; vel = clamp(vel, -9, 9); meta = giroMas(ang + vel * .16); auto = Math.max(auto, 1.2); setTimeout(() => { arrastro = false; }, 0); return; }
    if (e.type === 'pointerup' && e.target === capa && Math.abs(e.clientY - y0) < 9) { const i = apunta(e); if (i >= 0) tocar(i); else if (i === -2) enviarATodos(); }
  };
  capa.addEventListener('pointerup', soltar); capa.addEventListener('pointercancel', soltar);
  capa.addEventListener('pointerleave', () => { if (encima !== -1) { encima = -1; capa.classList.remove('is-toca'); despertar(); } });

  /* ---------- Reloj: en pausa solo se dibuja mientras algo termina de moverse ---------- */
  let dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, antes = 0, lentos = 0, vista = false;
  const enCalma = () => !arrastrando && !marcha && entrada > 2.6 && !rutas.some((r) => r.espera) && Math.abs(vel) < .004 && Math.abs(meta - ang) < .003 && vivas.every((o) => o.v >= o.d) && suelta <= 0 && acerca < .004 && negocios.every((o) => o.salta > 1 && (!o.enObra || o.obra >= 1) && Math.abs(o.mira - (encima === o.i ? 1 : 0)) < .01);
  function cuadro(t) {
    raf = 0; if (!vista) return; const dt = Math.min(.05, (t - antes) / 1000); if (t - antes > 30 && t - antes < 100) { if (++lentos > 40 && dpr > 1) { dpr = Math.max(1, dpr * .75); lentos = 0; medir(); } } else lentos = Math.max(0, lentos - 1);
    antes = t; avanzar(dt); pintar(); if (!enCalma()) raf = requestAnimationFrame(cuadro);
  }
  function despertar() { if (!raf && vista && !op.manual) { antes = performance.now(); raf = requestAnimationFrame(cuadro); } }

  const ro = new ResizeObserver(() => medir()); ro.observe(raiz); medir();
  await renderer.compileAsync(escena, camara).catch(() => {});
  return {
    get enMarcha() { return marcha; }, medir, enviarATodos, enviar: tocar,
    ver(si) { vista = si; if (si) despertar(); else { cancelAnimationFrame(raf); raf = 0; } }, // fuera de la vista no gasta batería
    marchar(si) { marcha = si; despertar(); },
    // Lo que el visitante escribe en el formulario aparece en su local
    negocio({ nombre, adorno }) { const o = negocios.find((n) => n.tuyo); if (nombre !== undefined) o.tag.textContent = nombre || o.nombre; if (adorno) ponerAdorno(o, adorno); if (nombre || adorno) construir(); if (adorno) o.salta = 0; pintar(); despertar(); },
    avanzar(s, n = Math.ceil(s * 60)) { for (let i = 0; i < n; i++) avanzar(s / n); pintar(); } // para pruebas
  };
}
