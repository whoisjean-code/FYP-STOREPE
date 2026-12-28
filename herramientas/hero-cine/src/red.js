/* "Red de distribución": video interactivo de la sección "Para negocios" (index.html).
   Mismo diseño que el video del inicio: panel de vidrio con el texto, la imagen en su propia ventana y el subtítulo debajo.
   Se detiene dos veces para que el visitante elija su negocio y su sabor, y lo que sigue se arma con lo que eligió. Si nadie toca, elige solo y continúa.
   Textos, segundos y tomas: red-guion.js. Aquí está el 3D, que se dibuja solo dentro de la ventana de la imagen.
   Uso: FypCine.montarRed(contenedor, { base, v, negocios, nombre, contenido })  ->  la misma interfaz que montar() de cine.js */
import * as THREE from 'three';
import { lienzo, degradado, caja, letra, cabe, TIENDA, curvaTrazo, tienda2D, bloque, lamina, texto3D, cargar } from './cine.js';
import { ORO, CLARO, CREMA, NEGRO, SABORES, ADORNOS, cubo, mover, armar, fuentes, crearEscenario, crearViaje, crearReproductor } from './comun.js';
import { marco } from './marco.js';
import { montarInterfaz } from './interfaz.js';
import { montarMedios } from './medios.js';
import { DURACION_RED, FRASES, PROPIA, GUION, SUBTITULOS, PREGUNTAS, CORTES_RED, TOMAS, TEXTOS, PASO_DE, guionPanel } from './red-guion.js';

const { lerp, clamp, smoothstep } = THREE.MathUtils;
export { DURACION_RED };
const [, C1, C2, C3, C4, C5, C6, C7, C8] = CORTES_RED;
const tramo = (t, ini, d) => clamp((t - ini) / d, 0, 1), sale = (k) => 1 - (1 - k) ** 4, suave = (k) => k * k * (3 - 2 * k);

export async function montarRed(raiz, op = {}) {
  const base = op.base || 'assets/', NEG = op.negocios; // [{ nombre, titulo, corta, frase, adorno }]
  const [latas] = await Promise.all([Promise.all(SABORES.map((s) => cargar(`${base}img/lata-${s.id}.webp`))), fuentes()]);

  const S = { fondo: 0, a: 0, luz: 0, abre: 0, avance: 0, llena: 0, toca: 0, chat: 0, i: 0, trazo: 0, letras: 0, destello: 0 };
  const E = crearEscenario(raiz, op, { textos: '', S }), { escena, canvas, capa, M, met, plano, brillo, texDe, grupoEn, grupo, V, poner, a, tl, camara } = E;
  const tLatas = latas.map((i) => i && texDe(i));

  /* ---- Panel de vidrio, tomas reales y marco, los mismos del video del inicio ---- */
  const interfaz = montarInterfaz(base, guionPanel(NEG, SABORES)), medios = montarMedios(op.contenido, TOMAS); capa.prepend(interfaz.raiz);
  const sombra = document.createElement('div'); sombra.className = 'cine-marco'; sombra.setAttribute('aria-hidden', 'true'); sombra.style.opacity = 1;
  medios.fondo.classList.add('cine-media-frente'); canvas.after(medios.fondo, sombra); E.capas = [medios.fondo, sombra]; E.alPausar = medios.pausar; raiz.style.background = NEGRO; // la portada ya no hace falta
  const subs = capa.querySelector('.cine-sub'); subs.classList.add('bajo-toma');
  SABORES.forEach((s, i) => { interfaz.elemento([4, 's' + i]).querySelector('.cv-perla').style.backgroundColor = s.c; });
  let F = marco(1, 1); // dónde va cada cosa, en píxeles
  E.cuadro = (W, H) => {
    F = marco(W, H, parseFloat(getComputedStyle(interfaz.raiz).paddingTop) || 0, 1.25); const { P, toma: T } = F; capa.classList.toggle('is-vertical', P); medios.fondo.classList.toggle('is-vertical-medios', P); sombra.classList.toggle('is-vertical', P);
    Object.assign(canvas.style, { inset: `${T.y}px auto auto ${T.x}px`, borderRadius: `${F.radio}px` }); canvas.style.setProperty('width', `${T.w}px`, 'important'); canvas.style.setProperty('height', `${T.h}px`, 'important');
    sombra.style.setProperty('--toma', `${T.x}px`); Object.assign(sombra.style, P ? { left: `${T.x}px`, top: `${T.y}px`, width: `${T.w}px`, height: `${T.h}px`, borderRadius: `${F.radio}px` } : { left: '', top: '', width: '', height: '', borderRadius: '' });
    subs.style.setProperty('--sub', `${F.sub || 0}px`); medios.medir(W, H, F); interfaz.medir(W, H, F); return { ...T, P, U: 3.75 };
  };

  /* ---- Lo que se toca: las celdas del panel y, en los sabores, también las latas ---- */
  const gNeg = grupo('¿Qué negocio tienes?', NEG.map((n) => n.nombre), (i) => video.responder('negocio', i, true)), gSab = grupo('Elige tu sabor', SABORES.map((s) => s.n), (i) => video.responder('sabor', i, true));
  const latasTocar = SABORES.map((_, i) => { const x = document.createElement('span'); x.className = 'red-opcion'; x.setAttribute('aria-hidden', 'true'); x.addEventListener('click', () => video.responder('sabor', i, true)); gSab.append(x); return x; }); // el botón de verdad es la celda
  const mira = { negocio: -1, sabor: -1 }; // la opción que el visitante tiene debajo del dedo, el mouse o el foco
  const alMirar = (cual, b, i) => { ['pointerenter', 'focus'].forEach((e) => b.addEventListener(e, () => { mira[cual] = i; })); ['pointerleave', 'blur'].forEach((e) => b.addEventListener(e, () => { mira[cual] = -1; })); };
  [...gNeg.children].forEach((b, i) => alMirar('negocio', b, i)); [...gSab.children].forEach((b, i) => alMirar('sabor', b, i % SABORES.length));
  const sobreCelda = (b, l) => { const c = interfaz.centro(l); b.style.transform = `translate(${(c.x - c.w / 2).toFixed(1)}px,${(c.y - c.h / 2).toFixed(1)}px)`; b.style.width = `${c.w.toFixed(1)}px`; b.style.height = `${c.h.toFixed(1)}px`; };
  /** Mientras se espera, las opciones se muestran una por una: se ilumina su celda y cambia la imagen */
  const turno = (cual, n, ini, t, vivo) => (t > PREGUNTAS[cual].t ? eleccion[cual] : mira[cual] >= 0 ? mira[cual] : t < ini ? -1 : Math.floor(vivo / 1.3) % n);
  const iluminar = (escena_, letra_, n, cual) => { for (let i = 0; i < n; i++) { const el = interfaz.elemento([escena_, letra_ + i]); el.classList.toggle('es-turno', i === cual); } };

  /* ---- El local (escenas 1, 3 y 4): persiana, vitrina con latas, toldo y letrero ---- */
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
  // El adorno del techo: uno por negocio, se ve el que se está mostrando
  const corona = new THREE.Group(), adornos = NEG.map((n) => { const g = armar(ADORNOS[n.adorno === 'mas' ? 'cajas' : n.adorno](M)); g.visible = false; corona.add(g); return g; }); corona.position.set(0, AL + .07, 0); local.add(corona);
  const luzLocal = brillo(); luzLocal.scale.set(8, 6, 1); luzLocal.position.set(0, 1.2, -.7); local.add(luzLocal);

  /* ---- Los cuatro sabores (escena 5) ---- */
  const fila = grupoEn(), botes = SABORES.map((s, i) => {
    const o = new THREE.Group(), im = latas[i], h = 2.6, w = im ? h * im.width / im.height : 1, lata = new THREE.Mesh(new THREE.PlaneGeometry(w, h), plano(tLatas[i], { alphaTest: .02 })), luz = brillo(s.c), pie = new THREE.Mesh(new THREE.CylinderGeometry(.62, .66, .12, 48), M.oro);
    lata.position.y = h / 2 + .08; lata.renderOrder = 3; luz.scale.set(3.2, 4.2, 1); luz.position.set(0, 1.3, -.3); o.add(luz, pie, lata); fila.add(o); return { o, lata, luz, pie, enc: 0 };
  });
  const { viaje, rotularCamion, avanzarViaje } = crearViaje(E, latas);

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
  let puesto = '';
  function vestir() {
    const n = NEG[eleccion.negocio], nombre = nombrePropio() || n.titulo, clave = [eleccion.negocio, eleccion.sabor, nombre].join('|'); if (clave === puesto) return; puesto = clave;
    interfaz.ponerTextos({ ...TEXTOS, negocio: [nombre, n.corta, TEXTOS.negocio[2]], negocios: NEG.map((x) => x.nombre), sabores: SABORES.map((x) => x.n) }, 'es', []);
    for (const c in PASO_DE) { const [paso, esc, l] = PASO_DE[c]; interfaz.cambiarPaso(paso, [esc, l + eleccion[c]]); }
    if (raiz.clientWidth) interfaz.medir(raiz.clientWidth, raiz.clientHeight, F); rotularCamion(eleccion.sabor);
  }

  /* ---------- Línea de tiempo: movimientos cortos y sobrios, sin rebotes ---------- */
  a({ fondo: 1 }, .1, 1.4); a({ a: 1 }, .1, 2.2, 'power3.out'); a({ luz: 1 }, 1.5, .7, 'sine.inOut'); a({ abre: 1 }, 2.1, 1.5, 'power2.inOut'); // el local se enciende y abre
  a({ avance: 1 }, C5, 4.5, 'sine.inOut'); // el pedido viaja
  a({ llena: 1 }, 29.4, 1.1, 'none'); a({ toca: 1 }, 30.55, .1, 'none'); a({ toca: 0 }, 30.75, .2, 'none'); a({ chat: 1 }, 30.8, .55, 'power3.out'); // el registro
  a({ i: 1 }, C8, 1.3, 'expo.out'); a({ trazo: 1 }, C8, 1, 'power2.inOut'); a({ letras: 1 }, C8 + .2, .9, 'expo.out'); tl.to({}, { duration: .01 }, DURACION_RED);

  /* ---------- Pintar un instante ---------- */
  const v = new THREE.Vector3(), estado = { paises: 0, clientes: 0 };
  const enPantalla = (x, y, z) => { v.set(x, y, z).project(camara); return { x: V.x0 + (v.x * .5 + .5) * V.W, y: V.y0 + (.5 - v.y * .5) * V.H }; };
  // Entre dos escenas 3D la imagen se oscurece un instante; debajo de una toma real no se dibuja
  const CAMBIOS = [C4, C5, C8], FILMES = [[C1, C2, 'paises'], [C6, C7, 'clientes']];
  const luz3D = (t) => Math.min(...CAMBIOS.map((c) => suave(clamp(Math.abs(t - c) / .3, 0, 1))), ...FILMES.map(([ini, fin, f]) => (estado[f] ? 1 - suave(tramo(t, ini - .1, .35)) * (1 - suave(tramo(t, fin - .25, .3))) : 1)));
  let antes = -1, cambio = 0;

  function dibujar(t) {
    const { vivo, mx, U, X } = V, cy = F.P ? 0 : U * .1, ancho = X * 2, alto = U * (F.P ? 2 : 1.76);
    const veo = (ini, fin) => t >= ini && t < fin, sinToma = (veo(C1, C2) && !estado.paises) || (veo(C6, C7) && !estado.clientes); // si una toma no carga, se ve el local

    // El local: cerrado que abre (1), el que cambia con cada opción (3) y el del visitante (4)
    const eligiendo = veo(C2 - .3, C3), suyo = veo(C3, C4); local.visible = t < C1 + .3 || eligiendo || suyo || sinToma;
    if (local.visible) {
      const n = eligiendo ? turno('negocio', NEG.length, 10.6, t, vivo) : suyo ? eleccion.negocio : -1; if (n !== antes) { antes = n; cambio = vivo; }
      const con = n >= 0 ? 1 : 0, nuevo = suave(clamp((vivo - cambio) / .45, 0, 1)), adentro = suyo ? suave(tramo(t, C3 + 1.3, 2.6)) : 0; // la cámara se acerca a la vitrina
      const esc = Math.min(ancho * .9 / 4.75, alto * .9 / (con || eligiendo ? 4.6 : 3.7)) * (t < C1 + .3 ? lerp(.92, 1.04, S.a) : 1 + adentro * .22); local.scale.setScalar(esc);
      local.position.set(adentro * esc * .35, cy - esc * lerp(con || eligiendo ? 2.2 : 1.6, 1.75, adentro), 0); local.rotation.set(.05, lerp(-.34, -.18, t < C1 + .3 ? S.a : 1) + mx * .12 + Math.sin(vivo * .5) * .02, 0);
      const l = t < C1 + .3 ? S.luz : 1; matInt.color.setScalar(.04 + l * .96); luzLocal.material.opacity = l * .5; persiana.scale.y = t < C1 + .3 ? lerp(1, .07, S.abre) : .07;
      rotular(n < 0 ? 'TU NEGOCIO' : (suyo && nombrePropio() || NEG[n].titulo).toUpperCase()); letrero.material.color.setScalar((.18 + l * .82) * (n < 0 ? 1 : lerp(.35, 1, nuevo)));
      adornos.forEach((g, i) => { g.visible = i === n; }); corona.scale.setScalar(1.35 * lerp(.9, 1, nuevo)); corona.rotation.y = Math.sin(vivo * .8) * .3;
    }

    // Los sabores: el elegido queda al centro y los demás salen por abajo
    fila.visible = veo(C4, C5);
    if (fila.visible) {
      const k = sale(tramo(t, C4, .9)), s = suave(tramo(t, PREGUNTAS.sabor.t, .5)), cw = Math.min(ancho * .94 / 4, alto * .4), esc = Math.min(cw / 1.42, alto * .84 / 2.8), n = turno('sabor', SABORES.length, 18.6, t, vivo);
      fila.scale.setScalar(esc); fila.position.set(0, cy - 1.38 * esc - (1 - k) * .8, 0);
      botes.forEach((b, i) => {
        const yo = eleccion.sabor === i && s > 0, x = (i - 1.5) * cw / esc; b.enc = lerp(b.enc, n === i ? 1 : 0, .12);
        b.o.position.set(yo ? lerp(x, 0, s) : x, yo || !s ? 0 : -s * 4, b.enc * .35 + (yo ? s * .8 : 0)); b.lata.position.y = 1.38 + b.enc * .07; b.lata.rotation.y = Math.sin(vivo * .9 + i) * .08; b.luz.material.opacity = .28 + b.enc * .45;
        if (!gSab.hidden) { b.o.updateWorldMatrix(true, false); poner(latasTocar[i], v.set(0, 1.35, 0).applyMatrix4(b.o.matrixWorld), cw * .96, 3 * esc); }
      });
    }

    // El camión con el sabor elegido
    viaje.visible = veo(C5, C6 + .3);
    if (viaje.visible) { const esc = Math.min(ancho * .6 / 4, alto * .34); viaje.scale.setScalar(esc); viaje.position.set(0, cy - alto * .27, 0); viaje.rotation.set(.13, -.24 + mx * .1, 0); avanzarViaje(vivo, S.avance * 24, sale(tramo(t, C5, 1.5)), 0, .1, 1 - smoothstep(S.avance, .8, 1)); }

    // El teléfono: la cámara baja del formulario a la respuesta del asesor
    tel.visible = veo(C7 - .3, C8);
    if (tel.visible) {
      const esc = Math.min(ancho * .6 / 2.3, alto * 1.75 / 4.7), cabeEn = alto / esc, tope = Math.max(0, (4.7 * 1.04 - cabeEn) / 2), baja = suave(tramo(t, 30.35, .9)), entra = sale(tramo(t, C7 - .2, 1));
      tel.scale.setScalar(esc); tel.position.set(0, cy + esc * (lerp(-clamp(.5, 0, tope), tope, baja) - (1 - entra) * .5), 0); tel.rotation.set(0, lerp(-.3, -.1, entra) + mx * .12, 0); dibujarTel(S.llena, S.toca, S.chat);
    }

    // Cierre
    logo.visible = t >= C8;
    if (logo.visible) {
      const eI = .52, eP = 1.25, tot = 4.5 * eI + .5 + anchoP * eP; logo.scale.setScalar(ancho * .84 / tot * lerp(1.12, 1, S.i)); logo.position.set(0, cy, 0); logo.rotation.set(0, (1 - S.i) * -.3 + mx * .2 + Math.sin(vivo * .6) * .04, 0);
      icono.scale.setScalar(eI); palabra.scale.setScalar(eP); icono.position.set(-tot / 2 + 2.25 * eI, 0, 0); palabra.position.set(-tot / 2 + 4.5 * eI + .5, -(1 - S.letras) * .4, 0); palabra.visible = S.letras > .02;
      trazos.forEach((m, i) => m.geometry.setDrawRange(0, Math.floor(m.userData.n * clamp(S.trazo * 1.5 - i * .1, 0, 1) / 48) * 48));
    }

    // Panel, tomas reales y botones, con el mismo segundo
    if (local.visible) local.updateWorldMatrix(true, false);
    const enLetrero = v.set(0, 2.68, .53).applyMatrix4(local.matrixWorld).clone(), ui = interfaz.pintar(t, { letrero: enPantalla(...enLetrero), centro: enPantalla(0, cy, 0) });
    Object.assign(estado, medios.pintar(t, E.activo?.() || false, ui.ventana));
    const l = luz3D(t); canvas.style.opacity = l.toFixed(3); E.tapado = l === 0;
    if (eligiendo) iluminar(2, 'n', NEG.length, turno('negocio', NEG.length, 10.6, t, vivo)); if (fila.visible) iluminar(4, 's', SABORES.length, turno('sabor', SABORES.length, 18.6, t, vivo));
    if (!gNeg.hidden) NEG.forEach((_, i) => sobreCelda(gNeg.children[i], [2, 'n' + i])); if (!gSab.hidden) SABORES.forEach((_, i) => sobreCelda(gSab.children[i], [4, 's' + i]));
  }

  const video = await crearReproductor(raiz, op, E, {
    duracion: DURACION_RED, voz: 'red-voz', frases: FRASES, guion: GUION.map(([t, f]) => [t, f === null ? () => PROPIA + eleccion.negocio : f]), eleccion, vestir, dibujar,
    subtitulo: (t) => { const s = SUBTITULOS.find(([x, y]) => t >= x && t < y); return s && (s[2] || NEG[eleccion.negocio].frase); },
    preguntas: {
      negocio: { ...PREGUNTAS.negocio, g: gNeg, auto: (r) => (r >> 1) % NEG.length, brota: () => null },
      sabor: { ...PREGUNTAS.sabor, g: gSab, auto: (r) => (r >> 1) % 4, brota: (i) => { const p = botes[i].o.getWorldPosition(new THREE.Vector3()); return { x: p.x, y: p.y + 1.5, colores: SABORES[i].p, n: 10, f: .7 }; } }
    }
  });
  return video;
}
