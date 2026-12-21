// Instalación del panel como app (PWA). El manifiesto es public/panel.webmanifest
// y el service worker public/panel-sw.js.

export type Plataforma = "ios" | "android" | "mac-safari" | "escritorio";

/** Evento de Chrome/Edge/Samsung que permite abrir el cuadro "Instalar" desde un botón. */
export type EventoInstalar = Event & { prompt: () => Promise<{ outcome: "accepted" | "dismissed" }> };

declare global {
  interface Window { __fypInstalar?: EventoInstalar | null }
}

export const EVENTO_ABRIR = "fyp:instalar-app";
export const EVENTO_CAMBIO = "fyp:instalar-cambio";

/** Va en línea en el HTML: el navegador puede avisar antes de que React termine de cargar. */
export const SCRIPT_CAPTURA =
  `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__fypInstalar=e;dispatchEvent(new Event("${EVENTO_CAMBIO}"))});` +
  `addEventListener("appinstalled",function(){window.__fypInstalar=null;dispatchEvent(new Event("${EVENTO_CAMBIO}"))});`;

/** Solo decide qué instrucciones mostrar cuando el navegador no ofrece el botón de instalar. */
export function detectarPlataforma(ua: string, puntosTactiles = 0): Plataforma {
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && puntosTactiles > 1)) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua)) return "mac-safari";
  return "escritorio";
}

export const PASOS: Record<Plataforma, string[]> = {
  ios: [
    "Abre esta página en Safari",
    "Toca el botón Compartir (el cuadrado con una flecha hacia arriba). Si no lo ves, toca primero los tres puntos",
    "Elige «Agregar a inicio» y confirma con «Agregar»",
  ],
  android: [
    "Abre esta página en Chrome",
    "Toca los tres puntos de arriba a la derecha",
    "Elige «Agregar a la pantalla principal» o «Instalar app» y confirma",
  ],
  "mac-safari": [
    "En la barra de menús de Safari, abre «Archivo»",
    "Elige «Agregar al Dock» y confirma",
  ],
  escritorio: [
    "Abre esta página en Chrome o Edge",
    "Haz clic en el ícono de instalar, al final de la barra de direcciones",
    "Confirma con «Instalar»",
  ],
};

export function yaInstalada(): boolean {
  return window.matchMedia("(display-mode: standalone)").matches
    || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}
