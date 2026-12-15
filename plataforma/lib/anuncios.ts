// Anuncio emergente de la web (/admin/anuncios): qué anuncio está vigente hoy.
// Se usa en el servidor (ruta /anuncio.js) y en el panel.
import type { AnuncioWeb } from "@/lib/tipos";

/** Fecha de hoy en Lima (AAAA-MM-DD). */
export const hoyLima = (d = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

/** De los anuncios visibles y aprobados, el más reciente cuya fecha incluye hoy (o null). */
export function anuncioVigente<T extends Pick<AnuncioWeb, "activo" | "aprobado" | "desde" | "hasta" | "created_at">>(lista: T[], hoy = hoyLima()): T | null {
  return lista
    .filter((a) => a.activo && a.aprobado !== false && (!a.desde || a.desde <= hoy) && (!a.hasta || a.hasta >= hoy))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))[0] ?? null;
}
