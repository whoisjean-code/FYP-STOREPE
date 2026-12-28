// Cabeceras de seguridad para todas las respuestas (web pública y panel /admin).
// Se usan desde next.config.ts. Si agregas un servicio externo nuevo (otro proveedor
// de videos, un script de analítica, etc.) hay que sumarlo a la CSP de abajo o el
// navegador lo bloqueará.

export type Cabecera = { key: string; value: string };

function origenDe(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

// Traductor de Google (botón de idioma de la web pública).
const TRADUCTOR = [
  "https://translate.googleapis.com",
  "https://translate-pa.googleapis.com",
  "https://translate.google.com",
  "https://www.gstatic.com",
  "https://www.google.com",
];

// Google Analytics 4 (solo se carga si el visitante acepta la analítica: ver cookies.js).
const ANALITICA_SCRIPT = ["https://www.googletagmanager.com"];
const ANALITICA_DATOS = ["https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com"];
// Cloudflare Turnstile (antispam opcional del formulario "Para negocios").
const TURNSTILE = ["https://challenges.cloudflare.com"];

export type OpcionesSeguridad = {
  supabaseUrl?: string;
  desarrollo?: boolean;
  /** Páginas de la web estática: sin scripts en línea, sin <object> y sin poder incrustarse en otra web. */
  estricta?: boolean;
};

/** Páginas públicas que llevan la política estricta. Todos sus scripts van en archivos .js. */
export const PAGINAS_ESTRICTAS = [
  "/", "/popping-jacky.html", "/aviso-legal.html", "/politica-privacidad.html", "/politica-cookies.html", "/terminos.html",
];

export function politicaContenido(opciones: OpcionesSeguridad = {}): string {
  const supabase = origenDe(opciones.supabaseUrl);
  const supabaseWs = supabase ? supabase.replace(/^http/, "ws") : null;

  const directivas: Record<string, string[]> = {
    "default-src": ["'self'"],
    // Next.js inyecta scripts en línea para hidratar el panel; por eso ahí va 'unsafe-inline'.
    // La web pública no lo lleva. 'unsafe-eval' solo en desarrollo.
    // translate.googleapis.com / translate-pa / gstatic: traductor de Google del botón de idioma.
    "script-src": [
      "'self'",
      ...(opciones.estricta ? [] : ["'unsafe-inline'"]),
      ...TRADUCTOR,
      ...ANALITICA_SCRIPT,
      ...TURNSTILE,
      ...(opciones.desarrollo ? ["'unsafe-eval'"] : []),
    ],
    "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", ...TRADUCTOR],
    "font-src": ["'self'", "data:", "https://fonts.gstatic.com"],
    // Fotos y videos: los del bucket de Supabase y enlaces https que se pegan en el panel.
    "img-src": ["'self'", "data:", "blob:", "https:"],
    "media-src": ["'self'", "blob:", "https:"],
    "connect-src": ["'self'", ...(supabase ? [supabase] : []), ...(supabaseWs ? [supabaseWs] : []), ...TRADUCTOR, ...ANALITICA_DATOS],
    // Reproductores incrustados y el Libro de Reclamaciones (Google Forms).
    "frame-src": [
      "'self'",
      "https://www.youtube-nocookie.com",
      "https://www.youtube.com",
      "https://www.tiktok.com",
      "https://www.instagram.com",
      "https://docs.google.com",
      "https://translate.google.com",
      "https://translate.googleapis.com",
      ...TURNSTILE,
    ],
    "worker-src": ["'self'", "blob:"],
    // En el panel, 'self' y blob: para poder abrir el PDF del resumen de pedido en otra pestaña.
    "object-src": opciones.estricta ? ["'none'"] : ["'self'", "blob:"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": [opciones.estricta ? "'none'" : "'self'"],
  };
  const texto = Object.entries(directivas).map(([k, v]) => `${k} ${v.join(" ")}`);
  if (!opciones.desarrollo) texto.push("upgrade-insecure-requests");
  return texto.join("; ");
}

export function cabecerasSeguridad(opciones: OpcionesSeguridad = {}): Cabecera[] {
  const lista: Cabecera[] = [
    { key: "Content-Security-Policy", value: politicaContenido(opciones) },
    { key: "X-Frame-Options", value: opciones.estricta ? "DENY" : "SAMEORIGIN" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  ];
  // HSTS solo en producción: en localhost (http) no tiene sentido.
  if (!opciones.desarrollo) {
    lista.push({ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" });
  }
  return lista;
}

/** Cabeceras extra para el panel y la API: que los buscadores no los indexen.
 *  (Cache-Control no se pone aquí: Next.js lo sobrescribe en páginas; el panel ya es dinámico.) */
export const cabecerasPanel: Cabecera[] = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
