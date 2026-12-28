/* Callout Deck · baraja horizontal de tarjetas superpuestas que se abre por zonas.

   Dos formas de usarla (sin dependencias, estilos en styles.css → "Callout Deck"):

   1) Con datos, para tarjetas de número, título y texto:
        CalloutDeck.crear(document.querySelector('#miBaraja'), [
          { numero: '01', titulo: 'Elige', descripcion: 'Tu sabor', fondo: '#48D147', texto: '#111111',
            enlace: '/popping-jacky.html', imagen: 'assets/img/lata-mango.webp', alt: 'Lata de mango' },
        ]);
      Solo "titulo" es obligatorio. CalloutDeck.EJEMPLO trae cuatro tarjetas listas para probar.

   2) Con tarjetas que ya están en el HTML (así funciona la galería de Eventos):
        CalloutDeck.montar(document.querySelector('.ev-grid'));

   Con { controles: true } como último argumento se agregan debajo flechas, contador y
   una señal de deslizar. En pantallas angostas, con más de 5 tarjetas, solo se ven la
   del frente y sus vecinas, y la baraja da la vuelta al llegar al final.

   Ambas devuelven { activar(i), cerrar(), destruir() }. Cada cambio de tarjeta emite
   el evento "callout:cambio" en el contenedor, con detail.indice (-1 = en reposo). */
(function () {
  'use strict';

  const RESORTE = { rigidez: 300, freno: 26, masa: 0.8 };
  const GIROS = [-3, 1.5, -2, 2.5];
  const ESPACIO = 24;      // aire a cada lado de la tarjeta activa, si hay sitio
  const BORDE = 8;         // margen para que las esquinas giradas no se salgan
  const TIRA_MINIMA = 20;  // lo que asoma como mínimo de cada tarjeta apilada
  const PALETA = [
    { fondo: '#48D147', texto: '#111111' },
    { fondo: '#C6F636', texto: '#111111' },
    { fondo: '#4B19C8', texto: '#FFFFFF' },
    { fondo: '#1A3634', texto: '#FFFFFF' },
  ];
  const EJEMPLO = [
    { numero: '01', titulo: 'Elige tus productos', descripcion: 'Por unidad, por caja o en pack distribuidor' },
    { numero: '02', titulo: 'Escríbenos', descripcion: 'Tu pedido, tu dirección y tu forma de pago' },
    { numero: '03', titulo: 'Recibe tu pedido', descripcion: 'Entrega en tu ciudad y envíos a provincias' },
    { numero: '04', titulo: 'Vende con nosotros', descripcion: 'Lleva nuestras marcas a tu negocio' },
  ];

  const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

  /** Ancho de tarjeta y posición de cada una en reposo, para n tarjetas en "ancho" píxeles. */
  function reposo(n, ancho) {
    const w = Math.round(Math.max(Math.min(ancho * 0.54, 210), Math.min(ancho * 0.245, 256)));
    const total = ancho * (ancho < 640 ? 0.92 : 0.78);
    const paso = n > 1 ? Math.min(w * 0.73, (total - w) / (n - 1)) : 0;
    const inicio = (ancho - w - paso * (n - 1)) / 2;
    return { w, paso, x: Array.from({ length: n }, (_, i) => inicio + i * paso) };
  }

  /** Celular con muchas tarjetas: la del frente al centro y una asomando por lado; el resto, oculto. */
  function enFila(n, ancho, frente) {
    const w = Math.round(Math.min(ancho * 0.58, 300));
    const lado = (ancho - w) / 2;
    return { w, cartas: Array.from({ length: n }, (_, i) => {
      let k = (i - frente + n) % n;
      if (k > n / 2) k -= n;
      const c = Math.abs(k);
      return { x: lado + Math.sign(k) * (lado - BORDE), z: n - c, oculta: c > 1 };
    }) };
  }

  /** Distancias (desde la activa hacia un lado) a las que quedan sus m vecinas.
      libre: píxeles entre la activa y el borde. base: distancia de cada una en reposo. */
  function apartar(m, libre, w, paso, base) {
    if (!m) return { d: [], limpio: true };
    const cerca = w + ESPACIO;
    if (libre >= cerca + (m - 1) * Math.min(TIRA_MINIMA, paso)) {
      const junto = m > 1 ? Math.min(paso * 0.85, (libre - cerca) / (m - 1)) : 0;
      return { limpio: true, d: base.map((b, k) => Math.min(libre, Math.max(b, cerca + k * junto))) };
    }
    // Sin sitio para todas (celular): asoman por detrás, más las cercanas que las lejanas
    const r = m > 4 ? 0.65 : 0.85;
    const suma = (k) => (1 - r ** k) / (1 - r);
    return { limpio: false, d: base.map((_, k) => libre * suma(k + 1) / suma(m)) };
  }

  /** Posición y capa de cada tarjeta con la activa abierta. */
  function abierto(capas, ancho, a) {
    const { w, paso, x } = capas, n = x.length;
    const lado = (m) => Array.from({ length: m }, (_, k) => (k + 1) * paso);
    const izq = apartar(a, Math.max(0, x[a] - BORDE), w, paso, lado(a));
    const der = apartar(n - 1 - a, Math.max(0, ancho - BORDE - x[a] - w), w, paso, lado(n - 1 - a));
    return x.map((x0, i) => {
      if (i === a) return { x: x0, z: n + 1 };
      if (i < a) return { x: x[a] - izq.d[a - i - 1], z: i + 1 };
      return { x: x[a] + der.d[i - a - 1], z: der.limpio ? i + 1 : n - i };
    });
  }

  function montar(caja, opciones) {
    if (!caja) return null;
    const giros = (opciones && opciones.giros) || GIROS;
    const cartas = Array.from(caja.children);
    const n = cartas.length;
    if (!n) return null;

    const mqCalma = window.matchMedia('(prefers-reduced-motion: reduce)');
    const PROPS = ['x', 'y', 'giro', 'escala', 'rx', 'ry'];
    const est = cartas.map(() => ({ v: { x: 0, y: 0, giro: 0, escala: 1, rx: 0, ry: 0 }, vel: { x: 0, y: 0, giro: 0, escala: 0, rx: 0, ry: 0 }, meta: {} }));
    let ancho = 0, capas = null, activa = -1, frente = 0, usada = false, arrastre = 0, fila = false, cuadro = 0, antes = 0, puntero = { x: 0, y: 0 };
    let barra = null, cuenta = null, aviso = null;
    const quitar = [];
    const oir = (el, tipo, fn, op) => { el.addEventListener(tipo, fn, op); quitar.push(() => el.removeEventListener(tipo, fn, op)); };

    caja.classList.add('callout-deck');
    cartas.forEach((c) => {
      c.classList.add('callout-card');
      if (!c.matches('a[href], button')) c.tabIndex = 0;
    });

    function pintar(i) {
      const v = est[i].v;
      cartas[i].style.transform = `translate3d(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px,0) perspective(900px) rotateX(${v.rx.toFixed(3)}deg) rotateY(${v.ry.toFixed(3)}deg) rotate(${v.giro.toFixed(3)}deg) scale(${v.escala.toFixed(4)})`;
    }

    function mover(t) {
      let resta = Math.min(0.064, (t - antes) / 1000 || 0.016), vivo = false;
      antes = t;
      while (resta > 0) {
        const dt = Math.min(resta, 0.004);
        resta -= dt;
        est.forEach((e) => PROPS.forEach((p) => {
          const fuerza = -RESORTE.rigidez * (e.v[p] - e.meta[p]) - RESORTE.freno * e.vel[p];
          e.vel[p] += fuerza / RESORTE.masa * dt;
          e.v[p] += e.vel[p] * dt;
        }));
      }
      est.forEach((e, i) => {
        const quieta = PROPS.every((p) => {
          const fino = p === 'escala' ? 0.0005 : 0.02;
          return Math.abs(e.v[p] - e.meta[p]) < fino && Math.abs(e.vel[p]) < fino * 10;
        });
        if (quieta) PROPS.forEach((p) => { e.v[p] = e.meta[p]; e.vel[p] = 0; });
        else vivo = true;
        pintar(i);
      });
      cuadro = vivo ? requestAnimationFrame(mover) : 0;
    }

    function animar(directo) {
      const calma = mqCalma.matches;
      const pos = fila ? enFila(n, ancho, frente).cartas : activa < 0 ? capas.x.map((x, i) => ({ x, z: i + 1 })) : abierto(capas, ancho, activa);
      est.forEach((e, i) => {
        const on = i === activa;
        // La activa se endereza y se inclina apenas hacia el cursor
        const iman = on && !calma;
        e.meta = {
          x: pos[i].x + (iman ? puntero.x * 3 : 0) + (fila && i === frente ? arrastre : 0),
          y: on ? -12 + (iman ? puntero.y * 2 : 0) : 0,
          giro: on ? (iman ? puntero.x * 0.6 : 0) : giros[i % giros.length],
          escala: on ? 1.03 : 1,
          rx: iman ? -puntero.y * 4 : 0,
          ry: iman ? puntero.x * 5 : 0,
        };
        cartas[i].style.zIndex = pos[i].z;
        cartas[i].classList.toggle('is-oculta', !!pos[i].oculta);
      });
      if (directo || calma) {
        cancelAnimationFrame(cuadro); cuadro = 0;
        est.forEach((e, i) => { PROPS.forEach((p) => { e.v[p] = e.meta[p]; e.vel[p] = 0; }); pintar(i); });
      } else if (!cuadro) {
        antes = performance.now();
        cuadro = requestAnimationFrame(mover);
      }
    }

    function activar(i, p) {
      const nueva = i >= 0 && i < n ? i : -1;
      puntero = p || { x: 0, y: 0 };
      const cambia = nueva !== activa;
      activa = nueva;
      if (nueva >= 0) { frente = nueva; usada = true; }
      if (cambia) cartas.forEach((c, k) => c.classList.toggle('is-activa', k === activa));
      if (capas) animar();
      if (cuenta) cuenta.textContent = `${frente + 1} / ${n}`;
      if (cambia) caja.dispatchEvent(new CustomEvent('callout:cambio', { detail: { indice: activa } }));
    }

    /** Pasa a la tarjeta siguiente (1) o anterior (-1); al llegar al final da la vuelta. */
    function pasar(d) {
      activar(fila || usada ? (frente + d + n) % n : (d > 0 ? 0 : n - 1));
    }

    function medir() {
      const nuevo = caja.clientWidth;
      if (!nuevo || nuevo === ancho) return;
      ancho = nuevo;
      capas = reposo(n, ancho);
      fila = n > 5 && ancho < 640;
      if (fila) capas.w = enFila(n, ancho, frente).w;
      caja.style.setProperty('--cd-w', `${capas.w}px`);
      animar(true);
    }

    const conFoco = () => cartas.findIndex((c) => c.matches(':focus-visible'));

    // Mouse: la zona de cada tarjeta es la franja que se le ve en reposo. Es fija,
    // no depende de dónde esté la tarjeta mientras se mueve, y por eso no parpadea.
    oir(caja, 'pointermove', (e) => {
      if (e.pointerType === 'touch' || !capas) return;
      if (fila) { activar(frente); return; }
      const r = caja.getBoundingClientRect();
      const x = e.clientX - r.left, fin = capas.x[n - 1] + capas.w;
      if (x < capas.x[0] - BORDE || x > fin + BORDE) { activar(-1); return; }
      const i = capas.paso ? limitar(Math.floor((x - capas.x[0]) / capas.paso), 0, n - 1) : 0;
      activar(i, {
        x: limitar((x - capas.x[i]) / capas.w * 2 - 1, -1, 1),
        y: limitar((e.clientY - r.top) / r.height * 2 - 1, -1, 1),
      });
    });
    oir(caja, 'pointerleave', (e) => { if (e.pointerType !== 'touch') activar(conFoco()); });

    // Táctil: tocar una tarjeta la abre, deslizar pasa a la siguiente y tocar fuera la cierra
    let toque = null, frenarClic = false;
    oir(caja, 'pointerdown', (e) => {
      frenarClic = false;
      toque = e.pointerType === 'touch' || fila ? { x: e.clientX, activa, tactil: e.pointerType === 'touch' } : null;
    });
    oir(caja, 'pointermove', (e) => {
      if (!fila || !toque || !toque.tactil) return;
      arrastre = (e.clientX - toque.x) * 0.5;
      animar();
    });
    oir(caja, 'pointercancel', () => { toque = null; if (arrastre) { arrastre = 0; animar(); } });
    oir(caja, 'pointerup', (e) => {
      if (!toque || !toque.tactil) return;
      const dx = e.clientX - toque.x;
      arrastre = 0;
      if (Math.abs(dx) < 30) { if (fila) animar(); return; }
      frenarClic = true;
      pasar(dx < 0 ? 1 : -1);
    });
    oir(caja, 'click', (e) => {
      if (frenarClic) { frenarClic = false; e.preventDefault(); e.stopPropagation(); return; }
      if (!toque) return;
      const i = cartas.findIndex((c) => c.contains(e.target));
      // Con enlace: el primer toque abre la tarjeta y el segundo entra
      if (i !== toque.activa) e.preventDefault();
      activar(i);
    }, true);
    oir(document, 'pointerdown', (e) => { if (e.pointerType === 'touch' && !caja.contains(e.target) && !(barra && barra.contains(e.target))) activar(-1); });

    // Flechas, contador y señal de deslizar
    if (opciones && opciones.controles && n > 1) {
      barra = document.createElement('div');
      barra.className = 'callout-barra';
      const flecha = (d, nombre, trazo) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'callout-flecha';
        b.setAttribute('aria-label', nombre);
        b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${trazo}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        oir(b, 'click', () => pasar(d));
        return b;
      };
      const centro = document.createElement('p');
      centro.className = 'callout-guia';
      centro.innerHTML = '<span class="callout-tactil">Desliza para cambiar</span><span class="callout-mouse">Pasa el mouse para abrir</span>';
      cuenta = document.createElement('strong');
      cuenta.textContent = `1 / ${n}`;
      centro.append(cuenta);
      barra.append(flecha(-1, 'Tarjeta anterior', 'M15 6l-6 6 6 6'), centro, flecha(1, 'Tarjeta siguiente', 'M9 6l6 6-6 6'));
      caja.after(barra);
      // La primera vez que se ve en el celular, la tarjeta del frente se asoma sola hacia la izquierda
      if ('IntersectionObserver' in window) {
        aviso = new IntersectionObserver((es) => {
          if (!es.some((e) => e.isIntersecting)) return;
          aviso.disconnect();
          if (!fila || mqCalma.matches) return;
          const empujar = (px, ms) => setTimeout(() => { if (!usada && !toque) { arrastre = px; animar(); } }, ms);
          empujar(-46, 700); empujar(0, 1050); empujar(-46, 1600); empujar(0, 1950);
        }, { threshold: 0.6 });
        aviso.observe(caja);
      }
    }

    // Teclado
    oir(caja, 'focusin', () => { const i = conFoco(); if (i >= 0) activar(i); });
    oir(caja, 'focusout', (e) => { if (!caja.contains(e.relatedTarget)) activar(-1); });
    oir(caja, 'keydown', (e) => { if (e.key === 'Escape') activar(-1); });
    oir(mqCalma, 'change', () => { if (capas) animar(); });

    // El observador avisa la primera vez en este mismo cuadro, con las medidas ya calculadas y antes de pintar
    const ro = 'ResizeObserver' in window ? new ResizeObserver(medir) : null;
    if (ro) ro.observe(caja); else { medir(); oir(window, 'resize', medir); }

    return {
      activar: (i) => activar(i),
      cerrar: () => activar(-1),
      destruir() {
        cancelAnimationFrame(cuadro);
        if (ro) ro.disconnect();
        if (aviso) aviso.disconnect();
        if (barra) barra.remove();
        quitar.forEach((f) => f());
        caja.classList.remove('callout-deck');
        caja.style.removeProperty('--cd-w');
        cartas.forEach((c) => { c.classList.remove('callout-card', 'is-activa', 'is-oculta'); c.style.transform = c.style.zIndex = ''; });
      },
    };
  }

  function crear(caja, items, opciones) {
    if (!caja) return null;
    const nodo = (tag, clase, texto) => {
      const el = document.createElement(tag);
      if (clase) el.className = clase;
      if (texto != null) el.textContent = texto;
      return el;
    };
    caja.replaceChildren(...(items || []).map((it, i) => {
      const color = PALETA[i % PALETA.length];
      const carta = nodo(it.enlace ? 'a' : 'article', 'callout-info');
      if (it.enlace) {
        carta.href = it.enlace;
        if (/^https?:/i.test(it.enlace)) { carta.target = '_blank'; carta.rel = 'noopener'; }
      }
      carta.style.setProperty('--cd-fondo', it.fondo || color.fondo);
      carta.style.setProperty('--cd-texto', it.texto || color.texto);
      carta.append(nodo('span', 'callout-num', it.numero || String(i + 1).padStart(2, '0')));
      if (it.imagen) {
        const img = nodo('img', 'callout-img');
        img.src = it.imagen; img.alt = it.alt || ''; img.decoding = 'async'; img.draggable = false;
        carta.append(img);
      }
      const pie = nodo('div', 'callout-txt');
      pie.append(nodo('h3', '', it.titulo));
      if (it.descripcion) pie.append(nodo('p', '', it.descripcion));
      carta.append(pie);
      return carta;
    }));
    return montar(caja, opciones);
  }

  window.CalloutDeck = { crear, montar, EJEMPLO, reposo, abierto, enFila };
})();
