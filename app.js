/* =====================================================================
   FYP CORP · app.js
   Todos los datos comerciales provienen de la carpeta PAGINA WEB
   (Plantilla_Pagina_Web, Puntos 1–7 y CATALOGO POPPING JACKY 2026.pdf).
   Para cambiar precios, teléfonos o puntos de venta edita sólo el bloque DATA.
   ===================================================================== */
(() => {
  'use strict';

  /* ---------------------------------------------------------------
     DATA (fuente única de verdad)
     --------------------------------------------------------------- */
  // WhatsApp: FYP CORP +1 (267) 440-1343 · POPPING JACKY +51 989 072 351
  const WA_NUMBER = document.body.classList.contains('site-pj') ? '51989072351' : '12674401343';
  const PRICE = { unit: 8, unit4: 7.5, unit4Min: 4, box: 144, pack: 480, boxUnits: 24, packBoxes: 4 };

  const FLAVORS = [
    {
      id: 'mango', teaShort: 'Té verde', short: 'Tropical y cítrico.', name: 'Mango Maracuyá', full: 'Mango, Maracuyá y Té Verde', en: 'Mango Passion Fruit Green Tea',
      sku: 'C-A14004', color: '#F97316', can: 'Lata naranja', img: 'assets/img/lata-mango.webp', box: 'assets/img/caja-mango.png',
      tea: 'Auténtico Té Verde (notas suaves)',
      desc: 'Combina la frescura suave del té verde con el dulzor tropical del mango y el toque cítrico del maracuyá, acompañado de perlas explosivas de jugo.',
      fruit: 'Mango dulce tropical + toque cítrico de maracuyá con perlas explosivas de jugo (popping boba). Saborizado artificialmente.'
    },
    {
      id: 'fresa', teaShort: 'Té Oolong', short: 'Dulce y exótica.', name: 'Fresa Pitahaya', full: 'Fresa, Fruta del Dragón y Té Oolong', en: 'Strawberry Dragon Fruit Oolong Tea',
      sku: 'C-A14001', color: '#E11D48', can: 'Lata roja', img: 'assets/img/lata-fresa.webp', box: 'assets/img/caja-fresa.png',
      tea: 'Té Oolong Premium (aromático)',
      desc: 'Fusiona la elegancia del té Oolong con la dulzura fresca de la fresa y el toque exótico de la pitahaya (fruta del dragón) con perlas explosivas.',
      fruit: 'Fresa fresca (rica en vitamina C y antioxidantes) + fruta del dragón / pitahaya (fuente de fibra y antioxidantes) con perlas de jugo.'
    },
    {
      id: 'durazno', teaShort: 'Té Oolong', short: 'Dulce, jugoso y floral.', name: 'Durazno', full: 'Durazno y Té Oolong', en: 'Peach Oolong Tea',
      sku: 'C-A14003', color: '#16A34A', can: 'Lata verde', img: 'assets/img/lata-durazno.webp', box: 'assets/img/caja-durazno.png',
      tea: 'Té Oolong Premium (floral y suave)',
      desc: 'Equilibra la elegancia floral del té Oolong con el sabor dulce, jugoso y delicado del durazno y sus perlas explosivas de jugo frutal.',
      fruit: 'Durazno dulce, jugoso y delicadamente aromático equilibrado con té Oolong y esferas rellenas de jugo frutal.'
    },
    {
      id: 'lychee', teaShort: 'Té Oolong', short: 'Floral y refrescante.', name: 'Lychee', full: 'Lychee (Lichi) y Té Oolong', en: 'Lychee Oolong Tea',
      sku: 'C-A14002', color: '#0284C7', can: 'Lata azul', img: 'assets/img/lata-lychee.webp', box: 'assets/img/caja-lychee.png',
      tea: 'Té Oolong Premium (suave y ligero)',
      desc: 'Une la suavidad aromática del té Oolong con el dulce sabor tropical y floral del lichi, creando una experiencia refrescante en cada sorbo.',
      fruit: 'Lichi dulce, floral y refrescante complementado con la elegancia del té Oolong y perlas explosivas de jugo.'
    }
  ];

  /* Directorio de puntos de venta (Punto_5).
     Los locales aliados NO se editan aquí: se editan en aliados.js. */
  const MAPS = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  // Sede central (dato oficial de Punto_5)
  const HQ = {
    type: 'hq', label: 'Sede central y almacén',
    dep: 'Junín', prov: 'Huancayo', dist: 'El Tambo',
    name: 'FYP CORP', line1: 'C. Moquegua 1779, El Tambo, Huancayo 12006', logo: 'assets/img/logo-fyp-tienda.webp',
    maps: 'https://maps.app.goo.gl/jieFYZu4Acr7XJaBA'
  };
  /* Aliados: se editan en aliados.js (window.FYP_ALIADOS). */
  const UBI = window.FYP_UBIGEO || {};
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();
  const ALIADOS = (Array.isArray(window.FYP_ALIADOS) ? window.FYP_ALIADOS : [])
    .filter((x) => x && String(x.nombre || '').trim())
    .map((x) => {
      const clean = (k) => String(x[k] || '').trim();
      return {
        type: 'store', label: clean('etiqueta') || 'Punto de venta oficial',
        dep: clean('departamento'), prov: clean('provincia'), dist: clean('distrito'),
        name: clean('nombre'), rubro: clean('rubro'), logo: clean('logo'),
        line1: [clean('direccion'), clean('referencia') && 'Ref.: ' + clean('referencia')].filter(Boolean).join(' · '),
        line3: [clean('horario') && 'Horario: ' + clean('horario'), clean('nota')].filter(Boolean).join(' · '),
        maps: /^https?:\/\//i.test(clean('mapa')) ? clean('mapa') : ''
      };
    });
  const ESPACIOS = Array.isArray(window.FYP_ESPACIOS) ? window.FYP_ESPACIOS : [];
  const POINTS = [HQ, ...ALIADOS];

  // Preguntas frecuentes (Plantilla secc. 6 + Bloques 1D, 2D y 3D)
  const FAQ = [
    { id: 'general', group: 'Compras', items: [
      ['¿Qué productos distribuye FYP CORP?', 'En FYP CORP (Fuerza Y Presencia) somos distribuidores autorizados de productos y bebidas internacionales en tendencia para toda la región Junín. Actualmente lideramos la distribución de POPPING JACKY, bebidas listas para tomar de 240 ml fabricadas en Taiwán por POSSMEI, elaboradas con auténtico té y perlas explosivas de jugo (popping boba) en 4 sabores: Mango Maracuyá con Té Verde, Fresa Pitahaya con Té Oolong, Durazno con Té Oolong y Lychee con Té Oolong. Todas nuestras bebidas son libres de alcohol (0.0%), cuentan con registro sanitario vigente, octógono "ALTO EN AZÚCAR" y no son aptas para menores de 3 años.',
        { texto: 'Explorar catálogo de sabores', href: '#marcas' }],
      ['¿Venden por mayor y por menor?', 'Sí, atendemos tanto compras personales como abastecimiento para negocios con estas tarifas vigentes: Unidad (1 lata de 240 ml): S/ 8.00 | Pack promocional (+4 unidades): S/ 7.50 c/u (S/ 30.00 el pack de 4 sabores) | Caja mayorista (24 unidades): S/ 144.00 (S/ 6.00 por lata) | Pack Distribuidor (4 cajas / 96 unidades): S/ 480.00 (S/ 5.00 por lata) con parante publicitario (Roll Screen) en préstamo.',
        { texto: 'Hacer pedido por WhatsApp', wa: 'b2c' }],
      ['¿Cómo me convierto en punto de venta?', 'Si tienes una bodega, minimarket, cafetería, restobar o tienda temática en Junín, puedes sumarte como punto de venta oficial desde 1 caja cerrada (24 unidades a S/ 144.00) o con nuestro Pack Distribuidor (4 cajas a S/ 480.00). Te brindamos excelente margen de rentabilidad (precio sugerido al público desde S/ 8.00), facturación electrónica, difusión gratuita en nuestras redes sociales (@fypcorp) y directorio web, además del préstamo de exhibidor Roll Screen y volantes promocionales.',
        { texto: 'Solicitar afiliación B2B', href: '#registro' }],
      ['¿Dónde puedo comprar una lata helada al paso?', 'Puedes adquirir tus bebidas POPPING JACKY listas para tomar en nuestra sede de C. Moquegua 1779, El Tambo, Huancayo, o en cualquiera de los minimarkets, cafeterías y locales aliados registrados en nuestro directorio oficial de puntos de venta en Huancayo y provincias de Junín.',
        { texto: 'Ver puntos de venta oficiales', href: '#puntos-venta' }],
      ['¿Puedo pedir cajas surtidas con los 4 sabores?', 'Sí. En compras desde 4 unidades (Pack Degustación) puedes combinar los sabores a tu elección. Si adquieres cajas mayoristas (24 unidades), también podemos armar cajas mixtas con los 4 sabores sujetos a disponibilidad de stock para que pruebes cuál tiene mayor rotación en tu local.',
        { texto: 'Consultar stock por sabor', wa: 'stock' }]
    ]},
    { id: 'pagos', group: 'Pagos', items: [
      ['¿Qué medios de pago aceptan?', 'Yape, Plin, transferencias (BCP e Interbank) y pago contra entrega.'],
      ['¿Cómo funciona el pago contra entrega?', 'Está disponible en entregas locales: pagas en efectivo, Yape o Plin al recibir tu pedido.'],
      ['¿Cómo confirmo mi pago?', 'Envíanos la captura o constancia por WhatsApp y confirmamos tu pedido.'],
      ['¿Qué medios de pago aceptan y manejan pago contra entrega?', 'Aceptamos pagos rápidos y seguros mediante Yape, Plin y transferencias bancarias (BCP e Interbank). El pago contra entrega (en efectivo o Yape/Plin al recibir) está disponible únicamente para repartos locales dentro de El Tambo; los pedidos para Huancayo metropolitano y envíos a provincias requieren pago previo antes del despacho.'],
      ['¿Emiten boleta o factura electrónica?', 'Sí, todas nuestras ventas son 100% formales. Emitimos boleta de venta o factura electrónica según lo necesites; solo debes indicarnos tu número de DNI o RUC al momento de confirmar tu pedido.']
    ]},
    { id: 'cobertura', group: 'Envíos', items: [
      ['¿Hacen envíos a todo el Perú?', 'Sí. Entrega local el mismo día y envíos a provincias por agencia (Shalom o Marvisur).'],
      ['¿Cuánto cuesta el envío?', 'Depende de tu ubicación y del tamaño del pedido. Te lo indicamos por WhatsApp al confirmar tu compra.'],
      ['¿Cómo llegan los pedidos a provincias?', 'En cajas selladas y embaladas. Al dejarlo en agencia te enviamos la foto del comprobante y la clave de recojo por WhatsApp.'],
      ['¿Hasta qué hora puedo pedir para recibir hoy?', 'En entregas locales, los pedidos confirmados hasta las 8:30 p. m. (lunes a viernes) o hasta las 4:30 p. m. (sábado) se entregan el mismo día. Los pedidos posteriores o de domingo salen en la primera ruta del siguiente día hábil desde las 9:00 a. m.'],
      ['¿Atienden los domingos?', 'Atendemos de lunes a viernes de 9:00 a. m. a 10:00 p. m. y sábados de 9:00 a. m. a 6:00 p. m. El domingo puedes dejar tu pedido por WhatsApp y lo atendemos el lunes.'],
      ['¿Cuál es su horario de atención y hasta qué hora envían el mismo día?', 'Nuestro horario de atención y reparto es de lunes a viernes de 9:00 a. m. a 10:00 p. m. y sábados de 9:00 a. m. a 6:00 p. m. (domingos cerrado). Para garantizar entregas en el mismo día dentro de El Tambo y Huancayo metropolitano, confirma tu pedido hasta las 8:30 p. m. de lunes a viernes y hasta las 4:30 p. m. los sábados.'],
      ['¿Cuál es el monto mínimo para tener envío gratuito?', 'Dentro de El Tambo, el envío es totalmente gratis desde 1 unidad (S/ 8.00). Para el resto de Huancayo metropolitano, el envío gratuito aplica a partir de 1 caja cerrada (24 unidades) o con el Pack Distribuidor de 4 cajas.'],
      ['¿Hacen envíos a provincias de Junín y qué datos solicitan?', 'Sí, realizamos despachos debidamente embalados hacia Chupaca, Concepción, Jauja, Tarma, La Merced y Satipo mediante las agencias terrestres Shalom o Marvisur. Para emitir tu guía de encomienda necesitamos 4 datos: nombre completo, DNI o RUC, número de celular y agencia o ciudad de destino.']
    ]},
    { id: 'consumo', group: 'Consumo y nutrición', items: [
      ['¿Las bebidas POPPING JACKY contienen alcohol?', 'No. Son bebidas refrescantes 100% libres de alcohol listas para tomar, elaboradas con auténtico té (Oolong o Té Verde) y perlas de jugo frutal. También pueden usarse como mixer en coctelería.'],
      ['¿Son aptas para personas con diabetes?', 'No se recomiendan para personas diabéticas, ya que todas las presentaciones cuentan con el octógono nutricional "ALTO EN AZÚCAR".'],
      ['¿Pueden consumirlas los niños?', 'Por seguridad alimentaria, no son aptas para niños menores de 3 años debido al riesgo de asfixia con las esferas de popping boba. En niños mayores se recomienda consumo supervisado y moderado.'],
      ['¿Por qué no se deben licuar las bebidas?', 'Las perlas de popping boba son esferas delicadas rellenas de jugo frutal que explotan en la boca. Si se licúan o agitan con fuerza, las perlas se rompen antes de tomarlas.']
    ]}
  ];

  // Mensajes de WhatsApp preconfigurados (Plantilla + Bloque 2C)
  const WA_MSG = {
    general: 'Hola FYP CORP, deseo información y catálogo de productos',
    b2c: 'Hola FYP CORP, quiero hacer un pedido de bebidas POPPING JACKY (S/ 8.00 c/u). Mis sabores son: [indicar sabores], mi dirección es: [dirección] y pagaré mediante: [Yape / Plin / Transferencia / Contra entrega].',
    'b2b-caja': 'Hola FYP CORP, deseo abastecer mi negocio con POPPING JACKY. Me interesa: [1 Caja x 24 a S/ 144 / Pack Distribuidor 4 Cajas a S/ 480 + Parante]. Nombre de mi local: [nombre], ubicación: [distrito] y medio de pago: [Transferencia BCP/Interbank / Yape / Plin].',
    stock: 'Hola FYP CORP, quiero consultar el stock por sabor de POPPING JACKY. Me interesan: [sabores] y la cantidad: [unidades o cajas].',
    directorio: 'Hola FYP CORP, quiero sumar mi negocio al directorio oficial de puntos de venta. Nombre de mi local: [nombre], rubro: [rubro], ubicación: [distrito].',
    secreta: 'Hola FYP CORP, quiero que me avisen cuando llegue LINX, la nueva bebida energizante',
    eventos: 'Hola FYP CORP, organizo un evento y me gustaría que participen con un módulo de exhibición, degustación y venta. Evento: [nombre], fecha: [fecha], lugar: [lugar].'
  };

  /* ---------------------------------------------------------------
     Utilidades
     --------------------------------------------------------------- */
  const SOCIAL = [
    { name: 'TikTok', url: 'https://www.tiktok.com/@fypcorp', svg: '<path fill="currentColor" d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z"/>' },
    { name: 'Instagram', url: 'https://www.instagram.com/fypcorp', svg: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>' },
    { name: 'Facebook', url: 'https://www.facebook.com/fypcorp', svg: '<path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21z"/>' }
  ];
  const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const soles = (n) => 'S/ ' + n.toFixed(2);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Lecturas de medidas y estilos sin forzar al navegador a recalcular la página:
     trasLayout corre fn en este mismo cuadro, cuando ya terminó de calcular y antes de pintar */
  const trasLayout = (fn) => {
    if (!('ResizeObserver' in window)) { fn(); return; }
    new ResizeObserver((_, ro) => { ro.disconnect(); fn(); }).observe(document.body);
  };
  // Repite la animación CSS de una clase. "animado" es el elemento que se anima, si no es el mismo que lleva la clase
  const reanimar = (el, clase, animado = el) => {
    if (el.classList.contains(clase)) {
      el.classList.remove(clase);
      void (animado && getComputedStyle(animado).animationName); // solo estilos, sin calcular medidas
    }
    el.classList.add(clase);
  };
  // Imágenes creadas aquí que no cargan (la CSP no permite onerror="" en el HTML): data-si-falla="quitar" o "punto"
  document.addEventListener('error', (e) => {
    const modo = e.target.dataset && e.target.dataset.siFalla;
    if (modo === 'quitar') e.target.remove();
    else if (modo === 'punto') { const p = document.createElement('span'); p.className = 'dot'; e.target.replaceWith(p); }
  }, true);

  // Placeholder SVG de lata (se usa si falta la foto en assets/img)
  const canSVG = (color, label) => `
    <svg viewBox="0 0 120 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)} (placeholder)">
      <defs><linearGradient id="g${color.slice(1)}" x1="0" x2="1">
        <stop offset="0" stop-color="${color}" stop-opacity=".75"/><stop offset=".35" stop-color="${color}"/>
        <stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset=".8" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".7"/></linearGradient></defs>
      <rect x="14" y="6" width="92" height="12" rx="5" fill="#cbd5e1"/>
      <rect x="10" y="16" width="100" height="232" rx="16" fill="url(#g${color.slice(1)})"/>
      <rect x="14" y="244" width="92" height="10" rx="5" fill="#94a3b8"/>
      <text x="60" y="110" fill="#fff" font-family="Plus Jakarta Sans,Arial" font-weight="800" font-size="18" text-anchor="middle">POPPING</text>
      <text x="60" y="132" fill="#fff" font-family="Plus Jakarta Sans,Arial" font-weight="800" font-size="18" text-anchor="middle">JACKY</text>
      <circle cx="40" cy="180" r="9" fill="#fff" opacity=".6"/><circle cx="70" cy="196" r="6" fill="#fff" opacity=".5"/><circle cx="82" cy="168" r="4" fill="#fff" opacity=".5"/>
      <text x="60" y="230" fill="#fff" font-family="Inter,Arial" font-size="10" text-anchor="middle" opacity=".9">240 ml</text>
    </svg>`;

  function attachImgFallback(img, flavor) {
    img.addEventListener('error', () => {
      const f = flavor || FLAVORS.find((x) => x.id === img.dataset.fallback);
      if (!f) { img.style.visibility = 'hidden'; return; }
      const wrap = document.createElement('div');
      wrap.className = (img.className || '') + ' can-ph';
      wrap.innerHTML = canSVG(f.color, img.alt || f.full);
      img.replaceWith(wrap);
    }, { once: true });
  }

  /* ---------------------------------------------------------------
     PASO 2 · INTRO 3D DE 11 s
     --------------------------------------------------------------- */
  /* ---------------------------------------------------------------
     Música de fondo (intro y página) con botón para activar / desactivar
     --------------------------------------------------------------- */
  /* Música · suena solo durante la intro de FYP CORP y se apaga suave al terminar
     (pedido de FARID 2026-12-15: sin música de fondo en el resto de la página) */
  let introReloj = 0; // segundo actual de la intro 3D (video o lienzo)
  function initMusic() {
    const music = $('#siteMusic'), intro = $('#intro');
    if (!music) return;
    if (!intro || intro.classList.contains('is-out')) { music.remove(); return; }
    // El audio se descarga solo cuando la intro de verdad se muestra (antes bajaba siempre)
    if (!music.getAttribute('src') && music.dataset.src) music.src = music.dataset.src;
    music.preload = 'auto';
    music.loop = false;
    music.volume = 0.5;
    let terminado = false;
    const EVENTOS = ['pointerdown', 'keydown', 'touchstart'];
    const quitar = () => EVENTOS.forEach((t) => document.removeEventListener(t, unlock, true));
    // Si el sonido empieza tarde (primer toque), entra en el mismo segundo que el video
    const alDia = () => {
      if (intro.classList.contains('is-video') && Math.abs(music.currentTime - introReloj) > 0.12) music.currentTime = introReloj;
    };
    music.addEventListener('playing', alDia, { once: true });
    const play = () => { const p = music.play(); if (p && p.catch) p.catch(() => {}); };
    // El navegador puede bloquear el sonido automático: entonces empieza con el primer toque de la intro
    function unlock(e) {
      if (e && e.target && e.target.closest && e.target.closest('#introSkip')) return; // al saltar la intro no suena
      if (!terminado && music.paused) play();
      quitar();
    }
    // Botón "Activar sonido": se oculta cuando la música ya suena
    const btnSonido = $('#introSound');
    if (btnSonido) {
      music.addEventListener('playing', () => btnSonido.classList.add('is-hidden'));
      btnSonido.addEventListener('click', () => { if (music.paused) play(); });
    }
    play();
    EVENTOS.forEach((t) => document.addEventListener(t, unlock, true));
    document.addEventListener('fyp:intro-fin', () => {
      terminado = true;
      quitar();
      if (music.paused) { music.remove(); return; }
      const v0 = music.volume, t0 = performance.now(), DUR = 900;
      const paso = (t) => {
        const k = Math.min(1, (t - t0) / DUR);
        music.volume = v0 * (1 - k);
        if (k < 1) requestAnimationFrame(paso); else { music.pause(); music.remove(); }
      };
      requestAnimationFrame(paso);
    }, { once: true });
  }

  /* Eventos · galería en baraja (callout-deck.js); el video de la tarjeta abierta se reproduce sin sonido */
  function initEventos() {
    const vids = $$('.ev-video video');
    const grid = $('.ev-grid');
    const baraja = grid && window.CalloutDeck;
    if (baraja) {
      // La entrada al hacer scroll pasa al conjunto: cada tarjeta ya usa su propio transform
      $$('.ev-item', grid).forEach((f) => {
        f.classList.remove('reveal');
        const m = $('img, video', f);
        f.setAttribute('aria-label', m ? m.alt || m.getAttribute('aria-label') || '' : '');
      });
      grid.classList.add('reveal');
      grid.removeAttribute('tabindex');
      window.CalloutDeck.montar(grid, { controles: true });
    }
    if (!vids.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      vids.forEach((v) => { v.controls = true; v.preload = 'metadata'; });
      return;
    }
    // Los videos de redes (pj-video-N.mp4) tienen un recorte liviano pj-video-N-vista.mp4:
    // como aquí van sin sonido, se usa ese; si no existe, queda el video completo
    const previa = (v) => {
      if (v.dataset.previa) return;
      v.dataset.previa = '1';
      const completo = v.getAttribute('src') || '';
      if (!/\/redes\/[^/]+\.mp4(\?.*)?$/i.test(completo)) return;
      v.addEventListener('error', () => { if (v.currentSrc.includes('-vista.mp4')) { v.src = completo; v.play().catch(() => {}); } });
      v.src = completo.replace(/\.mp4(\?.*)?$/i, '-vista.mp4$1');
    };
    const ver = (v) => { previa(v); const p = v.play(); if (p && p.catch) p.catch((err) => { if (err.name === 'NotAllowedError') v.controls = true; }); };
    if (baraja) {
      let actual = null;
      grid.addEventListener('callout:cambio', (e) => {
        if (actual) actual.pause();
        const carta = grid.children[e.detail.indice];
        actual = carta ? $('video', carta) : null;
        if (actual) ver(actual);
      });
      const fuera = new IntersectionObserver((es) => es.forEach((e) => {
        if (!actual) return;
        if (e.isIntersecting) ver(actual); else actual.pause();
      }));
      fuera.observe(grid);
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) ver(e.target); else e.target.pause();
    }), { threshold: 0.35 });
    vids.forEach((v) => io.observe(v));
  }

  /* Calendario de eventos · datos en eventos-calendario.js (window.FYP_EVENTOS) */
  function initCalendario() {
    const root = $('#calEventos');
    if (!root) return;
    const grid = $('#calGrid'), mesEl = $('#calMes'), detail = $('#calDetail'), list = $('#calList');
    const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
    const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const parse = (s) => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || '').trim()); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
    const key = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);

    // Normaliza y expande los eventos de varios días
    const eventos = (Array.isArray(window.FYP_EVENTOS) ? window.FYP_EVENTOS : [])
      .map((e) => { const ini = parse(e && e.fecha); if (!ini || !e.nombre) return null; let fin = parse(e.fechaFin); if (!fin || fin < ini) fin = ini; return Object.assign({}, e, { ini, fin }); })
      .filter(Boolean).sort((a, b) => a.ini - b.ini);
    const porDia = new Map();
    eventos.forEach((e) => { for (let d = new Date(e.ini); d <= e.fin; d.setDate(d.getDate() + 1)) { const k = key(d); if (!porDia.has(k)) porDia.set(k, []); porDia.get(k).push(e); } });

    const proximos = eventos.filter((e) => e.fin >= hoy);
    // Abre en el mes del próximo evento si es este mes o el siguiente; si no, en el mes actual
    let vista = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    let sel = null;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rango = (e) => {
      const f = (d, y) => `${d.getDate()} de ${MESES[d.getMonth()]}${y ? ' de ' + d.getFullYear() : ''}`;
      if (+e.ini === +e.fin) { const t = `${DIAS[e.ini.getDay()]} ${f(e.ini, true)}`; return t.charAt(0).toUpperCase() + t.slice(1); }
      return `Del ${f(e.ini, e.ini.getFullYear() !== e.fin.getFullYear())} al ${f(e.fin, true)}`;
    };
    const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/></svg>';
    const reloj = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

    const tarjeta = (e) => {
      const pasado = e.fin < hoy;
      const lugar = [e.lugar, e.ciudad].filter(Boolean).map(esc).join(' · ');
      const waTxt = `Hola FYP CORP, vi en la web el evento "${e.nombre}" (${rango(e)}). Quisiera más información.`;
      return `<article class="cal-card${pasado ? ' is-past' : ''}">
        <div class="cal-card-top">${e.tipo ? `<span class="cal-tag">${esc(e.tipo)}</span>` : ''}${pasado ? '<span class="cal-tag cal-tag-muted">Ya pasó</span>' : ''}</div>
        <h5 class="cal-card-name">${esc(e.nombre)}</h5>
        <p class="cal-card-date">${esc(rango(e))}</p>
        ${e.hora ? `<p class="cal-card-row">${reloj}<span>${esc(e.hora)}</span></p>` : ''}
        ${lugar ? `<p class="cal-card-row">${pin}<span>${lugar}</span></p>` : ''}
        ${e.nota ? `<p class="cal-card-note">${esc(e.nota)}</p>` : ''}
        ${pasado ? '' : `<div class="cal-card-actions">
          ${/^https?:\/\//i.test(e.mapa || '') ? `<a class="cal-btn" href="${esc(e.mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}
          <a class="cal-btn cal-btn-wa" href="${waLink(waTxt)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
        </div>`}
      </article>`;
    };

    const anim = (el, cls, animado) => { if (!reduce) reanimar(el, cls, animado); };

    function mostrarDetalle(d) {
      const evs = d ? (porDia.get(key(d)) || []) : [];
      if (d && evs.length) {
        detail.innerHTML = evs.map(tarjeta).join('');
      } else if (proximos.length) {
        detail.innerHTML = `<div class="cal-hint"><span class="cal-hint-dot"></span>Elige un día con punto dorado para ver el evento.</div>`;
      } else {
        detail.innerHTML = `<div class="cal-empty">
          <div class="cal-empty-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M12 13.2l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z" fill="currentColor"/></svg></div>
          <p class="cal-empty-title">Pronto anunciaremos nuevas fechas</p>
          <p class="cal-empty-text">Estamos armando la agenda de ferias y activaciones. ¿Tienes un evento? Llevamos POPPING JACKY y en 2027 la bebida energizante LINX</p>
          <a class="cal-btn cal-btn-wa" href="${waLink(WA_MSG.eventos)}" target="_blank" rel="noopener">Invítanos a tu evento</a>
        </div>`;
      }
      anim(detail, 'is-in');
    }

    function render(dir) {
      const y = vista.getFullYear(), m = vista.getMonth();
      mesEl.textContent = `${MESES[m]} ${y}`;
      anim(mesEl, 'is-swap');
      const offset = (new Date(y, m, 1).getDay() + 6) % 7; // lunes primero
      const total = new Date(y, m + 1, 0).getDate();
      const celdas = Math.ceil((offset + total) / 7) * 7;
      let html = '';
      for (let i = 0; i < celdas; i++) {
        const d = new Date(y, m, i - offset + 1);
        const fuera = d.getMonth() !== m;
        const evs = porDia.get(key(d)) || [];
        const cls = ['cal-day'];
        if (fuera) cls.push('is-out');
        if (+d === +hoy) cls.push('is-today');
        if (d < hoy) cls.push('is-past');
        if (evs.length) cls.push('has-ev');
        if (sel && +d === +sel) cls.push('is-sel');
        const label = `${d.getDate()} de ${MESES[d.getMonth()]}${evs.length ? ': ' + evs.map((e) => e.nombre).join(', ') : ''}`;
        html += `<button type="button" class="${cls.join(' ')}" style="--i:${i}" data-d="${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}" aria-label="${esc(label)}"${fuera ? ' tabindex="-1"' : ''}><span class="cal-num">${d.getDate()}</span>${evs.length ? `<span class="cal-dots">${evs.slice(0, 3).map(() => '<i></i>').join('')}</span>` : ''}</button>`;
      }
      grid.innerHTML = html;
      grid.dataset.dir = dir || '';
      anim(grid, 'is-anim');
    }

    function renderLista() {
      if (!proximos.length) {
        list.innerHTML = '<li class="cal-list-empty">Aún no hay fechas publicadas.</li>';
        return;
      }
      list.innerHTML = proximos.slice(0, 6).map((e, i) => `<li style="--i:${i}"><button type="button" class="cal-item" data-go="${e.ini.getFullYear()}-${e.ini.getMonth() + 1}-${e.ini.getDate()}">
        <span class="cal-item-date"><b>${e.ini.getDate()}</b><small>${MESES[e.ini.getMonth()].slice(0, 3)}</small></span>
        <span class="cal-item-txt"><strong>${esc(e.nombre)}</strong><small>${esc([e.tipo, e.ciudad].filter(Boolean).join(' · '))}</small></span>
        <span class="cal-item-go" aria-hidden="true">→</span>
      </button></li>`).join('');
    }

    const irA = (d) => {
      const dir = d.getFullYear() * 12 + d.getMonth() > vista.getFullYear() * 12 + vista.getMonth() ? 'next' : (d.getFullYear() * 12 + d.getMonth() < vista.getFullYear() * 12 + vista.getMonth() ? 'prev' : '');
      vista = new Date(d.getFullYear(), d.getMonth(), 1);
      sel = d;
      render(dir);
      mostrarDetalle(d);
    };
    const parseData = (s) => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };

    root.addEventListener('click', (ev) => {
      const nav = ev.target.closest('[data-cal]');
      if (nav) {
        const a = nav.dataset.cal;
        if (a === 'today') { vista = new Date(hoy.getFullYear(), hoy.getMonth(), 1); sel = null; render(''); mostrarDetalle(null); return; }
        vista = new Date(vista.getFullYear(), vista.getMonth() + (a === 'next' ? 1 : -1), 1);
        render(a);
        return;
      }
      const day = ev.target.closest('.cal-day');
      if (day) { const d = parseData(day.dataset.d); if (day.classList.contains('is-out')) { irA(d); return; } sel = d; $$('.cal-day', grid).forEach((b) => b.classList.toggle('is-sel', b === day)); anim(day, 'is-pop'); mostrarDetalle(d); return; }
      const go = ev.target.closest('[data-go]');
      if (go) irA(parseData(go.dataset.go));
    });

    // Deslizar con el dedo para cambiar de mes
    let x0 = null;
    grid.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    grid.addEventListener('touchend', (e) => {
      if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { vista = new Date(vista.getFullYear(), vista.getMonth() + (dx < 0 ? 1 : -1), 1); render(dx < 0 ? 'next' : 'prev'); }
    }, { passive: true });

    // Si hay un evento próximo, arranca mostrándolo
    if (proximos.length) { const p = proximos[0]; const d = p.ini < hoy ? hoy : p.ini; vista = new Date(d.getFullYear(), d.getMonth(), 1); sel = d; }
    render('');
    renderLista();
    mostrarDetalle(sel);

    // La animación de entrada de los días corre cuando el calendario aparece en pantalla
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { anim(grid, 'is-anim', grid.firstElementChild); root.classList.add('is-live'); io.disconnect(); } }, { threshold: 0.25 });
      io.observe(grid);
    } else root.classList.add('is-live');
  }

  /* Lee un MP4 (H.264, sin fragmentar) y devuelve sus cuadros listos para WebCodecs.
     Se usa solo cuando el teléfono bloquea los videos automáticos */
  function cuadrosDeMp4(buf) {
    const dv = new DataView(buf), u32 = (p) => dv.getUint32(p);
    const tipo = (p) => String.fromCharCode(dv.getUint8(p), dv.getUint8(p + 1), dv.getUint8(p + 2), dv.getUint8(p + 3));
    const caja = (ini, fin, nombre) => {
      for (let p = ini; p + 8 <= fin;) {
        const n = u32(p);
        if (tipo(p + 4) === nombre) return { d: p + 8, fin: p + n };
        if (n < 8) break;
        p += n;
      }
      return null;
    };
    const dentro = (c, ...ruta) => ruta.reduce((x, n) => x && caja(x.d, x.fin, n), c);
    const mdia = dentro({ d: 0, fin: buf.byteLength }, 'moov', 'trak', 'mdia');
    const stbl = dentro(mdia, 'minf', 'stbl'), mdhd = dentro(mdia, 'mdhd');
    const avc1 = caja(dentro(stbl, 'stsd').d + 8, dentro(stbl, 'stsd').fin, 'avc1');
    const avcC = caja(avc1.d + 78, avc1.fin, 'avcC');
    const escala = u32(mdhd.d + (dv.getUint8(mdhd.d) ? 20 : 12));
    const tabla = (n) => { const c = dentro(stbl, n); return c && { n: u32(c.d + 4), d: c.d + 8 }; };
    const stsz = dentro(stbl, 'stsz').d, total = u32(stsz + 8), fijo = u32(stsz + 4);
    const stts = tabla('stts'), ctts = tabla('ctts'), stss = tabla('stss'), stsc = tabla('stsc'), stco = tabla('stco');
    const claves = new Set();
    for (let i = 0; stss && i < stss.n; i++) claves.add(u32(stss.d + i * 4) - 1);
    const pts = [];
    for (let i = 0, t = 0; i < stts.n; i++) for (let k = u32(stts.d + i * 8); k > 0; k--) { pts.push(t); t += u32(stts.d + i * 8 + 4); }
    if (ctts) for (let i = 0, s = 0; i < ctts.n; i++) for (let k = u32(ctts.d + i * 8); k > 0; k--) pts[s++] += dv.getInt32(ctts.d + i * 8 + 4);
    const cero = Math.min(...pts), cuadros = [];
    for (let trozo = 0, regla = 0, s = 0; trozo < stco.n && s < total; trozo++) {
      while (regla + 1 < stsc.n && u32(stsc.d + (regla + 1) * 12) <= trozo + 1) regla++;
      let p = u32(stco.d + trozo * 4);
      for (let k = u32(stsc.d + regla * 12 + 4); k > 0 && s < total; k--, s++) {
        const n = fijo || u32(stsz + 12 + s * 4);
        cuadros.push({ type: !stss || claves.has(s) ? 'key' : 'delta', timestamp: Math.round((pts[s] - cero) / escala * 1e6), data: new Uint8Array(buf, p, n) });
        p += n;
      }
    }
    const hex = (p) => dv.getUint8(p).toString(16).padStart(2, '0');
    return {
      cuadros,
      config: { codec: 'avc1.' + hex(avcC.d + 1) + hex(avcC.d + 2) + hex(avcC.d + 3), description: new Uint8Array(buf, avcC.d, avcC.fin - avcC.d), codedWidth: dv.getUint16(avc1.d + 24), codedHeight: dv.getUint16(avc1.d + 26) }
    };
  }

  function runIntro() {
    const intro = $('#intro');
    if (!intro || document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); return; }
    document.documentElement.classList.add('intro-lock');
    const main = $('#introMain'), slot = $('.intro-slot', intro), video = $('#introVideo');
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let finished = false, cuadro = 0;

    const decir = (texto) => { main.textContent = texto; reanimar(slot, 'is-swap'); };

    /* Los textos de la intro siguen el reloj del video y cuentan lo que se ve dentro del nombre.
       Los tiempos caen en los pulsos de musica.mp3 (ver herramientas/intro/intro.py) */
    const GUION = [
      [0.90, () => { intro.classList.add('is-rotating'); decir('Productos de todo el mundo'); }],
      [2.69, () => decir('Constante expansión')],
      [4.56, () => decir('En ruta por todo el Perú')],
      [6.44, () => decir('Hasta tu negocio')],
      [8.30, () => intro.classList.add('is-assembled')],
      [10.2, () => intro.classList.add('is-entrando')],
      [10.85, () => finish(false)]
    ];
    let paso = 0;
    const avanzarGuion = (t) => { while (!finished && paso < GUION.length && t >= GUION[paso][0]) GUION[paso++][1](); };

    function introVideo() {
      let ultimo = -1, quieto = performance.now();
      const seguir = (ahora) => {
        if (finished) return;
        const t = video.currentTime;
        introReloj = t;
        avanzarGuion(t);
        if (t !== ultimo || document.hidden) { ultimo = t; quieto = ahora; }
        // Conexión lenta: si no arranca, queda la intro simple; si se corta a la mitad, se abre la web
        else if (ahora - quieto > 3500) { if (t < 0.1) introSimple(); else finish(false); return; }
        cuadro = requestAnimationFrame(seguir);
      };
      video.addEventListener('ended', () => finish(false));
      video.addEventListener('error', introSimple);
      cuadro = requestAnimationFrame(seguir);
      // El modo de bajo consumo del iPhone bloquea los videos automáticos: ahí se dibuja cuadro a cuadro
      document.dispatchEvent(new Event('fyp:intro-play')); // arranque.js le pone el video si aún no lo hizo
      const p = video.play();
      if (p && p.catch) p.catch((e) => { if (e.name === 'NotAllowedError') introLienzo(); else if (e.name !== 'AbortError') introSimple(); });
    }

    // La misma intro 3D dibujada en un lienzo con WebCodecs, sin depender de la reproducción automática
    async function introLienzo() {
      if (finished || !intro.classList.contains('is-video')) return;
      cancelAnimationFrame(cuadro);
      const url = video.currentSrc || video.src;
      video.removeEventListener('error', introSimple);
      video.removeAttribute('src'); video.load();
      const listos = [];
      let deco = null, raf = 0;
      const cerrar = () => {
        cancelAnimationFrame(raf);
        listos.splice(0).forEach((f) => f.close());
        if (deco && deco.state !== 'closed') deco.close();
      };
      const fallar = () => { cerrar(); introSimple(); };
      document.addEventListener('fyp:intro-fin', () => setTimeout(cerrar, 820), { once: true });
      const espera = setTimeout(fallar, 8000);
      timers.push(espera);
      try {
        if (!('VideoDecoder' in window)) throw new Error('sin WebCodecs');
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('sin video');
        const { cuadros, config } = cuadrosDeMp4(await resp.arrayBuffer());
        if (!(await VideoDecoder.isConfigSupported(config)).supported) throw new Error('sin H.264');
        if (finished || !intro.classList.contains('is-video')) return;
        const lienzo = document.createElement('canvas');
        lienzo.className = 'intro-video'; lienzo.width = config.codedWidth; lienzo.height = config.codedHeight;
        const ctx = lienzo.getContext('2d', { alpha: false });
        video.replaceWith(lienzo);
        deco = new VideoDecoder({ output: (f) => { if (finished) f.close(); else listos.push(f); }, error: fallar });
        deco.configure(config);
        let sig = 0, inicio = 0, antes = 0;
        const dibujar = (ahora) => {
          if (finished || deco.state === 'closed') return;
          // Pocos cuadros a la vez: el iPhone limita cuántos puede tener abiertos
          while (sig < cuadros.length && deco.decodeQueueSize + listos.length < 6) deco.decode(new EncodedVideoChunk(cuadros[sig++]));
          if (sig === cuadros.length) { sig++; deco.flush().catch(() => {}); }
          // Si la pestaña estuvo oculta o el teléfono se atrasa, el reloj espera y no salta
          if (inicio && ahora - antes > 250) inicio += ahora - antes - 33;
          antes = ahora;
          if (!inicio && listos.length) { inicio = ahora; clearTimeout(espera); }
          if (inicio) {
            let t = (ahora - inicio) / 1000;
            if (!listos.length && sig <= cuadros.length) { inicio += (t - introReloj) * 1000; t = introReloj; }
            introReloj = t;
            let f = null;
            while (listos.length && listos[0].timestamp <= t * 1e6 + 4000) { if (f) f.close(); f = listos.shift(); }
            if (f) { ctx.drawImage(f, 0, 0, lienzo.width, lienzo.height); f.close(); }
            avanzarGuion(t);
          }
          raf = requestAnimationFrame(dibujar);
        };
        raf = requestAnimationFrame(dibujar);
      } catch (e) { clearTimeout(espera); fallar(); }
    }

    // Intro simple (respaldo sin video): logo, FYP CORP completo y a qué se dedica
    function introSimple() {
      if (finished || !intro.classList.contains('is-video')) return;
      intro.classList.remove('is-video');
      cancelAnimationFrame(cuadro);
      video.pause(); video.removeAttribute('src'); video.load();
      logoAnimado();
    }
    function logoAnimado() {
      at(450, () => intro.classList.add('is-assembled'));
      at(3600, () => finish(false));
    }
    if (intro.classList.contains('is-video')) introVideo(); else logoAnimado();

    function finish(skipped) {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(cuadro);
      try { sessionStorage.setItem('fyp_intro_vista', '1'); } catch (e) { /* modo privado */ }
      // La luz que nace del nombre llena la pantalla y se abre hacia la web
      intro.classList.add(skipped ? 'is-saltada' : 'is-luz', 'is-out');
      document.documentElement.classList.remove('intro-lock');
      document.dispatchEvent(new Event('fyp:intro-fin'));
      setTimeout(() => { video.pause(); intro.remove(); }, skipped ? 420 : 820);
    }
    $('#introSkip').addEventListener('click', () => finish(true));
    // Si sale a media intro, el teléfono corta el video: al volver se abre la web, sin quedarse en negro
    const alRegresar = () => { if (!document.hidden && introReloj > 0) finish(true); };
    document.addEventListener('visibilitychange', alRegresar);
    window.addEventListener('pageshow', (e) => { if (e.persisted) alRegresar(); });
    document.addEventListener('keydown', function onEsc(e) {
      if (e.key === 'Escape') { finish(true); document.removeEventListener('keydown', onEsc); }
    });
  }

  /* ---------------------------------------------------------------
     Navbar, menú móvil, enlaces de WhatsApp, burbujas
     --------------------------------------------------------------- */
  function initChrome() {
    const nav = $('#navbar');
    if (nav) {
      const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 30);
      trasLayout(onScroll); window.addEventListener('scroll', onScroll, { passive: true });
    }

    const btn = $('#menuBtn'), menu = $('#mobileMenu');
    if (btn && menu) {
      btn.addEventListener('click', () => {
        const open = menu.classList.toggle('hidden') === false;
        btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      });
      const cerrarMenu = () => { menu.classList.add('hidden'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Abrir menú'); };
      $$('#mobileMenu a').forEach((a) => a.addEventListener('click', cerrarMenu));
      document.addEventListener('click', (e) => { if (!menu.classList.contains('hidden') && !menu.contains(e.target) && !btn.contains(e.target)) cerrarMenu(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.classList.contains('hidden')) { cerrarMenu(); btn.focus(); } });
    }

    // Redes sociales e icono de WhatsApp
    $$('[data-social]').forEach((box) => {
      box.innerHTML = SOCIAL.map((s) => `<a class="soc" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name} @fypcorp"><svg viewBox="0 0 24 24" aria-hidden="true">${s.svg}</svg></a>`).join('');
    });
    $$('[data-wa-icon]').forEach((el) => { el.innerHTML = WA_SVG; });

    // Enlace activo en el menú según la sección visible
    const links = $$('.nav-link, .pj-nav a, #mobileMenu a');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));

    $$('[data-wa]').forEach((a) => { a.href = waLink(WA_MSG[a.dataset.wa] || WA_MSG.general); });

    // Burbujas "popping boba"
    const colors = ['#D4AF37', '#F1D27A', '#9C7A23', '#F97316', '#E11D48', '#0284C7'];
    $$('.boba-field').forEach((field) => {
      for (let i = 0; i < 18; i++) {
        const b = document.createElement('i');
        const size = 8 + Math.random() * 34;
        b.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;--c:${colors[i % colors.length]};--dx:${(Math.random() * 80 - 40).toFixed(0)}px;animation-duration:${(10 + Math.random() * 14).toFixed(1)}s;animation-delay:-${(Math.random() * 20).toFixed(1)}s`;
        field.appendChild(b);
      }
    });

    $$('img[data-fallback]').forEach((img) => attachImgFallback(img));
    $$('#year').forEach((y) => { y.textContent = new Date().getFullYear(); });

    // Revelado al hacer scroll
    const alVer = (es, io) => es.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
    const rv = new IntersectionObserver(alVer, { threshold: 0.12 });
    // Los títulos salen apenas asoman, aunque su bloque sea alto (Para negocios lleva un video)
    const rvTexto = new IntersectionObserver(alVer, { rootMargin: '0px 0px -14% 0px' });
    $$('.reveal').forEach((el) => (el.classList.contains('reveal-texto') ? rvTexto : rv).observe(el));

    // Horario vivo (hora de Perú, UTC-5): estado, cuenta regresiva, día de hoy y corte de entrega
    const reloj = $('#reloj');
    if (reloj) {
      const HORARIO = { 1: [9, 22, 20.5], 2: [9, 22, 20.5], 3: [9, 22, 20.5], 4: [9, 22, 20.5], 5: [9, 22, 20.5], 6: [9, 18, 16.5] }; // [abre, cierra, corte entrega]
      const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
      const hora = (h) => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); const h12 = ((hh + 11) % 12) + 1; return `${h12}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${hh < 12 ? 'a. m.' : 'p. m.'}`.replaceAll(' ', '\u00a0'); };
      const falta = (x) => { const m = Math.max(1, Math.round(x * 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}`; };
      const sigApertura = (d) => { for (let k = 1; k <= 7; k++) { const nd = (d + k) % 7; if (HORARIO[nd]) return { k, nd }; } return { k: 1, nd: 1 }; };
      // Solo se escribe lo que cambió, para no borrar la traducción cada minuto
      const dicho = {};
      const poner = (id, t) => { if (dicho[id] !== t) { dicho[id] = t; $('#' + id).textContent = t; } };
      const pintar = () => {
        const now = new Date(Date.now() + (new Date().getTimezoneOffset() - 300) * 60000);
        const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, hoy = HORARIO[d];
        const open = !!hoy && h >= hoy[0] && h < hoy[1], porAbrir = !!hoy && h < hoy[0], s = sigApertura(d);
        const manana = s.k === 1;
        reloj.classList.toggle('is-open', open);
        reloj.classList.toggle('is-closed', !open);
        poner('openNow', open ? 'Abierto ahora' : 'Cerrado ahora');
        poner('openTxt', open ? `Cerramos a las ${hora(hoy[1])}, en ${falta(hoy[1] - h)}`
          : porAbrir ? `Abrimos hoy a las ${hora(hoy[0])}`
          : `Abrimos ${manana ? 'mañana' : 'el ' + DIAS[s.nd]} a las ${hora(HORARIO[s.nd][0])}`);
        $$('#weekDays li').forEach((li) => li.classList.toggle('is-today', li.dataset.d.includes(d)));
        // Entrega: manda la hora límite de hoy y, si ya cerramos, la del próximo día de atención
        const deHoy = open || porAbrir, ref = deHoy ? hoy : HORARIO[s.nd], corte = hora(ref[2]);
        const sig = deHoy ? s : sigApertura(s.nd);
        poner('cutDia', `Entrega local ${deHoy ? 'de hoy' : manana ? 'de mañana' : 'del ' + DIAS[s.nd]}`);
        poner('cutNow', deHoy && h < ref[2]
          ? (ref[2] - h > 3 ? `Pide antes de las ${corte} y llega hoy` : `Te quedan ${falta(ref[2] - h)} para pedir y recibir hoy`)
          : `Pide ahora y sale en la primera ruta ${manana ? 'de mañana' : 'del ' + DIAS[s.nd]}`);
        poner('cutAntes', `Si pides antes de las ${corte}`);
        poner('cutLuego', sig.k === 1 ? 'Sale al día siguiente' : `Sale el ${DIAS[sig.nd]}`);
        poner('cutDespues', `Si pides después de las ${corte}`);
        const ahora = $('#dayNow');
        ahora.hidden = !open;
        if (open) {
          const p = h < hoy[2] ? (h - hoy[0]) / (hoy[2] - hoy[0]) * 50 : 50 + (h - hoy[2]) / (hoy[1] - hoy[2]) * 50;
          ahora.style.setProperty('--p', p + '%');
          ahora.style.setProperty('--n', p);
        }
      };
      pintar();
      setInterval(pintar, 60000);
    }
  }

  /* ---------------------------------------------------------------
     Cine del inicio · animación 3D de 46 s (assets/cine/cine.js). Subtítulos por idioma y videos reales: assets/cine/contenido.js
     Se ve sola y sin sonido en el recuadro; "Reproducir con audio" la abre a pantalla completa con la voz
     --------------------------------------------------------------- */
  const CINE_V = '20261224c'; // al publicar la reemplaza copiar-assets.mjs por la huella de assets/cine
  let cineJs = null; // los tres videos de la portada usan el mismo archivo: se descarga una sola vez
  const cargarScript = (src) => new Promise((ok, mal) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = mal; document.head.append(s); });
  const cargarCineJs = () => cineJs || (cineJs = cargarScript('assets/cine/cine.js?v=' + CINE_V));
  let contenido = null; // textos y tomas reales: los usan el video del inicio y el de "Para negocios"
  const cargarContenido = () => contenido || (contenido = cargarScript('assets/cine/contenido.js?v=' + CINE_V).catch(() => { contenido = null; }));
  let idiomaWeb = 'es'; // el que está elegido en el menú de idioma (initIdioma)
  // Con ahorro de datos o señal muy lenta quedan las versiones simples
  const sinCine = () => { const d = navigator.connection || {}; return !window.ResizeObserver || d.saveData || /2g/.test(d.effectiveType || ''); };
  const trasIntro = (f) => { const i = $('#intro'); if (i && !i.classList.contains('is-out') && !document.documentElement.classList.contains('no-intro')) document.addEventListener('fyp:intro-fin', f, { once: true }); else f(); };
  const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Mandos comunes de los videos 3D (inicio, "Cómo comprar" y "Para negocios"): silencio en la página, pantalla completa con audio
  function videoCine(caja, { crear, titulo, alFin = () => false, cuando = trasIntro }) {
    if (!caja || sinCine()) return null; // queda la portada
    const parte = (n) => $(`[data-cine="${n}"]`, caja);
    const pantalla = parte('pantalla'), mandos = parte('mandos'), btnAudio = parte('audio'), btnPausa = parte('pausa'), btnCerrar = parte('cerrar'), cta = parte('cta');
    const PAUSA = btnPausa.innerHTML, PLAY = btnAudio.querySelector('svg').outerHTML + '<span>Seguir</span>';
    let cine = null, visible = false, detenido = false, espera = 0, cargando = false, guardado = null, perdidas = 0, porSeguir = false, pendiente = null;
    const abierta = () => caja.classList.contains('is-full');
    const boton = () => {
      const on = cine.activo || espera;
      btnPausa.innerHTML = on ? PAUSA : PLAY;
      btnPausa.setAttribute('aria-label', on ? 'Pausar video' : 'Seguir video');
    };
    const mudo = (desde) => { clearTimeout(espera); espera = 0; cine.reproducir({ desde }).then(boton); };
    const parar = () => { clearTimeout(espera); espera = 0; cine.pausar(); boton(); };
    const seguir = () => {
      detenido = false; cta.hidden = true;
      if (porSeguir) { btnPausa.hidden = porSeguir = false; btnAudio.hidden = true; }
      if (abierta()) cine.reproducir({ voz: true }).then(boton); else mudo();
    };
    // Fuera de la vista no gasta batería
    const segunVista = () => {
      if (!cine || abierta() || detenido) return;
      if (visible && !document.hidden) { if (!cine.activo && !espera) mudo(); } else parar();
    };
    const enCelular = window.matchMedia('(hover: none)').matches;
    async function cargar() {
      if (cine || cargando) return;
      cargando = true;
      let nuevo;
      try {
        await cargarCineJs();
        const armado = crear(pantalla);
        // Si al volver el teléfono lo deja colgado al armarlo, se puede intentar otra vez
        nuevo = !guardado ? await armado : await Promise.race([armado, new Promise((ok, mal) => setTimeout(() => { if (nuevo) return; armado.then((c) => c.destruir(), () => {}); mal(new Error('tarde')); }, 20000))]);
      } catch (e) { // sin WebGL queda la portada
        if (guardado && !abierta()) mandos.hidden = true;
        if (pendiente) { pendiente = null; rotulo('Continuar'); }
        return;
      } finally { cargando = false; }
      cine = nuevo;
      cine.alTerminar = (conVoz) => {
        const fin = alFin(conVoz);
        if (conVoz) { btnAudio.hidden = false; btnAudio.querySelector('span').textContent = 'Repetir'; btnPausa.hidden = true; cta.hidden = false; }
        else if (fin) { detenido = true; cta.hidden = false; }
        else if (quieto()) detenido = true;
        else espera = setTimeout(() => { espera = 0; if (visible && !document.hidden) mudo(0); }, 3000);
        boton();
      };
      mandos.hidden = false;
      // El navegador puede quitarle la memoria gráfica al video, sobre todo al estar en otra app: se arma de nuevo
      const lienzo = $('canvas', pantalla);
      lienzo.addEventListener('webglcontextlost', () => { if (cine !== nuevo) return; soltar(); if (++perdidas < 4) volver(); });
      if (guardado) {
        cine.retomar(Math.min(guardado.t, cine.duracion), guardado.eleccion);
        cine.medir();
        if (abierta()) { if (guardado.termino) boton(); else pausado(); }
        guardado = null;
      }
      if (document.hidden && enCelular) { soltar(); return; } // salió mientras cargaba
      if (lienzo.getContext('webgl2')?.isContextLost()) { soltar(); if (++perdidas < 4) volver(); return; }
      if (pendiente) { const f = pendiente; pendiente = null; f(); return; }
      segunVista();
    }
    /* Salir y volver. En el celular, con la página en segundo plano, el sistema congela o borra los videos 3D y cierra las
       pestañas que más memoria ocupan. Por eso al salir se sueltan, y al volver se arma el que está a la vista, en el mismo segundo */
    function soltar() {
      if (!cine) return;
      const c = cine;
      guardado = { t: c.tiempo, eleccion: { ...c.eleccion }, termino: btnPausa.hidden && !porSeguir };
      clearTimeout(espera); espera = 0;
      cine = null; // antes de destruir, para no confundirlo con una pérdida
      try { c.destruir(); } catch (e) { /* el navegador ya lo había quitado */ }
    }
    const volver = () => { if (guardado && !document.hidden && (visible || abierta())) cargar(); };
    // A pantalla completa espera un toque: el iPhone solo deja sonar la voz después de uno
    const rotulo = (t) => { btnAudio.querySelector('span').textContent = t; };
    const pausado = () => { btnAudio.hidden = false; rotulo('Continuar'); btnPausa.hidden = porSeguir = true; boton(); };
    const alSalir = () => { if (!cine) return; if (enCelular) soltar(); else if (abierta()) { if (cine.activo) { parar(); pausado(); } } else segunVista(); };
    const alVolver = () => { if (document.hidden) return; perdidas = 0; volver(); segunVista(); };
    // Lo sube a la capa superior del navegador: ahí ninguna sección de la página lo recorta, lo mueve ni lo tapa
    function alFrente() {
      if (!abierta() || !caja.showPopover) return;
      caja.setAttribute('popover', 'manual');
      try { caja.showPopover(); } catch (e) { caja.removeAttribute('popover'); }
      cine?.medir();
    }
    function abrir() {
      caja.classList.add('is-full'); document.documentElement.classList.add('cine-abierto');
      caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true'); caja.setAttribute('aria-label', titulo);
      // En la computadora también oculta la barra del navegador; el iPhone no lo permite y basta con llenar la ventana
      if (caja.requestFullscreen && window.matchMedia('(hover: hover)').matches) caja.requestFullscreen().catch(alFrente);
      else alFrente();
      cine.medir();
    }
    function cerrar() {
      if (!abierta()) return;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      caja.removeAttribute('popover'); // también lo baja de la capa superior
      caja.classList.remove('is-full'); document.documentElement.classList.remove('cine-abierto');
      ['role', 'aria-modal', 'aria-label'].forEach((x) => caja.removeAttribute(x));
      cta.hidden = true; btnPausa.hidden = false; btnAudio.hidden = false; btnAudio.querySelector('span').textContent = 'Reproducir con audio';
      detenido = true; porSeguir = false; pendiente = null;
      if (cine) { cine.irA(cine.duracion); parar(); cine.medir(); } else if (guardado) { guardado.t = Infinity; volver(); }
      btnAudio.focus({ preventScroll: true });
    }
    btnAudio.addEventListener('click', () => {
      if (!cine) { alCargar(porSeguir ? seguir : conAudio); return; }
      if (porSeguir) { seguir(); btnCerrar.focus({ preventScroll: true }); return; }
      conAudio();
    });
    // Si lo tocan antes de que termine de cargar, el toque no se pierde: arranca apenas esté listo
    function alCargar(f) { pendiente = f; perdidas = 0; if (abierta()) rotulo('Cargando…'); if (guardado) cargar(); }
    pantalla.addEventListener('click', (e) => { if (porSeguir && !e.target.closest('button, a')) btnAudio.click(); }); // a pantalla completa y en pausa basta tocar el video
    function conAudio() {
      clearTimeout(espera); espera = 0; cta.hidden = true;
      if (!abierta()) abrir();
      btnAudio.hidden = true; btnPausa.hidden = false; cine.reproducir({ voz: true, desde: 0 }).then(boton); btnCerrar.focus({ preventScroll: true });
    }
    btnPausa.addEventListener('click', () => { if (!cine) return; if (cine.activo || espera) { detenido = true; parar(); } else seguir(); });
    btnCerrar.addEventListener('click', cerrar);
    document.addEventListener('keydown', (e) => {
      if (!abierta()) return;
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'Tab') { // el foco no sale de la animación
        const f = $$('button, a', caja).filter((x) => x.getClientRects().length), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) cerrar(); });
    document.addEventListener('visibilitychange', () => (document.hidden ? alSalir() : alVolver()));
    window.addEventListener('pagehide', alSalir); // al ir a otra página y regresar con "atrás"
    window.addEventListener('pageshow', (e) => { if (e.persisted) alVolver(); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; volver(); segunVista(); }, { threshold: .35 }).observe(pantalla);
    cuando(cargar);
    return { cta, cerrar, seguir, get cine() { return cine; } };
  }
  /* Puerto en 3D del inicio (assets/cine/puerto.js). Se carga al terminar la intro, para no competir con su video */
  function initPuerto() {
    const caja = $('#puerto');
    if (!caja || sinCine()) return; // queda la portada
    let puerto = null, cargando = false, intentos = 0, visible = false, listo = false;
    const cargar = async () => {
      if (puerto || cargando || !listo || !visible || document.hidden || intentos > 3) return;
      cargando = true; intentos++;
      try {
        if (!window.FypPuerto) await cargarScript('assets/cine/puerto.js?v=' + CINE_V);
        puerto = await window.FypPuerto.montar(caja, { base: 'assets/cine/', version: CINE_V, alPerder: () => { puerto = null; setTimeout(cargar, 400); } });
        if (!puerto) intentos = 9; // sin WebGL no se vuelve a intentar
        else if (!btn.isConnected) caja.append(btn);
      } catch (e) { /* queda la portada; se intenta otra vez al volver a verla */ }
      cargando = false;
      if (document.hidden) alSalir();
    };
    // En el celular se suelta la memoria gráfica al salir a otra app y se arma de nuevo al volver, como los videos 3D
    const alSalir = () => { if (puerto && window.matchMedia('(hover: none)').matches) { puerto.destruir(); puerto = null; } };
    document.addEventListener('visibilitychange', () => { if (document.hidden) alSalir(); else { if (intentos < 9) intentos = 0; cargar(); } });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; cargar(); }, { threshold: .1 }).observe(caja);
    /* Pantalla completa. El botón vive fuera de la animación: si hay que armarla de nuevo, siempre se puede salir */
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'pu-llena';
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7a1 1 0 1 0-1.4 1.4l4.9 4.9-4.9 4.9a1 1 0 1 0 1.4 1.4l4.9-4.9 4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4z"/></svg><span>Salir</span>';
    const abierta = () => caja.classList.contains('is-full');
    const pintar = () => btn.setAttribute('aria-label', abierta() ? 'Salir de pantalla completa' : 'Ver en pantalla completa');
    pintar();
    // Capa superior del navegador, como los videos: en el iPhone no hay otra forma de llenar la pantalla
    const alFrente = () => {
      if (!abierta() || !caja.showPopover) return;
      caja.setAttribute('popover', 'manual');
      try { caja.showPopover(); } catch (e) { caja.removeAttribute('popover'); }
    };
    const abrir = () => {
      caja.parentElement.style.minHeight = caja.offsetHeight + 'px'; // la página de atrás no se mueve
      caja.classList.add('is-full'); document.documentElement.classList.add('cine-abierto');
      caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true');
      // En el iPad no: ahí deslizar hacia abajo cierra la pantalla completa y chocaría con girar la vista
      if (caja.requestFullscreen && (window.matchMedia('(hover: hover)').matches || /Android/.test(navigator.userAgent))) caja.requestFullscreen().then(() => { if (!abierta()) document.exitFullscreen().catch(() => {}); }, alFrente); // por si salió antes de que terminara de abrirse
      else alFrente();
      pintar();
    };
    const cerrar = () => {
      if (!abierta()) return;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      caja.removeAttribute('popover'); caja.removeAttribute('aria-modal');
      caja.setAttribute('role', 'group');
      caja.classList.remove('is-full'); document.documentElement.classList.remove('cine-abierto');
      caja.parentElement.style.minHeight = '';
      pintar(); btn.focus({ preventScroll: true });
    };
    btn.addEventListener('click', () => (abierta() ? cerrar() : abrir()));
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) cerrar(); });
    document.addEventListener('keydown', (e) => {
      if (!abierta()) return;
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'Tab') { // el foco no sale de la animación
        const f = $$('button', caja).filter((x) => x.getClientRects().length), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    trasIntro(() => (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(() => { listo = true; cargar(); }, { timeout: 1500 }));
  }
  function initCine() {
    const caja = $('#cine'), selector = $('[data-cine="idioma"]', caja || document);
    if (!selector) return;
    let elegido = null; // el idioma que se puso solo en el video: se conserva si hay que armarlo de nuevo
    const video = videoCine(caja, {
      titulo: 'Animación de FYP CORP',
      crear: async (p) => {
        await cargarContenido(); // sin él, el video sale sin subtítulos
        const cine = await window.FypCine.montar(p, {
          base: 'assets/', contenido: window.FYP_VIDEO, idioma: elegido || idiomaWeb,
          voces: { es: 'assets/cine/voz-es.mp3?v=' + CINE_V }, // idiomas con voz grabada; en los demás habla el navegador sobre la música
          musica: 'assets/cine/musica.mp3?v=' + CINE_V
        });
        cine.idioma(elegido || idiomaWeb); // por si cambió mientras cargaba
        pintarIdioma(cine);
        return cine;
      },
      cuando: (cargar) => { const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) { cerca.disconnect(); trasIntro(cargar); } }, { rootMargin: '600px 0px' }); cerca.observe(caja); }
    });
    // Idioma del video: sigue al menú de la página, y aquí se cambia solo el video, sin recargar ni perder el segundo en que va.
    // Son botones y no un <select> porque el iPhone solo deja hablar a su voz después de un toque
    const btn = $('button', selector), lista = $('ul', selector);
    const IDIOMAS_VIDEO = { es: 'Español', en: 'English', pt: 'Português', 'zh-CN': '中文 (简体)', 'zh-TW': '中文 (台灣)', ja: '日本語', ko: '한국어', fr: 'Français', de: 'Deutsch', it: 'Italiano', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी' };
    lista.innerHTML = Object.entries(IDIOMAS_VIDEO).map(([c, n]) => `<li><button type="button" lang="${c}" data-lang="${c}">${n}</button></li>`).join('');
    const abrirLista = (si) => { lista.hidden = !si; btn.setAttribute('aria-expanded', String(si)); };
    function pintarIdioma(cine) {
      const l = cine.lengua; $('span', btn).textContent = l === 'zh-TW' ? 'TW' : l.slice(0, 2).toUpperCase();
      btn.setAttribute('aria-label', `Idioma del video: ${IDIOMAS_VIDEO[l]}`);
      $$('[data-lang]', lista).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    }
    const poner = (l) => { elegido = l; if (video?.cine) { video.cine.idioma(l); pintarIdioma(video.cine); } };
    btn.addEventListener('click', () => { abrirLista(lista.hidden); if (!lista.hidden) $('[aria-pressed="true"]', lista)?.focus({ preventScroll: true }); });
    lista.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) { poner(b.dataset.lang); abrirLista(false); btn.focus({ preventScroll: true }); } });
    selector.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lista.hidden) { e.stopPropagation(); abrirLista(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (!lista.hidden && !selector.contains(e.target)) abrirLista(false); });
    document.addEventListener('fyp:idioma', () => poner(idiomaWeb));
  }

  /* ---------------------------------------------------------------
     Para negocios · video interactivo de la red de distribución
     El visitante elige su negocio y su sabor, y el video continúa con eso. El orden de RED es el de las frases de red-voz.mp3
     --------------------------------------------------------------- */
  const RED = [
    { nombre: 'Bodega', titulo: 'Tu bodega', corta: 'Vitrinas que llaman la atención', frase: 'Tu bodega, con bebidas que llaman la atención desde la vitrina', mi: 'mi bodega', adorno: 'cajas', rubro: 'Bodega o minimarket' },
    { nombre: 'Minimarket', titulo: 'Tu minimarket', corta: 'Novedades en tu refrigeradora', frase: 'Tu minimarket, con novedades listas para tu refrigeradora', mi: 'mi minimarket', adorno: 'carrito', rubro: 'Bodega o minimarket' },
    { nombre: 'Cafetería', titulo: 'Tu cafetería', corta: 'Una bebida diferente en la carta', frase: 'Tu cafetería, con una bebida diferente en la carta', mi: 'mi cafetería', adorno: 'taza', rubro: 'Cafetería o heladería' },
    { nombre: 'Restobar', titulo: 'Tu restobar', corta: 'Perlas en cada brindis', frase: 'Tu restobar, con perlas que explotan en cada brindis', mi: 'mi restobar', adorno: 'copa', rubro: 'Restobar o discoteca' },
    { nombre: 'Tienda', titulo: 'Tu tienda', corta: 'Un producto distinto', frase: 'Tu tienda, con un producto distinto en el mostrador', mi: 'mi tienda', adorno: 'bolsa', rubro: 'Tienda de conveniencia' },
    { nombre: 'Otro negocio', titulo: 'Tu negocio', corta: 'Algo nuevo para tus clientes', frase: 'Tu negocio, con algo nuevo para tus clientes', mi: 'mi negocio', adorno: 'mas' }
  ];
  function initRed() {
    const caja = $('#red'), f = $('#b2bForm'); if (!caja || !f) return;
    const el = f.elements; let elegido = null;
    const video = videoCine(caja, {
      titulo: 'Video interactivo de la red de distribución',
      crear: async (p) => { await cargarContenido(); return window.FypCine.montarRed(p, {
        base: 'assets/', v: CINE_V, negocios: RED, contenido: window.FYP_VIDEO, nombre: () => el.negocio.value.trim().slice(0, 22),
        alElegir(cual, i, visitante) {
          if (cual === 'negocio') { elegido = visitante ? RED[i] : null; video.cta.firstElementChild.textContent = 'Registrar ' + RED[i].mi; }
          if (visitante && !video.cine.activo) video.seguir();
        }
      }); },
      alFin: () => !!elegido, // si el visitante eligió, no se repite solo: queda el botón para registrarse
      cuando: (cargar) => { const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) { cerca.disconnect(); trasIntro(cargar); } }, { rootMargin: '900px 0px' }); cerca.observe(caja); }
    });
    if (!video) return;
    video.cta.addEventListener('click', () => {
      video.cerrar();
      f.dispatchEvent(new CustomEvent('ir-paso', { detail: 1 }));
      if (elegido && elegido.rubro) { el.rubro.value = elegido.rubro; el.rubro.dispatchEvent(new Event('change', { bubbles: true })); }
      f.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' });
      // En celular no se abre el teclado de golpe
      if (window.matchMedia('(hover: hover)').matches) el.negocio.focus({ preventScroll: true });
      else { const t = $('.b2b-form-title', f); t.tabIndex = -1; t.focus({ preventScroll: true }); }
    });
  }

  /* ---------------------------------------------------------------
     Cómo comprar · video interactivo dentro del teléfono
     El visitante arma un pedido (sabor, cantidad, destino y pago) y al final lo envía por WhatsApp. La lista de 3 pasos avanza con el video
     --------------------------------------------------------------- */
  function initCompra() {
    const caja = $('#compra'), pasos = $$('#howtoSteps .howto-step'); if (!caja || !pasos.length) return;
    let mio = {}, actual = -1; // mio: solo lo que eligió el visitante, no lo que el video eligió por él
    const mensaje = () => {
      const { SABORES, CANTIDADES, DESTINOS, PAGOS } = window.FypCine, l = [];
      if (mio.sabor != null) l.push('Sabor: ' + SABORES[mio.sabor].n);
      if (mio.cantidad != null) l.push(`Cantidad: ${CANTIDADES[mio.cantidad].n}${mio.cantidad ? ` (${CANTIDADES[mio.cantidad].d})` : ', [número de latas]'}`);
      if (mio.destino != null) l.push('Destino: ' + (mio.destino === 2 ? 'provincia, [ciudad y agencia]' : `${DESTINOS[mio.destino].n}, [dirección]`));
      if (mio.pago != null) l.push('Pago: ' + PAGOS[mio.pago].n);
      return l.length ? ['Hola FYP CORP, quiero hacer un pedido de POPPING JACKY', ...l].join('\n') : WA_MSG.b2c;
    };
    const marcar = (t) => {
      const { PASOS_COMPRA: p } = window.FypCine, n = t < p[1] ? 0 : t < p[2] ? 1 : 2, ini = n ? p[n] : 0, fin = p[n + 1] || video.cine?.duracion || 50;
      if (n !== actual) { actual = n; pasos.forEach((b, i) => { b.classList.toggle('is-active', i === n); b.setAttribute('aria-current', i === n ? 'step' : 'false'); }); }
      pasos[n].lastElementChild.style.transform = `scaleX(${Math.min(1, (t - ini) / (fin - ini)).toFixed(3)})`;
    };
    const video = videoCine(caja, {
      titulo: 'Video interactivo de cómo comprar',
      crear: (p) => window.FypCine.montarCompra(p, {
        base: 'assets/', v: CINE_V, alAvanzar: (t) => marcar(t),
        alElegir(cual, i, visitante) {
          if (cual === 'sabor') mio = {}; // empieza otro pedido
          if (visitante) mio[cual] = i; else delete mio[cual];
          video.cta.href = waLink(mensaje());
          if (visitante && !video.cine.activo) video.seguir();
        }
      }),
      alFin: () => Object.keys(mio).length > 0,
      cuando: (cargar) => { const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) { cerca.disconnect(); trasIntro(cargar); } }, { rootMargin: '900px 0px' }); cerca.observe(caja); }
    });
    if (!video) return;
    video.cta.href = waLink(WA_MSG.b2c);
    video.cta.addEventListener('click', () => video.cerrar());
    pasos.forEach((b, i) => b.addEventListener('click', () => {
      if (!video.cine) return;
      video.cine.irA(window.FypCine.PASOS_COMPRA[i]); video.seguir();
      const c = caja.getBoundingClientRect(); if (c.top < 60 || c.bottom > innerHeight) $('.phone', caja).scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'center' });
    }));
  }

  /* ---------------------------------------------------------------
     Catálogo de sabores
     --------------------------------------------------------------- */
  const SPLASH = '<svg class="pj-splash" viewBox="0 0 200 200" aria-hidden="true"><path d="M100 18c9 0 11 22 20 24s22-14 29-8-6 22 0 29 27 2 29 11-20 15-20 24 18 18 13 26-25 1-31 8 2 28-6 32-18-13-26-13-19 17-27 13 0-25-6-31-27 1-31-7 15-19 13-28-20-13-16-21 25-4 28-12-11-25-4-30 21 6 28 0 1-23 10-26 9 18 17 17 5-27 14-27z"/></svg>';

  function renderFlavors() {
    const grid = $('#flavorGrid');
    if (!grid) return;
    grid.innerHTML = FLAVORS.map((f) => `
      <article class="pj-flavor reveal" style="--c:${f.color}" id="sabor-${f.id}">
        <div class="pj-flavor-top">
          ${SPLASH}
          <span class="pj-flavor-new">¡NUEVO!</span>
          <img src="${f.img}" alt="Lata POPPING JACKY ${esc(f.full)} 240 ml" width="214" height="560" loading="lazy" decoding="async" data-flavor="${f.id}" />
        </div>
        <div class="pj-flavor-body">
          <span class="pj-flavor-tea">${esc(f.teaShort)}</span>
          <h3>${esc(f.name)}</h3>
          <p class="pj-flavor-desc">${esc(f.short)}</p>
          <div class="pj-flavor-price">
            <div><small>Lata 240 ml</small><strong>S/ 8.00</strong></div>
            <div><small>Caja ×24</small><strong>S/ 144.00</strong></div>
          </div>
          <div class="pj-flavor-actions">
            <button type="button" data-add="${f.id}" data-kind="units">+ 1 lata</button>
            <button type="button" class="ghost" data-add="${f.id}" data-kind="boxes">+ 1 caja</button>
          </div>
          <button type="button" class="pj-flavor-link" data-nutri="${f.id}">Ver ficha y nutrición</button>
        </div>
      </article>`).join('');
    $$('img[data-flavor]', grid).forEach((img) => attachImgFallback(img, FLAVORS.find((f) => f.id === img.dataset.flavor)));

    grid.addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      const info = e.target.closest('[data-nutri]');
      if (add) { Calc.add(add.dataset.add, add.dataset.kind || 'units', 1); $('#pedido').scrollIntoView({ behavior: 'smooth' }); }
      if (info) openNutri(info.dataset.nutri);
    });
  }

  function openNutri(id) {
    const f = FLAVORS.find((x) => x.id === id);
    const pend = '<span class="pending">Por completar según etiqueta posterior de la lata</span>';
    $('#nutriBody').innerHTML = `
      <div class="flex flex-wrap items-center gap-5 pr-10">
        <img loading="lazy" decoding="async" src="${f.img}" alt="" class="h-28 w-auto" data-si-falla="quitar" />
        <div>
          <p class="text-xs font-bold uppercase tracking-widest" style="color:${f.color}">Información nutricional · Cód. ${esc(f.sku)}</p>
          <h2 id="nutriTitle" class="font-display text-2xl font-extrabold text-navy">${esc(f.full)}</h2>
          <p class="text-sm italic text-slate-500">${esc(f.en)}</p>
        </div>
      </div>
      <table class="nutri-table">
        <tr><th>Base de té</th><td>${esc(f.tea)}</td></tr>
        <tr><th>Aporte frutal</th><td>${esc(f.fruit)}</td></tr>
        <tr><th>Contenido y origen</th><td>240 ml (8.11 fl. oz.) · 0.0% alcohol · Hecho en Taiwán</td></tr>
      </table>
      <h3 class="mt-6 font-display font-extrabold text-navy">Tabla nutricional (por envase de 240 ml)</h3>
      <table class="nutri-table">
        <tr><th>Parámetro</th><th>Cantidad por porción (1 lata = 240 ml)</th></tr>
        <tr><td>Tamaño de la porción</td><td>1 lata (240 ml / 8.11 fl. oz.)</td></tr>
        <tr><td>Energía / Calorías</td><td>${pend}</td></tr>
        <tr><td>Carbohidratos totales</td><td>${pend}</td></tr>
        <tr><td>Azúcares totales / añadidos</td><td>${pend}</td></tr>
        <tr><td>Sodio / Grasas / Proteínas</td><td>${pend}</td></tr>
      </table>
      <div class="mt-5 flex items-center gap-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <div class="octagon shrink-0" style="width:72px;height:72px;font-size:.62rem"><span>ALTO EN<br>AZÚCAR</span></div>
        <p>Evitar su consumo excesivo. No recomendado para personas diabéticas. No apto para niños menores de 3 años (peligro de asfixia por las esferas de popping boba). Conservar en lugar fresco y seco; una vez abierto, consumir lo antes posible. Vida útil: 2 años (fecha en la base).</p>
      </div>`;
    $('#modalNutri').showModal();
  }

  /* ---------------------------------------------------------------
     Calculadora de pedido → WhatsApp
     --------------------------------------------------------------- */
  const Calc = (() => {
    const ROWS = FLAVORS.map((f) => ({ id: f.id, name: f.name, color: f.color, img: f.img, canBuyUnits: true }))
      .concat([{ id: 'surtida', name: 'Caja surtida', color: '#0D9488', img: null, canBuyUnits: false }]);
    const state = Object.fromEntries(ROWS.map((r) => [r.id, { units: 0, boxes: 0 }]));
    let form;

    function stepper(rowId, kind, label, color) {
      return `<div class="stepper" style="--c:${color}">
        <span class="stepper-label">${label}</span>
        <div class="stepper-ctl">
          <button type="button" data-step="-1" data-row="${rowId}" data-kind="${kind}" aria-label="Restar ${label}">−</button>
          <input type="number" min="0" max="999" inputmode="numeric" value="0" data-row="${rowId}" data-kind="${kind}" aria-label="${label}" />
          <button type="button" data-step="1" data-row="${rowId}" data-kind="${kind}" aria-label="Sumar ${label}">+</button>
        </div></div>`;
    }

    function render() {
      form = $('#calc');
      if (!form) return;
      $('#calcRows').innerHTML = ROWS.map((r) => `
        <div class="calc-row" style="--c:${r.color}">
          <div class="calc-flavor">
            ${r.img ? `<img src="${r.img}" alt="" width="214" height="560" loading="lazy" data-si-falla="punto" />` : '<span class="dot">🎨</span>'}
            <div><strong>${esc(r.name)}</strong><small>${r.canBuyUnits ? 'Lata 240 ml' : 'Mix de los 4 sabores · 24 latas'}</small></div>
          </div>
          <div class="calc-steppers">
            ${r.canBuyUnits ? stepper(r.id, 'units', 'Unidades ' + r.name, r.color) : '<div class="stepper-empty" aria-hidden="true">—</div>'}
            ${stepper(r.id, 'boxes', 'Cajas ' + r.name, r.color)}
          </div>
        </div>`).join('');

      form.addEventListener('click', (e) => {
        const b = e.target.closest('[data-step]');
        if (!b) return;
        add(b.dataset.row, b.dataset.kind, Number(b.dataset.step));
      });
      form.addEventListener('input', (e) => {
        const inp = e.target.closest('input[data-row]');
        if (inp) { set(inp.dataset.row, inp.dataset.kind, inp.value, false); return; }
        if (e.target.name === 'ruc') e.target.value = e.target.value.replace(/\D/g, '');
        update();
      });
      form.addEventListener('change', (e) => {
        if (e.target.name === 'comprobante') $('#rucWrap').classList.toggle('hidden', e.target.value !== 'Factura');
        update();
      });
      // Departamento → Provincia → Distrito
      const U = window.FYP_UBIGEO || {};
      const sortEs = (arr) => arr.slice().sort((x, y) => x.localeCompare(y, 'es'));
      const fillSel = (sel, items) => { sel.innerHTML = '<option value="">Selecciona</option>' + items.map((n) => `<option>${esc(n)}</option>`).join(''); sel.disabled = !items.length; };
      const fe = form.elements;
      fillSel(fe.departamento, sortEs(Object.keys(U)));
      fe.departamento.addEventListener('change', () => { fillSel(fe.provincia, fe.departamento.value ? sortEs(Object.keys(U[fe.departamento.value] || {})) : []); fillSel(fe.distrito, []); });
      fe.provincia.addEventListener('change', () => { fillSel(fe.distrito, fe.departamento.value && fe.provincia.value ? sortEs((U[fe.departamento.value] || {})[fe.provincia.value] || []) : []); });
      form.addEventListener('submit', submit);
      $('#calcReset').addEventListener('click', () => { ROWS.forEach((r) => { state[r.id] = { units: 0, boxes: 0 }; }); sync(); });
      sync();
    }

    function set(id, kind, val, syncInput = true) {
      const n = Math.max(0, Math.min(999, parseInt(val, 10) || 0));
      state[id][kind] = n;
      if (syncInput) sync(); else update();
    }
    function add(id, kind, delta) { set(id, kind, state[id][kind] + delta); }
    function sync() {
      $$('#calcRows input[data-row]').forEach((i) => { i.value = state[i.dataset.row][i.dataset.kind]; });
      update();
    }

    function totals() {
      const units = ROWS.reduce((s, r) => s + state[r.id].units, 0);
      const boxes = ROWS.reduce((s, r) => s + state[r.id].boxes, 0);
      // Desde 4 latas sueltas (se pueden mezclar sabores) cada una sale a S/ 7.50
      const unitPrice = units >= PRICE.unit4Min ? PRICE.unit4 : PRICE.unit;
      const packs = Math.floor(boxes / PRICE.packBoxes);
      const looseBoxes = boxes % PRICE.packBoxes;
      const total = packs * PRICE.pack + looseBoxes * PRICE.box + units * unitPrice;
      const cans = units + boxes * PRICE.boxUnits;
      const saving = cans * PRICE.unit - total;
      return { units, unitPrice, boxes, packs, looseBoxes, total, cans, saving };
    }

    function shippingText() {
      const fe = form.elements;
      const place = [fe.distrito.value, fe.provincia.value, fe.departamento.value].filter(Boolean).join(', ');
      return '🚚 <strong>Entrega local el mismo día</strong> o <strong>envío por agencia</strong> (Shalom / Marvisur) a todo el Perú. El costo de envío se confirma por WhatsApp.'
        + (place ? `<br><span class="calc-dest">📍 Destino: ${esc(place)}</span>` : '');
    }

    function update() {
      const t = totals();
      const lines = [];
      ROWS.forEach((r) => {
        const s = state[r.id];
        if (s.units) lines.push(`<li class="sum-line"><span>${esc(r.name)} × ${s.units} u.</span><span>${soles(s.units * t.unitPrice)}</span></li>`);
        if (s.boxes) lines.push(`<li class="sum-line"><span>${esc(r.name)} × ${s.boxes} caja(s)</span><span>${s.boxes * PRICE.boxUnits} latas</span></li>`);
      });
      if (t.boxes) {
        if (t.packs) lines.push(`<li class="sum-line text-mango"><span>Pack Distribuidor (4 cajas) × ${t.packs}</span><span>${soles(t.packs * PRICE.pack)}</span></li>`);
        if (t.looseBoxes) lines.push(`<li class="sum-line text-electric"><span>Caja cerrada x 24 × ${t.looseBoxes}</span><span>${soles(t.looseBoxes * PRICE.box)}</span></li>`);
      }
      $('#calcSummary').innerHTML = lines.length ? lines.join('') : '<li class="text-neutral-500">Agrega latas o cajas para ver tu total.</li>';
      $('#calcCans').textContent = t.cans;
      // Barra fija del celular: resumen corto mientras eliges sabores
      const barra = $('#calcBarra');
      if (barra) {
        $('#calcBarraLatas', barra).textContent = `${t.cans} ${t.cans === 1 ? 'lata' : 'latas'}`;
        $('#calcBarraTotal', barra).textContent = soles(t.total);
        barra.classList.toggle('tiene-items', t.cans > 0);
      }
      const totalEl = $('#calcTotal');
      const newTotal = soles(t.total);
      if (totalEl.textContent !== newTotal) { totalEl.textContent = newTotal; reanimar(totalEl, 'bump'); }
      $('#calcSaving').textContent = t.saving > 0 ? `Ahorras ${soles(t.saving)} vs. precio por unidad` + (t.packs ? ' · incluye parante publicitario' : '') : '';
      $('#calcShipping').innerHTML = shippingText(t);

      const hint = $('#calcHint');
      const hints = [];
      FLAVORS.forEach((f) => { if (state[f.id].units >= PRICE.boxUnits) hints.push(`Tienes ${state[f.id].units} unidades de ${f.name}: con 24 latas te conviene 1 caja cerrada (S/ 144.00).`); });
      if (t.looseBoxes === 3) hints.push('Con 1 caja más completas el Pack Distribuidor: 4 cajas a S/ 480.00 (S/ 5.00 por lata) + parante publicitario.');
      hint.innerHTML = hints.map(esc).join('<br>');
      hint.classList.toggle('hidden', !hints.length);
      $('#calcError').classList.add('hidden');
    }

    function submit(e) {
      e.preventDefault();
      const t = totals();
      const err = $('#calcError');
      const fe = form.elements;
      const fail = (msg, el) => { err.textContent = msg; err.classList.remove('hidden'); if (el) el.focus(); };
      if (!t.cans) return fail('Agrega al menos 1 lata o 1 caja a tu pedido.');
      if (!fe.nombre.value.trim()) return fail('Escribe tu nombre o el de tu negocio.', fe.nombre);
      if (!fe.departamento.value) return fail('Selecciona el departamento de entrega.', fe.departamento);
      if (!fe.provincia.value) return fail('Selecciona la provincia de entrega.', fe.provincia);
      if (!fe.distrito.value) return fail('Selecciona el distrito de entrega.', fe.distrito);
      if (!fe.direccion.value.trim()) return fail('Indica la dirección exacta de entrega (o la agencia de destino).', fe.direccion);
      if (fe.comprobante.value === 'Factura' && !/^(10|15|17|20)\d{9}$/.test(fe.ruc.value)) return fail('Ingresa un RUC válido de 11 dígitos para la factura.', fe.ruc);
      if (fe.acepta && !fe.acepta.checked) return fail('Acepta la Política de Privacidad para enviar tu pedido.', fe.acepta);

      const zonaTxt = [fe.distrito.value, fe.provincia.value, fe.departamento.value].join(', ');
      const items = [];
      ROWS.forEach((r) => {
        const s = state[r.id];
        const parts = [];
        if (s.boxes) parts.push(`${s.boxes} caja(s) x 24`);
        if (s.units) parts.push(`${s.units} unidad(es)`);
        if (parts.length) items.push(`• ${r.name}: ${parts.join(' + ')}`);
      });
      const price = [];
      if (t.packs) price.push(`${t.packs} Pack Distribuidor (4 cajas) = ${soles(t.packs * PRICE.pack)}`);
      if (t.looseBoxes) price.push(`${t.looseBoxes} caja(s) cerrada(s) x S/ 144.00 = ${soles(t.looseBoxes * PRICE.box)}`);
      if (t.units) price.push(`${t.units} unidad(es) x ${soles(t.unitPrice)} = ${soles(t.units * t.unitPrice)}`);

      const msg = [
        'Hola FYP CORP, quiero hacer un pedido de bebidas POPPING JACKY (240 ml):',
        '',
        ...items,
        '',
        `Total latas: ${t.cans}`,
        ...price.map((p) => '- ' + p),
        `TOTAL ESTIMADO: ${soles(t.total)}` + (t.packs ? ' (incluye parante publicitario)' : ''),
        '',
        `Nombre / negocio: ${fe.nombre.value.trim()}`,
        `Ubicación: ${zonaTxt}`,
        `Dirección / agencia: ${fe.direccion.value.trim()}`,
        `Pago: ${fe.pago.value}`,
        `Comprobante: ${fe.comprobante.value}${fe.comprobante.value === 'Factura' ? ' - RUC ' + fe.ruc.value : ''}`
      ].join('\n');
      window.open(waLink(msg), '_blank', 'noopener');
    }

    return { render, add };
  })();

  /* ---------------------------------------------------------------
     Puntos de venta + filtros
     --------------------------------------------------------------- */
  const placeOf = (p) => [p.dist, p.prov !== p.dist ? p.prov : '', p.dep !== p.prov ? p.dep : ''].filter(Boolean).join(', ');
  const MAPS_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" fill="#EA4335"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>';
  const initials = (n) => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const LATAS_VITRINA = ['assets/img/lata-mango-98.webp', 'assets/img/lata-fresa-98.webp', 'assets/img/lata-durazno-98.webp', 'assets/img/lata-lychee-98.webp'];
  const FACHADAS = ['marfil', 'oro', 'noche'];
  /* Cada punto de venta es un local de la calle: letrero, toldo, vitrina con su logo y placa con la dirección.
     Los espacios disponibles son locales con la persiana abajo */
  function pvLocal(p, k) {
    if (p.type === 'open') return `
      <article class="local local-libre">
        <div class="local-letrero"><h3>Tu negocio aquí</h3></div>
        <div class="local-vitrina">
          <div class="local-persiana"><p class="local-cartel">Espacio disponible<b>${esc(p.where)}</b></p></div>
        </div>
        <div class="local-zocalo">
          <p class="local-dato">Sé el punto de venta oficial de esta zona</p>
          <a class="pv-btn pv-btn-join" href="${waLink(WA_MSG.directorio)}" target="_blank" rel="noopener"><span>Sumar mi negocio</span></a>
        </div>
      </article>`;
    const hq = p.type === 'hq';
    const datos = [p.rubro, p.line3].filter(Boolean);
    return `
      <article class="local local-${hq ? 'noche' : FACHADAS[(k + 2) % 3]}">
        <div class="local-letrero"><h3 class="notranslate">${esc(p.name)}</h3><p>${esc(p.label)}</p></div>
        <div class="local-toldo" aria-hidden="true"></div>
        <div class="local-vitrina">
          <div class="local-logo${hq ? ' local-logo-hq' : ''}">${p.logo
            ? `<img src="${esc(p.logo)}" alt="Logo de ${esc(p.name)}" loading="lazy">`
            : `<span class="pv-initials" aria-hidden="true">${esc(initials(p.name))}</span>`}</div>
          <div class="local-latas" aria-hidden="true">${LATAS_VITRINA.map((l) => `<img src="${l}" alt="" width="97" height="254" loading="lazy">`).join('')}</div>
          <div class="local-persiana" aria-hidden="true"></div>
        </div>
        <div class="local-zocalo">
          <p class="local-placa">${esc(p.line1 || placeOf(p))}</p>
          ${datos.map((d) => `<p class="local-dato">${esc(d)}</p>`).join('')}
          ${p.maps ? `<a class="pv-btn" href="${esc(p.maps)}" target="_blank" rel="noopener" aria-label="Cómo llegar a ${esc(p.name)}, abre Google Maps">${MAPS_SVG}<span>Cómo llegar</span></a>` : ''}
        </div>
      </article>`;
  }
  // El local abre (sube la persiana y prende la luz) cuando entra en pantalla, bajando o caminando por la calle
  const abreLocal = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-abierto');
    abreLocal.unobserve(e.target);
  }), { threshold: .45 }) : null;
  function renderPoints(f = {}) {
    const grid = $('#pvGrid');
    if (!grid) return;
    const has = f.dep || f.prov || f.dist;
    const list = POINTS.filter((p) =>
      (!f.dep || norm(p.dep) === norm(f.dep)) &&
      (!f.prov || norm(p.prov) === norm(f.prov)) &&
      (!f.dist || norm(p.dist) === norm(f.dist)));
    const open = has
      ? [{ type: 'open', where: f.dist || f.prov || f.dep }]
      : ESPACIOS.filter((d) => !POINTS.some((p) => norm(p.dep) === norm(d))).map((d) => ({ type: 'open', where: d }));
    // La fachada depende del local y no del filtro: así no cambia de color al filtrar
    grid.innerHTML = [...list, ...open].map((p) => pvLocal(p, POINTS.indexOf(p))).join('');
    grid.scrollLeft = 0;
    $$('.local', grid).forEach((el) => { if (abreLocal) abreLocal.observe(el); else el.classList.add('is-abierto'); });
    const c = $('#pvCount');
    if (c) {
      const n = list.length;
      const where = has ? ' en ' + (f.dist || f.prov || f.dep) : ' en todo el Perú';
      c.textContent = n ? `${n} punto${n > 1 ? 's' : ''} de venta${where}` : `Aún no hay puntos de venta${where}. ¡Puede ser el tuyo!`;
    }
  }
  /* ---------------------------------------------------------------
     Calculadora de envío por agencia (#envios)
     Tarifas en window.FYP_TARIFAS_ENVIO (tarifas-envio.js, editable en /admin/envios).
     media = hasta 12 latas · caja = 1 caja x24 (~7 kg); cada caja extra cuesta
     cajaAdicional (o lo mismo que la primera si no tiene precio propio).
     --------------------------------------------------------------- */
  function initEnvios() {
    const dep = $('#shipDep'), city = $('#shipCity'), qty = $('#shipQty');
    const box = $('#shipAgencies'), pills = $('#shipPills'), out = $('#shipResult');
    if (!dep || !city || !qty || !out) return;
    const TARIFAS = Array.isArray(window.FYP_TARIFAS_ENVIO) ? window.FYP_TARIFAS_ENVIO : [];
    const num = (v) => (v === null || v === undefined || v === '' || !isFinite(Number(v)) ? null : Number(v));
    const OTRA = '__otra__';
    const KG_CAJA = 7;
    let agencia = '';

    const deps = Array.from(new Set([...Object.keys(window.FYP_UBIGEO || {}), ...TARIFAS.map((t) => t.departamento)]))
      .sort((a, b) => a.localeCompare(b, 'es'));
    dep.innerHTML = '<option value="">Elige tu departamento</option>' + deps.map((d) => `<option>${esc(d)}</option>`).join('');
    const cantidades = [['media', 'Hasta 12 latas']];
    for (let n = 1; n <= 10; n++) cantidades.push([String(n), n === 1 ? '1 caja (24 latas)' : n === 4 ? '4 cajas · Pack distribuidor' : `${n} cajas (${n * 24} latas)`]);
    qty.innerHTML = cantidades.map(([v, l]) => `<option value="${v}"${v === '1' ? ' selected' : ''}>${l}</option>`).join('');

    const filas = () => TARIFAS.filter((t) => t.departamento === dep.value && t.ciudad === city.value);

    const cotizar = (t) => {
      if (qty.value === 'media') {
        const p = num(t.media);
        return p === null ? null : { total: p, detalle: 'hasta 12 latas (~3.5 kg)' };
      }
      const n = Math.max(1, parseInt(qty.value, 10) || 1);
      const primera = num(t.caja);
      if (primera === null) return null;
      const extra = num(t.cajaAdicional) ?? primera;
      return { total: Math.round((primera + extra * (n - 1)) * 100) / 100, detalle: `${n} ${n === 1 ? 'caja' : 'cajas'} x24 (~${n * KG_CAJA} kg)` };
    };

    const pedidoTxt = () => qty.value === 'media' ? 'hasta 12 latas' : `${qty.value} ${qty.value === '1' ? 'caja' : 'cajas'} x24`;
    const destinoTxt = () => (city.value && city.value !== OTRA ? `${city.value}, ${dep.value}` : dep.value);
    const waBtn = (texto, label) => `<a class="btn btn-gold" href="${waLink(texto)}" target="_blank" rel="noopener"><span>${label}</span><span class="btn-ico" aria-hidden="true">${WA_SVG}</span></a>`;
    const preguntar = () => waBtn(`Hola FYP CORP, quiero cotizar el envío de ${pedidoTxt()} de POPPING JACKY a ${destinoTxt() || '[mi ciudad]'}. ¿Cuánto costaría por Shalom o Marvisur?`, 'Cotizar con un asesor');

    // El resultado es la guía que va pegada en la caja: de dónde sale, a dónde llega y cuánto cuesta
    const guia = (cuerpo) => `<p class="ship-guia">Guía de envío</p><dl class="ship-dir"><div><dt>De</dt><dd>Huancayo</dd></div><div><dt>Para</dt><dd>${dep.value ? esc(destinoTxt()) : '<i></i>'}</dd></div></dl>${cuerpo}`;

    /* Mapa: tocar un departamento es lo mismo que elegirlo en la lista. La ruta sale de Huancayo
       y termina en la capital del departamento, con el costo al lado */
    const mapa = $('#shipMapa'), origen = [197, 385];
    let rutaDe = '';
    function pintarMapa(precio) {
      if (!mapa) return;
      const pin = $('.ship-pin', mapa), d = dep.value;
      let zona = null;
      $$('[data-dep]', mapa).forEach((z) => { const on = z.dataset.dep === d; z.classList.toggle('is-on', on); if (on) zona = z; });
      mapa.classList.toggle('tiene-destino', !!d);
      if (zona) zona.parentNode.append(zona); // su borde queda por encima de los vecinos
      const [x, y] = zona ? zona.dataset.pin.split(' ').map(Number) : origen;
      const viaja = !!zona && d !== 'Junín';
      const clave = viaja ? d : '';
      if (clave !== rutaDe) {
        rutaDe = clave;
        const [ox, oy] = origen, dx = x - ox, dy = y - oy, lado = dx < 0 ? 1 : -1;
        const vieja = $('.ship-ruta', mapa), nueva = vieja.cloneNode(); // nodo nuevo: la línea se vuelve a dibujar
        nueva.setAttribute('d', viaja ? `M${ox} ${oy}Q${(ox + dx / 2 - dy * .22 * lado).toFixed(0)} ${(oy + dy / 2 + dx * .22 * lado).toFixed(0)} ${x} ${y}` : '');
        vieja.replaceWith(nueva);
      }
      mapa.classList.toggle('va-derecha', viaja && x > origen[0] && y >= origen[1]); // el nombre del origen se aparta de la ruta
      pin.toggleAttribute('hidden', !viaja);
      if (!viaja) return;
      const nombre = city.value && city.value !== OTRA ? city.value : d;
      const medio = Math.max(nombre.length * 5.6, 40), tx = Math.min(404 - medio, Math.max(2 + medio, x)) - x;
      const arriba = y < origen[1] - 5, y1 = arriba ? (precio ? -36 : -14) : 26;
      pin.setAttribute('transform', `translate(${x} ${y})`);
      pin.innerHTML = `<circle r="7"/><text x="${tx}" y="${y1}">${esc(nombre)}</text>${precio ? `<text class="ship-pin-precio" x="${tx}" y="${y1 + 24}">${esc(precio)}</text>` : ''}`;
    }
    if (mapa) mapa.addEventListener('click', (e) => {
      const z = e.target.closest('[data-dep]');
      if (!z || !deps.includes(z.dataset.dep)) return;
      dep.value = z.dataset.dep;
      dep.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // Cantidad: botones de menos y más, y las cajas del pedido a la vista
    const cajas = $('#shipCajas'), pasos = $$('.ship-cant [data-paso]');
    if (cajas) cajas.innerHTML = '<i></i>'.repeat(10);
    function pintarCajas() {
      const media = qty.value === 'media', n = media ? 1 : Number(qty.value);
      if (cajas) [...cajas.children].forEach((c, i) => { c.classList.toggle('is-on', i < n); c.classList.toggle('is-media', media && !i); });
      pasos.forEach((b) => { b.disabled = Number(b.dataset.paso) < 0 ? !qty.selectedIndex : qty.selectedIndex === qty.options.length - 1; });
    }
    pasos.forEach((b) => b.addEventListener('click', () => {
      qty.selectedIndex = Math.min(qty.options.length - 1, Math.max(0, qty.selectedIndex + Number(b.dataset.paso)));
      qty.dispatchEvent(new Event('change', { bubbles: true }));
    }));

    function pintar() {
      out.classList.remove('is-ready');
      pintarCajas();
      pintarMapa();
      if (!dep.value) {
        out.innerHTML = guia('<p class="ship-empty">Elige tu departamento y aquí sale el costo</p>');
        return;
      }
      const opciones = city.value === OTRA ? [] : filas();
      if (!city.value || !opciones.length) {
        const local = dep.value === 'Junín' ? '<p class="ship-empty">En Huancayo y El Tambo hacemos delivery local el mismo día.</p>' : '';
        out.innerHTML = guia(`${local}<p class="ship-msg">Aún no tenemos una tarifa cargada para ${esc(destinoTxt())}.</p><p class="ship-empty">Escríbenos y te cotizamos el envío al momento.</p>${preguntar()}`);
        return;
      }
      const t = opciones.find((o) => o.agencia === agencia) || opciones[0];
      const c = cotizar(t);
      if (!c) {
        out.innerHTML = guia(`<p class="ship-msg">${esc(t.nota || 'Este envío te lo cotiza un asesor.')}</p><p class="ship-empty">Agencia ${esc(t.agencia)}</p>${preguntar()}`);
        return;
      }
      out.classList.add('is-ready');
      const ref = t.referencial !== false;
      const msg = `Hola FYP CORP, quiero confirmar el envío de ${pedidoTxt()} de POPPING JACKY a ${destinoTxt()} por ${t.agencia}. En la web sale ${soles(c.total)}${ref ? ' (referencial)' : ''}.`;
      pintarMapa(soles(c.total));
      out.innerHTML = guia(`
        <p class="ship-price">${soles(c.total)}<small>${ref ? 'aprox.' : ''}</small></p>
        <dl class="ship-datos"><div><dt>Agencia</dt><dd>${esc(t.agencia)}</dd></div>${t.tiempo ? `<div><dt>Tiempo</dt><dd>${esc(t.tiempo)}</dd></div>` : ''}<div><dt>Pedido</dt><dd>${esc(c.detalle)}</dd></div></dl>
        ${t.nota ? `<p class="ship-empty">${esc(t.nota)}</p>` : ''}
        ${ref ? '<p class="ship-empty">Costo referencial, lo confirma un asesor</p>' : ''}
        ${waBtn(msg, 'Confirmar con un asesor')}`);
    }

    function pintarAgencias() {
      const opciones = city.value && city.value !== OTRA ? filas() : [];
      box.hidden = !opciones.length;
      if (!opciones.some((o) => o.agencia === agencia)) agencia = opciones[0] ? opciones[0].agencia : '';
      pills.innerHTML = opciones.map((o) => {
        const c = cotizar(o);
        return `<button type="button" class="ship-pill" data-agencia="${esc(o.agencia)}" aria-pressed="${o.agencia === agencia}">${esc(o.agencia)}<small>${c ? soles(c.total) : 'cotizar'}</small></button>`;
      }).join('');
      pintar();
    }

    dep.addEventListener('change', () => {
      const ciudades = Array.from(new Set(TARIFAS.filter((t) => t.departamento === dep.value).map((t) => t.ciudad)));
      city.innerHTML = ciudades.map((c) => `<option>${esc(c)}</option>`).join('') +
        `<option value="${OTRA}">${ciudades.length ? 'Otra ciudad' : 'Mi ciudad no aparece'}</option>`;
      city.disabled = !dep.value;
      if (!dep.value) city.innerHTML = '<option value="">Primero el departamento</option>';
      pintarAgencias();
    });
    city.addEventListener('change', pintarAgencias);
    qty.addEventListener('change', pintarAgencias);
    pills.addEventListener('click', (e) => {
      const b = e.target.closest('[data-agencia]');
      if (!b) return;
      agencia = b.dataset.agencia;
      pintarAgencias();
    });
    pintar();
  }

  function initPoints() {
    if (!$('#pvGrid')) return;
    const sDep = $('#pvDep'), sProv = $('#pvProv'), sDist = $('#pvDist');
    const opts = (sel, first, items) => {
      sel.innerHTML = `<option value="">${first}</option>` + items.map((n) => `<option>${esc(n)}</option>`).join('');
    };
    const sortEs = (arr) => arr.slice().sort((x, y) => x.localeCompare(y, 'es'));
    const keyOf = (obj, name) => Object.keys(obj).find((k) => norm(k) === norm(name));
    opts(sDep, 'Todos los departamentos', sortEs(Object.keys(UBI)));
    const fill = () => {
      const dk = sDep.value && keyOf(UBI, sDep.value);
      opts(sProv, 'Todas las provincias', dk ? sortEs(Object.keys(UBI[dk])) : []);
      sProv.disabled = !dk;
      opts(sDist, 'Todos los distritos', []); sDist.disabled = true;
    };
    const fillDist = () => {
      const dk = sDep.value && keyOf(UBI, sDep.value);
      const pk = dk && sProv.value && keyOf(UBI[dk], sProv.value);
      opts(sDist, 'Todos los distritos', pk ? sortEs(UBI[dk][pk]) : []);
      sDist.disabled = !pk;
    };
    // Flechas para caminar por la calle: solo si hay más locales de los que entran
    const calle = $('#pvGrid'), caja = $('#pvFlechas');
    const flechas = () => {
      const resto = calle.scrollWidth - calle.clientWidth;
      caja.hidden = resto < 8;
      $('[data-ir="-1"]', caja).disabled = calle.scrollLeft < 8;
      $('[data-ir="1"]', caja).disabled = calle.scrollLeft > resto - 8;
    };
    calle.addEventListener('scroll', flechas, { passive: true });
    window.addEventListener('resize', flechas);
    caja.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ir]'), local = $('.local', calle);
      if (b && local) calle.scrollBy({ left: Number(b.dataset.ir) * local.offsetWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    const go = () => {
      renderPoints({ dep: sDep.value, prov: sProv.value, dist: sDist.value });
      $$('#pvQuick button').forEach((c) => c.setAttribute('aria-pressed', String(norm(c.dataset.dep) === norm(sDep.value))));
      flechas();
    };
    sDep.addEventListener('change', () => { fill(); go(); });
    sProv.addEventListener('change', () => { fillDist(); go(); });
    sDist.addEventListener('change', go);
    // Letreros de la esquina: los departamentos con más puntos de venta (los demás, en el buscador)
    const quick = $('#pvQuick');
    if (quick) {
      const deps = [...new Set(POINTS.map((p) => keyOf(UBI, p.dep) || p.dep).filter(Boolean))];
      const cuantos = (d) => POINTS.filter((p) => norm(p.dep) === norm(d)).length;
      const letrero = (d, texto, n) => `<button type="button" data-dep="${esc(d)}"><span>${esc(texto)}</span><b>${n}</b></button>`;
      quick.innerHTML = letrero('', 'Todo el Perú', POINTS.length) +
        deps.sort((x, y) => cuantos(y) - cuantos(x)).slice(0, 5).map((d) => letrero(d, d, cuantos(d))).join('');
      quick.addEventListener('click', (e) => {
        const b = e.target.closest('[data-dep]');
        if (!b) return;
        sDep.value = keyOf(UBI, b.dataset.dep) || '';
        fill(); go();
      });
    }
    fill(); go();
  }

  /* ---------------------------------------------------------------
     FAQ (acordeón)
     --------------------------------------------------------------- */
  function renderFaq() {
    const box = $('#faqList');
    if (!box) return;
    const wanted = (box.dataset.groups || '').split(',').map((x) => x.trim()).filter(Boolean);
    const groups = FAQ.filter((g) => !wanted.length || wanted.includes(g.id));
    const ICON = {
      general: '<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
      pagos: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',
      cobertura: '<path d="M3 6h11v9H3z"/><path d="M14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>'
    };
    const ic = (id) => ICON[id] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[id]}</svg>` : '';
    const tabs = groups.length > 1;
    box.innerHTML = (tabs ? `<div class="faq-tabs" role="tablist">${groups.map((g, k) =>
        `<button type="button" role="tab" class="faq-tab${k ? '' : ' is-on'}" data-g="${g.id}" aria-selected="${!k}">${ic(g.id)}<span>${esc(g.group)}</span><b>${g.items.length}</b></button>`).join('')}</div>` : '') +
      groups.map((g, k) => `
      <div class="faq-group${tabs && k ? ' is-hidden' : ''}" data-g="${g.id}" role="${tabs ? 'tabpanel' : 'group'}">
        <h3>${esc(g.group)}</h3>
        ${g.items.map(([q, a, cta], i) => `<details class="faq-item"><summary><span><span class="faq-num">${String(i + 1).padStart(2, '0')}</span>${esc(q)}</span></summary><div class="faq-a">${esc(a)}${cta ? `<a class="faq-cta" ${cta.wa ? `href="${waLink(WA_MSG[cta.wa] || WA_MSG.general)}" target="_blank" rel="noopener"` : `href="${esc(cta.href)}"`}>${esc(cta.texto)} →</a>` : ''}</div></details>`).join('')}
      </div>`).join('');
    if (tabs) {
      box.classList.add('has-tabs');
      $('.faq-tabs', box).addEventListener('click', (e) => {
        const t = e.target.closest('[data-g]'); if (!t) return;
        $$('.faq-tab', box).forEach((x) => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', String(x === t)); });
        $$('.faq-group', box).forEach((p) => p.classList.toggle('is-hidden', p.dataset.g !== t.dataset.g));
      });
    }
    // Acordeón: sólo uno abierto por grupo
    $$('.faq-group').forEach((g) => g.addEventListener('toggle', (e) => {
      if (e.target.open) $$('details', g).forEach((d) => { if (d !== e.target) d.open = false; });
    }, true));
  }

  /* ---------------------------------------------------------------
     Modales genéricos
     --------------------------------------------------------------- */
  function initModals() {
    document.addEventListener('click', (e) => {
      const o = e.target.closest('[data-open]');
      if (o) { const d = document.getElementById(o.dataset.open); if (d && !d.open) d.showModal(); }
      const c = e.target.closest('[data-close]');
      if (c) c.closest('dialog').close();
    });
    $$('dialog.modal').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
  }

  /* ---------------------------------------------------------------
     Validación compartida
     --------------------------------------------------------------- */
  function setErr(input, msg) {
    const label = input.closest('label, .field');
    const span = label && label.querySelector('.err');
    input.classList.toggle('is-invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (span) span.textContent = msg || '';
    return !msg;
  }
  const PHONE_RE = /^9\d{8}$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------------------------------------------------------------
     Formulario B2B
     --------------------------------------------------------------- */
  /* Cloudflare Turnstile (opcional): se activa al poner TURNSTILE_SITE_KEY y
     TURNSTILE_SECRET_KEY en Vercel. El script se pide recién al acercarse al formulario */
  function initTurnstile(f) {
    const clave = (window.FYP_CONFIG || {}).turnstile;
    const caja = $('[data-turnstile]', f);
    if (!clave || !caja) return;
    const cargar = () => {
      caja.className = 'cf-turnstile';
      caja.dataset.sitekey = clave;
      caja.dataset.language = 'es';
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      s.async = true;
      document.head.appendChild(s);
    };
    if (!('IntersectionObserver' in window)) { cargar(); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); cargar(); } }, { rootMargin: '600px 0px' });
    io.observe(f);
  }

  /* Registro de negocios en 4 pasos: se ve uno a la vez. revisar(paso) valida ese paso y marca sus errores */
  function initPasosB2B(f, revisar) {
    const partes = $$('[data-paso]', f), botones = $$('[data-ir]', f), total = botones.length;
    let paso = 1;
    const ir = (n, enfocar = true) => {
      const atras = n < paso; paso = n;
      partes.forEach((p) => { p.hidden = +p.dataset.paso !== n; });
      botones.forEach((b, i) => {
        b.classList.toggle('is-hecho', i + 1 < n);
        if (i + 1 === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      f.dataset.actual = n;
      f.classList.toggle('va-atras', atras);
      if (!enfocar) return;
      // El foco va al título y no al campo: así no se abre el teclado del celular en cada paso
      const t = $(`[data-paso="${n}"] .rf-step`, f); t.tabIndex = -1; t.focus({ preventScroll: true });
      const lista = $('.rf-pasos', f), y = lista.getBoundingClientRect().top;
      if (y < 80 || y > innerHeight * 0.6) lista.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' });
    };
    // Avanza hasta el paso n; si falta un dato en el camino, se queda en ese paso
    const avanzar = (n) => {
      for (let i = 1; i < n; i++) if (!revisar(i)) { if (i !== paso) ir(i); f.querySelector('.is-invalid').focus(); return false; }
      if (n !== paso) ir(n);
      return true;
    };
    f.classList.add('rf-por-pasos');
    ir(1, false);
    botones.forEach((b) => b.addEventListener('click', () => { const n = +b.dataset.ir; if (n < paso) ir(n); else avanzar(n); }));
    $('.rf-ant', f).addEventListener('click', () => ir(paso - 1));
    $('.rf-sig', f).addEventListener('click', () => avanzar(paso + 1));
    f.addEventListener('ir-paso', (e) => ir(e.detail, false));
    return { avanzar, ir, enUltimo: () => paso === total, siguiente: () => avanzar(paso + 1) };
  }

  function initB2B() {
    const f = $('#b2bForm');
    if (!f) return;
    f.elements.whatsapp.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 9); });
    if (f.elements.ruc) f.elements.ruc.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11); });
    // Departamento → Provincia → Distrito (datos de ubigeo-peru.js)
    const U = window.FYP_UBIGEO || {};
    const sortEs = (arr) => arr.slice().sort((x, y) => x.localeCompare(y, 'es'));
    const fillSel = (sel, first, items) => {
      sel.innerHTML = `<option value="">${first}</option>` + items.map((n) => `<option>${esc(n)}</option>`).join('');
      sel.disabled = !items.length;
    };
    const sD = f.elements.departamento, sP = f.elements.provincia, sT = f.elements.distrito;
    const resetUbi = () => { fillSel(sD, 'Selecciona', sortEs(Object.keys(U))); fillSel(sP, 'Selecciona', []); fillSel(sT, 'Selecciona', []); };
    resetUbi();
    sD.addEventListener('change', () => { fillSel(sP, 'Selecciona', sD.value ? sortEs(Object.keys(U[sD.value] || {})) : []); fillSel(sT, 'Selecciona', []); });
    sP.addEventListener('change', () => { fillSel(sT, 'Selecciona', sD.value && sP.value ? sortEs((U[sD.value] || {})[sP.value] || []) : []); });
    initTurnstile(f);
    const el = f.elements;
    // Lo que se valida en cada paso
    const REVISA = {
      1: () => {
        const ruc = el.ruc ? el.ruc.value.trim() : '';
        return [
          setErr(el.negocio, el.negocio.value.trim().length < 2 ? 'Escribe el nombre de tu negocio.' : ''),
          setErr(el.rubro, !el.rubro.value ? 'Selecciona el rubro.' : ''),
          !el.ruc || setErr(el.ruc, ruc && !/^(10|20)\d{9}$/.test(ruc) ? 'El RUC tiene 11 dígitos y empieza con 10 o 20.' : '')
        ];
      },
      2: () => [
        setErr(sD, !sD.value ? 'Elige el departamento.' : ''),
        setErr(sP, !sP.value ? 'Elige la provincia.' : ''),
        setErr(sT, !sT.value ? 'Elige el distrito.' : '')
      ],
      3: () => [
        !el.contacto || setErr(el.contacto, el.contacto.value.trim().length < 2 ? 'Escribe el nombre de la persona de contacto.' : ''),
        setErr(el.whatsapp, !PHONE_RE.test(el.whatsapp.value) ? 'Ingresa un celular de 9 dígitos que empiece con 9.' : '')
      ],
      4: () => [setErr(el.acepta, !el.acepta.checked ? 'Acepta la Política de Privacidad para enviar tu solicitud.' : '')]
    };
    const revisar = (n) => REVISA[n]().every(Boolean);
    const pasos = initPasosB2B(f, revisar);
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!pasos.enUltimo()) { pasos.siguiente(); return; } // Enter en los pasos 1 a 3
      if (!pasos.avanzar(4)) return;
      if (!revisar(4)) { f.querySelector('.is-invalid').focus(); return; }
      const ruc = el.ruc ? el.ruc.value.trim() : '';
      const msg = [
        'Hola FYP CORP, quiero registrar mi negocio (registro de negocios web):',
        `• Negocio: ${el.negocio.value.trim()}`,
        `• Rubro: ${el.rubro.value}`,
        ruc ? `• RUC: ${ruc}` : '',
        `• Ubicación: ${el.distrito.value}, ${el.provincia.value} – ${el.departamento.value}`,
        el.contacto ? `• Contacto: ${el.contacto.value.trim()}` : '',
        `• WhatsApp: +51 ${el.whatsapp.value}`,
        `• Tipo de alianza: ${el.interes.value}`
      ].filter(Boolean).join('\n');
      // También queda guardado en el CRM del panel (Prospecto), aunque no se envíe el WhatsApp
      try {
        fetch('/api/registro-negocio', {
          method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            negocio: el.negocio.value.trim(), rubro: el.rubro.value, ruc,
            departamento: el.departamento.value, provincia: el.provincia.value, distrito: el.distrito.value,
            contacto: el.contacto ? el.contacto.value.trim() : '', whatsapp: el.whatsapp.value,
            interes: el.interes.value, sitio: el.sitio ? el.sitio.value : '',
            acepta: el.acepta.checked, ms: Math.round(performance.now()),
            turnstile: el['cf-turnstile-response'] ? el['cf-turnstile-response'].value : ''
          })
        }).catch(() => {});
      } catch (err) { /* sin conexión: queda el WhatsApp */ }
      if (window.FYPCookies) window.FYPCookies.evento('registro_negocio', { tipo: el.interes.value });
      const ok2 = $('#b2bOk');
      ok2.innerHTML = '<strong>¡Gracias por registrar tu negocio en FYP CORP!</strong> Hemos recibido tus datos correctamente. Un asesor comercial se comunicará a tu WhatsApp dentro de nuestro horario de atención (Lun–Vie 9:00 a. m. – 10:00 p. m. / Sáb 9:00 a. m. – 6:00 p. m.) para atender tu solicitud.' +
        `<br><a class="mt-2 inline-block font-bold underline" href="${waLink(msg)}" target="_blank" rel="noopener">Si WhatsApp no se abrió, toca aquí para enviar tu registro →</a>`;
      ok2.classList.remove('hidden');
      window.open(waLink(msg), '_blank', 'noopener');
      f.reset();
      resetUbi();
      pasos.ir(1, false);
      ok2.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'nearest' });
      if (window.turnstile) window.turnstile.reset();
    });
  }

  /* ---------------------------------------------------------------
     Libro de Reclamaciones Virtual (D.S. N° 011-2011-PCM)
     Código correlativo NNNN-AAAA guardado en este navegador (localStorage).
     --------------------------------------------------------------- */
  function initLibro() {
    const dlg = $('#modalReclamos');
    const form = $('#lrForm');
    if (!dlg || !form) return;
    const year = new Date().getFullYear();
    const KEY = 'fyp_lr_correlativo_' + year;
    const nextNum = () => (parseInt(localStorage.getItem(KEY) || '0', 10) || 0) + 1;
    const fmt = (n) => String(n).padStart(4, '0') + '-' + year;
    const stamp = () => new Date().toLocaleString('es-PE', { dateStyle: 'long', timeStyle: 'short' });

    const refreshHeader = () => { $('#lrCode').textContent = fmt(nextNum()); $('#lrDate').textContent = stamp(); };
    dlg.addEventListener('toggle', () => { if (dlg.open) refreshHeader(); });
    // Algunos navegadores no emiten 'toggle' en <dialog>: respaldo
    $$('[data-open="modalReclamos"]').forEach((b) => b.addEventListener('click', refreshHeader));

    const el = form.elements;
    $('#lrMenor').addEventListener('change', (e) => $('#lrApoderado').classList.toggle('hidden', !e.target.checked));
    ['telefono', 'apTel', 'apDni'].forEach((n) => el[n].addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, ''); }));

    const docRules = {
      DNI: [/^\d{8}$/, 'El DNI debe tener 8 dígitos.'],
      CE: [/^[A-Za-z0-9]{9,12}$/, 'El Carné de Extranjería debe tener entre 9 y 12 caracteres.'],
      Pasaporte: [/^[A-Za-z0-9]{6,12}$/, 'El pasaporte debe tener entre 6 y 12 caracteres alfanuméricos.'],
      RUC: [/^(10|15|17|20)\d{9}$/, 'El RUC debe tener 11 dígitos (empieza con 10, 15, 17 o 20).']
    };
    const groupErr = (name, msg) => { const s = form.querySelector(`.err[data-for="${name}"]`); if (s) s.textContent = msg || ''; return !msg; };

    function validate() {
      let ok = true;
      const v = (n) => (el[n].value || '').trim();
      ok = setErr(el.nombre, v('nombre').split(/\s+/).length < 2 ? 'Escribe tus nombres y apellidos completos.' : '') && ok;
      const [re, m] = docRules[el.tipoDoc.value];
      ok = setErr(el.numDoc, !re.test(v('numDoc')) ? m : '') && ok;
      ok = setErr(el.telefono, !PHONE_RE.test(v('telefono')) ? 'Ingresa un celular de 9 dígitos que empiece con 9.' : '') && ok;
      ok = setErr(el.email, !EMAIL_RE.test(v('email')) ? 'Ingresa un correo válido (se usará para enviarte la constancia).' : '') && ok;
      ok = setErr(el.domicilio, v('domicilio').length < 5 ? 'Indica tu domicilio.' : '') && ok;
      if (el.menor.checked) {
        ok = setErr(el.apNombre, v('apNombre').length < 3 ? 'Nombre del padre, madre o apoderado.' : '') && ok;
        ok = setErr(el.apDni, !/^\d{8}$/.test(v('apDni')) ? 'DNI de 8 dígitos.' : '') && ok;
        ok = setErr(el.apTel, !PHONE_RE.test(v('apTel')) ? 'Celular de 9 dígitos.' : '') && ok;
      } else { ['apNombre', 'apDni', 'apTel'].forEach((n) => setErr(el[n], '')); }
      ok = groupErr('tipoBien', !el.tipoBien.value ? 'Selecciona producto o servicio.' : '') && ok;
      const monto = v('monto').replace(',', '.');
      ok = setErr(el.monto, monto && !(/^\d+(\.\d{1,2})?$/.test(monto)) ? 'Monto numérico (ej. 144.00).' : '') && ok;
      ok = setErr(el.descripcion, v('descripcion').length < 3 ? 'Describe el bien contratado.' : '') && ok;
      ok = groupErr('tipoRec', !el.tipoRec.value ? 'Indica si es RECLAMO o QUEJA.' : '') && ok;
      ok = setErr(el.detalle, v('detalle').length < 20 ? 'Detalla tu reclamo o queja (mínimo 20 caracteres).' : '') && ok;
      ok = setErr(el.pedido, v('pedido').length < 5 ? 'Indica tu pedido concreto.' : '') && ok;
      ok = groupErr('declaro', !el.declaro.checked ? 'Debes aceptar la declaración para registrar la hoja.' : '') && ok;
      return ok;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) {
        const first = form.querySelector('.is-invalid') || form.querySelector('.err:not(:empty)');
        if (first) { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (first.focus) first.focus(); }
        return;
      }
      const n = nextNum();
      localStorage.setItem(KEY, String(n));
      const code = fmt(n);
      const date = stamp();
      const v = (k) => (el[k].value || '').trim();
      const monto = v('monto') ? 'S/ ' + Number(v('monto').replace(',', '.')).toFixed(2) : '—';
      const record = {
        code, date, nombre: v('nombre'), doc: `${el.tipoDoc.value} ${v('numDoc')}`, telefono: v('telefono'), email: v('email'),
        domicilio: v('domicilio'), apoderado: el.menor.checked ? `${v('apNombre')} · DNI ${v('apDni')} · Tel. ${v('apTel')}` : '',
        tipoBien: el.tipoBien.value, monto, descripcion: v('descripcion'), tipoRec: el.tipoRec.value, detalle: v('detalle'), pedido: v('pedido')
      };
      try {
        const all = JSON.parse(localStorage.getItem('fyp_lr_registros') || '[]');
        all.push(record); localStorage.setItem('fyp_lr_registros', JSON.stringify(all));
      } catch (err) { /* almacenamiento lleno o bloqueado */ }

      const rows = [
        ['Hoja N°', record.code], ['Fecha y hora', record.date],
        ['Proveedor', 'Porras Cerron Farid Jeanpierre (FYP CORP) · RUC 10776901666'],
        ['Dirección', 'C. Moquegua N° 1779, El Tambo, Huancayo 12006, Junín'],
        ['Consumidor', record.nombre], ['Documento', record.doc], ['Teléfono', record.telefono], ['Correo', record.email], ['Domicilio', record.domicilio],
        ...(record.apoderado ? [['Apoderado', record.apoderado]] : []),
        ['Bien contratado', `${record.tipoBien} · ${record.descripcion}`], ['Monto reclamado', record.monto],
        ['Tipo', record.tipoRec], ['Detalle', record.detalle], ['Pedido', record.pedido]
      ];
      $('#lrReceipt').innerHTML = `
        <p class="text-xs font-bold uppercase tracking-widest text-durazno">✓ Registrado correctamente</p>
        <h2>Constancia · Hoja de Reclamación Virtual N° ${esc(code)}</h2>
        <dl>${rows.map(([k, val]) => `<dt>${esc(k)}</dt><dd>${esc(val)}</dd>`).join('')}</dl>
        <p class="mt-4 text-xs text-slate-500">FYP CORP dará respuesta en un plazo máximo de quince (15) días hábiles improrrogables. La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante Indecopi.</p>`;

      const text = rows.map(([k, val]) => `${k}: ${val}`).join('\n');
      $('#lrMail').href = `mailto:${encodeURIComponent(record.email)}?subject=${encodeURIComponent('Constancia Libro de Reclamaciones FYP CORP N° ' + code)}&body=${encodeURIComponent(text)}`;
      $('#lrWa').href = waLink('LIBRO DE RECLAMACIONES VIRTUAL — FYP CORP\n' + text);
      $('#lrFormWrap').classList.add('hidden');
      $('#lrDone').classList.remove('hidden');
      dlg.scrollTop = 0;
    });

    $('#lrPrint').addEventListener('click', () => {
      document.body.classList.add('printing-lr');
      window.print();
      setTimeout(() => document.body.classList.remove('printing-lr'), 500);
    });
    $('#lrNew').addEventListener('click', () => {
      form.reset();
      $$('.is-invalid', form).forEach((i) => setErr(i, ''));
      $$('.err', form).forEach((s) => { s.textContent = ''; });
      $('#lrApoderado').classList.add('hidden');
      $('#lrDone').classList.add('hidden');
      $('#lrFormWrap').classList.remove('hidden');
      refreshHeader();
    });
  }

  /* ---------------------------------------------------------------
     Arranque
     --------------------------------------------------------------- */
  /* ---------------------------------------------------------------
     Sin punto final: quita el "." con que termina cada texto visible
     (pedido de FARID). Respeta abreviaturas (a. m., p. m., etc.) y no
     toca los documentos legales (términos, privacidad, libro de
     reclamaciones) ni nada marcado con data-con-punto.
     --------------------------------------------------------------- */
  function initSinPuntoFinal() {
    const INLINE = /^(SPAN|B|STRONG|EM|I|A|SMALL|MARK|SUP|SUB|U|ABBR|TIME|Q|CITE)$/;
    const SALTAR = 'script,style,textarea,noscript,code,pre,[data-con-punto],#modalReclamos';
    const ABREV = /(?:\b[ap]\.\s?m|\betc|\baprox|\bej|\bSr|\bSra|\bDr|\bAv|\bJr|\bInc|\bLtd|\bCo|\bS\.A\.C|\bE\.I\.R\.L|\.\.)\.$/i;
    // Un hermano que sigue cuenta como "más texto" solo si va en la misma línea (inline);
    // un botón o enlace en bloque (CTA) ya no es parte de la frase.
    const sigueTexto = (x) => (x.textContent || '').trim() && (x.nodeType === 3 || getComputedStyle(x).display === 'inline');
    const sinTexto = (n) => { for (let x = n.nextSibling; x; x = x.nextSibling) if (sigueTexto(x)) return false; return true; };
    const esFinal = (t) => {
      if (!sinTexto(t)) return false;
      let el = t.parentElement;
      while (el && INLINE.test(el.tagName)) { if (!sinTexto(el)) return false; el = el.parentElement; }
      return true;
    };
    // Primero se revisa todo y después se escribe, para no recalcular estilos en cada texto
    const revisar = (t, cambios) => {
      const v = t.nodeValue;
      if (!v || !/\.\s*$/.test(v)) return;
      const p = t.parentElement;
      if (!p || p.closest(SALTAR)) return;
      const recortado = v.replace(/\s+$/, '');
      if (ABREV.test(recortado) || !esFinal(t)) return;
      cambios.push([t, recortado.slice(0, -1) + v.slice(recortado.length)]);
    };
    const recorrer = (raices) => {
      const cambios = [];
      raices.forEach((raiz) => {
        if (!raiz.isConnected) return;
        if (raiz.nodeType === 3) { revisar(raiz, cambios); return; }
        if (raiz.nodeType !== 1) return;
        const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
        for (let t = w.nextNode(); t; t = w.nextNode()) revisar(t, cambios);
      });
      cambios.forEach(([t, texto]) => { t.nodeValue = texto; });
    };
    trasLayout(() => recorrer([document.body]));
    // Textos que se crean después (puntos de venta, eventos, calculadora, horario en vivo...)
    let cola = new Set(), pendiente = false;
    new MutationObserver((muts) => {
      muts.forEach((m) => {
        if (m.type === 'characterData') cola.add(m.target);
        else m.addedNodes.forEach((n) => cola.add(n));
        if (m.target && m.target.nodeType === 1 && m.type === 'childList') cola.add(m.target);
      });
      if (pendiente) return;
      pendiente = true;
      trasLayout(() => { pendiente = false; const c = cola; cola = new Set(); recorrer(c); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------------------------------------------------------------
     Anuncio emergente (window.FYP_ANUNCIO, de anuncio.js / panel /admin/anuncios)
     Sale una sola vez cuando el visitante baja por la página: una vez por
     visita, o una sola vez por persona si el anuncio lo pide (UNA_VEZ)
     --------------------------------------------------------------- */
  function initAnuncio() {
    const A = window.FYP_ANUNCIO;
    if (!A || !A.imagen || !window.HTMLDialogElement) return;
    const clave = 'fyp-anuncio-' + (A.id || A.imagen);
    const almacen = (() => { try { return A.frecuencia === 'UNA_VEZ' ? localStorage : sessionStorage; } catch (_) { return null; } })();
    try { if (almacen && almacen.getItem(clave)) return; } catch (_) { /* modo privado */ }

    const enlace = String(A.enlace || '').trim();
    const seguro = /^(https?:\/\/|#|\/|mailto:|tel:)/i.test(enlace) ? enlace : '';
    const externo = /^https?:\/\//i.test(seguro);
    const esVideo = !!A.video;
    // Imagen, o video en silencio y en bucle (con la imagen como portada mientras carga)
    const img = esVideo
      ? `<video class="ad-pop-media" src="${esc(A.video)}" poster="${esc(A.imagen)}" muted loop playsinline preload="auto" aria-label="${esc(A.titulo || 'Anuncio')}"></video>`
      : `<img class="ad-pop-media" decoding="async" fetchpriority="low" src="${esc(A.imagen)}" alt="${esc(A.titulo || 'Anuncio')}">`;
    const d = document.createElement('dialog');
    d.className = 'ad-pop';
    // Formato elegido en el panel: AUTO (tamaño original), 9:16, 4:3 o 1:1
    d.dataset.formato = ['9:16', '4:3', '1:1'].includes(A.formato) ? A.formato : 'AUTO';
    d.setAttribute('aria-label', A.titulo || 'Anuncio');
    d.innerHTML = `<div class="ad-pop-card">
        <div class="ad-pop-marco">${seguro ? `<a class="ad-pop-link" href="${esc(seguro)}"${externo ? ' target="_blank" rel="noopener"' : ''}>${img}</a>` : img}</div>
        ${esVideo ? `<button type="button" class="ad-pop-sonido" aria-pressed="false" aria-label="Activar sonido del video"><svg class="s-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><svg class="s-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>` : ''}
        <button type="button" class="ad-pop-x" aria-label="Cerrar anuncio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg></button>
      </div>`;
    document.body.appendChild(d);

    const cerrar = () => {
      if (!d.open || d.classList.contains('is-closing')) return;
      d.classList.add('is-closing');
      const fin = () => { d.classList.remove('is-closing'); d.close(); if (vid) vid.pause(); };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) fin(); else setTimeout(fin, 220);
    };
    d.querySelector('.ad-pop-x').addEventListener('click', cerrar);
    d.addEventListener('click', (e) => { if (e.target === d) cerrar(); });
    d.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
    const link = d.querySelector('.ad-pop-link');
    if (link && !externo) link.addEventListener('click', () => { d.close(); });

    let listo = false, mostrado = false;
    const vid = d.querySelector('video');

    /* Proporción real del archivo: en "Automático" la ventana toma la forma exacta
       del video o la imagen, sin franjas. En un video también se quitan las franjas
       negras que traiga grabadas (se miden en la portada, que es un cuadro del video) */
    let ancho = 0, alto = 0, recorte = null;
    const aplicarForma = () => {
      if (!ancho || !alto) return;
      const r = recorte || { l: 0, r: 0, t: 0, b: 0 };
      const vw = 1 - r.l - r.r, vh = 1 - r.t - r.b;
      if (d.dataset.formato === 'AUTO') {
        const ar = (ancho * vw) / (alto * vh);
        d.style.setProperty('--ar', ar.toFixed(4));
        d.style.setProperty('--ad-max', ar < 0.8 ? '400px' : ar < 1.25 ? '480px' : '640px');
        d.classList.add('ad-pop--medido');
      }
      if (recorte) {
        const m = d.querySelector('.ad-pop-media');
        m.style.setProperty('--rw', (100 / vw).toFixed(3) + '%');
        m.style.setProperty('--rh', (100 / vh).toFixed(3) + '%');
        m.style.setProperty('--rl', (-100 * r.l / vw).toFixed(3) + '%');
        m.style.setProperty('--rt', (-100 * r.t / vh).toFixed(3) + '%');
        d.classList.add('ad-pop--recorte');
      }
    };
    const medir = (w, h) => { if (w && h) { ancho = w; alto = h; aplicarForma(); } };
    // Busca franjas casi negras en los bordes de un cuadro (máximo 15 % por lado)
    const franjas = (fuente, w, h) => {
      try {
        const S = 160, cw = S, ch = Math.max(1, Math.round(S * h / w));
        const c = document.createElement('canvas'); c.width = cw; c.height = ch;
        const g = c.getContext('2d', { willReadFrequently: true });
        g.drawImage(fuente, 0, 0, cw, ch);
        const px = g.getImageData(0, 0, cw, ch).data;
        const oscuro = (x, y) => { const i = (y * cw + x) * 4; return px[i] < 30 && px[i + 1] < 30 && px[i + 2] < 30; };
        const col = (x) => { for (let y = 0; y < ch; y++) if (!oscuro(x, y)) return false; return true; };
        const fila = (y) => { for (let x = 0; x < cw; x++) if (!oscuro(x, y)) return false; return true; };
        const medirLado = (n, prueba, desde, paso) => { let k = 0; while (k < n * 0.15 && prueba(desde + paso * k)) k++; return k ? (k + 1) / n : 0; };
        const r = { l: medirLado(cw, col, 0, 1), r: medirLado(cw, col, cw - 1, -1), t: medirLado(ch, fila, 0, 1), b: medirLado(ch, fila, ch - 1, -1) };
        if (r.l + r.r + r.t + r.b < 0.01) return null;     // nada que recortar
        if (r.l + r.r > 0.5 || r.t + r.b > 0.5) return null; // casi todo oscuro: es el diseño, no una franja
        return r;
      } catch (_) { return null; }                         // sin permiso para leer el cuadro: se deja igual
    };
    const alCargar = () => { if (listo) return; listo = true; revisar(); };
    if (vid) {
      // Listo cuando carga la portada o el primer cuadro del video (lo que llegue antes)
      const portada = new Image();
      portada.onload = () => { if (!ancho) medir(portada.naturalWidth, portada.naturalHeight); alCargar(); };
      portada.src = A.imagen;
      vid.addEventListener('loadedmetadata', () => medir(vid.videoWidth, vid.videoHeight), { once: true });
      vid.addEventListener('loadeddata', alCargar, { once: true });
      // Copia aparte de la portada solo para buscar franjas negras (si falla, no afecta al anuncio)
      const sonda = new Image();
      sonda.crossOrigin = 'anonymous';
      sonda.onload = () => { const f = franjas(sonda, sonda.naturalWidth, sonda.naturalHeight); if (f) { recorte = f; aplicarForma(); } };
      sonda.src = A.imagen;
      const btnSonido = d.querySelector('.ad-pop-sonido');
      btnSonido.addEventListener('click', () => {
        vid.muted = !vid.muted;
        if (!vid.muted) { const p = vid.play(); if (p && p.catch) p.catch(() => {}); }
        btnSonido.setAttribute('aria-pressed', String(!vid.muted));
        btnSonido.setAttribute('aria-label', vid.muted ? 'Activar sonido del video' : 'Silenciar video');
      });
      d.addEventListener('close', () => { vid.pause(); vid.muted = true; btnSonido.setAttribute('aria-pressed', 'false'); });
    } else {
      const pic = d.querySelector('img');
      if (pic.complete && pic.naturalWidth) { listo = true; medir(pic.naturalWidth, pic.naturalHeight); }
      else pic.addEventListener('load', () => { medir(pic.naturalWidth, pic.naturalHeight); alCargar(); }, { once: true });
    }

    function revisar() {
      if (mostrado || !listo) return;
      if (window.scrollY < Math.max(320, window.innerHeight * 0.55)) return;      // aún no baja lo suficiente
      if (document.documentElement.classList.contains('intro-lock') || document.querySelector('dialog[open]')) return;
      mostrado = true;
      window.removeEventListener('scroll', alBajar);
      try { if (almacen) almacen.setItem(clave, '1'); } catch (_) { /* modo privado */ }
      d.showModal();
      if (vid) { vid.currentTime = 0; const p = vid.play(); if (p && p.catch) p.catch(() => {}); }
      d.querySelector('.ad-pop-x').focus({ preventScroll: true });
    }
    let espera = 0;
    function alBajar() { clearTimeout(espera); espera = setTimeout(revisar, 120); }
    window.addEventListener('scroll', alBajar, { passive: true });
  }

  /* ---------------------------------------------------------------
     Idioma · botón con todos los idiomas que traduce Google (248 + español)
     La web está en español; al elegir otro idioma se carga el traductor de
     Google (translate.googleapis.com) y la página se traduce al instante.
     La elección se guarda en la cookie "googtrans", así sigue al cambiar de
     página (FYP CORP ↔ Popping Jacky). Español vuelve al texto original.
     --------------------------------------------------------------- */
  const IDIOMAS = 'ab:Abjasio|ace:Acehnés|ach:Acholí|aa:Afar|af:Afrikáans|ay:Aimara|sq:Albanés|de:Alemán|alz:Alur|am:Amárico|ar:Árabe|hy:Armenio|as:Asamés|av:Avar|awa:Awadi|az:Azerí|ban:Balinés|bal:Baluchi|bm:Bambara|bci:Baoulé|ba:Baskir|bts:Batak Simalungun|bem:Bemba|bn:Bengalí|bew:Betawi|bho:Bhojpuri|bik:Bicolano|be:Bielorruso|bs:Bosnio|br:Bretón|bg:Búlgaro|bua:Buriato|km:Camboyano|kn:Canarés|yue:Cantonés|ca:Catalán|ceb:Cebuano|ch:Chamorro|ce:Checheno|cs:Checo|ny:Chichewa|zh-CN:Chino (simplificado)|zh-TW:Chino (tradicional, Taiwán)|chk:Chuukés|cv:Chuvasio|si:Cingalés|ko:Coreano|co:Corso|ht:Criollo haitiano|mfe:Criollo mauriciano|crs:Criollo Seychelense|hr:Croata|da:Danés|fa-AF:Dari|jam:Dialecto jamaiquino|din:Dinka|dyu:Diula|doi:Dogri|dz:Dzongkha|sk:Eslovaco|sl:Esloveno|eo:Esperanto|et:Estonio|ee:Ewe|fo:Feroés|fi:Finlandés|fj:Fiyiano|fon:Fon|fr:Francés|fr-CA:Francés (Canadá)|fy:Frisón|fur:Friulano|ff:Fula|gaa:Gaa|gd:Gaélico escocés|cy:Galés|gl:Gallego|ka:Georgiano|el:Griego|gn:Guaraní|gu:Gujarati|cnh:Hacka chin|ha:Hausa|haw:Hawaiano|iw:Hebreo|hil:Hiligainón|hi:Hindi|hmn:Hmong|nl:Holandés|hu:Húngaro|hrx:Hunsrik|iba:Iban|ig:Igbo|ilo:Ilocano|id:Indonesio|en:Inglés|iu-Latn:Inuktut (latino)|iu:Inuktut (silábico)|ga:Irlandés|is:Islandés|it:Italiano|ja:Japonés|jw:Javanés|kac:Jingpo|kl:Kalaallisut|kr:Kanuri|btx:Karo|kk:Kazajo|kha:Khasi|cgg:Kiga|kg:Kikongo|rw:Kiñaruanda|ky:Kirguís|rn:Kirundi|ktu:Kituba|trp:Kokborok|kv:Komi|gom:Konkani|kri:Krio|ku:Kurdo (kurmanyi)|ckb:Kurdo (sorani)|lo:Lao|ltg:Latgaliano|la:Latín|ber-Latn:Lenguas bereberes|ber:Lenguas bereberes (tifinagh)|lv:Letón|lij:Ligur|li:Limburgués|ln:Lingala|lt:Lituano|lmo:Lombardo|lg:Luganda|luo:Luo|lb:Luxemburgués|mk:Macedonio|mad:Madurés|mai:Maithili|mak:Makassar|ml:Malayalam|ms:Malayo|ms-Arab:Malayo (jawi)|dv:Maldivo|mg:Malgache|mt:Maltés|mam:Mam|gv:Manés|mi:Maorí|mr:Maratí|chm:Mari de las praderas|mh:Marshalés|mwr:Marwari|yua:Maya yucateco|mni-Mtei:Meiteilon (manipuri)|min:Minangkabau|lus:Mizo|mn:Mongol|my:Myanmar (birmano)|bm-Nkoo:N\'Ko|nhe:Náhuatl (Huasteca oriental)|ndc-ZW:Ndau|nr:Ndebele del sur|dov:Ndombe|new:Nepalbhasa (newarí)|ne:Nepalí|no:Noruego|nus:Nuer|oc:Occitano|or:Odia (oriya)|om:Oromo|os:Osetio|pam:Pampango|pag:Pangasinán|pa:Panyabí (gurmukhi)|pa-Arab:Panyabí (shahmukhi)|pap:Papiamento|ps:Pastún|fa:Persa|pl:Polaco|pt:Portugués (Brasil)|pt-PT:Portugués (Portugal)|kek:Q\'eqchi\'|qu:Quechua|rom:Romaní|ro:Rumano|ru:Ruso|se:Sami del norte|sm:Samoano|sg:Sango|sa:Sánscrito|sat-Latn:Santali (latino)|sat:Santali (Ol Chiki)|nso:Sepedi|sr:Serbio|st:Sesotho|tn:Setsuana|shn:Shan|sn:Shona|scn:Siciliano|szl:Silesio|sd:Sindhi|so:Somalí|sw:Suajili|ss:Suazi|sv:Sueco|su:Sundanés|sus:Susu|tl:Tagalo|ty:Tahitiano|th:Tailandés|ta:Tamil|tt:Tártaro|crh:Tártaro de Crimea (cirílico)|crh-Latn:Tártaro de Crimea (latino)|tg:Tayiko|te:Telugu|tet:Tetun|bo:Tibetano|ti:Tigriña|tiv:Tiv|bbc:Toba batak|tpi:Tok pisin|to:Tongano|lua:Tshiluba|ts:Tsonga|tcy:Tulu|tum:Tumbuka|tr:Turco|tk:Turcomano|tyv:Tuvano|ak:Twi|uk:Ucraniano|udm:Udmurt|ug:Uigur|ur:Urdu|uz:Uzbeco|eu:Vasco|ve:Venda|vec:Veneciano|vi:Vietnamita|war:Waray|wo:Wólof|xh:Xhosa|sah:Yakuto|yi:Yidis|yo:Yoruba|zap:Zapoteco|zu:Zulú'
    .split('|').map((s) => { const i = s.indexOf(':'); return [s.slice(0, i), s.slice(i + 1)]; });
  const IDIOMAS_TOP = ['en', 'pt', 'zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'it', 'qu', 'ay', 'ru', 'ar', 'hi'];

  function initIdioma() {
    const btn = document.getElementById('langBtn');
    const panel = document.getElementById('langPanel');
    if (!btn || !panel) return;
    const lista = panel.querySelector('.lang-list');
    const buscar = panel.querySelector('.lang-search');

    const leerCookie = () => {
      const m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
      const v = m ? decodeURIComponent(m[1]).split('/').pop() : '';
      return v && v !== 'es' ? v : 'es';
    };
    const dominios = () => {
      const h = location.hostname, partes = h.split('.');
      const d = ['', h];
      if (partes.length > 2) d.push('.' + partes.slice(-2).join('.'));
      if (partes.length > 1) d.push('.' + h);
      return d;
    };
    const ponerCookie = (lang) => {
      const caduca = lang ? '; max-age=31536000' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      const valor = lang ? `/es/${lang}` : '';
      dominios().forEach((d) => { document.cookie = `googtrans=${valor}; path=/${d ? '; domain=' + d : ''}${caduca}; SameSite=Lax`; });
    };

    // Nombre del idioma en su propio idioma (English, 日本語, Runasimi...) si el navegador lo sabe.
    const INTL = { iw: 'he', jw: 'jv', 'zh-CN': 'zh-Hans', 'zh-TW': 'zh-Hant', 'fa-AF': 'prs', 'pt-PT': 'pt-PT' };
    const nativo = (code) => {
      try {
        const c = INTL[code] || code;
        const n = new Intl.DisplayNames([c], { type: 'language' }).of(c);
        if (!n || n.toLowerCase() === c.toLowerCase()) return '';
        return n.charAt(0).toLocaleUpperCase(c) + n.slice(1);
      } catch (e) { return ''; }
    };
    const sinTildes = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const todos = [['es', 'Español']].concat(IDIOMAS).map(([code, es]) => {
      const nat = code === 'es' ? '' : nativo(code);
      const ver = nat && sinTildes(nat) !== sinTildes(es) ? nat : '';
      return { code, es, nat: ver, clave: sinTildes(`${es} ${ver} ${code}`) };
    });
    const porCodigo = Object.fromEntries(todos.map((l) => [l.code, l]));

    // Sin permiso para el traductor (aviso de cookies) la página se queda en español
    let actual = !window.FYPCookies || window.FYPCookies.permite('preferencias') ? leerCookie() : 'es';
    const etiqueta = btn.querySelector('.lang-code');
    const pintarBoton = () => {
      idiomaWeb = actual; document.dispatchEvent(new CustomEvent('fyp:idioma')); // el video del inicio cambia de subtítulos y voz
      if (etiqueta) etiqueta.textContent = actual.split('-')[0].toUpperCase().slice(0, 3);
      const l = porCodigo[actual];
      btn.setAttribute('aria-label', `Idioma: ${l ? l.es : actual}. Cambiar idioma`);
    };

    const fila = (l) => `<li><button type="button" role="option" data-lang="${l.code}" aria-selected="${l.code === actual}" class="lang-opt${l.code === actual ? ' is-active' : ''}">` +
      `<span class="lang-opt-main">${l.code === 'es' ? 'Español <small>(original)</small>' : (l.nat || l.es)}</span>` +
      (l.nat ? `<span class="lang-opt-sub">${l.es}</span>` : '') +
      `<svg class="lang-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></button></li>`;
    const pintarLista = () => {
      const q = sinTildes(buscar.value.trim());
      if (q) {
        const r = todos.filter((l) => l.clave.includes(q));
        lista.innerHTML = r.length ? r.map(fila).join('') : '<li class="lang-empty">No encontramos ese idioma</li>';
        return;
      }
      const top = ['es'].concat(IDIOMAS_TOP).map((c) => porCodigo[c]).filter(Boolean);
      lista.innerHTML = `<li class="lang-group">Más usados</li>${top.map(fila).join('')}` +
        `<li class="lang-group">Todos los idiomas · ${todos.length}</li>${todos.filter((l) => l.code !== 'es').map(fila).join('')}`;
    };

    // Las marcas no se traducen (Google convertía "Popping Jacky" en palabras sueltas).
    const MARCAS = /(Popping\s+Jacky|FYP\s+(?:Corp|Store)|POSSMEI)/gi;
    const protegerMarcas = () => {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (t) => (MARCAS.test(t.nodeValue) && (MARCAS.lastIndex = 0, true) && t.parentElement &&
          !t.parentElement.closest('script,style,textarea,.notranslate,[translate="no"]') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
      });
      const nodos = [];
      for (let t = w.nextNode(); t; t = w.nextNode()) nodos.push(t);
      nodos.forEach((t) => {
        const frag = document.createDocumentFragment();
        t.nodeValue.split(MARCAS).forEach((parte, i) => {
          if (!parte) return;
          if (i % 2) { const s = document.createElement('span'); s.className = 'notranslate'; s.translate = false; s.textContent = parte; frag.appendChild(s); }
          else frag.appendChild(document.createTextNode(parte));
        });
        t.replaceWith(frag);
      });
    };

    // Traductor de Google: se carga solo cuando hace falta.
    let cargado = null;
    const cargarGoogle = () => {
      if (cargado) return cargado;
      protegerMarcas();
      cargado = new Promise((ok) => {
        let caja = document.getElementById('google_translate_element');
        if (!caja) { caja = document.createElement('div'); caja.id = 'google_translate_element'; caja.className = 'notranslate'; document.body.appendChild(caja); }
        window.fypIniciarTraductor = () => {
          try { new window.google.translate.TranslateElement({ pageLanguage: 'es', autoDisplay: false }, 'google_translate_element'); } catch (e) { /* sin traductor */ }
          const t0 = Date.now();
          (function esperar() {
            const combo = document.querySelector('.goog-te-combo');
            if (combo && combo.options.length > 1) ok(combo);
            else if (Date.now() - t0 < 15000) setTimeout(esperar, 150);
            else ok(null);
          })();
        };
        const s = document.createElement('script');
        s.src = 'https://translate.googleapis.com/translate_a/element.js?cb=fypIniciarTraductor';
        s.async = true;
        s.onerror = () => ok(null);
        document.head.appendChild(s);
      });
      return cargado;
    };

    const abrir = (si) => {
      panel.hidden = !si;
      btn.setAttribute('aria-expanded', String(si));
      if (si) { buscar.value = ''; pintarLista(); setTimeout(() => buscar.focus({ preventScroll: true }), 30); }
    };
    const elegir = (lang) => {
      abrir(false);
      if (lang === actual) return;
      const antes = actual;
      actual = lang;
      pintarBoton();
      if (lang === 'es') { ponerCookie(''); if (antes !== 'es') location.reload(); return; }
      // Elegir un idioma es pedir el traductor de Google: se guarda ese permiso
      if (window.FYPCookies) window.FYPCookies.conceder('preferencias');
      ponerCookie(lang);
      document.documentElement.classList.add('lang-cargando');
      cargarGoogle().then((combo) => {
        document.documentElement.classList.remove('lang-cargando');
        if (!combo) { location.reload(); return; }
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
      });
    };

    btn.addEventListener('click', (e) => { e.stopPropagation(); abrir(panel.hidden); });
    panel.addEventListener('click', (e) => {
      e.stopPropagation();
      const b = e.target.closest('[data-lang]');
      if (b) elegir(b.dataset.lang);
    });
    buscar.addEventListener('input', pintarLista);
    buscar.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { const b = lista.querySelector('[data-lang]'); if (b) elegir(b.dataset.lang); }
    });
    document.addEventListener('click', () => { if (!panel.hidden) abrir(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { abrir(false); btn.focus(); } });

    pintarBoton();
    // Si ya se eligió un idioma (en esta u otra página), traducir apenas carga.
    if (actual !== 'es') cargarGoogle();
  }

  /* Celular: el botón verde de WhatsApp se esconde mientras hay un formulario en pantalla
     (antes tapaba campos como Departamento). En POPPING JACKY, mientras armas el pedido
     aparece una barra fija con latas y total que lleva al resumen */
  function initBarrasFlotantes() {
    if (!('IntersectionObserver' in window)) return;
    const forms = $$('#b2bForm, #calc');
    if (!forms.length) return;
    const visibles = new Set();
    let resumenVisible = false;
    const resumen = $('#calc aside');
    const barra = $('#calcBarra');
    const pintar = () => {
      document.body.classList.toggle('form-en-pantalla', visibles.size > 0);
      if (barra) barra.classList.toggle('is-on', visibles.has($('#calc')) && !resumenVisible);
    };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) visibles.add(e.target); else visibles.delete(e.target); });
      pintar();
    }, { rootMargin: '-15% 0px -15% 0px' });
    forms.forEach((f) => io.observe(f));
    if (resumen && barra) {
      new IntersectionObserver((es) => { resumenVisible = es[0].isIntersecting; pintar(); }, { threshold: 0.25 }).observe(resumen);
      $('button', barra).addEventListener('click', () => resumen.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }
  }

  /* Botones flotantes: el WhatsApp verde se oculta mientras se ve el botón de cotizar
     de la portada (así no hay dos botones iguales a la vez). En POPPING JACKY el botón
     "Volver a FYP CORP" aparece al bajar, para no tapar las mascotas de la portada */
  function initBotonesFlotantes() {
    // Tampoco mientras se ve la animación del puerto: tapaba su texto y el botón de pausa
    // Ni en las demás secciones de la página principal cuando ya se ve su botón de cotizar
    const enInicio = [$('#puerto'), ...$$('.site-fyp main .btn-gold[data-wa="general"]:not(.cine-cta)')].filter(Boolean);
    if (enInicio.length && 'IntersectionObserver' in window) {
      const vistos = new Set();
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => vistos[e.isIntersecting ? 'add' : 'delete'](e.target));
        document.body.classList.toggle('cta-en-pantalla', vistos.size > 0);
      });
      enInicio.forEach((el) => io.observe(el));
    }
    const back = $('.pj-back');
    if (back) {
      const pintar = () => back.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.7);
      trasLayout(pintar);
      window.addEventListener('scroll', pintar, { passive: true });
    }
  }

  /* Portadas de los videos: se piden recién cuando el video está cerca de la pantalla */
  function initPortadasVideo() {
    const vids = $$('video[data-poster]');
    if (!vids.length) return;
    const poner = (v) => { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); };
    if (!('IntersectionObserver' in window)) { vids.forEach(poner); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { poner(e.target); io.unobserve(e.target); }
    }), { rootMargin: '400px 0px' });
    vids.forEach((v) => io.observe(v));
  }

  /* Medición: cada clic en un botón de WhatsApp se cuenta en el panel (página y sección).
     Solo se envía página, sección y tipo de mensaje, nada personal. Cubre los enlaces
     y también los pedidos que abren WhatsApp con window.open (armar pedido) */
  function initMedicionWa() {
    if (!navigator.sendBeacon || location.protocol === 'file:') return;
    const pagina = /popping-jacky/.test(location.pathname) ? 'popping-jacky' : 'inicio';
    const ES_WA = /wa\.me\/|api\.whatsapp\.com/;
    const seccionDe = (el) => !el || !el.closest ? 'otra'
      : el.closest('.wa-float') ? 'flotante'
      : el.closest('header, nav, #mobileMenu') ? 'menu'
      : el.closest('footer') ? 'pie'
      : (el.closest('section[id]') || {}).id || 'otra';
    const enviar = (seccion, tipo) => {
      const datos = JSON.stringify({ pagina, seccion, tipo: tipo || 'general' });
      if (window.FYPCookies) window.FYPCookies.evento('clic_whatsapp', { pagina, seccion, tipo: tipo || 'general' });
      try { navigator.sendBeacon('/api/clic-wa', new Blob([datos], { type: 'application/json' })); } catch (_) { /* sin medición */ }
    };
    let ultimo = 'otra';
    document.addEventListener('click', (e) => {
      ultimo = seccionDe(e.target);
      const a = e.target.closest && e.target.closest('[data-wa], a[href*="wa.me/"], a[href*="api.whatsapp.com"]');
      if (a) enviar(seccionDe(a), a.dataset.wa);
    }, { capture: true, passive: true });
    const abrir = window.open;
    window.open = function (url, ...resto) {
      if (ES_WA.test(String(url || ''))) enviar(ultimo, 'pedido');
      return abrir.call(window, url, ...resto);
    };
  }

  /* ---------------------------------------------------------------
     Parallax y cambio de sección en navegadores sin animation-timeline.
     En los demás lo hace styles.css (MOVIMIENTO AL BAJAR) sin usar JavaScript.
     --------------------------------------------------------------- */
  function initMovimiento() {
    if (!document.body.classList.contains('site-fyp') || !('IntersectionObserver' in window)) return;
    if (window.CSS && CSS.supports('animation-timeline: view()') && CSS.supports('overflow: clip')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // La animación propia de cada sección corre una vez, al aparecer (styles.css, .mov-js)
    document.documentElement.classList.add('mov-js');
    const alVer = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-vista'); alVer.unobserve(e.target); }
    }), { rootMargin: '0px 0px -12% 0px' });
    $$('.corp-card, .brand-pj .brand-visual, .howto-steps > li, .ev-portada').forEach((el) => alVer.observe(el));
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const visibles = new Set(), datos = new Map();
    $$('.parallax').forEach((el) => datos.set(el, { px: parseFloat(el.style.getPropertyValue('--px')) * rem, y: 0 }));
    $$('main > section:not(:last-child)').filter((el) => !$('.cine, .puerto', el)).forEach((el) => datos.set(el, { hijos: [...el.children] }));
    const poner = (el, y) => { el.style.translate = y ? `0 ${y.toFixed(1)}px` : ''; };
    let pedido = 0;
    const mover = () => {
      pedido = 0;
      const alto = window.innerHeight;
      // Primero se mide todo y después se mueve
      const cambios = [...visibles].map((el) => {
        const d = datos.get(el), r = el.getBoundingClientRect();
        if (d.hijos) return [d, Math.min(1, Math.max(0, 1 - r.bottom / alto))];
        const p = (alto - (r.top - d.y)) / (alto + r.height);
        return [d, d.px * (1 - 2 * Math.min(1, Math.max(0, p))), el];
      });
      cambios.forEach(([d, v, el]) => {
        if (el) { d.y = v; poner(el, v); return; }
        const y = v < 1 ? v * alto * .1 : 0;
        d.hijos.forEach((h) => { poner(h, y); h.style.opacity = v > .55 && v < 1 ? (1 - (v - .55) / .45 * .6).toFixed(2) : ''; });
      });
    };
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(mover); };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) visibles.add(e.target); else { visibles.delete(e.target); const d = datos.get(e.target); if (d.hijos) d.hijos.forEach((h) => { poner(h, 0); h.style.opacity = ''; }); } });
      pedir();
    }, { rootMargin: '10% 0px' });
    datos.forEach((_, el) => io.observe(el));
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
  }

  function init() {
    runIntro();
    initMusic();
    initEventos();
    initCalendario();
    initPuerto();
    initCine();
    initRed();
    initCompra();
    renderFlavors();
    Calc.render();
    initPoints();
    initEnvios();
    renderFaq();
    initChrome();      // después de render (observa .reveal creados)
    initModals();
    initB2B();
    initLibro();
    // Abrir el Libro directamente con #libro-de-reclamaciones (enlace exigido en el footer)
    const HASH_MODALS = { '#libro-de-reclamaciones': 'modalReclamos' };
    // Enlaces antiguos a las ventanas de términos y privacidad: ahora son páginas
    const HASH_PAGINAS = { '#terminos': 'terminos.html', '#privacidad': 'politica-privacidad.html' };
    const openFromHash = () => {
      if (HASH_PAGINAS[location.hash]) { location.replace(HASH_PAGINAS[location.hash]); return; }
      const d = document.getElementById(HASH_MODALS[location.hash] || '');
      if (d && !d.open) d.showModal();
    };
    // Los formularios de otros sitios (Libro de reclamaciones) se cargan recién al abrir su ventana
    $$('dialog iframe[data-src]').forEach((f) => {
      const d = f.closest('dialog');
      new MutationObserver((_, mo) => { if (d.open) { mo.disconnect(); f.src = f.dataset.src; } }).observe(d, { attributes: true, attributeFilter: ['open'] });
    });
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    initBarrasFlotantes();
    initSinPuntoFinal();
    initAnuncio();
    initIdioma();
    initBotonesFlotantes();
    initPortadasVideo();
    initMedicionWa();
    initMovimiento();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
