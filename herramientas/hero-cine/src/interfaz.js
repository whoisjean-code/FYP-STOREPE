/* La interfaz del video: un solo panel de vidrio con títulos, cifras e íconos, en su propio espacio (ver marco.js).
   - El panel se despliega fila por fila: cada fila se abre cuando la voz la nombra, y de una escena a otra cambia de alto sin irse.
   - Máscaras: cada palabra sube desde su propia máscara (textos).
   - Todo encadena: la última fila se ilumina y desde ahí se abre la toma siguiente (PASOS y viajero).
   Movimiento sobrio: sin rebotes ni golpes, distancias cortas y una sola curva.
   Todo sale de un solo número, el segundo del video, así se puede ir a cualquier instante. Los segundos están en V (tiempos.js).
   Lo usan el video del inicio (INICIO, aquí) y el de "Para negocios" (GUION, en red-guion.js): cada uno trae sus filas y sus pasos. */
import { CORTES, V, ANTES, DESPUES } from './tiempos.js';
import { marco } from './marco.js';

const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mezcla = (a, b, k) => a + (b - a) * k;
const sale = (k) => 1 - (1 - k) ** 4, suave = (k) => (k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
const tramo = (t, ini, d) => lim((t - ini) / d);

/* ---------- Íconos: data-a dice cómo se mueve cada parte cuando se nombra ---------- */
const ico = (c) => `<svg class="cv-ico" viewBox="0 0 48 48" aria-hidden="true">${c}</svg>`;
const traza = (d, r = 0) => `<path d="${d}" pathLength="1" stroke-dasharray="1.02" data-a="traza" data-r="${r}"/>`;
export const ICO = {
  importar: ico(`<path d="M4 33h40l-5 9H10z"/><g data-a="baja" data-r=".1"><path d="M24 4v7M15 11h18v11H15zM21 11v11M27 11v11"/></g><path d="M12 33v-7h24v7"/>`),
  distribuir: ico(`<g data-a="corre"><path d="M4 13h24v20H4zM28 20h9l6 7v6H28z"/><circle cx="13" cy="36" r="4"/><circle cx="35" cy="36" r="4"/></g><path d="M2 42h44" stroke-dasharray="5 4"/>`),
  marca: ico(`${traza('M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38')}${traza('M5 24h38M24 5c-7 6-9 12-9 19s2 13 9 19c7-6 9-12 9-19s-2-13-9-19', .2)}`),
  tienda: ico(`<path d="M8 8h32l5 11c0 4-6 5-7 1-1 4-8 4-9 0-1 4-9 4-10 0-1 4-8 4-9 0-1 4-7 3-7-1z"/><path d="M8 23v18h32V23"/><path d="M27 41V29h8v12M13 29h9v7h-9z"/>`),
  permiso: ico(`${traza('M12 4h18l8 8v32H12zM30 4v8h8')}${traza('M18 27l6 6 10-12', .25)}`),
  tendencia: ico(`<path d="M5 5v38h38"/>${traza('M10 36l9-10 7 6 14-20')}${traza('M31 11l9 1 0 9', .45)}`),
  gafete: ico(`<path d="M16 3l8 10 8-10"/><rect x="9" y="13" width="30" height="31" rx="5"/><circle cx="24" cy="25" r="5"/>${traza('M15 38c2-5 16-5 18 0', .1)}`),
  documento: ico(`<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/>${traza('M18 20h14')}${traza('M18 27h14', .15)}${traza('M18 34h9', .3)}`),
  bodega: ico(`<path d="M6 9h36l3 9H3z"/><path d="M7 22v20h34V22M20 42V29h9v13"/><g data-a="baja"><path d="M3 18c0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0 0 5 9 5 9 0 0 5 8 5 8 0"/></g>`),
  minimarket: ico(`<g data-a="corre"><path d="M3 7h7l6 23h20l6-17H13"/><circle cx="19" cy="38" r="3.4"/><circle cx="33" cy="38" r="3.4"/></g>`),
  cafeteria: ico(`<path d="M8 20h27v12a10 10 0 0 1-10 10h-7A10 10 0 0 1 8 32zM35 23h3a5 5 0 0 1 0 11h-3"/>${traza('M16 14c-3-4 3-5 0-10')}${traza('M26 14c-3-4 3-5 0-10', .2)}`),
  precios: ico(`<g data-a="crece"><path d="M4 32h10v11H4z"/></g><g data-a="crece" data-r=".18"><path d="M19 21h10v22H19zM19 32h10"/></g><g data-a="crece" data-r=".36"><path d="M34 7h10v36H34zM34 19h10M34 31h10"/></g>`),
  material: ico(`<path d="M12 44h24M24 44V40"/><g data-a="crece" data-r=".05"><path d="M12 4h24v36H12z"/><path d="M18 12h12M18 19h12"/><circle cx="24" cy="30" r="5"/></g>`),
  pin: ico(`<g data-a="baja"><path d="M24 44C14 31 9 25 9 18a15 15 0 0 1 30 0c0 7-5 13-15 26z"/><circle cx="24" cy="18" r="6"/></g>`),
  solidez: ico(`<g data-a="crece"><path d="M4 34h19v9H4zM25 34h19v9H25z"/></g><g data-a="baja" data-r=".15"><path d="M14 23h20v9H14z"/></g><g data-a="baja" data-r=".32"><path d="M19 12h10v9H19z"/></g>`),
  cobertura: ico(`${traza('M24 24L9 11M24 24l17-9M24 24L10 38M24 24l15 14M24 24V5')}<circle cx="24" cy="24" r="4.5"/><circle cx="8" cy="10" r="3"/><circle cx="42" cy="14" r="3"/><circle cx="9" cy="39" r="3"/><circle cx="40" cy="39" r="3"/><circle cx="24" cy="5" r="3"/>`),
  integridad: ico(`${traza('M24 4l17 6v13c0 11-8 17-17 21C15 40 7 34 7 23V10z')}${traza('M16 24l6 6 11-13', .3)}`),
  calidad: ico(traza('M24 5l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 19l14-1z')),
  compromiso: ico(`${traza('M4 14l9-4 11 6 11-6 9 4v18l-7 3')}${traza('M11 35l10 7c2 1 4 0 4-2 2 2 5 1 5-1 3 1 5-1 4-3 2 0 4-2 3-4L24 22l-6 5c-3 1-5-2-4-4l6-7', .2)}`),
  cercania: ico(traza('M24 42C9 32 4 25 4 17A10 10 0 0 1 24 13a10 10 0 0 1 20 4c0 8-5 15-20 25z')),
  recibo: ico(`<path d="M11 4h26v39l-4.3-3.5-4.3 3.5-4.4-3.5-4.4 3.5-4.3-3.5L11 43z"/>${traza('M18 14h12')}${traza('M18 22h12', .15)}${traza('M18 30h7', .3)}`),
  caja: ico(`<path d="M5 15l19-9 19 9v19l-19 9-19-9z"/><path d="M5 15l19 9 19-9M24 24v19"/>${traza('M14.5 10.5l19 9v7')}`),
  universidad: ico(`<path d="M3 18L24 8l21 10-21 10z"/><path d="M11 23v11c7 7 19 7 26 0V23"/>${traza('M43 19v13')}`),
  calendario: ico(`<path d="M6 10h36v32H6zM6 19h36M15 5v9M33 5v9"/>${traza('M16 30l6 6 11-12')}`),
  copa: ico(`<path d="M9 6h30L24 24zM24 24v17M14 42h20"/>${traza('M15 13h18')}<g data-a="baja" data-r=".1"><circle cx="24" cy="17" r="1.6"/></g>`),
  bolsa: ico(`<path d="M9 15h30l3 28H6z"/>${traza('M16 21v-7a8 8 0 0 1 16 0v7')}`),
  mas: ico(`<rect x="6" y="6" width="36" height="36" rx="9"/>${traza('M24 15v18')}${traza('M15 24h18', .15)}`),
  whatsapp: '<svg class="cv-ico cv-ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.1-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.3-5.100-4.500-.2-.2-1.200-1.600-1.200-3.100s.8-2.200 1.100-2.500c.3-.3.600-.4.800-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.2.1.300 0 .5l-.3.5-.5.500c-.1.100-.3.300-.1.600.2.300.800 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.100.5.200.6.300.1.200.1.700-.1 1.400z"/></svg>'
};

/* ---------- Piezas ---------- */
/** Texto que sale de su máscara. t es el segundo en que se dice: si falta para eso, ya se lee, pero más tenue */
export const tx = (ruta, t, c = '') => `<span class="cv-t ${c}" data-t="${ruta}" data-v="${t}"></span>`;
/** Cifra que rueda como un contador y se detiene en el número */
export const cifra = (n, t, d, c = '', signo = '') => `<span class="cv-cifra ${c}" data-v="${t}" data-d="${d}">${[...n].map((x) => `<span class="cv-dig"><span class="cv-rueda" data-n="${x}">${'01234567890123456789'.split('').map((y) => `<i>${y}</i>`).join('')}</span></span>`).join('')}${signo && `<b>${signo}</b>`}</span>`;
export const pieza = (id, t, c, html, extra) => ({ id, t, c, html, ...extra });
const celda = (id, t, icono, dentro) => pieza(id, t, 'cv-celda', ICO[icono] + `<span class="cv-pila">${dentro}</span>`);
export const simple = (id, t, icono, ruta) => celda(id, t, icono, tx(ruta, t, 'cv-fuerte'));
export const titulo = (id, t, ...lineas) => pieza(id, t, 'cv-titulo', lineas.join(''));
export const visto = (t) => `<span class="cv-visto" data-v="${t}">${ico(traza('M9 25l10 10 20-22'))}</span>`;

/* Cada escena es una lista de filas; cada fila, una a tres piezas del mismo ancho */
const ESCENARIO = (base) => [
  [[pieza('cabecera', V.distribuidora - .3, 'cv-cabecera', ICO.tienda + `<b>FYP CORP</b><span class="cv-pais"><img src="${base}img/banderas/pe.svg" alt="">${tx('somos.0', V.distribuidora)}</span>`)],
    [titulo('somos', V.distribuidora, tx('somos.1', V.distribuidora, 'cv-h'), tx('somos.2', V.marcas, 'cv-h2 cv-oro'))],
    [celda('sede', V.sede, 'pin', tx('sede.0', V.sede, 'cv-ceja') + tx('sede.1', V.huancayo, 'cv-fuerte'))]],
  [[titulo('mision', V.mision, tx('mision.0', V.mision, 'cv-ceja'))],
    [simple('importar', V.importar, 'importar', 'accion.importar'), simple('distribuir', V.distribuir, 'distribuir', 'accion.distribuir')],
    [titulo('calidad', V.calidad, tx('mision.1', V.calidad, 'cv-h'), tx('mision.2', V.peru, 'cv-h2 cv-oro'))]],
  [[titulo('directo', V.directo, tx('directo.0', V.directo, 'cv-ceja'), tx('directo.1', V.directo, 'cv-h'))],
    [simple('marca', V.conMarcas, 'marca', 'accion.marca'), pieza('fyp', V.conMarcas + .15, 'cv-celda', ICO.tienda + '<span class="cv-pila"><b class="cv-fuerte">FYP CORP</b></span>')],
    [simple('permiso', V.permiso, 'permiso', 'accion.permiso'), pieza('original', V.todo, 'cv-celda cv-cien', cifra('100', V.todo, V.original - V.todo, '', '%') + `<span class="cv-pila">${tx('original', V.original)}</span>`)]],
  [[titulo('paises', V.exploramos, tx('paises.0', V.exploramos, 'cv-ceja'), tx('paises.1', V.exploramos, 'cv-h'), tx('paises.2', V.otrosPaises, 'cv-h2 cv-oro'))],
    [simple('tendencia', V.tendencias, 'tendencia', 'accion.tendencias')]],
  [[titulo('ferias', V.ferias, tx('ferias.0', V.ferias, 'cv-ceja'), tx('ferias.1', V.ferias, 'cv-h'))],
    ...[0, 1, 2].map((i) => [simple('feria' + i, V['feria' + (i + 1)], 'gafete', 'ferias_nombres.' + i)])],
  [[titulo('hoy', V.marcaHoy, tx('marca', V.marcaHoy, 'cv-h'), tx('producto.0', V.te, 'cv-h2 cv-oro'), tx('producto.1', V.jugo, 'cv-h2 cv-oro'))],
    [pieza('nueva', V.anio, 'cv-celda cv-anio', cifra('2027', V.anio, .95) + `<span class="cv-pila">${tx('accion.nueva', V.marcaNueva, 'cv-fuerte')}</span>`)]],
  [[titulo('confianza', CORTES[6] + DESPUES, tx('garantia.0', CORTES[6] + DESPUES, 'cv-h'))],
    [pieza('registro', V.registro, 'cv-celda', ICO.documento + `<span class="cv-pila">${tx('sellos.1', V.registro, 'cv-fuerte')}</span>` + visto(V.sanitario + .2))],
    [pieza('recibo', V.venta, 'cv-celda', ICO.recibo + `<span class="cv-pila">${tx('sellos.2', V.boleta, 'cv-fuerte')}</span>` + visto(V.factura + .1))]],
  [[titulo('abastecemos', V.abastecemos, tx('clientes.0', V.abastecemos, 'cv-h'))],
    [simple('c0', V.bodegas, 'bodega', 'clientes.1.0'), simple('c1', V.minimarkets, 'minimarket', 'clientes.1.1'), simple('c2', V.cafeterias, 'cafeteria', 'clientes.1.2')],
    [simple('precios', V.precios, 'precios', 'clientes.1.3'), simple('material', V.material, 'material', 'clientes.1.4')]],
  [[titulo('envios', V.desdeHuancayo, tx('sede.1', V.desdeHuancayo, 'cv-ceja'), tx('envios.0', V.despachamos, 'cv-h2'), tx('envios.1', V.provincias, 'cv-h cv-oro'))],
    [pieza('selladas', V.cajas, 'cv-celda', ICO.caja + `<span class="cv-pila">${tx('accion.selladas', V.cajas, 'cv-fuerte')}</span>` + visto(V.selladas + .25))]],
  [[titulo('encuentras', CORTES[9] + DESPUES, tx('eventos.0', CORTES[9] + DESPUES, 'cv-h'))],
    [simple('universidades', V.universidades, 'universidad', 'accion.universidades'), simple('enFerias', V.enFerias, 'gafete', 'accion.ferias'), simple('eventos', V.eventos, 'calendario', 'accion.eventos')]],
  [[titulo('vision', V.vision, tx('vision.0', V.vision, 'cv-ceja'))],
    [titulo('lideres', V.lideres, tx('vision.1', V.lideres, 'cv-h'), tx('vision.2', V.internacionales, 'cv-h2 cv-oro'))],
    [simple('solidez', V.solidez, 'solidez', 'accion.solidez'), simple('cobertura', V.cobertura, 'cobertura', 'accion.cobertura')]],
  [[titulo('valores', V.integridad, tx('accion.valores', V.integridad, 'cv-ceja'))],
    [simple('v0', V.integridad, 'integridad', 'valores.0'), simple('v1', V.valorCalidad, 'calidad', 'valores.1')],
    [simple('v2', V.compromiso, 'compromiso', 'valores.2'), simple('v3', V.cercania, 'cercania', 'valores.3')]]
];

/* Una fila se ilumina y de ahí sale lo que sigue. de: [escena, pieza] · film: la toma se abre desde el borde del panel, a la altura de esa fila
   · a: un punto de luz va de la fila al globo o a Huancayo en el mapa */
const PASOS = [
  { t: CORTES[1], de: [0, 'sede'], film: 'mision' }, { t: CORTES[2], de: [1, 'calidad'], film: 'directo' }, { t: CORTES[3] + .1, de: [2, 'original'], a: 'globo' },
  { t: CORTES[4], de: [3, 'tendencia'], film: 'ferias' }, { t: CORTES[6], de: [5, 'nueva'], film: 'garantia' }, { t: CORTES[7], de: [6, 'recibo'], film: 'clientes' },
  { t: CORTES[8] + .1, de: [7, 'material'], a: 'pin' }, { t: CORTES[9], de: [8, 'selladas'], film: 'eventoA' }, { t: CORTES[10], de: [9, 'eventos'], film: 'vision' }, { t: CORTES[11], de: [10, 'cobertura'], film: 'valores' }
];
const ABAJO_BOTON = .84; // el pie del botón de WhatsApp, como parte del alto
const NACE = V.distribuidora - .55, MUERE = CORTES[12]; // cuándo aparece y se va el panel

/* Lo propio del video del inicio. cotiza: el botón de WhatsApp del cierre */
const INICIO = { cortes: CORTES, escenario: ESCENARIO, pasos: PASOS, nace: NACE, muere: MUERE, cotiza: true };

export function montarInterfaz(base, { cortes, escenario, pasos, nace: NACE, muere: MUERE, cotiza } = INICIO) {
  const crea = (c, donde) => { const d = document.createElement('div'); d.className = c; donde?.append(d); return d; };
  const raiz = crea('cv-capa'), hoja = crea('cv-hoja', raiz), viajero = crea('cv-viajero', raiz); let W = 1, H = 1, M = marco(1, 1), idioma = 'es', titulos = null; const PASOS = pasos.map((x) => ({ ...x }));
  function preparar(p, donde) {
    p.el = crea(`cv ${p.c}`, donde); p.el.innerHTML = p.html; const q = (x) => [...p.el.querySelectorAll(x)];
    p.textos = q('[data-t]'); p.textos.forEach((el, i) => { const e = Math.min(+el.dataset.v, p.t + i * .12); el.dataset.e = e; }); // las líneas de una pieza entran juntas: nunca queda media vacía
    p.lineas = p.textos.filter((el) => +el.dataset.v > +el.dataset.e + .2).map((el) => ({ el, v: +el.dataset.v }));
    p.partes = q('[data-a]').filter((el) => !el.closest('.cv-visto')).map((el) => ({ el, a: el.dataset.a, r: +el.dataset.r || 0 }));
    p.cifras = q('.cv-cifra').map((el) => ({ t: +el.dataset.v, d: +el.dataset.d, ruedas: [...el.querySelectorAll('.cv-rueda')] }));
    p.vistos = q('.cv-visto').map((el) => ({ el, t: +el.dataset.v, traza: el.querySelector('path') })); p.onda = q('.cv-onda')[0];
  }
  const lista = escenario(base).map((filas, i) => {
    const s = { i, ini: i ? cortes[i] : NACE, fin: cortes[i + 1], caja: crea('cv-escena', hoja) };
    s.filas = filas.map((piezas, j) => {
      if (!j) piezas[0].t = Math.min(piezas[0].t, s.ini - .08); // el panel nunca espera vacío
      piezas.forEach((p, n) => { p.voz = p.t; if (n && !p.c.includes('cv-cien')) p.t = piezas[0].t + n * .1; }); // la fila entra completa; cada celda se enciende cuando se nombra
      const f = { piezas, t: piezas[0].t, linea: j ? crea('cv-linea', s.caja) : null };
      piezas.forEach((p, n) => { p.corte = n ? crea('cv-corte', s.caja) : null; preparar(p, s.caja); }); f.n = piezas.length; if (f.n > 2) piezas.forEach((p) => p.el.classList.add('es-tercio')); return f;
    });
    s.piezas = filas.flat(); return s;
  });
  const boton = pieza('cotiza', V.cotiza, 'cv-wa', ICO.whatsapp + tx('accion.whatsapp', V.cotiza) + '<span class="cv-onda"></span>'); preparar(boton, raiz);
  const busca = ([i, id]) => lista[i].piezas.find((p) => p.id === id); PASOS.forEach((x) => { x.desde = busca(x.de); });

  /* ---------- Textos ---------- */
  const valor = (ruta) => {
    if (ruta === 'marca') return 'Popping Jacky'; if (ruta === 'original') return titulos.sellos[0].replace(/100\s*%\s*/, '');
    return ruta.split('.').reduce((o, k) => o?.[k], titulos) ?? '';
  };
  const sinEspacios = (x) => /^(ja|zh)/.test(idioma) && /[\u3040-\u9fff]/.test(x);
  function palabras(txt) {
    if (!sinEspacios(txt)) return txt.split(' ');
    if (!Intl.Segmenter) return [txt]; // el japonés y el chino no separan con espacios
    return [...new Intl.Segmenter(idioma, { granularity: 'word' }).segment(txt)].reduce((l, { segment: x, isWordLike }) => { if (isWordLike === false && l.length) l[l.length - 1] += x; else l.push(x); return l; }, []);
  }
  function ponerTextos(t, l, ferias) {
    idioma = l; titulos = { ...t, ferias_nombres: ferias };
    [boton, ...lista.flatMap((s) => s.piezas)].forEach((p) => {
      p.palabras = [];
      p.textos.forEach((el) => {
        const x0 = valor(el.dataset.t), w = palabras(x0), junto = sinEspacios(x0); el.replaceChildren();
        w.forEach((x, i) => {
          const m = document.createElement('span'), b = document.createElement('b'); m.className = 'cv-m'; b.textContent = x; m.append(b); if (i && !junto) el.append(' '); el.append(m);
          p.palabras.push({ el: b, t: +el.dataset.e + i * .035 });
        });
      });
    });
  }

  /* ---------- Medidas: si un idioma no entra en el panel, la escena se achica ---------- */
  let letra = 16;
  function medir(w, h, m) {
    W = w; H = h; M = m; const { P, hoja: z } = M; raiz.classList.toggle('es-vertical', P);
    letra = P ? Math.min(W * .0455, H * .0275) : Math.max(6.5, Math.min(W * .0172, H * .0306)); hoja.style.width = `${z.w}px`; hoja.style.fontSize = `${letra}px`;
    lista.forEach((s) => {
      let px = letra;
      for (let i = 0; i < 10; i++) {
        s.caja.style.fontSize = `${px}px`; s.alto = 0;
        let menor = 1; const celdas = [];
        s.filas.forEach((f) => {
          f.piezas.forEach((p) => {
            p.w = z.w / f.n; p.el.style.width = `${p.w}px`; p.el.style.height = ''; p.textos.forEach((e) => { e.style.fontSize = ''; });
            p.textos.forEach((e) => { // una palabra muy larga (alemán) se achica; las celdas de una escena, todas igual
              const m = p.palabras.filter((x) => e.contains(x.el)).reduce((a, x) => Math.max(a, x.el.offsetWidth), 0), k = Math.min(1, e.clientWidth / m * .97 || 1); if (f.n > 1 && e.classList.contains('cv-fuerte')) { celdas.push(e); menor = Math.min(menor, k); } else if (k < 1) e.style.fontSize = `${(parseFloat(getComputedStyle(e).fontSize) * k).toFixed(2)}px`;
            });
          });
        });
        if (menor < 1) { const l = celdas.map((e) => parseFloat(getComputedStyle(e).fontSize)); celdas.forEach((e, j) => { e.style.fontSize = `${(l[j] * menor).toFixed(2)}px`; }); }
        s.filas.forEach((f) => {
          f.h = Math.max(...f.piezas.map((p) => p.el.offsetHeight)); f.y = s.alto; s.alto += f.h; f.piezas.forEach((p, n) => { p.h = f.h; p.x = z.w / f.n * n; p.el.style.height = `${f.h}px`; });
        });
        const k = (z.fin - z.y) / s.alto; if (k >= .995) break; px *= Math.max(.95, k); // de a poco: al achicarse, una línea puede dejar de partirse
      }
      s.y = P ? z.fin - s.alto : (z.y + z.fin - s.alto) / 2; // en el celular, pegado a la toma
    });
    boton.el.style.fontSize = `${letra * 1.1}px`; boton.w = boton.el.offsetWidth; boton.h = boton.el.offsetHeight;
  }

  /* ---------- Pintar ---------- */
  const sal = { ventana: null };
  const altoDe = (s, t) => s.filas.reduce((a, f, j) => a + f.h * (j ? suave(tramo(t, f.t - .22, .5)) : 1), 0);
  const pon = (o, clave, valor, fn) => { if (o[clave] !== valor) { o[clave] = valor; fn(valor); } };
  /** Dónde está una pieza en la pantalla */
  const donde = (p, s) => { const f = s.filas.find((x) => x.piezas.includes(p)); return { x: M.hoja.x + p.x + p.w / 2, y: s.y + f.y + f.h / 2, w: p.w, h: f.h }; };
  /** en: dónde están el globo y Huancayo en la pantalla, { globo, pin }: { x, y, r }. Devuelve la ventana por la que se ve la toma siguiente */
  function pintar(t, en = {}) {
    sal.ventana = null; if (!titulos) return sal;
    let i = lista.findIndex((s) => t < s.fin - .2); if (i < 0) i = lista.length - 1; const s = lista[i], previa = lista[i - 1];
    // El panel: el mismo en todo el video. Solo cambia de alto
    const nace = suave(tramo(t, NACE, .6)), muere = suave(tramo(t, MUERE - .35, .35)), cambia = previa ? suave(tramo(t, s.ini - .2, .5)) : 1;
    const alto = mezcla(previa ? previa.alto : 0, altoDe(s, t), previa ? cambia : nace), y = mezcla(previa ? previa.y : s.y, s.y, cambia), op = tramo(t, NACE, .3) * (1 - muere);
    pon(hoja, 'op', op.toFixed(3), (v) => { hoja.style.opacity = v; hoja.style.visibility = op > 0 ? 'visible' : 'hidden'; });
    pon(hoja, 'alto', alto.toFixed(1), (v) => { hoja.style.height = `${v}px`; }); pon(hoja, 'lugar', `translate(${M.hoja.x.toFixed(1)}px, ${(y + muere * letra).toFixed(1)}px)`, (v) => { hoja.style.transform = v; });
    lista.forEach((e) => {
      const ver = op > 0 && t >= e.ini - .16 && t < e.fin; pon(e, 'ver', ver, () => { e.caja.style.visibility = ver ? 'inherit' : 'hidden'; }); if (!ver) return;
      const va = e.i < lista.length - 1 ? tramo(t, e.fin - .28, .24) : 0; pon(e, 'va', va, () => { e.caja.style.opacity = 1 - va; e.caja.style.transform = `translateY(${(-va * va * .6).toFixed(3)}em)`; });
      e.filas.forEach((f) => {
        if (f.linea) { const k = suave(tramo(t, f.t - .22, .6)); pon(f, 'k', k, () => { f.linea.style.transform = `translateY(${f.y}px) scaleX(${k.toFixed(4)})`; }); f.linea.style.opacity = k > 0 ? 1 : 0; }
        f.piezas.forEach((p) => {
          const k = sale(tramo(t, p.t - .08, .6));
          if (p.corte) pon(p.corte, 'k', `translate(${p.x.toFixed(1)}px, ${f.y}px) scaleY(${(k * .56).toFixed(3)})`, (v) => { p.corte.style.height = `${f.h}px`; p.corte.style.transform = v; p.corte.style.opacity = k; });
          pon(p, 'k', `translate(${p.x.toFixed(1)}px, ${(f.y + (1 - k) * letra * .7).toFixed(1)}px)`, (v) => { p.el.style.transform = v; }); pon(p, 'luz', (k * (.36 + .64 * tramo(t, p.voz - .12, .3))).toFixed(3), (v) => { p.el.style.opacity = v; }); if (k > 0) animar(p, t);
        });
      });
    });
    // El botón de WhatsApp del cierre
    if (cotiza) { const k = sale(tramo(t, V.cotiza - .1, .6)), q = tramo(t, V.whatsapp, .3), o = tramo(t, V.whatsapp, .7); boton.el.style.opacity = k; boton.el.style.visibility = k > 0 ? 'visible' : 'hidden';
      if (k > 0) { boton.el.style.transform = `translate(${((W - boton.w) / 2).toFixed(1)}px, ${(H * ABAJO_BOTON - boton.h + (1 - k) * letra).toFixed(1)}px) scale(${(1 - .04 * Math.sin(Math.PI * q)).toFixed(4)})`; animar(boton, t); boton.onda.style.opacity = o > 0 && o < 1 ? 1 - o : 0; boton.onda.style.transform = `scale(${(1 + o * .1).toFixed(3)}, ${(1 + o * .4).toFixed(3)})`; } }
    // La fila que da paso a lo que sigue
    const paso = PASOS.find((x) => t >= x.t - ANTES && t < x.t + DESPUES + .22); let v = 0;
    PASOS.forEach((x) => pon(x, 'brillo', x === paso && t < x.t + .05 ? tramo(t, x.t - ANTES, .2) : 0, (k) => { x.desde.el.style.backgroundColor = k ? `rgba(230,193,88,${(k * .16).toFixed(3)})` : ''; }));
    if (paso) {
      const av = suave(tramo(t, paso.t - ANTES, ANTES + DESPUES)), A = donde(paso.desde, lista[paso.de[0]]), T = M.toma, o = en[paso.a]; let m = null;
      if (paso.film) { // la toma crece desde el borde que toca el panel
        const f = (a1, a2) => mezcla(a1, a2, av), [x0, x1, y0, y1] = M.P ? [f(A.x - A.w / 2, T.x), f(A.x + A.w / 2, T.x + T.w), T.y, f(T.y, T.y + T.h)] : [T.x, f(T.x, T.x + T.w), f(A.y - A.h / 2, T.y), f(A.y + A.h / 2, T.y + T.h)];
        m = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, r: M.radio }; sal.ventana = { film: paso.film, ...m, k: av >= .999 ? 1 : Math.max(.002, av) }; v = tramo(t, paso.t - ANTES, .12) * (1 - tramo(t, paso.t + .1, .18));
      } else if (o) { const d = letra * mezcla(.5, .9, av); m = { x: mezcla(A.x - A.w / 2 + letra * 2.1, o.x, av), y: mezcla(A.y, o.y, av), w: d, h: d, r: d / 2 }; v = tramo(t, paso.t - ANTES, .12) * (1 - tramo(t, paso.t + DESPUES - .05, .25)); }
      if (m) {
        const piel = paso.film ? 'borde' : 'luz'; if (viajero.dataset.piel !== piel) viajero.dataset.piel = piel;
        viajero.style.width = `${m.w.toFixed(1)}px`; viajero.style.height = `${m.h.toFixed(1)}px`; viajero.style.borderRadius = `${m.r.toFixed(1)}px`; viajero.style.transform = `translate(${(m.x - m.w / 2).toFixed(1)}px, ${(m.y - m.h / 2).toFixed(1)}px)`;
      }
    }
    viajero.style.opacity = v; viajero.style.visibility = v > 0 ? 'visible' : 'hidden';
    return sal;
  }
  /** Lo que pasa dentro de una pieza: palabras, íconos, cifras y vistos buenos */
  function animar(p, t) {
    p.palabras?.forEach((w) => { const k = sale(tramo(t, w.t, .6)); if (w.k !== k) { w.k = k; w.el.style.transform = `translateY(${((1 - k) * 118).toFixed(1)}%)`; } });
    p.lineas.forEach((l) => pon(l, 'o', (.5 + .5 * tramo(t, l.v - .1, .35)).toFixed(3), (x) => { l.el.style.opacity = x; }));
    p.partes.forEach((q) => {
      const k = sale(tramo(t, p.t + q.r, .9)); if (q.k === k) return; q.k = k;
      if (q.a === 'traza') q.el.style.strokeDashoffset = (1.02 * (1 - k)).toFixed(3);
      else q.el.style.transform = q.a === 'baja' ? `translateY(${((1 - k) * -9).toFixed(1)}px)` : q.a === 'corre' ? `translateX(${((1 - k) * -14).toFixed(1)}px)` : `scaleY(${Math.max(.001, k).toFixed(3)})`;
    });
    p.cifras.forEach((c) => c.ruedas.forEach((r, i) => { const n = +r.dataset.n, k = sale(tramo(t, c.t + i * .05, c.d)); r.style.transform = `translateY(${(-(10 + n) * k * 5).toFixed(2)}%)`; }));
    p.vistos.forEach((c) => { const k = sale(tramo(t, c.t, .45)); c.el.style.opacity = k; c.traza.style.strokeDashoffset = (1.02 * (1 - k)).toFixed(3); });
  }
  /** El paso i sale de otra fila (la que eligió el visitante) */
  const cambiarPaso = (i, de) => { const x = PASOS[i]; x.desde.el.style.backgroundColor = ''; x.brillo = 0; x.de = de; x.desde = busca(de); };
  const centro = (l) => { const s = lista[l[0]]; return s.alto ? donde(busca(l), s) : { x: W / 2, y: H / 2 }; };
  return { raiz, ponerTextos, medir, pintar, cambiarPaso, centro, elemento: (l) => busca(l).el, cabecera: () => { const c = centro([0, 'cabecera']); return { x: M.hoja.x + letra * 2, y: c.y }; } };
}
