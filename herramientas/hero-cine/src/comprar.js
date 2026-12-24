/* "Cómo comprar": video 3D interactivo dentro del teléfono (index.html, sección #como-comprar).
   Un cliente conversa con FYP CORP y el visitante arma un pedido de verdad: sabor, cantidad, destino y forma de pago.
   Al final, app.js pone lo elegido en el mensaje de WhatsApp. Solo se muestra en vertical.
   Uso: FypCine.montarCompra(contenedor, { base, v })  ->  la misma interfaz que montar() de cine.js */
import * as THREE from 'three';
import { degradado, caja, letra, cabe, tienda2D, bloque, lamina, cargar } from './cine.js';
import { ORO, CLARO, CREMA, SABORES, ADORNOS, cubo, tubo, armar, linea, rot, fuentes, crearEscenario, crearViaje, crearReproductor } from './comun.js';

const { lerp, clamp, smoothstep } = THREE.MathUtils;
export const DURACION_COMPRA = 50;
export const PASOS_COMPRA = [6.05, 17.75, 37.55]; // segundo en que empieza cada paso de la lista

/* Dónde está cada frase dentro de comprar-voz.mp3: [inicio, duración] (lo imprime audio-comprar.py) */
const FRASES = [[0.1, 2.37], [2.77, 2.88], [5.95, 0.85], [7.1, 1.49], [8.89, 0.59], [9.79, 4.03], [14.12, 1.65], [16.06, 3.18], [19.55, 1.13], [20.97, 2.18], [23.45, 0.9], [24.65, 2.61],
  [27.56, 0.64], [28.5, 1.46], [30.25, 0.76], [31.31, 3.35], [34.96, 1.28], [36.54, 2.36], [39.2, 1.22], [40.72, 2.35], [43.37, 0.64], [44.32, 2.36], [46.98, 1.12], [48.4, 2.79]];
/* Subtítulo de cada frase: [parte de la frase en que aparece (0 a 1), texto] */
const TEXTOS = [
  [[0, 'Hola, quiero hacer un pedido'], [.68, '¿Cómo hago?']], [[0, '¡Es muy fácil! Son solo 3 pasos']], [[0, '¿Cuál es el primero?']], [[0, 'Elige tu sabor favorito']], [[0, '¡Este!']],
  [[0, '¿Cuántas quieres?'], [.3, 'Por unidad, por caja o en pack distribuidor']], [[0, 'Listo, ya está en mi carrito']], [[0, 'Ahora escríbenos por WhatsApp'], [.52, 'y dinos a dónde lo enviamos']],
  [[0, '¿Y si estoy cerca?']], [[0, 'La entrega es local, hasta tu puerta']], [[0, '¿Y a provincias?']], [[0, 'Te lo enviamos por agencia'], [.55, 'con tu clave de recojo']],
  [[0, '¿Cómo pago?']], [[0, 'Elige cómo quieres pagar']], [[0, '¡Perfecto!']], [[0, 'Pagas, nos envías la captura'], [.56, 'y confirmamos tu pedido']],
  [[0, '¿Puedo pagar al recibir?']], [[0, 'Claro, pagas cuando lo recibes en tu puerta']], [[0, '¿Me dan comprobante?']], [[0, 'Sí, boleta o factura electrónica']], [[0, '¡Genial!']],
  [[0, 'Preparamos tu pedido y sale en camino']], [[0, '¡Ya llegó mi pedido!']], [[0, 'Ahora te toca a ti'], [.4, 'Haz tu pedido por WhatsApp']]
];
/* Las cuatro preguntas: desde `abre` se puede tocar; en `t` el reloj espera la respuesta */
const P = { sabor: { abre: 7.2, t: 9 }, cantidad: { abre: 11.3, t: 14.4 }, destino: { abre: 20.4, t: 21.5 }, pago: { abre: 27.2, t: 28.6 } };
export const CANTIDADES = [{ n: 'Por unidad', d: 'Las latas que quieras', chat: 'unas latas' }, { n: 'Por caja', d: '24 latas', chat: '1 caja' }, { n: 'Pack distribuidor', d: '4 cajas para tu negocio', chat: '1 pack distribuidor' }];
export const DESTINOS = [{ n: 'El Tambo', d: 'Hasta tu puerta', chat: 'Estoy en El Tambo', r: 'Entrega local, hasta tu puerta' }, { n: 'Huancayo', d: 'Hasta tu puerta', chat: 'Estoy en Huancayo', r: 'Entrega local, hasta tu puerta' }, { n: 'Provincia', d: 'Por agencia', chat: 'Estoy en provincia', r: 'Va por Shalom o Marvisur, con tu clave de recojo' }];
export const PAGOS = [{ n: 'Yape', d: 'Al instante' }, { n: 'Plin', d: 'Al instante' }, { n: 'Transferencia', d: 'BCP o Interbank' }, { n: 'Contra entrega', d: 'Solo en El Tambo' }];
const CONTRA = 3, TAMBO = 0, PROVINCIA = 2;

export async function montarCompra(raiz, op = {}) {
  const base = op.base || 'assets/', im = (n) => cargar(`${base}img/${n}`);
  const [latas, cajas, logos] = await Promise.all([Promise.all(SABORES.map((s) => im(`lata-${s.id}.webp`))), Promise.all(SABORES.map((s) => im(`caja-${s.id}.png`))), Promise.all([im('logo-yape.webp'), im('logo-plin.webp')]), fuentes()]);
  const textos = rot(linea('a1', 'Tu pedido'), linea('a2', 'en 3 pasos', 'cine-oro')) + rot(linea('b0', 'Paso 1', 'cine-fina'), linea('b1', 'Elige tu sabor', 'cine-oro')) + rot(linea('c0', 'Paso 1', 'cine-fina'), linea('c1', '¿Cuántas quieres?', 'cine-oro'))
    + rot(linea('d1', 'En tu carrito', 'cine-oro')) + rot(linea('e0', 'Paso 2', 'cine-fina'), linea('e1', '¿Cómo pagas?', 'cine-oro')) + rot(linea('f1', '', 'cine-oro')) + rot(linea('g1', 'Boleta o factura', 'cine-oro'), linea('g2', 'Llega con tu pedido', 'cine-fina'))
    + rot(linea('h0', 'Paso 3', 'cine-fina'), linea('h1', 'Lo preparamos', 'cine-oro')) + rot(linea('i1', 'Sale en camino'), linea('i2', '', 'cine-oro')) + rot(linea('j1', '', 'cine-oro')) + rot(linea('k1', 'Haz tu pedido', 'cine-oro'), linea('k2', 'Te respondemos por WhatsApp', 'cine-fina'));
  const S = { fondo: 0, destello: 0, a: 0, as: 0, nums: 0, b: 0, bs: 0, c: 0, cs: 0, d: 0, cae: 0, ds: 0, chat: 0, m: [0, 0, 0, 0], op: 0, mapa: 0, chs: 0, e: 0, es: 0, pil: [0, 0, 0], fs: 0, g: 0, papel: 0, gs: 0, h: 0, mete: 0, tapa: 0, hs: 0, i: 0, km: 0, is: 0, j: 0, llega: 0, abre: 0, js: 0, k: 0 };
  const E = crearEscenario(raiz, op, { textos, clase: 'red-compra', S }), { escena, $, M, met, plano, brillo, texDe, grupoEn, grupo, V, en, alza, poner, a, texto, flash, tl, explotar } = E;
  const tLatas = latas.map((i) => i && texDe(i)), tCajas = cajas.map((i) => i && texDe(i)), eleccion = { sabor: 0, cantidad: 1, destino: 0, pago: 0 };
  const gSab = grupo('Elige tu sabor', SABORES.map((s) => s.n), (i) => video.responder('sabor', i, true)), gCan = grupo('¿Cuántas quieres?', CANTIDADES.map((c) => `${c.n}: ${c.d}`), (i) => video.responder('cantidad', i, true));
  const gDes = grupo('¿A dónde lo enviamos?', DESTINOS.map((d) => `${d.n}: ${d.d}`), (i) => video.responder('destino', i, true)), gPag = grupo('¿Cómo pagas?', PAGOS.map((p) => `${p.n}: ${p.d}`), (i) => video.responder('pago', i, true));
  E.sobre(gSab, 's'); E.sobre(gCan, 'c'); E.sobre(gDes, 'd'); E.sobre(gPag, 'p');

  /* ---- Láminas dibujadas en 2D que se pueden volver a dibujar ---- */
  const hoja = (w, h, W, dibujo, r = .15) => { // w y h en unidades; W, ancho en píxeles
    const c = document.createElement('canvas'); c.width = W; c.height = Math.round(W * h / w); const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.Mesh(lamina(w, h, r), plano(t)); m.pinta = (...z) => { x.clearRect(0, 0, c.width, c.height); dibujo(x, c.width, c.height, ...z); t.needsUpdate = true; }; m.tex = t; return m;
  };
  const tarjeta = (w, h, W, dibujo) => { const g = grupoEn(), f = hoja(w, h, W, dibujo, .17); f.position.z = .09; const marco = new THREE.Mesh(bloque(w + .07, h + .07, .19, .06, .02), M.oro); g.add(marco, f); g.pinta = f.pinta; g.frente = f; g.enc = 0; return g; };
  const crema = (x, w, h, tono, a0, a1, b0, b1) => { x.fillStyle = CREMA; x.fillRect(0, 0, w, h); const cx = (a0 + a1) / 2, cy = (b0 + b1) / 2, r = x.createRadialGradient(cx, cy, 8, cx, cy, (a1 - a0) * .75); r.addColorStop(0, '#fff'); r.addColorStop(.4, tono); r.addColorStop(1, tono); x.fillStyle = r; caja(x, a0, b0, a1 - a0, b1 - b0, 38); x.fill(); };
  const parrafo = (x, txt, ancho) => { const l = ['']; txt.split(' ').forEach((p) => { const u = l[l.length - 1], n = u ? u + ' ' + p : p; if (x.measureText(n).width > ancho && u) l.push(p); else l[l.length - 1] = n; }); return l; };
  const visto = (x, a0, b0, r, fondo_, trazo) => { x.fillStyle = fondo_; x.beginPath(); x.arc(a0, b0, r, 0, 7); x.fill(); x.strokeStyle = trazo; x.lineWidth = r * .28; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(a0 - r * .42, b0 + r * .04); x.lineTo(a0 - r * .1, b0 + r * .36); x.lineTo(a0 + r * .46, b0 - r * .32); x.stroke(); };

  /* ---- Escena 1: la lata gira y salen los números 1, 2 y 3 ---- */
  const intro = grupoEn(), lata = (i, h) => { const w = latas[i] ? h * latas[i].width / latas[i].height : h * .38, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), plano(tLatas[i], { alphaTest: .02, side: THREE.DoubleSide })); m.renderOrder = 3; return m; };
  const trio = [0, 1, 2, 3].map((i) => { const g = new THREE.Group(), l = brillo(SABORES[i].c); l.scale.set(2.6, 3.6, 1); l.position.z = -.3; l.material.opacity = .42; g.add(l, lata(i, 2.5)); intro.add(g); return g; });
  const numeros = ['Elige', 'Escríbenos', 'Recibe'].map((t, i) => { const m = hoja(1.32, 1.5, 420, (x, w, h) => { x.fillStyle = CREMA; x.fillRect(0, 0, w, h); x.fillStyle = degradado(x, w, h); x.beginPath(); x.arc(w / 2, h * .38, 112, 0, 7); x.fill(); letra(x, 800, 140, '#1A1A1A', 'center'); x.fillText(i + 1, w / 2, h * .39); letra(x, 800, 66, '#1A1A1A', 'center'); x.fillText(t, w / 2, h * .82, w - 34); }); m.pinta(); escena.add(m); m.visible = false; return m; });

  /* ---- Escena 2: los cuatro sabores ---- */
  const sabores = SABORES.map((s, i) => { const g = grupoEn(), l = brillo(s.c), b = new THREE.Mesh(new THREE.CylinderGeometry(.62, .66, .12, 48), M.oro), m = lata(i, 2), n = hoja(1.9, .36, 620, (x, w, h) => { letra(x, 700, 66, CREMA, 'center'); x.fillText(s.n, w / 2, h / 2, w - 10); }, .05); n.pinta(); n.position.set(0, -.3, .4); l.scale.set(2.6, 3.2, 1); l.position.set(0, 1, -.3); g.add(l, b, m, n); return { g, l, m, b, n, enc: 0 }; });

  /* ---- Escena 3: unidad, caja o pack ---- */
  const CW = 4, CH = 1.5, cantidades = CANTIDADES.map((q, i) => tarjeta(CW, CH, 880, (x, w, h) => {
    const s = SABORES[eleccion.sabor], c = cajas[eleccion.sabor], l = latas[eleccion.sabor]; crema(x, w, h, s.c, 22, 380, 22, h - 22);
    if (i === 0 && l) [-1, 0, 1].forEach((k) => { x.save(); x.translate(201 + k * 82, h / 2 + Math.abs(k) * 8); x.rotate(k * .1); cabe(x, l, -60, -128, 120, 256); x.restore(); });
    if (i === 1 && c) cabe(x, c, 34, 30, 334, h - 60);
    if (i === 2 && c) [[96, 176], [212, 176], [96, 92], [212, 92]].forEach(([p, r]) => cabe(x, c, p - 60, r - 20, 206, 150));
    letra(x, 800, i === 2 ? 54 : 64, '#1A1A1A'); const lin = parrafo(x, q.n, 440); lin.forEach((t, k) => x.fillText(t, 414, h * .42 + (k - (lin.length - 1) / 2) * 58)); letra(x, 600, 37, '#5a4a22'); x.fillText(q.d, 414, h * (lin.length > 1 ? .78 : .68), 446);
  }));

  /* ---- Lo que se pide: latas, caja o cuatro cajas (carrito, empaque y resumen) ---- */
  const producto = () => {
    const g = new THREE.Group(), l = [-1, 0, 1].map((k) => { const m = lata(0, 1.35); m.position.set(k * .5, .7, k === 0 ? .1 : 0); m.rotation.z = -k * .07; g.add(m); return m; });
    const c = [[0, 0, 0], [-.42, 0, .06], [.42, 0, .12], [-.42, .5, .18], [.42, .5, .24]].map(([x, y, z], i) => { const w = i ? 1.05 : 1.9, m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * .404), plano(tCajas[0], { alphaTest: .02 })); m.position.set(x, w * .202 + y, z); m.renderOrder = 3; g.add(m); return m; });
    g.viste = () => { const { sabor: s, cantidad: q } = eleccion; l.forEach((m) => { m.visible = q === 0; m.material.map = tLatas[s]; }); c.forEach((m, i) => { m.visible = q === 1 ? i === 0 : q === 2 && i > 0; m.material.map = tCajas[s]; }); }; return g;
  };

  /* ---- Escena 4: carrito ---- */
  const carro = grupoEn(), pCarro = producto(), carrito = armar([...ADORNOS.carrito({ ...M, crema: M.goma }).filter((_, i, l) => i !== l.length - 6 && i !== l.length - 5), // sin los paquetes del adorno: aquí va el pedido
    ...[-.13, .13].flatMap((z) => [[M.oro, tubo([[-.21, .28, z], [-.16, .17, z], [.3, .17, z]], .018)], ...[-.14, .24].map((x) => [M.oro, tubo([[x, .18, z], [x, .09, z]], .014)])])]), luzCarro = brillo(); carrito.scale.setScalar(4.1); luzCarro.scale.set(6, 5, 1); luzCarro.position.set(0, 1.5, -1); luzCarro.material.opacity = .4; pCarro.scale.setScalar(1.12); carro.add(luzCarro, pCarro, carrito);
  const listo = hoja(2.9, .66, 760, (x, w, h) => { caja(x, 3, 3, w - 6, h - 6, h / 2 - 3); x.fillStyle = degradado(x, w, h); x.fill(); visto(x, 88, h / 2, 40, '#1A1A1A', CLARO); letra(x, 800, 58, '#1A1A1A'); x.fillText(CANTIDADES[eleccion.cantidad].n, 156, h / 2 + 3, w - 190); }, .33); escena.add(listo); listo.visible = false;

  /* ---- Escena 5: conversación de WhatsApp ---- */
  const chat = grupoEn(), cabeza = hoja(4.8, 1.5, 1000, (x, w, h) => { x.fillStyle = '#0F5C50'; x.fillRect(0, 0, w, h); x.fillStyle = '#0A0A0A'; caja(x, 70, 150, 118, 118, 28); x.fill(); x.strokeStyle = ORO; x.lineWidth = 4; x.stroke(); tienda2D(x, 129, 209, .2, CLARO); letra(x, 800, 56, '#fff'); x.fillText('FYP CORP', 216, 188); letra(x, 500, 38, '#BFE3DA'); x.fillText('en línea', 216, 242); }, .001);
  cabeza.pinta(); cabeza.position.z = .5; const muro = new THREE.Mesh(new THREE.PlaneGeometry(6, 12), new THREE.MeshBasicMaterial({ color: '#17140d', toneMapped: false, transparent: true })); muro.position.z = -.6; chat.add(muro, cabeza);
  const globo = (mio) => { const m = hoja(3.7, 1.7, 860, (x, w, h, txt) => { // el globo se dibuja desde arriba y `alto` dice cuánto ocupa
    letra(x, 600, 50, '#1A1A1A'); const l = parrafo(x, txt, w - 90), an = Math.max(...l.map((t) => x.measureText(t).width)) + 76, al = l.length * 62 + 44, x0 = mio ? w - an - 4 : 4; m.alto = al / w * 3.7; caja(x, x0, 4, an, al, 34); x.fillStyle = mio ? '#DCF5C8' : CREMA; x.fill(); x.fillStyle = '#1A1A1A'; l.forEach((t, i) => x.fillText(t, x0 + 38, 58 + i * 62)); }, .001); chat.add(m); return m; };
  const globos = [globo(true), globo(false), globo(true), globo(false)], escribe = new THREE.Group(); [0, 1, 2].forEach((i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(.085, 16, 12), M.oro); p.position.x = i * .28; escribe.add(p); }); chat.add(escribe);
  // Mapa que llega por el chat: una bolita recorre la ruta desde la tienda hasta la casa o la agencia
  const MW = 4.1, MH = 2.5, RUTA = [[.14, .7], [.3, .3], [.52, .82], [.66, .24], [.86, .42]], curva = new THREE.CatmullRomCurve3(RUTA.map(([x, y]) => new THREE.Vector3((x - .5) * MW, (.5 - y) * MH, .16)));
  const mapa = tarjeta(MW, MH, 900, (x, w, h) => {
    x.fillStyle = '#F3EAD2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 20; [[0, .2, 1, .12], [0, .62, 1, .5], [0, .95, 1, .86], [.22, 0, .16, 1], [.46, 0, .42, 1], [.74, 0, .78, 1]].forEach(([a0, b0, a1, b1]) => { x.beginPath(); x.moveTo(a0 * w, b0 * h); x.lineTo(a1 * w, b1 * h); x.stroke(); });
    x.strokeStyle = '#B48A28'; x.lineWidth = 13; x.lineCap = 'round'; x.setLineDash([2, 26]); x.beginPath(); curva.getPoints(80).forEach((q, i) => x[i ? 'lineTo' : 'moveTo']((q.x / MW + .5) * w, (.5 - q.y / MH) * h)); x.stroke(); x.setLineDash([]);
    const [ox, oy] = [.14 * w, .7 * h], [dx, dy] = [.86 * w, .42 * h]; x.fillStyle = '#0A0A0A'; caja(x, ox - 62, oy - 58, 124, 116, 28); x.fill(); tienda2D(x, ox, oy, .22, CLARO);
    x.fillStyle = '#1A1A1A'; x.beginPath(); x.arc(dx, dy - 72, 58, 0, 7); x.fill(); x.beginPath(); x.moveTo(dx - 48, dy - 42); x.lineTo(dx + 48, dy - 42); x.lineTo(dx, dy + 14); x.fill(); x.fillStyle = CLARO; x.beginPath(); x.arc(dx, dy - 72, 24, 0, 7); x.fill();
    const t = eleccion.destino === PROVINCIA ? 'Tu agencia' : 'Tu casa'; letra(x, 800, 44, '#1A1A1A', 'center'); x.fillText('FYP CORP', ox + 26, oy + 98); x.fillText(t, dx - 14, dy + 62);
  }); const bola = new THREE.Mesh(new THREE.SphereGeometry(.13, 24, 16), M.oro); mapa.add(bola);
  const destinos = DESTINOS.map((d, i) => { const g = tarjeta(3.7, .8, 860, (x, w, h) => { x.fillStyle = degradado(x, w, h); x.fillRect(0, 0, w, h); x.fillStyle = '#1A1A1A'; x.beginPath(); x.arc(92, h * .43, 38, 0, 7); x.fill(); x.beginPath(); x.moveTo(60, h * .56); x.lineTo(124, h * .56); x.lineTo(92, h * .84); x.fill(); x.fillStyle = CLARO; x.beginPath(); x.arc(92, h * .43, 15, 0, 7); x.fill(); letra(x, 800, 60, '#1A1A1A'); x.fillText(d.n, 166, h / 2 + 3); letra(x, 700, 38, '#3b2d08', 'right'); x.fillText(d.d, w - 40, h / 2 + 4); }); g.pinta(); return g; });

  /* ---- Escena 6: forma de pago ---- */
  const PW = 1.94, PH = 2.05, banco = (x, cx, cy) => { x.fillStyle = '#1A1A1A'; x.beginPath(); x.moveTo(cx - 100, cy - 30); x.lineTo(cx, cy - 92); x.lineTo(cx + 100, cy - 30); x.fill(); [-72, -24, 24, 72].forEach((d) => x.fillRect(cx + d - 11, cy - 16, 22, 78)); x.fillRect(cx - 100, cy + 72, 200, 20); }, billete = (x, cx, cy) => { x.fillStyle = '#1A1A1A'; caja(x, cx - 118, cy - 66, 236, 132, 20); x.fill(); x.strokeStyle = CLARO; x.lineWidth = 7; caja(x, cx - 100, cy - 48, 200, 96, 10); x.stroke(); x.beginPath(); x.arc(cx, cy, 28, 0, 7); x.stroke(); };
  const TONO = ['#D9B8E6', '#A9E3EC', '#F0D58A', '#BFE0A8'], pagos = PAGOS.map((p, i) => { const g = tarjeta(PW, PH, 560, (x, w, h, apagada) => {
    crema(x, w, h, apagada ? '#cfc8b6' : TONO[i], 24, w - 24, 24, h * .66); const l = logos[i]; if (apagada) { letra(x, 800, 54, '#4a4231', 'center'); x.fillText('Solo en', w / 2, h * .3); x.fillText('El Tambo', w / 2, h * .41); } else if (l) { x.save(); caja(x, w / 2 - 98, h * .35 - 98, 196, 196, 44); x.clip(); x.drawImage(l, w / 2 - 98, h * .35 - 98, 196, 196); x.restore(); } else (i === 2 ? banco : billete)(x, w / 2, h * .35);
    letra(x, 800, 62, '#1A1A1A', 'center'); x.fillText(p.n, w / 2, h * .765, w - 40); letra(x, 600, 38, '#5a4a22', 'center'); x.fillText(apagada ? 'No disponible' : p.d, w / 2, h * .89, w - 40); if (apagada) { x.fillStyle = 'rgba(10,10,10,.42)'; x.fillRect(0, 0, w, h); }
  }); return g; });
  const pasos = [0, 1, 2].map((i) => { const m = hoja(4, .74, 960, (x, w, h, t) => { caja(x, 3, 3, w - 6, h - 6, h / 2 - 3); x.fillStyle = degradado(x, w, h); x.fill(); if (i === 2) visto(x, 92, h / 2, 48, '#1A1A1A', CLARO); else { x.fillStyle = '#1A1A1A'; x.beginPath(); x.arc(92, h / 2, 48, 0, 7); x.fill(); letra(x, 800, 58, CLARO, 'center'); x.fillText(i + 1, 92, h / 2 + 3); } letra(x, 800, 58, '#1A1A1A'); x.fillText(t, 170, h / 2 + 3, w - 215); }, .37); escena.add(m); m.visible = false; return m; });

  /* ---- Escena 7: comprobante que se imprime (y resumen del cierre) ---- */
  const filas = () => [['Sabor', SABORES[eleccion.sabor].n], ['Cantidad', CANTIDADES[eleccion.cantidad].n], ['Destino', DESTINOS[eleccion.destino].n], ['Pago', PAGOS[eleccion.pago].n]];
  const cuadro = (titulo) => (x, w, h) => {
    x.fillStyle = CREMA; x.fillRect(0, 0, w, h); tienda2D(x, 130, 128, .27, '#9C7A23'); letra(x, 800, 66, '#1A1A1A'); x.fillText('FYP CORP', 214, 106); letra(x, 600, 40, '#6d5a26'); x.fillText(titulo, 214, 166, w - 260);
    filas().forEach(([k, v], i) => { const y = 292 + i * 128; x.strokeStyle = 'rgba(156,122,35,.45)'; x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(56, y - 62); x.lineTo(w - 56, y - 62); x.stroke(); x.setLineDash([]); letra(x, 600, 42, '#6d5a26'); x.fillText(k, 60, y); letra(x, 800, 50, '#1A1A1A', 'right'); x.fillText(v, w - 60, y, w - 330); });
  };
  const papel = grupoEn(), recibo = hoja(3.3, 3.3, 800, cuadro('Boleta o factura electrónica'), .02), ranura = armar([[M.oro, cubo(4, .5, .7, 0, 0, .1, .16)], [M.oscuro, cubo(3.5, .08, .5, 0, .24, .12, .03)]]), base0 = recibo.geometry.attributes.position.array.slice(); papel.add(recibo, ranura);
  const resumen = tarjeta(3.7, 3.4, 850, cuadro('Así queda tu pedido')), lataFin = lata(0, 2.1), luzFin = brillo(); escena.add(lataFin, luzFin); lataFin.renderOrder = 6; lataFin.material.depthTest = false;

  /* ---- Escenas 8 y 9: caja de envío, camión y llegada ---- */
  const carton = met('#C2925A', .05, .75), paquete = grupoEn(), pCaja = producto(), PA = 2.5, PB = 1.5, PF = 1.7;
  paquete.add(armar([[carton, cubo(PA, PB, .06, 0, PB / 2, PF / 2, .02)], [carton, cubo(PA, PB, .06, 0, PB / 2, -PF / 2, .02)], [carton, cubo(.06, PB, PF, -PA / 2, PB / 2, 0, .02)], [carton, cubo(.06, PB, PF, PA / 2, PB / 2, 0, .02)], [carton, cubo(PA, .06, PF, 0, .03, 0, .02)]]), pCaja);
  const alas = [1, -1].map((s) => { const g = new THREE.Group(); g.position.set(0, PB, s * PF / 2); g.add(new THREE.Mesh(cubo(PA, .05, PF / 2, 0, 0, -s * PF / 4, .02), carton)); paquete.add(g); return g; });
  const cinta = new THREE.Mesh(cubo(PA + .03, .03, .26, 0, PB + .04, 0, .01), M.oro); paquete.add(cinta); const sello = hoja(1.5, 1, 480, (x, w, h) => { x.fillStyle = '#0d0a05'; x.fillRect(0, 0, w, h); tienda2D(x, w / 2, 118, .36, CLARO); letra(x, 800, 66, CLARO, 'center'); x.fillText('FYP CORP', w / 2, 262); }, .08); sello.pinta(); sello.position.set(0, PB / 2, PF / 2 + .045); paquete.add(sello);
  const { viaje, rotularCamion, avanzarViaje } = crearViaje(E, latas);
  const casa = grupoEn(); casa.add(armar([[M.oscuro, cubo(4.1, 3.6, .4, 0, 1.8, -.3, .05)], [M.oro, cubo(4.4, .14, .8, 0, 3.66, -.2, .04)], [M.oro, cubo(1.62, 2.52, .12, -.85, 1.26, -.06, .04)], [M.oro, cubo(1.5, 1.34, .1, 1, 1.75, -.07, .04)], [M.oro, cubo(4.8, .12, 2.2, 0, -.06, .5, .03)]]));
  const ventana = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 1.18), new THREE.MeshBasicMaterial({ color: '#FFDf9a', toneMapped: false })); ventana.position.set(1, 1.75, 0); casa.add(ventana, new THREE.Mesh(cubo(.05, 1.18, .04, 1, 1.75, .02, .01), M.oro), new THREE.Mesh(cubo(1.34, .05, .04, 1, 1.75, .02, .01), M.oro));
  const dentro = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 2.34), ventana.material); dentro.position.set(-.85, 1.2, .01); const puerta = armar([[M.crema, cubo(1.42, 2.34, .08, .71, 1.17, .04, .03)], [M.oro, cubo(.09, .34, .12, 1.24, 1.17, .1, .03)]]); puerta.position.set(-1.56, .03, .02); casa.add(dentro, puerta);
  const placa = hoja(2.7, .6, 760, (x, w, h, t) => { x.fillStyle = '#0d0a05'; x.fillRect(0, 0, w, h); letra(x, 800, 84, degradado(x, w, h), 'center'); x.fillText(t, w / 2, h / 2 + 4, w - 50); }, .08); placa.position.set(0, 3.1, .02); casa.add(placa); const luzCasa = brillo(); luzCasa.scale.set(7, 6, 1); luzCasa.position.set(0, 1.8, -.9); luzCasa.material.opacity = .45; casa.add(luzCasa);

  /* ---------- Lo elegido cambia tarjetas, mensajes, camión y resumen ---------- */
  function vestir(cual) {
    const { sabor: s, cantidad: q, destino: d } = eleccion; if (d !== TAMBO && eleccion.pago === CONTRA) eleccion.pago = 0; const g = eleccion.pago, contra = g === CONTRA, prov = d === PROVINCIA;
    if (cual !== 'destino' && cual !== 'pago') cantidades.forEach((c) => c.pinta()); pagos.forEach((c, i) => c.pinta(i === CONTRA && d !== TAMBO)); gPag.children[CONTRA].disabled = d !== TAMBO;
    pCarro.viste(); pCaja.viste(); listo.pinta(); rotularCamion(s); recibo.pinta(); resumen.pinta(); lataFin.material.map = tLatas[s]; luzFin.material.color.set(SABORES[s].c);
    globos[0].pinta(`Hola FYP CORP, quiero ${CANTIDADES[q].chat} de ${SABORES[s].n}`); globos[1].pinta('¡Hola! ¿A dónde lo enviamos?'); globos[2].pinta(DESTINOS[d].chat); globos[3].pinta(DESTINOS[d].r);
    (contra ? ['Recibes tu pedido', 'Pagas en tu puerta', 'Efectivo, Yape o Plin'] : ['Pagas', 'Envías la captura', 'Confirmamos tu pedido']).forEach((t, i) => pasos[i].pinta(t)); mapa.pinta(); placa.pinta(prov ? 'TU AGENCIA' : 'TU CASA');
    $('[data-l="f1"]').textContent = contra ? 'Pagas al recibir' : 'Pago seguro'; $('[data-l="i2"]').textContent = prov ? 'hacia tu agencia' : 'hasta tu puerta'; $('[data-l="j1"]').textContent = prov ? 'Listo para recoger' : '¡Pedido entregado!';
  }

  /* ---------- Línea de tiempo ---------- */
  const lista = (arr, i, t, d = .6, e = 'back.out(1.5)') => tl.to(arr, { [i]: 1, duration: d, ease: e }, t);
  // 1 · tu pedido en 3 pasos
  a({ fondo: 1 }, .1, 1.2); a({ a: 1 }, .1, 1.5, 'expo.out'); texto('a1', .4, 5.75); texto('a2', 1, 5.8); a({ nums: 1 }, 3.1, 1.5, 'none'); a({ as: 1 }, 5.6, .55, 'power3.in'); flash(6.1, .7);
  // 2 · sabor
  a({ b: 1 }, 6.05, 1.2, 'expo.out'); texto('b0', 6.2, 9.4); texto('b1', 6.35, 9.45); a({ bs: 1 }, 9.1, .8, 'power3.inOut'); flash(9.95, .6);
  // 3 · cantidad
  a({ c: 1 }, 9.9, 1.2, 'expo.out'); texto('c0', 10.05, 14.7); texto('c1', 10.2, 14.75); a({ cs: 1 }, 14.5, .8, 'power3.inOut');
  // 4 · carrito
  a({ d: 1 }, 15, .9, 'expo.out'); a({ cae: 1 }, 15.5, .75, 'bounce.out'); texto('d1', 15.3, 17.4); a({ ds: 1 }, 17.2, .55, 'power3.in'); flash(17.78, .5);
  // 5 · WhatsApp
  a({ chat: 1 }, 17.75, .7, 'expo.out'); lista(S.m, 0, 18.3, .45); lista(S.m, 1, 19.9, .45); a({ op: 1 }, 20.15, .8, 'expo.out'); a({ op: 2 }, 21.55, .35, 'power3.in'); lista(S.m, 2, 21.8, .45); lista(S.m, 3, 23.15, .45); a({ mapa: 1 }, 23.5, .7, 'back.out(1.3)'); a({ chs: 1 }, 25.6, .45, 'power3.in'); flash(26, .5);
  // 6 · pago
  a({ e: 1 }, 25.95, 1.1, 'expo.out'); texto('e0', 26.05, 28.85); texto('e1', 26.2, 28.9); a({ es: 1 }, 28.65, .8, 'power3.inOut'); texto('f1', 29.3, 33.1); [29.8, 30.9, 32].forEach((t, i) => lista(S.pil, i, t)); a({ fs: 1 }, 33.05, .45, 'power3.in');
  // 7 · comprobante
  a({ g: 1 }, 33.4, .9, 'expo.out'); texto('g1', 33.6, 37.2); texto('g2', 35.1, 37.15); a({ papel: 1 }, 34.1, 1.7, 'steps(14)'); a({ gs: 1 }, 37.05, .45, 'power3.in'); flash(37.52, .5);
  // 8 · empaque y camino
  a({ h: 1 }, 37.5, .8, 'expo.out'); texto('h0', 37.6, 39.7); texto('h1', 37.75, 39.75); a({ mete: 1 }, 37.95, .7, 'power2.in'); a({ tapa: 1 }, 38.7, .55, 'power2.inOut'); a({ hs: 1 }, 39.6, .45, 'power3.in');
  a({ i: 1 }, 39.95, 1, 'expo.out'); a({ km: 1 }, 39.95, 2.5, 'none'); texto('i1', 40, 42); texto('i2', 40.6, 42.05); a({ is: 1 }, 41.95, .45, 'power3.in'); flash(42.35, .7);
  // 9 · llegada
  a({ j: 1 }, 42.3, .9, 'expo.out'); a({ llega: 1 }, 42.55, .7, 'bounce.out'); a({ abre: 1 }, 43, .9, 'power2.inOut'); texto('j1', 42.6, 45); a({ js: 1 }, 44.85, .5, 'power3.in');
  // 10 · tu turno
  a({ k: 1 }, 45.2, 1.1, 'expo.out'); texto('k1', 45.4); texto('k2', 46.9); tl.to({}, { duration: .01 }, DURACION_COMPRA);

  /* ---------- Pintar un instante ---------- */
  const v = new THREE.Vector3(), centro = (o) => o.getWorldPosition(new THREE.Vector3()); let brindado = false;
  function dibujar(t) {
    const { X, vivo, mx } = V, enc = E.encima(), k0 = X / 2.3; // k0: 1 en el ancho de diseño
    intro.visible = S.a > .001 && S.as < .999;
    if (intro.visible) { intro.position.set(0, en(.45), 0); intro.scale.setScalar(k0 * lerp(.6, 1, S.a) * (1 + S.as * 1.2)); trio.forEach((g, i) => { const an = vivo * .55 + (1 - S.a) * 5 + i * Math.PI / 2, c = Math.cos(an); g.position.set(Math.sin(an) * 1.25, Math.sin(vivo * 1.3 + i) * .06, c * 1.3); g.children[1].material.color.setScalar(.55 + .45 * smoothstep(c, -1, .6)); g.children[1].renderOrder = 3 + Math.round(c * 2); g.rotation.z = Math.sin(vivo + i) * .04; }); }
    numeros.forEach((m, i) => { const k = alza(S.nums * 2.2 - i * .6); m.visible = k > .001 && S.as < .999; if (!m.visible) return; m.scale.setScalar(k0 * lerp(.3, 1, k)); m.position.set((i - 1) * 1.42 * k0, en(.76) - (1 - k) * 2 + Math.sin(vivo * 1.6 + i) * .03 - S.as * 5, 0); m.rotation.y = (1 - k) * 2.4 + Math.sin(vivo + i) * .08; m.material.opacity = clamp(k * 2, 0, 1); });

    sabores.forEach((o, i) => { const k = alza(S.b * 1.5 - i * .14), s = S.bs, yo = t > P.sabor.t && eleccion.sabor === i, x = (i % 2 ? .53 : -.53) * X, y = en(i < 2 ? .5 : .82); o.g.visible = S.b > .001 && s < .999; if (!o.g.visible) return; o.enc = lerp(o.enc, enc === 's' + i ? 1 : 0, .18);
      o.g.scale.setScalar(k0 * (yo ? 1 + s * .35 : 1)); o.g.position.set(yo ? lerp(x, 0, s) : x * (1 + s * 2), yo ? lerp(y, en(.62), s) : y - (1 - k) * 7 - s * 2, yo ? s * 2.5 : o.enc * .4); o.m.position.y = 1.1 + Math.sin(vivo * 2 + i * 1.2) * .05 + o.enc * .12; o.m.rotation.set(0, yo ? s * Math.PI * 2 : (1 - k) * 2, Math.sin(vivo * 1.5 + i) * .025); o.l.material.opacity = k * (.32 + o.enc * .35 + Math.max(0, Math.sin(vivo * 2.4 - i * .9)) * .2); o.n.material.opacity = clamp(k * 2 - 1, 0, 1) * (1 - s);
      if (!gSab.hidden) poner(gSab.children[i], v.set(x, y + .75 * k0, 0), 2 * k0, 2.75 * k0); });

    const hacia = (g, i, l, x, y, s, e, elegido, giro, w, h, grupo_, base_ = 1) => { // tarjeta que entra, late y, si es la elegida, viene al frente
      const k = alza(e * 1.5 - i * .14); g.visible = e > .001 && s < .999; if (!g.visible) return; g.enc = lerp(g.enc, enc === l + i ? 1 : 0, .18); const pulso = Math.max(0, Math.sin(vivo * 2.2 - i * .9)) * .025;
      if (elegido) { g.position.set(lerp(x, 0, s), lerp(y, en(.5), s), s * 2 + Math.sin(s * Math.PI)); g.rotation.set(0, giro * s * Math.PI * 2, 0); g.scale.setScalar(k0 * base_ * (1 + s * .2)); } else { g.position.set(x + (1 - k) * (i % 2 ? 6 : -6) + s * (i % 2 ? 7 : -7), y + Math.sin(vivo * 1.2 + i * 1.6) * .025, g.enc * .5 - s); g.rotation.set(0, (1 - k) * 1.6 + Math.sin(vivo * .8 + i * 2) * .05 + mx * .1, 0); g.scale.setScalar(k0 * base_ * (1 + pulso + g.enc * .04)); }
      if (!grupo_.hidden) poner(grupo_.children[i], v.set(x, y, 0), w * k0, h * k0);
    };
    cantidades.forEach((g, i) => hacia(g, i, 'c', 0, en(.36 + i * .205), S.cs, S.c, t > P.cantidad.t && eleccion.cantidad === i, 1, CW, CH, gCan));

    carro.visible = S.d > .001 && S.ds < .999;
    if (carro.visible) { carro.position.set((1 - S.d) * -7 + S.ds * 8, en(.76), 0); carro.scale.setScalar(k0); carro.rotation.y = .28 + Math.sin(vivo * .9) * .05 + mx * .2; const q = eleccion.cantidad; pCarro.visible = S.cae > .001; pCarro.position.set(.2, 1.35 + (1 - S.cae) * 4.5, 0); pCarro.scale.setScalar(q === 1 ? 1.15 : 1.25); }
    listo.visible = S.cae > .5 && S.ds < .999; if (listo.visible) { const k = alza((S.cae - .5) * 2); listo.scale.setScalar(k0 * lerp(.5, 1, k)); listo.position.set(S.ds * 8, en(.31), 1); listo.material.opacity = k; }

    chat.visible = S.chat > .001 && S.chs < .999;
    let bajoChat = 0; // hasta dónde llegan los mensajes: el mapa va debajo
    if (chat.visible) {
      const e = 1 - S.chat, f = S.chs * 9; chat.position.set(0, -f, 0); cabeza.scale.setScalar(k0); cabeza.position.set(0, V.U - .75 * k0 + e * 2, .5); muro.material.opacity = S.chat * .85; let y = V.U - 1.75 * k0;
      globos.forEach((m, i) => { const k = S.m[i], alto = (m.alto + .2) * k0; m.visible = k > .001; m.scale.setScalar(k0 * lerp(.7, 1, k)); m.position.set((i % 2 ? -1 : 1) * (X - 1.98 * k0) + (i % 2 ? -1 : 1) * (1 - k) * 1.2, y - .85 * k0, .2 + i * .01); m.material.opacity = clamp(k * 1.6, 0, 1); y -= alto; }); bajoChat = y;
      const espera = (t > 19 && t < 19.9) || (t > 22.6 && t < 23.15); escribe.visible = espera; if (espera) { const y0 = V.U - 1.75 * k0 - globos.slice(0, t < 20 ? 1 : 3).reduce((s, m) => s + (m.alto + .2) * k0, 0); escribe.position.set(-X + .5 * k0, y0 - .3, .3); escribe.children.forEach((p, i) => { p.position.y = Math.max(0, Math.sin(vivo * 9 - i * .9)) * .14; }); }
    }
    mapa.visible = S.mapa > .001 && S.chs < .999; if (mapa.visible) { const k = S.mapa, piso = en(.875), libre = bajoChat - .1 - piso, e = Math.min(k0, libre / MH); mapa.scale.setScalar(e * lerp(.6, 1, k)); mapa.position.set(0, Math.max(en(.7), piso + MH * e / 2) - (1 - k) * 4 - S.chs * 9, .4); mapa.rotation.set(0, (1 - k) * .9 + mx * .15, 0); bola.position.copy(curva.getPoint(smoothstep(t, 23.9, 25.5))); }
    const opE = clamp(S.op, 0, 1), opS = clamp(S.op - 1, 0, 1); destinos.forEach((g, i) => { hacia(g, i, 'd', 0, en(.53 + i * .125), opS, opE, false, 0, 3.7, .8, gDes); });

    pagos.forEach((g, i) => { const elegido = t > P.pago.t && eleccion.pago === i, x = (i % 2 ? .5 : -.5) * 2.16 * k0, y = en(i < 2 ? .41 : .71); hacia(g, i, 'p', x, y, S.es, S.e, elegido, 1, PW, PH, gPag); if (elegido && S.fs < .999) { g.visible = true; g.position.set(lerp(x, 0, S.es) + S.fs * 8, lerp(y, en(.39), S.es), Math.sin(S.es * Math.PI) * 3); g.rotation.y = S.es * Math.PI * 2 + (S.es > .99 ? Math.sin(vivo * 1.2) * .12 : 0); g.scale.setScalar(k0 * lerp(1, 1.12, S.es)); } });
    pasos.forEach((m, i) => { const k = S.pil[i]; m.visible = k > .001 && S.fs < .999; if (!m.visible) return; m.scale.setScalar(k0 * lerp(.4, 1, k)); m.position.set(-S.fs * 8, en(.605 + i * .1) - (1 - k) * 1.4, 1); m.material.opacity = clamp(k * 1.5, 0, 1); });

    papel.visible = S.g > .001 && S.gs < .999;
    if (papel.visible) { const k = Math.max(S.papel, .001), p = recibo.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, base0[i * 3], (base0[i * 3 + 1] + 1.65) * k, 0); p.needsUpdate = true; recibo.tex.repeat.y = k; recibo.tex.offset.y = 1 - k; recibo.position.set(0, .22, .12); recibo.visible = S.papel > .01; papel.position.set(S.gs * -8, en(.8) - (1 - S.g) * 5 + (S.papel > 0 && S.papel < 1 ? Math.sin(vivo * 60) * .012 : 0), 0); papel.scale.setScalar(k0 * 1.12); papel.rotation.set(-.04, Math.sin(vivo * .8) * .06 + mx * .15, 0); }

    // El paquete: se arma en la escena 8 y se entrega en la 9
    const emp = S.h > .001 && S.hs < .999, lle = S.j > .001 && S.js < .999; paquete.visible = emp || (lle && S.llega > .001);
    if (paquete.visible) {
      const tapa = emp ? S.tapa : 1; alas.forEach((g, i) => { g.rotation.x = (i ? 1 : -1) * -(1 - tapa) * 2.1; }); cinta.visible = tapa > .98; pCaja.visible = emp && tapa < .9; pCaja.position.set(0, .15 + (1 - S.mete) * 3.4, 0); pCaja.scale.setScalar(eleccion.cantidad === 1 ? .95 : .85);
      if (emp) { paquete.scale.setScalar(k0 * 1.25); paquete.position.set(S.hs * 8, en(.78) - (1 - S.h) * 5, 0); paquete.rotation.set(.32, -.35 + Math.sin(vivo * .9) * .06 + mx * .2 + tapa * .2, 0); } else { paquete.scale.setScalar(k0 * .62); paquete.position.set((.95 + S.js * -9) * k0, en(.8) + (1 - S.llega) * 4, 1.6); paquete.rotation.set(.12, -.3, 0); }
    }
    viaje.visible = S.i > .001 && S.is < .999; if (viaje.visible) { viaje.scale.setScalar(k0 * .94); viaje.position.set(0, en(.72), 0); viaje.rotation.set(.13, -.3 + mx * .12, 0); avanzarViaje(vivo, S.km * 17, S.i, S.is, 0, 1); }
    casa.visible = lle; if (lle) { puerta.rotation.y = -S.abre * 1.25; casa.scale.setScalar(k0 * .98 * lerp(1.4, 1, S.j)); casa.position.set(-S.js * 9, en(.8), 0); casa.rotation.set(.05, .22 + (1 - S.j) * .5 + Math.sin(vivo * .7) * .03 + mx * .15, 0); }
    if (t > 42.95 && t < 44 && !brindado) { brindado = true; explotar(.6, en(.68), 2.2, SABORES[eleccion.sabor].p, 26, 1.1); } else if (t < 42 || t > 45) brindado = false;

    resumen.visible = lataFin.visible = luzFin.visible = S.k > .001;
    if (resumen.visible) { const k = S.k; resumen.scale.setScalar(k0 * .98); resumen.position.set(0, en(.5) - (1 - k) * 8, 0); resumen.rotation.set(0, (1 - k) * -1.4 + Math.sin(vivo * .8) * .05 + mx * .2, 0); lataFin.scale.setScalar(k0 * .62); lataFin.position.set(1.42 * k0, en(.5) + 1.4 * k0 - (1 - k) * 8 + Math.sin(vivo * 1.7) * .05, 1); lataFin.rotation.z = -.14 + Math.sin(vivo * 1.3) * .04; luzFin.position.set(0, en(.485), -1); luzFin.scale.set(7, 7, 1); luzFin.material.opacity = k * .5; }
  }

  const guion = [[.5, 0], [3, 1], [6.3, 2], [7.25, 3], [9.1, 4], [10.2, 5], [15.6, 6], [18.1, 7], [21.75, () => (eleccion.destino === PROVINCIA ? 10 : 8)], [23.1, () => (eleccion.destino === PROVINCIA ? 11 : 9)], [26.1, 12], [26.95, 13],
    [28.85, () => (eleccion.pago === CONTRA ? 16 : 14)], [30.2, () => (eleccion.pago === CONTRA ? 17 : 15)], [33.75, 18], [35.1, 19], [37.65, 20], [38.55, 21], [42.6, 22], [45.4, 23]].sort((p, q) => p[0] - q[0]);
  const subtitulo = (t) => { const i = guion.findLastIndex(([s]) => t >= s); if (i < 0) return ''; const f = guion[i][1], n = typeof f === 'function' ? f() : f, d = FRASES[n][1], u = t - guion[i][0]; return u > d + .25 ? '' : TEXTOS[n].findLast(([p]) => u >= p * d)[1]; };
  const brota = (g, colores) => (i) => { const { x, y } = centro(g[i]); return { x, y, colores: colores || [ORO, CLARO, CREMA] }; };
  const video = await crearReproductor(raiz, op, E, {
    duracion: DURACION_COMPRA, voz: 'comprar-voz', frases: FRASES, guion, eleccion, vestir, dibujar, subtitulo,
    preguntas: {
      sabor: { ...P.sabor, g: gSab, auto: (r) => (r >> 2) % 4, brota: (i) => { const { x, y } = centro(sabores[i].g); return { x, y: y + 1, colores: SABORES[i].p }; } },
      cantidad: { ...P.cantidad, g: gCan, auto: (r) => ((r >> 2) + 1) % 3, brota: brota(cantidades) },
      destino: { ...P.destino, g: gDes, auto: (r) => (r >> 2) % 3, brota: brota(destinos) },
      pago: { ...P.pago, g: gPag, auto: (r) => (r >> 2) % 3, brota: brota(pagos) }
    }
  });
  return video;
}
