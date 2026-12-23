// Recuperación de contraseña con código: textos y validaciones que comparten
// la pantalla de ingreso, /restablecer-clave y las rutas /api/auth/*.

/** Segundos que Supabase obliga a esperar entre un código y el siguiente. */
export const ESPERA_REENVIO_SEG = 60;

export const MIN_CLAVE = 8;

/** Deja solo los dígitos: el código puede venir pegado con espacios o guiones. */
export function limpiarCodigo(texto: unknown): string {
  return typeof texto === "string" ? texto.replace(/\D/g, "").slice(0, 10) : "";
}

/** Supabase permite códigos de 6 a 10 dígitos (Authentication → Email). */
export function codigoCompleto(codigo: string): boolean {
  return /^\d{6,10}$/.test(codigo);
}

export function limpiarCorreo(texto: unknown): string {
  return typeof texto === "string" ? texto.trim().toLowerCase().slice(0, 254) : "";
}

export function correoValido(correo: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

/** Devuelve el problema de la contraseña nueva o null si se puede guardar. */
export function problemaClave(clave: string, repetida: string): string | null {
  if (clave.length < MIN_CLAVE) return `Usa al menos ${MIN_CLAVE} caracteres.`;
  if (clave !== repetida) return "Las contraseñas no coinciden.";
  return null;
}

/** Error de Supabase al guardar la contraseña, en palabras del usuario. */
export function mensajeErrorClave(error: { code?: string; message?: string }): string {
  if (error.code === "same_password") return "Esa es tu contraseña actual. Elige una distinta.";
  if (error.code === "weak_password") return "Esa contraseña es muy fácil de adivinar. Prueba con una más larga, con letras y números.";
  if (error.code === "session_not_found" || error.code === "session_expired" || /session/i.test(error.message ?? "")) {
    return "Pasó mucho tiempo. Pide un código nuevo.";
  }
  return "No se pudo guardar la contraseña. Inténtalo de nuevo.";
}
