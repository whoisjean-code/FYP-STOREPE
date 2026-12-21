// Service worker del panel instalable. Alcance: /admin (la web pública no lo usa).
// Solo guarda la pantalla "Sin conexión" y su ícono. Las páginas y los datos del negocio
// NUNCA se guardan en el dispositivo: siempre vienen de internet.
// Si cambias sin-conexion.html o el ícono, sube el número de CACHE.
const CACHE = "fyp-panel-1";
const SIN_CONEXION = "/panel/sin-conexion.html";
const ICONO = "/panel/icono-192.png";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([SIN_CONEXION, ICONO])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const nombre of await caches.keys()) {
      if (nombre.startsWith("fyp-panel-") && nombre !== CACHE) await caches.delete(nombre);
    }
    // Pide la página mientras despierta el service worker, para no abrir más lento.
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  if (e.request.mode === "navigate") {
    e.respondWith((async () => {
      try {
        return (await e.preloadResponse) || (await fetch(e.request));
      } catch {
        return (await caches.match(SIN_CONEXION)) || Response.error();
      }
    })());
  } else if (e.request.method === "GET" && new URL(e.request.url).pathname === ICONO) {
    e.respondWith(caches.match(ICONO).then((r) => r || fetch(e.request)));
  }
});
