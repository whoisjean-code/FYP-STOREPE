/* La interfaz de vidrio del video: tarjetas, títulos, cifras e íconos en HTML sobre los videos y el 3D.
   - Cadena: cada tarjeta llega, choca con las anteriores y las empuja (resolver).
   - Máscaras: cada palabra sube desde su propia máscara (textos).
   - Objetos que se transforman: una tarjeta crece y dentro ya está la escena siguiente (PASOS y viajero).
   - Cámara: sigue a la última tarjeta que llegó y mueve también el video de atrás.
   Todo sale de un solo número, el segundo del video, así se puede ir a cualquier instante. Los segundos están en V (tiempos.js). */
import { CORTES, V, ANTES, DESPUES } from './tiempos.js';

const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mezcla = (a, b, k) => a + (b - a) * k;
const sale = (k) => 1 - (1 - k) ** 4, entra = (k) => k * k * (1.6 * k - .6), suave = (k) => k * k * (3 - 2 * k), rebota = (k) => 1 + 2.1 * (k - 1) ** 3 + 1.1 * (k - 1) ** 2;
const crece = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k < .5 ? 2 ** (14 * k - 8) : 1 - 2 ** (6 - 14 * k)); // lento, rápido, lento
const tramo = (t, ini, d) => lim((t - ini) / d);

/* ---------- Íconos: data-a dice cómo se mueve cada parte cuando se nombra ---------- */
const ico = (c) => `<svg class="cv-ico" viewBox="0 0 48 48" aria-hidden="true">${c}</svg>`;
const traza = (d, r = 0) => `<path d="${d}" pathLength="1" stroke-dasharray="1.02" data-a="traza" data-r="${r}"/>`;
const ICO = {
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
  whatsapp: '<svg class="cv-ico cv-ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.1-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.300-5.100-4.500-.2-.2-1.200-1.600-1.200-3.100s.8-2.200 1.100-2.500c.3-.3.600-.4.800-.4h.6c.2 0 .4 0 .6.5l.9 2.100c.1.2.1.300 0 .5l-.3.5-.5.500c-.1.100-.3.300-.1.600.2.300.800 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.100.5.200.6.300.1.200.1.700-.1 1.400z"/></svg>'
};

/* ---------- Piezas ---------- */
/** Texto que sale de su máscara en el segundo t */
const tx = (ruta, t, c = '') => `<span class="cv-t ${c}" data-t="${ruta}" data-v="${t}"></span>`;
/** Cifra que rueda como un contador y se detiene en el número */
const cifra = (n, t, d, c = '', signo = '') => `<span class="cv-cifra ${c}" data-v="${t}" data-d="${d}">${[...n].map((x) => `<span class="cv-dig"><span class="cv-rueda" data-n="${x}">${'01234567890123456789'.split('').map((y) => `<i>${y}</i>`).join('')}</span></span>`).join('')}${signo && `<b>${signo}</b>`}</span>`;
const pieza = (id, t, c, html, extra) => ({ id, t, c, html, ...extra });
const ficha = (id, t, icono, ruta, extra) => pieza(id, t, 'cv-ficha', ICO[icono] + tx(ruta, t + .02), extra);
const barra = (id, t, icono, dentro, extra) => pieza(id, t, 'cv-barra', ICO[icono] + `<span class="cv-pila">${dentro}</span>`, extra);
const fila = (...hijos) => ({ eje: 'x', hijos }), columna = (...hijos) => ({ eje: 'y', hijos });

/* zona: [centro x, ancho, arriba, abajo] en fracciones de la pantalla, en horizontal (h) y en vertical (v).
   grande: cuánto crece la letra en horizontal, donde sobra sitio · cerca: cuánto se acerca la cámara cuando aún falta que entren tarjetas
   ancla 1: la columna crece hacia arriba desde el borde de abajo · .5: se reparte alrededor del centro (en el celular, casi siempre)
   Las zonas dejan libre el sitio de la toma: ver ALTO y LADO en medios.js */
const ABAJO = { h: [.27, .44, .2, .82], v: [.5, .9, .47, .81], ancla: 1 };
const escenas = (R) => [
  { zona: { h: [.5, .6, .4, .82], v: [.5, .86, .45, .8], ancla: 1 }, arbol: columna(
    pieza('somos', V.distribuidora, 'cv-panel cv-centro', `<span class="cv-ceja"><img src="${R.base}img/banderas/pe.svg" alt="">${tx('somos.0', V.distribuidora)}</span>${tx('somos.1', V.distribuidora + .1, 'cv-h')}${tx('somos.2', V.marcas, 'cv-h2 cv-oro')}`),
    barra('sede', V.sede, 'pin', tx('sede.0', V.sede, 'cv-peq') + tx('sede.1', V.huancayo - .15, 'cv-fuerte'))) },
  { zona: ABAJO, arbol: columna(
    pieza('mision', V.mision, 'cv-pildora', tx('mision.0', V.mision)),
    fila(ficha('importar', V.importar, 'importar', 'accion.importar'), ficha('distribuir', V.distribuir, 'distribuir', 'accion.distribuir')),
    pieza('calidad', V.calidad, 'cv-panel', tx('mision.1', V.calidad, 'cv-h') + tx('mision.2', V.peru - .15, 'cv-h2 cv-oro'))) },
  { zona: ABAJO, arbol: columna(
    pieza('directo', V.directo, 'cv-panel', tx('directo.0', V.directo - .1, 'cv-peq') + tx('directo.1', V.directo, 'cv-h'), { hasta: V.todo }),
    { eje: 'x', junta: true, hijos: [ficha('marca', V.conMarcas, 'marca', 'accion.marca', { desde: [-1, 0] }), pieza('fyp', V.conMarcas, 'cv-ficha', ICO.tienda + '<span class="cv-t"><b>FYP CORP</b></span>', { desde: [1, 0] })] },
    fila(ficha('permiso', V.permiso, 'permiso', 'accion.permiso'), pieza('original', V.todo, 'cv-sello', cifra('100', V.todo, V.original - V.todo, '', '%') + tx('original', V.original)))) },
  { zona: { h: [.27, .44, .08, .42], v: [.5, .86, .32, .5], ancla: .5 }, arbol: columna(
    pieza('paises', V.exploramos, 'cv-panel', tx('paises.0', V.exploramos, 'cv-peq') + tx('paises.1', V.exploramos + .2, 'cv-h cv-oro') + tx('paises.2', V.otrosPaises, 'cv-h2')),
    barra('tendencia', V.tendencias, 'tendencia', tx('accion.tendencias', V.tendencias, 'cv-fuerte'))) },
  { zona: ABAJO, arbol: columna(
    pieza('ferias', V.ferias, 'cv-panel', tx('ferias.0', V.ferias, 'cv-peq') + tx('ferias.1', V.ferias + .15, 'cv-h')),
    ...[0, 1, 2].map((i) => barra('feria' + i, V['feria' + (i + 1)], 'gafete', tx('ferias_nombres.' + i, V['feria' + (i + 1)], 'cv-fuerte')))) },
  { grande: 1.3, zona: { h: [.65, .42, .12, .82], v: [.5, .86, .45, .8], ancla: .5 }, arbol: columna(
    pieza('hoy', V.marcaHoy, 'cv-panel', tx('marca', V.marcaHoy, 'cv-h cv-oro') + tx('producto.0', V.te, 'cv-h2') + tx('producto.1', V.jugo, 'cv-h2')),
    pieza('nueva', V.anio, 'cv-panel cv-anio', cifra('2027', V.anio, .95, 'cv-oro') + tx('accion.nueva', V.marcaNueva, 'cv-fuerte'))) },
  { zona: ABAJO, arbol: columna(
    fila(pieza('registro', CORTES[6] + DESPUES, 'cv-doc', ICO.documento + tx('sellos.1', V.registro) + `<span class="cv-check" data-v="${V.sanitario + .2}">${ico(traza('M8 25l11 11 21-24'))}</span>`, { fija: true }),
      pieza('recibo', V.venta, 'cv-doc', `<span class="cv-papel" data-v="${V.venta}"><span><i></i><i></i><i></i><i></i></span></span>` + tx('sellos.2', V.boleta))),
    pieza('confianza', V.factura + .15, 'cv-pildora', tx('garantia.0', V.factura + .15))) },
  { zona: ABAJO, arbol: columna(
    pieza('abastecemos', V.abastecemos, 'cv-panel', tx('clientes.0', V.abastecemos, 'cv-h'), { hasta: V.precios }),
    fila(ficha('c0', V.bodegas, 'bodega', 'clientes.1.0'), ficha('c1', V.minimarkets, 'minimarket', 'clientes.1.1'), ficha('c2', V.cafeterias, 'cafeteria', 'clientes.1.2')),
    fila(ficha('precios', V.precios, 'precios', 'clientes.1.3'), ficha('material', V.material, 'material', 'clientes.1.4'))) },
  { grande: 1.25, zona: { h: [.24, .4, .15, .8], v: [.5, .86, .115, .35], ancla: .5 }, fin: V.cajas - .45, arbol: columna(
    pieza('huancayo', V.desdeHuancayo + .1, 'cv-pildora', tx('sede.1', V.desdeHuancayo + .1), { desde: [0, -1] }),
    pieza('envios', V.despachamos, 'cv-panel', tx('envios.0', V.despachamos, 'cv-h2') + tx('envios.1', V.provincias, 'cv-h cv-oro'))) },
  { cerca: .25, grande: 1.35, zona: { h: [.5, .8, .06, .82], v: [.5, .88, .115, .8], ancla: .5 }, arbol: columna(
    pieza('encuentras', CORTES[9] + .45, 'cv-pildora', tx('eventos.0', CORTES[9] + .45), { desde: [0, -1] }),
    { ...fila(...[['A', 'universidades', V.universidades], ['B', 'ferias', V.enFerias], ['C', 'eventos', V.eventos]].map(([l, n, t]) => pieza('evento' + l, t, 'cv-foto', '<span class="cv-toma"></span>' + tx('accion.' + n, t), l === 'A' && { fija: true }))), junta: true }) },
  { zona: ABAJO, arbol: columna(
    pieza('vision', V.vision, 'cv-pildora', tx('vision.0', V.vision)),
    pieza('lideres', V.lideres, 'cv-panel', tx('vision.1', V.lideres, 'cv-h cv-grande') + tx('vision.2', V.internacionales, 'cv-h2 cv-oro')),
    fila(ficha('solidez', V.solidez, 'solidez', 'accion.solidez'), ficha('cobertura', V.cobertura, 'cobertura', 'accion.cobertura'))) },
  { zona: { h: [.24, .38, .2, .82], v: [.5, .9, .47, .81], ancla: .5 }, converge: true, arbol: columna(
    fila(ficha('v0', V.integridad, 'integridad', 'valores.0'), ficha('v1', V.valorCalidad, 'calidad', 'valores.1')),
    fila(ficha('v2', V.compromiso, 'compromiso', 'valores.2'), ficha('v3', V.cercania, 'cercania', 'valores.3'))) },
  { zona: { h: [.5, .6, .66, .84], v: [.5, .86, .66, .84], ancla: 1 }, fin: 999, arbol: columna(
    pieza('cotiza', V.cotiza, 'cv-wa', ICO.whatsapp + tx('accion.whatsapp', V.cotiza) + '<span class="cv-onda"></span>', { toque: V.whatsapp })) }
];

/* Cómo un objeto se vuelve el siguiente. de/a: [escena, pieza] · film: la toma que nace dentro · piel: de qué se llena el objeto al crecer */
const PASOS = [
  { t: CORTES[1], de: [0, 'sede'], film: 'mision' }, { t: CORTES[2], de: [1, 'calidad'], film: 'directo' }, { t: CORTES[3], de: [2, 'original'], film: 'paises' },
  { t: CORTES[5], de: [4, 'feria2'], piel: 'noche' }, // la feria se abre y adentro está el producto
  { t: CORTES[6], de: [5, 'nueva'], a: [6, 'registro'] }, // la marca nueva se vuelve su registro sanitario
  { t: CORTES[7], de: [6, 'recibo'], film: 'clientes' }, // la boleta se abre y adentro está la bodega
  { t: CORTES[8] + .1, de: [7, 'material'], a: 'pin', piel: 'oro' }, // la tarjeta viaja y es el punto de Huancayo en el mapa
  { t: CORTES[9] + .25, de: 'pantalla', a: [9, 'eventoA'], piel: 'oro' }, // la caja dorada llena la pantalla y se vuelve la primera foto
  { t: CORTES[10], de: [9, 'eventoC'], film: 'vision' }, { t: CORTES[11], de: [10, 'cobertura'], film: 'valores' }
];

export function montarInterfaz(base) {
  const raiz = document.createElement('div'); raiz.className = 'cv-capa'; let W = 1, H = 1, P = false, idioma = 'es', titulos = null;
  const partes = (n) => (n.hijos ? n.hijos.flatMap(partes) : [n]);
  const lista = escenas({ base }).map((s, i) => {
    s.ini = CORTES[i] || 0; s.fin ??= CORTES[i + 1]; s.caja = document.createElement('div'); s.caja.className = 'cv-escena cv-e' + i; s.piezas = partes(s.arbol);
    s.piezas.forEach((p) => {
      p.el = document.createElement('div'); p.el.className = `cv ${p.c}`; p.el.innerHTML = p.html + '<span class="cv-luz"><i></i></span>'; s.caja.append(p.el);
      const q = (x) => [...p.el.querySelectorAll(x)]; p.textos = q('[data-t]'); p.luz = p.el.lastChild.firstChild; p.partes = q('[data-a]').map((el) => ({ el, a: el.dataset.a, r: +el.dataset.r || 0 }));
      p.cifras = q('.cv-cifra').map((el) => ({ t: +el.dataset.v, d: +el.dataset.d, ruedas: [...el.querySelectorAll('.cv-rueda')] })); p.papel = q('.cv-papel')[0]; p.check = q('.cv-check')[0]; p.onda = q('.cv-onda')[0];
    });
    const t0 = (n) => (n.t = n.hijos ? Math.min(...n.hijos.map(t0)) : n.t); t0(s.arbol);
    raiz.append(s.caja); return s;
  });
  const viajero = document.createElement('div'); viajero.className = 'cv-viajero'; raiz.append(viajero);
  const busca = ([i, id]) => lista[i].piezas.find((p) => p.id === id);
  PASOS.forEach((x) => { if (Array.isArray(x.de)) { x.desde = busca(x.de); x.desde.crece = x; } if (Array.isArray(x.a)) { x.hacia = busca(x.a); x.hacia.nace = x; } });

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
    lista.forEach((s) => s.piezas.forEach((p) => {
      p.palabras = [];
      p.textos.forEach((el) => {
        const x0 = valor(el.dataset.t), w = palabras(x0), junto = sinEspacios(x0); el.replaceChildren();
        w.forEach((x, i) => {
          const m = document.createElement('span'), b = document.createElement('b'); m.className = 'cv-m'; b.textContent = x; m.append(b); if (i && !junto) el.append(' '); el.append(m);
          p.palabras.push({ el: b, t: +el.dataset.v + (i - i * i * .035) * .075 }); // cada palabra un poco más pegada a la anterior
        });
      });
    }));
  }

  /* ---------- Medidas: cada escena se achica si su idioma no entra en su zona ---------- */
  const HUECO = .55; let letra = 16;
  function medirNodo(n, px) {
    if (!n.hijos) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; return; }
    n.hijos.forEach((x) => medirNodo(x, px)); const X = n.eje === 'x', l = n.hijos.filter((x) => !x.hasta); n.g = HUECO * px * (n.junta ? .6 : 1);
    const largo = l.reduce((a, x) => a + (X ? x.w : x.h), 0) + n.g * (l.length - 1), ancho = Math.max(...n.hijos.map((x) => (X ? x.h : x.w)));
    n.w = X ? largo : ancho; n.h = X ? ancho : largo;
  }
  function medir(w, h) {
    W = w; H = h; P = w / h < 1; letra = P ? Math.min(W * .0435, H * .0262) : Math.max(7.5, Math.min(W * .0165, H * .0293)); raiz.classList.toggle('es-vertical', P);
    lista.forEach((s) => {
      const z = [...(P ? s.zona.v : s.zona.h)], sub = P ? lim(W * .039, 13, 24) : lim(W * .0235, 11, 26); if (s.fin !== 999) z[3] = Math.min(z[3], 1 - (P ? .06 : .05) - sub * (P ? 4.5 : 3.2) / H); // no baja hasta los subtítulos
      s.z4 = z; const [, ancho, y0, y1] = z; let px = letra * (P ? 1 : s.grande || 1);
      for (let i = 0; i < 3; i++) { // al achicar la letra cambian los renglones: se vuelve a medir
        s.caja.style.fontSize = `${px}px`;
        s.piezas.forEach((p) => { if (p.c === 'cv-ficha') p.textos.forEach((e) => { e.style.fontSize = ''; const w = p.palabras.reduce((m, x) => Math.max(m, x.el.offsetWidth), 0), cabe = p.el.clientWidth - px * .9; if (w > cabe) e.style.fontSize = `${.86 * cabe / w}em`; }); }); // una palabra muy larga (alemán) se achica
        medirNodo(s.arbol, px); const k = Math.min(1, ancho * W / s.arbol.w, (y1 - y0) * H / s.arbol.h); if (k > .995) break; px *= k;
      }
      s.px = px;
    });
  }

  /* ---------- La cadena: quien llega empuja a los que estaban ---------- */
  const LLEGA = .32, EMPUJA = .55; // segundos hasta el choque y lo que tardan en acomodarse
  function resolver(n, t, x, y, llega, ancla) {
    if (!n.hijos) { n.x = x; n.y = y; n.k = llega; return; }
    const X = n.eje === 'x', tam = (c) => (X ? c.w : c.h), l = n.hijos, vivos = l.filter((c) => !c.hasta), quieta = (c) => c.fija || c.hijos?.[0].fija, empuje = l.map((c, i) => (!i || quieta(c) ? 1 : c.t > t ? 0 : rebota(tramo(t, c.t, EMPUJA))));
    let pos = -vivos.reduce((a, c) => a + tam(c), 0) / 2 - n.g * (vivos.length - 1) / 2 - l.filter((c) => c.hasta).reduce((a, c) => a + tam(c) + n.g, 0);
    l.forEach((c, i) => {
      let p = pos + tam(c) / 2; pos += tam(c) + n.g;
      for (let j = Math.max(i, 1); j < l.length; j++) p += (1 - empuje[j]) * (tam(l[j]) + n.g) * ancla;
      const suya = i || !n.dentro || c.desde, k = quieta(c) || !suya ? 1 : entra(tramo(t, c.t - LLEGA, LLEGA)), lejos = c.junta ? 0 : 1 - k; // junta: sus piezas llegan solas, por los lados
      let cx = X ? x + p : x, cy = X ? y : y + p; const D = c.desde || (X ? [1, 0] : [0, 1]);
      if (!X && s_alinea) cx += (c.w - n.w) / 2; // en horizontal las tarjetas se alinean a la izquierda
      cx += D[0] * lejos * W * (P ? .9 : .5); cy += D[1] * lejos * H * .55;
      // el golpe aplasta un instante a la tarjeta empujada
      const sig = l[i + 1]; c.golpe = sig && !quieta(sig) && t > sig.t ? Math.sin(Math.PI * tramo(t, sig.t, .26)) * .07 : 0; c.golpeX = X;
      if (c.hasta) c.ido = suave(tramo(t, c.hasta - .02, .4));
      c.dentro = true; resolver(c, t, cx, cy, k * llega, .5);
    });
  }
  let s_alinea = false;

  /* ---------- Pintar ---------- */
  const sal = { ventana: null, camara: { x: 0, y: 0, z: 1 } };
  const pon = (el, x, y, w, h, z, sx = 1, sy = 1) => { el.style.transform = `translate(${(x - w / 2).toFixed(2)}px, ${(y - h / 2).toFixed(2)}px) scale(${(z * sx).toFixed(4)}, ${(z * sy).toFixed(4)})`; };
  /** pin: dónde está Huancayo en la pantalla {x, y, r}. Devuelve la ventana de la toma siguiente y la cámara */
  function pintar(t, pin) {
    sal.ventana = null; const cam = sal.camara; cam.x = cam.y = 0; cam.z = 1;
    const paso = PASOS.find((x) => t >= x.t - ANTES && t < x.t + DESPUES + .22), av = paso ? crece(tramo(t, paso.t - ANTES, ANTES + DESPUES)) : 0;
    lista.forEach((s, i) => {
      const ver = titulos && t > s.ini - .35 - (i === 9 ? .1 : 0) && t < s.fin + DESPUES; if (s.ver !== ver) { s.ver = ver; s.caja.style.visibility = ver ? 'visible' : 'hidden'; }
      if (!ver) return; const capaZ = paso && s.ini >= paso.t - .3 ? 2 : 0; if (s.z !== capaZ) { s.z = capaZ; s.caja.style.zIndex = capaZ; } // las tarjetas nuevas van encima del objeto que se abre
      const [cx, ancho, y0, y1] = s.z4, borde = i > 0 && i < 12, a = P && borde ? .5 : s.zona.ancla; s_alinea = !P && a === 1 && borde; // en el celular las tarjetas nacen junto a la toma, no pegadas al subtítulo
     
      resolver(s.arbol, t, s_alinea ? (cx - ancho / 2) * W + s.arbol.w / 2 : cx * W, a === 1 ? y1 * H - s.arbol.h / 2 : (y0 + y1) / 2 * H, 1, a);
      // Cámara: del centro de una tarjeta al de la que acaba de llegar
      const orden = s.orden ||= [...s.piezas].sort((p, q) => p.t - q.t); let fx = orden[0].x, fy = orden[0].y, z = 1;
      orden.slice(1).forEach((p) => { const k = suave(tramo(t, p.t - .1, .8)); fx = mezcla(fx, p.x, k); fy = mezcla(fy, p.y, k); });
      orden.forEach((p) => { if (t > p.t) z += .028 * Math.exp(-(t - p.t) * 2.2) * tramo(t, p.t, .12); }); // cada llegada la acerca un poco
      { const n = orden.length - 1, falta = n ? orden.slice(1).reduce((a, p) => a - suave(tramo(t, p.t - .25, .8)) / n, 1) : 0; z += (s.cerca ?? .1) * (P ? 1 : .4) * falta; } // empieza cerca y se abre a medida que entran más
      z += .02 * suave(tramo(t, s.ini, s.fin === 999 ? 5 : s.fin - s.ini)); const mx = lim((cx * W - fx) * .16, -W * .02, W * .02), my = lim((mezcla(y0, y1, .6) * H - fy) * .1, -H * .02, H * .02);
      const fuera = s.fin === 999 ? 0 : tramo(t, s.fin - (s.converge ? .4 : ANTES) + .02, .36), src = paso?.desde && s.piezas.includes(paso.desde) ? paso.desde : null, ox = src ? src.x : cx * W, oy = src ? src.y : (y0 + y1) / 2 * H;
      if (t > s.ini && t < s.fin) { cam.x = mx * 1.6; cam.y = my * 1.6; cam.z = 1 + (z - 1) * .7; }
      s.piezas.forEach((p) => {
        let x = fx + (p.x - fx) * z + mx, y = fy + (p.y - fy) * z + my, e = z, op = lim(p.k * 3);
        if (s.converge && fuera) { const f = fuera * fuera; x = mezcla(x, W / 2, f); y = mezcla(y, H * .46, f); e *= 1 - f * .92; op *= 1 - tramo(fuera, .8, .2); }
        else if (fuera && p !== src) { const f = fuera * fuera, dx = x - ox, dy = y - oy, m = Math.hypot(dx, dy) || 1; x += dx / m * f * W * .35; y += (dy / m || -1) * f * H * .3; op *= 1 - fuera; }
        if (p.ido) { y -= p.ido * p.h * .3; op *= 1 - lim(p.ido * 1.8); }
        if (p === src) op *= 1 - tramo(av, .02, .12); if (p.nace) { const k = p.nace; op = t < k.t + DESPUES - .16 ? 0 : tramo(t, k.t + DESPUES - .16, .16); }
        p.rx = x; p.ry = y; p.rw = p.w * e; p.rh = p.h * e;
        if (p.toque) { const q = t - p.toque; e *= 1 - .07 * Math.sin(Math.PI * lim(q / .3)); if (p.onda) { const k = lim(q / .7); p.onda.style.opacity = k > 0 && k < 1 ? (1 - k) : 0; p.onda.style.transform = `scale(${(1 + k * .22).toFixed(3)}, ${(1 + k * .75).toFixed(3)})`; } }
        const g = p.golpe || 0; pon(p.el, x, y, p.w, p.h, e, p.golpeX ? 1 - g : 1 + g * .3, p.golpeX ? 1 + g * .3 : 1 - g);
        const o = op.toFixed(3); if (p.op !== o) { p.op = o; p.el.style.opacity = o; p.el.style.visibility = op > .004 ? 'inherit' : 'hidden'; }
        if (op > .004) animar(p, t);
      });
    });
    // El objeto que viaja de una escena a otra
    let v = 0;
    if (paso && titulos) {
      const todo = { x: W / 2, y: H / 2, w: W + 6, h: H + 6, r: 0 }, de = (p) => ({ x: p.rx, y: p.ry, w: p.rw, h: p.rh, r: p.c === 'cv-sello' || p.c.includes('pildora') ? Math.min(p.rw, p.rh) / 2 : letra * 1.1 });
      const A = paso.de === 'pantalla' ? todo : de(paso.desde), B = paso.a === 'pin' ? (pin ? { ...pin, w: pin.r * 2, h: pin.r * 2 } : A) : paso.hacia ? de(paso.hacia) : todo;
      const m = Object.fromEntries(['x', 'y', 'w', 'h', 'r'].map((k) => [k, mezcla(A[k], B[k], av)])); if (paso.a === 'pin') m.y -= Math.sin(Math.PI * av) * H * .08;
      v = paso.film || paso.piel === 'noche' ? 1 - tramo(t, paso.t + DESPUES, .2) : 1 - tramo(t, paso.t + DESPUES - .06, .16); v *= paso.de === 'pantalla' ? tramo(t, paso.t - ANTES, .1) : tramo(av, .01, .1);
      const vidrio = paso.film ? 1 - tramo(av, .08, .5) : 1, vb = `blur(${(14 * vidrio).toFixed(1)}px)`; if (paso.film) v *= .3 + .7 * vidrio; // al crecer se aclara, para ver la toma que trae
      if (viajero.vb !== vb) { viajero.vb = vb; viajero.style.backdropFilter = viajero.style.webkitBackdropFilter = vidrio > .02 ? vb : 'none'; }
      if (paso.film) sal.ventana = { film: paso.film, ...m, k: av >= .999 ? 1 : Math.max(.002, av) };
      const piel = paso.piel || 'vidrio'; if (viajero.dataset.piel !== piel) viajero.dataset.piel = piel;
      viajero.style.width = `${m.w.toFixed(1)}px`; viajero.style.height = `${m.h.toFixed(1)}px`; viajero.style.borderRadius = `${m.r.toFixed(1)}px`; viajero.style.transform = `translate(${(m.x - m.w / 2).toFixed(1)}px, ${(m.y - m.h / 2).toFixed(1)}px)`;
    }
    viajero.style.opacity = v; viajero.style.visibility = v > 0 ? 'visible' : 'hidden';
    return sal;
  }
  /** Lo que pasa dentro de una tarjeta: palabras, íconos, cifras, luz */
  function animar(p, t) {
    p.palabras?.forEach((w) => { const k = sale(tramo(t, w.t, .55)); if (w.k !== k) { w.k = k; w.el.style.transform = `translateY(${((1 - k) * 118).toFixed(1)}%)`; } });
    const t0 = p.fija ? p.t + .1 : p.t, l = tramo(t, t0 - .02, .95); if (p.l !== l) { p.l = l; p.luz.style.transform = `translateX(${(-130 + suave(l) * 460).toFixed(0)}%) skewX(-18deg)`; }
    p.partes.forEach((q) => {
      const k = sale(tramo(t, t0 + .04 + q.r, .8)); if (q.k === k) return; q.k = k;
      if (q.a === 'traza') q.el.style.strokeDashoffset = (1.02 * (1 - k)).toFixed(3);
      else q.el.style.transform = q.a === 'baja' ? `translateY(${((1 - k) * -26).toFixed(1)}px)` : q.a === 'corre' ? `translateX(${((1 - k) * -46).toFixed(1)}px)` : `scaleY(${Math.max(.001, k).toFixed(3)})`;
    });
    p.cifras.forEach((c) => c.ruedas.forEach((r, i) => { const n = +r.dataset.n, k = sale(tramo(t, c.t + i * .05, c.d)), y = (10 + n) * k; r.style.transform = `translateY(${(-y * 5).toFixed(2)}%)`; }));
    if (p.papel) p.papel.firstChild.style.transform = `translateY(${((1 - sale(tramo(t, +p.papel.dataset.v, 1.3))) * -100).toFixed(1)}%)`;
    if (p.check) { const k = tramo(t, +p.check.dataset.v, .22), e = sale(k); p.check.style.opacity = lim(k * 3); p.check.style.transform = `scale(${(2.4 - 1.4 * e).toFixed(3)}) rotate(${(-28 + 16 * e).toFixed(1)}deg)`; p.check.querySelector('path').style.strokeDashoffset = (1.02 * (1 - sale(tramo(t, +p.check.dataset.v + .1, .4)))).toFixed(3); }
  }
  const sello = busca([2, 'original']);
  return { raiz, sello: () => (sello.rx ? { x: sello.rx, y: sello.ry } : { x: W / 2, y: H / 2 }), ponerTextos, medir, pintar, toma: (l) => busca([9, 'evento' + l]).el.querySelector('.cv-toma'), choque: (t, s) => rebota(tramo(t, s, EMPUJA)) };
}
