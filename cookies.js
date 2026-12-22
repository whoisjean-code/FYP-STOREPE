/* =====================================================================
   COOKIES Y ANALÍTICA · FYP CORP
   ---------------------------------------------------------------------
   Aviso de cookies (aceptar, rechazar o configurar) y Google Analytics 4.
   Nada de terceros se carga antes de que la persona elija:
     - analitica     → Google Analytics (solo si hay ID en window.FYP_CONFIG.ga)
     - preferencias  → traductor de Google del botón de idioma (app.js)
   La elección se guarda 12 meses en este navegador (localStorage "fyp_cookies").

   Para otros archivos:
     FYPCookies.permite('preferencias')       → true / false
     FYPCookies.conceder('preferencias')      → guarda el permiso de una categoría
     FYPCookies.evento('nombre', { ... })     → evento de Analytics (si hay permiso)
     <button data-cookies>                    → abre la configuración
   ===================================================================== */
(() => {
  'use strict';
  const CLAVE = 'fyp_cookies';
  const VERSION = 1;
  const VIGENCIA = 365 * 24 * 3600 * 1000;
  const CONFIG = window.FYP_CONFIG || {};
  const GA = /^G-[A-Z0-9]{4,20}$/.test(CONFIG.ga || '') ? CONFIG.ga : '';

  const leer = () => {
    try {
      const c = JSON.parse(localStorage.getItem(CLAVE) || 'null');
      return c && c.v === VERSION && Date.now() - c.fecha < VIGENCIA ? c : null;
    } catch (e) { return null; }
  };
  let eleccion = leer();
  let caja = null;
  let volverA = null;

  /* ---------- Google Analytics 4 ---------- */
  let gaCargado = false;
  function gtag() { window.dataLayer.push(arguments); }
  function cargarGA() {
    if (!GA) return;
    window['ga-disable-' + GA] = false;
    if (gaCargado) { gtag('consent', 'update', { analytics_storage: 'granted' }); return; }
    gaCargado = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', GA);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA);
    document.head.appendChild(s);
  }
  function borrarCookie(nombre) {
    const partes = location.hostname.split('.');
    const dominios = ['', location.hostname, '.' + location.hostname, '.' + partes.slice(-2).join('.')];
    dominios.forEach((d) => { document.cookie = `${nombre}=; path=/${d ? '; domain=' + d : ''}; expires=Thu, 01 Jan 1970 00:00:00 GMT`; });
  }
  function quitarGA() {
    if (GA) window['ga-disable-' + GA] = true;
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga/.test(n)).forEach(borrarCookie);
  }

  function aplicar() {
    if (eleccion && eleccion.analitica) cargarGA(); else quitarGA();
    if (!eleccion || !eleccion.preferencias) borrarCookie('googtrans');
  }

  function guardar(cambios) {
    eleccion = Object.assign({ analitica: false, preferencias: false }, eleccion, cambios, { v: VERSION, fecha: Date.now() });
    try { localStorage.setItem(CLAVE, JSON.stringify(eleccion)); } catch (e) { /* modo privado: vale para esta página */ }
    aplicar();
  }

  /* ---------- Aviso ---------- */
  function cerrar() {
    if (!caja) return;
    caja.remove();
    caja = null;
    document.body.classList.remove('cookies-abierto');
    if (volverA && volverA.isConnected) volverA.focus({ preventScroll: true });
    volverA = null;
  }

  function abrir(configurar) {
    if (caja) { if (configurar) mostrarOpciones(); return; }
    caja = document.createElement('section');
    caja.className = 'ck';
    caja.setAttribute('aria-label', 'Aviso de cookies');
    caja.innerHTML = `
      <div class="ck-txt">
        <p class="ck-t">Valoramos su privacidad</p>
        <p class="ck-p">Usamos cookies necesarias. Con su permiso, también de analítica e idioma. <a href="politica-cookies.html">Política de cookies</a></p>
      </div>
      <form class="ck-ops" hidden>
        <label class="ck-op"><input type="checkbox" checked disabled /><span><strong>Necesarias</strong><small>Siempre activas. Recuerdan tu elección y que ya viste la intro</small></span></label>
        <label class="ck-op"><input type="checkbox" name="analitica" /><span><strong>Analítica</strong><small>Google Analytics nos dice qué secciones se visitan más</small></span></label>
        <label class="ck-op"><input type="checkbox" name="preferencias" /><span><strong>Idioma</strong><small>Traductor de Google, solo si eliges otro idioma</small></span></label>
      </form>
      <div class="ck-btns">
        <button type="button" class="ck-btn" data-ck="aceptar">Aceptar todo</button>
        <button type="button" class="ck-btn ck-btn-line" data-ck="rechazar">Rechazar todo</button>
        <button type="button" class="ck-btn-link" data-ck="personalizar">Personalizar</button>
      </div>`;
    const f = caja.querySelector('form');
    f.elements.analitica.checked = !!(eleccion && eleccion.analitica);
    f.elements.preferencias.checked = !!(eleccion && eleccion.preferencias);
    f.addEventListener('submit', (e) => e.preventDefault());
    caja.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ck]');
      if (!b) return;
      const accion = b.dataset.ck;
      if (accion === 'personalizar') { mostrarOpciones(); return; }
      if (accion === 'aceptar') guardar({ analitica: true, preferencias: true });
      if (accion === 'rechazar') guardar({ analitica: false, preferencias: false });
      if (accion === 'guardar') guardar({ analitica: f.elements.analitica.checked, preferencias: f.elements.preferencias.checked });
      cerrar();
    });
    document.body.appendChild(caja);
    document.body.classList.add('cookies-abierto');
    if (configurar) mostrarOpciones();
  }

  function mostrarOpciones() {
    const f = caja.querySelector('form');
    f.hidden = false;
    let b = caja.querySelector('[data-ck="guardar"]');
    if (!b) {
      b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-btn ck-btn-wide';
      b.dataset.ck = 'guardar';
      caja.querySelector('.ck-btns').appendChild(b);
    }
    b.textContent = 'Guardar mi elección';
    f.elements.analitica.focus({ preventScroll: true });
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-cookies]');
    if (!b) return;
    e.preventDefault();
    abrir(true);
    volverA = b;
  });

  window.FYPCookies = {
    permite: (cat) => !!(eleccion && eleccion[cat]),
    conceder: (cat) => { guardar({ [cat]: true }); cerrar(); },
    evento: (nombre, datos) => { if (GA && gaCargado && eleccion && eleccion.analitica) gtag('event', nombre, datos || {}); },
  };

  aplicar();
  if (!eleccion) {
    // Espera a que termine la intro (si hay) para no taparla
    const intro = () => document.querySelector('#intro, #pjIntro');
    (function esperar() { if (intro()) setTimeout(esperar, 400); else abrir(false); })();
  }
})();
