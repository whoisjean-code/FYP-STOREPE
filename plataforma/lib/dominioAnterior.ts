// La web pasó de fypstore.online a fypcorp.com (diciembre 2026). Las páginas públicas del dominio
// anterior llevan a la misma página del nuevo, para no perder enlaces ni posiciones en Google.
//
// Se listan las páginas una por una, en vez de redirigir todo el dominio, porque estas partes
// deben seguir respondiendo en el anterior:
//  - /api: el webhook de Kapso y las herramientas del bot envían POST con clave, y al cambiar de
//    dominio la clave se pierde en el salto.
//  - /admin: la app ya instalada y las ventas sin señal pendientes de enviar viven en el
//    navegador atadas a ese dominio.
export const SITIO = "https://www.fypcorp.com";

const PAGINAS_PUBLICAS = [
  "/", "/index.html", "/popping-jacky.html",
  "/aviso-legal.html", "/politica-privacidad.html", "/politica-cookies.html", "/terminos.html",
];

export function redireccionesDominioAnterior() {
  return PAGINAS_PUBLICAS.map((ruta) => ({
    source: ruta,
    has: [{ type: "host" as const, value: "(www\\.)?fypstore\\.online" }],
    destination: `${SITIO}${ruta === "/index.html" ? "/" : ruta}`,
    permanent: true,
  }));
}
