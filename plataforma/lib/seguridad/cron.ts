import { timingSafeEqual } from "node:crypto";

/** Vercel Cron manda "Authorization: Bearer CRON_SECRET". Sin CRON_SECRET no pasa nadie. */
export function cronAutorizado(autorizacion: string | null): boolean {
  const secreto = process.env.CRON_SECRET;
  if (!secreto) return false;
  const llega = Buffer.from(autorizacion ?? "");
  const espera = Buffer.from(`Bearer ${secreto}`);
  return llega.length === espera.length && timingSafeEqual(llega, espera);
}
