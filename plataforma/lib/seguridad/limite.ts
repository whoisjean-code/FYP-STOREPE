// Límite de intentos simple, en memoria y sin dependencias.
//
// Cada clave ("login:IP:correo", "webhook:IP", ...) tiene una ventana fija de N ms
// con un máximo de intentos. Es un freno contra fuerza bruta y abuso de los
// endpoints públicos, no un límite global exacto: en Vercel cada instancia de la
// función tiene su propia memoria, así que el contador es por instancia. Para un
// límite global usa además una regla de "Rate Limiting" en el Firewall de Vercel.

export type ReglaLimite = { max: number; ventanaMs: number };
export type ResultadoLimite = { permitido: boolean; restantes: number; reintentarEnSeg: number };

type Cubeta = { cuenta: number; reinicia: number };

const MAX_CLAVES = 10_000;

export class LimitadorIntentos {
  private cubetas = new Map<string, Cubeta>();
  private ahora: () => number;
  constructor(ahora: () => number = Date.now) {
    this.ahora = ahora;
  }

  /** Mira el estado sin contar un intento. */
  estado(clave: string, regla: ReglaLimite): ResultadoLimite {
    const t = this.ahora();
    const c = this.cubetas.get(clave);
    if (!c || c.reinicia <= t) return { permitido: true, restantes: regla.max, reintentarEnSeg: 0 };
    const restantes = Math.max(0, regla.max - c.cuenta);
    return { permitido: restantes > 0, restantes, reintentarEnSeg: restantes > 0 ? 0 : Math.ceil((c.reinicia - t) / 1000) };
  }

  /** Cuenta un intento y dice si está dentro del límite. */
  intentar(clave: string, regla: ReglaLimite): ResultadoLimite {
    const t = this.ahora();
    let c = this.cubetas.get(clave);
    if (!c || c.reinicia <= t) {
      this.limpiar(t);
      c = { cuenta: 0, reinicia: t + regla.ventanaMs };
      this.cubetas.set(clave, c);
    }
    c.cuenta += 1;
    const permitido = c.cuenta <= regla.max;
    return {
      permitido,
      restantes: Math.max(0, regla.max - c.cuenta),
      reintentarEnSeg: permitido ? 0 : Math.ceil((c.reinicia - t) / 1000),
    };
  }

  /** Borra el contador (por ejemplo, tras un login correcto). */
  reiniciar(clave: string) {
    this.cubetas.delete(clave);
  }

  get tamano() {
    return this.cubetas.size;
  }

  private limpiar(t: number) {
    if (this.cubetas.size < MAX_CLAVES) return;
    for (const [k, c] of this.cubetas) if (c.reinicia <= t) this.cubetas.delete(k);
    // Si aún está lleno (ataque con muchas IPs), se descartan las más antiguas.
    for (const k of this.cubetas.keys()) {
      if (this.cubetas.size < MAX_CLAVES) break;
      this.cubetas.delete(k);
    }
  }
}

/** Reglas usadas en la app (ajústalas aquí). */
export const REGLAS = {
  // Login del panel: por IP+correo y, aparte, por IP sola.
  loginCorreo: { max: 5, ventanaMs: 15 * 60_000 },
  loginIp: { max: 20, ventanaMs: 15 * 60_000 },
  // Secretos/tokens incorrectos en endpoints públicos (webhook Kapso, bot).
  credencialMala: { max: 10, ventanaMs: 15 * 60_000 },
  // Tráfico normal de Kapso hacia el webhook y la herramienta del bot.
  webhook: { max: 300, ventanaMs: 60_000 },
  bot: { max: 60, ventanaMs: 60_000 },
  // Formulario público "Para negocios" de la web (guarda prospectos en el CRM).
  registroNegocio: { max: 5, ventanaMs: 10 * 60_000 },
  // Clics a WhatsApp de la web pública (medición): de sobra para una persona real.
  clicWa: { max: 30, ventanaMs: 60_000 },
  // Correos de restablecimiento que manda un administrador.
  recuperarClave: { max: 5, ventanaMs: 10 * 60_000 },
  // "¿Olvidaste tu contraseña?" del login: códigos pedidos por IP+correo y por IP sola.
  pedirCodigoCorreo: { max: 4, ventanaMs: 15 * 60_000 },
  pedirCodigoIp: { max: 12, ventanaMs: 15 * 60_000 },
  // Códigos equivocados: por IP+correo, por IP y por correo desde cualquier IP.
  codigoMalo: { max: 5, ventanaMs: 15 * 60_000 },
  codigoMaloIp: { max: 20, ventanaMs: 15 * 60_000 },
  codigoMaloCorreo: { max: 15, ventanaMs: 15 * 60_000 },
  // Pedidos a la IA del panel (por usuario): cuida la cuota gratuita de Gemini/Groq.
  ia: { max: 20, ventanaMs: 60_000 },
} satisfies Record<string, ReglaLimite>;

/** IP del cliente detrás del proxy de Vercel. */
export function ipDeSolicitud(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const primera = xff.split(",")[0]?.trim();
    if (primera) return primera.slice(0, 64);
  }
  return (headers.get("x-real-ip") ?? "desconocida").trim().slice(0, 64);
}

// Una sola instancia por proceso, compartida por todas las rutas.
const global = globalThis as unknown as { __fypLimitador?: LimitadorIntentos };
export const limitador: LimitadorIntentos = (global.__fypLimitador ??= new LimitadorIntentos());

/** Respuesta 429 estándar. */
export function demasiadosIntentos(r: ResultadoLimite, mensaje = "Demasiados intentos. Espera un momento e inténtalo de nuevo.") {
  return new Response(JSON.stringify({ error: mensaje, reintentar_en_seg: r.reintentarEnSeg }), {
    status: 429,
    headers: {
      "Content-Type": "application/json",
      "Retry-After": String(Math.max(1, r.reintentarEnSeg)),
      "Cache-Control": "no-store",
    },
  });
}
