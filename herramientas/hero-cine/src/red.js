/* "Red de distribución": video 3D interactivo de la sección "Para negocios" (index.html).
   Se ve como el video del inicio (escenas, voz, subtítulos), pero se detiene dos veces para que el visitante elija
   su negocio y su sabor, y lo que sigue se arma con lo que eligió. Si nadie toca, elige solo y continúa.
   En tres momentos se mezclan tomas reales con el 3D: van en un marco dorado dentro de la misma escena, con las latas, la caja o el camión delante (TOMAS).
   Uso: FypCine.montarRed(contenedor, { base, v, negocios, nombre, contenido })  ->  la misma interfaz que montar() de cine.js */
import * as THREE from 'three';
import { lienzo, degradado, caja, letra, cabe, TIENDA, curvaTrazo, tienda2D, bloque, lamina, texto3D, cargar } from './cine.js';
import { ORO, CLARO, CREMA, NEGRO, SABORES, ADORNOS, cubo, mover, armar, linea, rot, fuentes, crearEscenario, crearViaje, crearReproductor } from './comun.js';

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
/* Tomas reales, por su nombre en REAL_MEDIA (contenido.js): cuándo entra, cuándo sale y qué parte importa a lo ancho (0 a 1) */
const TOMAS = { paises: [5.3, 10, .56], mision: [20.8, 25.3, .46], clientes: [25.2, 29.1, .46] };
const PRONTO = 6, FORMA = 1.5; // segundos de anticipación con que se bajan; ancho entre alto del marco
export async function montarRed(raiz, op = {}) {
  const base = op.base || 'assets/', NEG = op.negocios; // [{ nombre, titulo, corta, frase, adorno }]
  const [latas, cajas] = await Promise.all([Promise.all(SABORES.map((s) => cargar(`${base}img/lata-${s.id}.webp`))), Promise.all(SABORES.map((s) => cargar(`${base}img/caja-${s.id}.png`))),
    fuentes()]);

  const textos = rot(linea('a1', '¿Tienes un negocio?'), linea('a2', 'Súmate a nuestra red', 'cine-oro')) + rot(linea('b1', 'Marcas internacionales'), linea('b2', 'en tendencia', 'cine-oro'))
    + rot(linea('c1', '¿Qué negocio tienes?', 'cine-oro'), linea('c2', 'Tócalo para continuar', 'cine-fina')) + rot(linea('d1', '', 'cine-oro'), linea('d2', '', 'cine-fina'))
    + rot(linea('e1', 'Elige tu sabor', 'cine-oro'), linea('e2', 'Tócalo para continuar', 'cine-fina')) + rot(linea('f1', 'Sale de Huancayo'), linea('f2', 'y llega a todo el Perú', 'cine-oro'))
    + rot(linea('g1', 'Lo que recibes', 'cine-oro')) + rot(linea('h1', 'Déjanos tus datos'), linea('h2', 'y te escribimos', 'cine-oro')) + rot(linea('i1', 'Registra tu negocio', 'cine-oro'), linea('i2', 'Hoy y sin costo', 'cine-fina'));
  const S = { fondo: 0, a: 0, luz: 0, abre: 0, aZ: 0, b: 0, orig: 0, bs: 0, c: 0, cs: 0, d: 0, cor: 0, ds: 0, e: 0, es: 0, f: 0, avance: 0, fs: 0, g: 0, rec: [0, 0, 0], gs: 0, h: 0, llena: 0, toca: 0, chat: 0, hs: 0, i: 0, trazo: 0, letras: 0, destello: 0 };
  const E = crearEscenario(raiz, op, { textos, S }), { escena, $, M, met, plano, brillo, texDe, grupoEn, grupo, V, en, L, alza, poner, a, texto, flash, tl, explotar } = E;
  const tLatas = latas.map((i) => i && texDe(i)), tCajas = cajas.map((i) => i && texDe(i));
  const gNeg = grupo('¿Qué negocio tienes?', NEG.map((n) => n.nombre), (i) => video.responder('negocio', i, true)), gSab = grupo('Elige tu sabor', SABORES.map((s) => s.n), (i) => video.responder('sabor', i, true));
  E.sobre(gNeg, 'n'); E.sobre(gSab, 's');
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

  /* ---- Tomas reales en su marco dorado ---- */
  const hay = op.contenido?.disponibles, tomas = Object.entries(TOMAS).map(([nombre, [ini, fin, foco]]) => {
    const c = op.contenido?.REAL_MEDIA?.[nombre] || {}, fuentes = [c.src, c.fallbackSrc].filter((x) => x && (!hay || hay.includes(x))), g = grupoEn(), mat = plano(null, { color: '#fff' }), img = new THREE.Mesh(lamina(FORMA, 1, .06), mat); img.position.z = .012;
    g.add(new THREE.Mesh(bloque(FORMA + .03, 1.03, .072, .04, .008), M.oro), img); return { nombre, ini, fin, foco, fuentes, g, mat, el: null, lista: false, pedida: false };
  });
  const [tMarcas, tSale, tRecibes] = tomas;
  function cargarToma(o) {
    o.pedida = true; const src = o.fuentes.shift(); if (!src) return; // sin toma, la escena se ve con el 3D de siempre
    const video_ = /\.mp4$/i.test(src), el = document.createElement(video_ ? 'video' : 'img'), lista = () => { const x = o.mat.map; o.mat.map = video_ ? new THREE.VideoTexture(el) : texDe(el); o.mat.map.colorSpace = THREE.SRGBColorSpace; o.mat.needsUpdate = true; if (x) x.dispose(); o.lista = true; };
    if (o.el) o.el.remove(); o.el = el; el.className = 'red-toma'; el.setAttribute('aria-hidden', 'true'); el.addEventListener('error', () => { o.lista = false; cargarToma(o); }, { once: true });
    if (video_) { el.muted = el.loop = el.playsInline = true; el.setAttribute('muted', ''); el.setAttribute('playsinline', ''); el.preload = 'auto'; el.addEventListener('loadeddata', lista, { once: true }); raiz.insertBefore(el, E.canvas); } else el.addEventListener('load', lista, { once: true });
    el.src = src; if (video_) el.load();
  }
  /** Pone la toma en (x, y) con ese ancho. Entra desde un poco más abajo y se acerca despacio; devuelve si se ve */
  function ponerToma(o, t, x, y, ancho) {
    const { el, ini, fin } = o, activo = E.activo(), dentro = t >= ini && t < fin; if (!o.pedida && activo && t >= ini - PRONTO && t < fin) cargarToma(o);
    if (el?.tagName === 'VIDEO') {
      if (dentro && activo && el.paused && !o.pide) { o.pide = true; el.play().then(() => { o.pide = false; }, (e) => { o.pide = false; if (e.name === 'NotAllowedError') { o.lista = false; cargarToma(o); } }); } // iPhone en bajo consumo: queda la foto
      else if (!dentro && (!el.paused || el.currentTime > 0)) { el.pause(); el.currentTime = 0; }
    }
    o.g.visible = dentro && o.lista; if (!o.g.visible) return false;
    const k = alza((t - ini) / .9), s = clamp((t - fin + .45) / .45, 0, 1), a_ = (el.videoWidth || el.naturalWidth || 16) / (el.videoHeight || el.naturalHeight || 9), alto = lerp(.98, .9, clamp((t - ini) / (fin - ini), 0, 1)), w = alto * FORMA / a_;
    o.g.scale.setScalar(ancho / FORMA * lerp(.94, 1, k)); o.g.position.set(x - s * s * V.X * 2.4, y - (1 - k) * .7, -.9); o.g.rotation.set(0, V.mx * .1 + Math.sin(V.vivo * .5) * .02, 0);
    o.mat.map.repeat.set(w, alto); o.mat.map.offset.set(clamp(o.foco - w / 2, 0, 1 - w), (1 - alto) / 2); return true;
  }
  E.alPausar = () => tomas.forEach((o) => { if (o.el?.tagName === 'VIDEO') o.el.pause(); }); E.alDestruir = () => tomas.forEach((o) => { if (!o.el) return; o.fuentes = []; o.el.removeAttribute('src'); o.el.load?.(); o.el.remove(); });

  const { viaje, rotularCamion, avanzarViaje } = crearViaje(E, latas);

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

  /* ---------- Lo que elige el visitante ---------- */
  const eleccion = { negocio: 0, sabor: 0 }, nombrePropio = () => (op.nombre ? op.nombre() : '');
  function vestir() {
    const n = NEG[eleccion.negocio]; $('[data-l="d1"]').textContent = nombrePropio() || n.titulo; $('[data-l="d2"]').textContent = n.corta;
    corona.clear(); corona.add(armar(ADORNOS[n.adorno === 'mas' ? 'cajas' : n.adorno](M))); corona.scale.setScalar(1.35); rotularCamion(eleccion.sabor); if (tCajas[eleccion.sabor]) cajaM.map = tCajas[eleccion.sabor];
  }

  /* ---------- Línea de tiempo ---------- */
  // Sobrio: distancias cortas, sin rebotes; entre dos escenas la imagen se oscurece un instante (flash y .cine-destello, en styles.css)
  // 1 · el local cerrado se enciende y abre
  a({ fondo: 1 }, .1, 1.4); a({ a: 1 }, .1, 1.5, 'expo.out'); a({ luz: 1 }, 1.7, .5, 'none'); a({ abre: 1 }, 2.1, 1.4, 'power3.inOut'); texto('a1', .7, 5); texto('a2', 2.4, 5.05); a({ aZ: 1 }, 4.7, .65, 'power2.in'); flash(5.32, 1);
  // 2 · las marcas
  a({ b: 1 }, 5.25, 1.3, 'expo.out'); texto('b1', 5.6, 9.75); texto('b2', 6.9, 9.8); a({ orig: 1 }, 8.1, .6, 'power3.out'); a({ bs: 1 }, 9.6, .5, 'power3.in');
  // 3 · ¿qué negocio tienes?
  a({ c: 1 }, 10, 1.3, 'expo.out'); texto('c1', 10.15, 12.7); texto('c2', 10.7, 12.65); a({ cs: 1 }, 12.65, .75, 'power3.inOut'); flash(13.32, 1);
  // 4 · tu local, abastecido
  a({ d: 1 }, 13.25, 1.1, 'expo.out'); a({ cor: 1 }, 13.75, .75, 'power3.out'); texto('d1', 13.3, 17.3); texto('d2', 14, 17.35); a({ ds: 1 }, 17.2, .5, 'power3.in');
  // 5 · elige tu sabor
  a({ e: 1 }, 17.5, 1.1, 'expo.out'); texto('e1', 17.65, 20.5); texto('e2', 18.2, 20.45); a({ es: 1 }, 20.15, .75, 'power3.inOut'); flash(20.86, 1);
  // 6 · el pedido viaja hasta el local
  a({ f: 1 }, 20.88, 1.1, 'expo.out'); a({ avance: 1 }, 20.8, 4.3, 'power1.inOut'); texto('f1', 20.95, 25); texto('f2', 22.7, 25.05); a({ fs: 1 }, 24.9, .45, 'power3.in');
  // 7 · lo que recibes
  a({ g: 1 }, 25.15, 1, 'expo.out'); texto('g1', 25.3, 28.8); [25.7, 27.2, 28].forEach((t, i) => tl.to(S.rec, { [i]: 1, duration: .6, ease: 'power3.out' }, t)); a({ gs: 1 }, 28.75, .45, 'power3.in');
  // 8 · el registro
  a({ h: 1 }, 29, 1, 'expo.out'); texto('h1', 29.15, 32.5); texto('h2', 30.6, 32.55); a({ llena: 1 }, 29.5, 1.3, 'none'); a({ toca: 1 }, 30.95, .1, 'none'); a({ toca: 0 }, 31.15, .2, 'none'); a({ chat: 1 }, 31.2, .5, 'power3.out'); a({ hs: 1 }, 32.45, .45, 'power3.in');
  // 9 · cierre
  a({ i: 1 }, 32.8, 1.2, 'expo.out'); a({ trazo: 1 }, 32.8, 1, 'power2.inOut'); a({ letras: 1 }, 33, .8, 'expo.out'); texto('i1', 33.2); texto('i2', 34.5); tl.to({}, { duration: .01 }, DURACION_RED);

  /* ---------- Pintar un instante ---------- */
  let { P, U, X } = V; const v = new THREE.Vector3();
  // Zona de cada escena: en horizontal el texto va a la izquierda; en vertical, arriba
  const zona = () => (P ? { x: 0, y: en(.555), w: X * 2 * .9, h: U * 2 * .55 } : { x: X * .47, y: en(.49), w: X * .94, h: U * 2 * .7 });
  const abajo = () => (P ? { x: 0, y: en(.58), w: X * 2 * .94, h: U * 2 * .56 } : { x: 0, y: en(.58), w: X * 2 * .9, h: U * 2 * .5 }); // para las filas de opciones

  function dibujar(t) {
    ({ P, U, X } = V); const { vivo, mx } = V, n = NEG[eleccion.negocio], encima = E.encima();
    const z = zona(), q = abajo();

    // El local: escena 1 (cerrado que abre), escena 4 (el del visitante) y llegada del camión
    const e1 = t < 5.35, e4 = t > 13.2 && t < 17.75; local.visible = e1 || e4;
    if (local.visible) {
      const esc = Math.min(z.w / 4.75, z.h / (e4 ? 4.35 : 3.5)), k = e1 ? S.a : S.d, s = e1 ? S.aZ : 0;
      local.scale.setScalar(esc * (e1 ? lerp(.8, 1, k) + s * .5 : lerp(1.12, 1, k))); const alto = (e4 ? 4.1 : 3.2) * local.scale.x;
      local.position.set(lerp(z.x, 0, s) - (e4 ? S.ds * (X * 2 + 2) : 0), z.y - alto / 2 - s * .6 * esc, 0); local.rotation.set(.05, (e1 ? lerp(-.45, -.2, k) : lerp(.35, .2, k)) * (1 - s) + mx * .16 + Math.sin(vivo * .6) * .03, 0);
      const parpadeo = S.luz < .999 && S.luz > 0 ? (Math.sin(S.luz * 40) > -.2 ? 1 : .25) : 1, l = e1 ? S.luz * parpadeo : 1; matInt.color.setScalar(.04 + l * .96); luzLocal.material.opacity = l * .5; letrero.material.color.setScalar(.18 + l * .82);
      persiana.scale.y = e1 ? lerp(1, .07, S.abre) : .07; rotular(e1 ? 'TU NEGOCIO' : (nombrePropio() || n.titulo).toUpperCase()); corona.visible = e4 && S.cor > .001; corona.position.y = AL + .07 + (1 - S.cor) * .5; corona.rotation.y = Math.sin(vivo * 1.1) * .35;
    }

    // Tomas reales: marcas en la vitrina, el almacén de donde sale el pedido y la entrega en el local
    const aT = Math.min(z.w, U * 2 * L(.48, .36) * FORMA), abre = clamp(U * 2 * .36 * FORMA, 0, z.w);
    ponerToma(tMarcas, t, z.x, en(L(.42, .44)), aT); ponerToma(tSale, t, L(X * .47, 0), en(L(.36, .41)), L(aT * .82, abre)); ponerToma(tRecibes, t, L(-X * .45, 0), en(L(.45, .37)), aT);

    // Latas: marcas y sabores
    const [f1, f2] = filas; f1.g.visible = S.b > .001 && S.bs < .999; f2.g.visible = S.e > .001 && S.es < .999;
    if (f1.g.visible) {
      const con = tMarcas.g.visible, esc = Math.min(z.w / L(5.4, 4.9), z.h / 3.4) * (con ? .74 : 1); f1.g.position.set(z.x, (con ? en(L(.7, .665)) : z.y) - 1.35 * esc, con ? .4 : 0); /* con la toma detrás, las latas van delante, al pie */ f1.g.scale.setScalar(esc); f1.g.rotation.y = mx * .2;
      f1.l.forEach((o, i) => { const k = clamp(S.b * 1.45 - i * .15, 0, 1), d = i - 1.5; o.o.position.set(d * 1.18 + (1 - k) * 1.2 - S.bs * 12, [.1, .42, .42, .1][i] * k - (1 - k) * 1.2 + Math.sin(vivo * 1.4 + i) * .03, [0, .7, .7, 0][i]); o.lata.material.opacity = k; o.o.rotation.set(0, (1 - k) * .6 - d * .1, -d * .035); o.base.visible = false; o.luz.material.opacity = .4 * k; });
    }
    original.visible = S.orig > .01 && S.bs < .999; if (original.visible) { const h = Math.min(.62, z.w / original.userData.w * .72); original.scale.setScalar(h * lerp(.5, 1, S.orig)); original.position.set(z.x - S.bs * 12, tMarcas.g.visible ? en(L(.86, .785)) : z.y - z.h * L(.4, .37), 2); original.material.opacity = clamp(S.orig * 1.5, 0, 1); }
    if (f2.g.visible) {
      const cw = q.w / 4, esc = Math.min(cw / 1.42, q.h / 3.5, 1.35), cW = Math.min(cw, 1.75 * esc); f2.g.position.set(0, q.y - 1.45 * esc, 0); f2.g.scale.setScalar(esc);
      f2.l.forEach((o, i) => { const k = alza(S.e * 1.5 - i * .14), yo = eleccion.sabor === i && t > PREGUNTAS.sabor.t, s = S.es, x = (i - 1.5) * cW / esc; o.enc = lerp(o.enc || 0, encima === 's' + i ? 1 : 0, .18); o.base.visible = true;
        o.lata.material.opacity = k; o.o.position.set(lerp(x, yo ? 0 : x, s), -(1 - k) * 1.5 - (yo ? 0 : s * 7) + (yo ? Math.sin(s * Math.PI) * .7 : 0), yo ? s * 5 : o.enc * .5); o.lata.position.y = 1.38 + Math.sin(vivo * 2 + i * 1.2) * .06 * k + o.enc * .16; o.lata.rotation.set(0, (yo ? 0 : (1 - k) * .6), Math.sin(vivo * 1.5 + i) * .025); o.luz.material.opacity = k * (.34 + o.enc * .35 + Math.max(0, Math.sin(vivo * 2.4 - i * .9)) * .2);
        if (!gSab.hidden) { o.o.updateWorldMatrix(true, false); poner(gSab.children[i], v.set(0, 1.35, 0).applyMatrix4(o.o.matrixWorld), cW * .96, 3.1 * esc); } });
    }

    // Tarjetas de negocio
    const col_ = P ? 3 : 6, fil = NEG.length / col_, tw = q.w / col_, th = q.h / fil, eT = Math.min(tw / (CW + .22), th / (CH + .26), 1.35), dx = P ? tw : Math.min(tw, (CW + .3) * eT), dy = Math.min(th, (CH + .3) * eT);
    tarjetas.forEach((g, i) => {
      const k = alza(S.c * 1.6 - i * .1), s = S.cs, yo = t > PREGUNTAS.negocio.t && eleccion.negocio === i, u = g.userData; g.visible = S.c > .001 && s < .999; if (!g.visible) return; u.enc = lerp(u.enc, encima === 'n' + i ? 1 : 0, .18);
      const x = (i % col_ - (col_ - 1) / 2) * dx, y = q.y + ((fil - 1) / 2 - Math.floor(i / col_)) * dy, pulso = Math.max(0, Math.sin(vivo * 2.2 - i * .8)) * .04;
      if (yo) { g.position.set(lerp(x, 0, s), lerp(y, en(.5), s), s * 4); g.rotation.set(0, 0, 0); g.scale.setScalar(eT * (1 + s * .35)); }
      else { g.position.set(x + s * Math.sign(x || .5) * 7, y - (1 - k) * (U * 2 + 2) * (1 - k) + Math.sin(vivo * 1.2 + i * 1.6) * .03, u.enc * .7 - s * 2); g.rotation.set(Math.sin(vivo * .9 + i) * .04 - u.enc * .1, (1 - k) * .5 - x / X * .16 + Math.sin(vivo * .8 + i * 2) * .06, 0); g.scale.setScalar(eT * (1 + pulso + u.enc * .07)); }
      u.ico.rotation.y = Math.sin(vivo * 1.1 + i) * .4 + u.enc * .5; u.ico.position.z = .42 + u.enc * .2; if (!gNeg.hidden) poner(gNeg.children[i], v.set(g.position.x, y, 0), CW * eT, CH * eT);
    });

    // Viaje
    viaje.visible = S.f > .001 && S.fs < .999;
    if (viaje.visible) {
      const esc = L(1.35, Math.min(1.15, X * 2 / 4.9)), km = S.avance * 26, lento = 1 - smoothstep(S.avance, .8, 1); viaje.scale.setScalar(esc); viaje.position.set(0, en(tSale.g.visible ? L(.84, .8) : L(.8, .72)), 0); viaje.rotation.set(.13, L(-.24, -.3) + mx * .12, 0);
      avanzarViaje(vivo, km, S.f, S.fs, L(2, 0), lento);
    }

    // Lo que recibes
    premio.visible = S.g > .001 && S.gs < .999; const bx = L(-X * .45, 0), by = P ? en(.42) : en(.5);
    if (premio.visible) { const esc = Math.min(L(X * .95, X * 1.75) / 4.2, 1.25); const con = tRecibes.g.visible, e = esc * (con ? L(.62, .5) : 1); premio.scale.setScalar(e * lerp(.9, 1, S.g)); premio.position.set(bx + (con ? aT * .26 : 0) - S.gs * 12, con ? en(L(.72, .545)) - (1 - S.g) * .6 : by, con ? .5 : 0); premio.rotation.set(0, (1 - S.g) * -.4 + .12 + mx * .25, -.03); /* con la toma, la caja va delante, en su esquina */ luzCaja.material.color.set(SABORES[eleccion.sabor].c); luzCaja.material.opacity = .55; }
    recibes.forEach((m, i) => { const k = S.rec[i]; m.visible = k > .001 && S.gs < .999; if (!m.visible) return; const con = tRecibes.g.visible, h = Math.min(L(.78, con ? .58 : .62), L(X * .92, X * 1.62) / recibes[0].userData.w), y = L(en(.4 + i * .155), en(con ? .64 + i * .08 : .61 + i * .105)); m.scale.setScalar(h * lerp(.94, 1, k)); m.position.set(L(X * .46, 0) + [-.12, .12, -.05][i] + S.gs * 10, y + Math.sin(vivo * 1.5 + i * 1.4) * .04 - (1 - k) * .5, 1.2); m.rotation.y = L(-.14, 0); m.material.opacity = clamp(k * 1.5, 0, 1); });

    // Teléfono
    tel.visible = S.h > .001 && S.hs < .999;
    if (tel.visible) { tel.scale.setScalar(Math.min(z.h / 4.8, 1.3) * L(1.08, 1.2)); tel.position.set(z.x, lerp(z.y - 3, z.y, S.h) + Math.sin(vivo * 1.3) * .05 + S.hs * 11, 0); tel.rotation.set(lerp(-.2, -.03, S.h), lerp(-.5, L(-.24, .1), S.h) + mx * .25 + Math.sin(vivo * .7) * .04, 0); dibujarTel(S.llena, S.toca, S.chat); }

    // Cierre
    logo.visible = S.i > .001;
    if (logo.visible) { const eI = L(.52, .62), eP = L(1.25, .95), k = Math.min(1, X * 2 * .86 / (anchoP * eP)); logo.scale.setScalar(k * lerp(1.12, 1, S.i)); logo.position.set(0, en(L(.36, .4)), 0); logo.rotation.set(0, (1 - S.i) * -.4 + mx * .3 + Math.sin(vivo * .7) * .06, 0);
      icono.scale.setScalar(eI); palabra.scale.setScalar(eP); if (P) { icono.position.set(0, .95, 0); palabra.position.set(-anchoP * eP / 2, -1.2 - (1 - S.letras) * 1.6, 0); } else { const tot = 4.5 * eI + .5 + anchoP * eP; icono.position.set(-tot / 2 + 2.25 * eI, 0, 0); palabra.position.set(-tot / 2 + 4.5 * eI + .5, -(1 - S.letras) * 1.6, 0); }
      trazos.forEach((m, i) => m.geometry.setDrawRange(0, Math.floor(m.userData.n * clamp(S.trazo * 1.5 - i * .1, 0, 1) / 48) * 48)); }
  }

  const centro = (o) => o.getWorldPosition(new THREE.Vector3());
  const video = await crearReproductor(raiz, op, E, {
    duracion: DURACION_RED, voz: 'red-voz', frases: FRASES, guion: GUION.map(([t, f]) => [t, f === null ? () => PROPIA + eleccion.negocio : f]), eleccion, vestir, dibujar,
    subtitulo: (t) => { const s = SUBTITULOS.find(([x, y]) => t >= x && t < y); return s && (s[2] || NEG[eleccion.negocio].frase); },
    preguntas: {
      negocio: { ...PREGUNTAS.negocio, g: gNeg, auto: (r) => (r >> 1) % NEG.length, brota: (i) => ({ x: centro(tarjetas[i]).x, y: centro(tarjetas[i]).y, colores: [ORO, CLARO, TONOS[i]] }) },
      sabor: { ...PREGUNTAS.sabor, g: gSab, auto: (r) => (r >> 1) % 4, brota: (i) => { const { x, y } = centro(filas[1].l[i].o); return { x, y: y + 1, colores: SABORES[i].p }; } }
    }
  });
  return video;
}
