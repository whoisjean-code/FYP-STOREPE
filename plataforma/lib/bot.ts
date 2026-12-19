// Acceso de las herramientas del asistente de WhatsApp (Kapso) a /api/bot/*.
// Todas usan el mismo token (KAPSO_BOT_TOKEN) y los mismos límites por IP.
import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { demasiadosIntentos, ipDeSolicitud, limitador, REGLAS } from "@/lib/seguridad/limite";

export const jsonBot = (cuerpo: unknown, status = 200) =>
  NextResponse.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

function tokenValido(req: NextRequest): boolean {
  const esperado = process.env.KAPSO_BOT_TOKEN;
  if (!esperado || esperado.length < 24) return false;
  const auth = req.headers.get("authorization") ?? "";
  const recibido = auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : (req.headers.get("x-api-key") ?? "");
  // Comparamos hashes para que la longitud no importe y la comparación sea en tiempo constante.
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(recibido), h(esperado));
}

/** Límite por IP: pocos tokens incorrectos y un tope de consultas por minuto. Devuelve la respuesta de bloqueo o null. */
export function revisarAccesoBot(req: NextRequest): Response | null {
  const ip = ipDeSolicitud(req.headers);
  const malos = limitador.estado(`bot-malo:${ip}`, REGLAS.credencialMala);
  if (!malos.permitido) return demasiadosIntentos(malos);
  if (!tokenValido(req)) {
    limitador.intentar(`bot-malo:${ip}`, REGLAS.credencialMala);
    return jsonBot({ error: "No autorizado" }, 401);
  }
  const trafico = limitador.intentar(`bot:${ip}`, REGLAS.bot);
  return trafico.permitido ? null : demasiadosIntentos(trafico);
}

/** Parámetros del bot: del cuerpo JSON (POST) o de la URL (GET). */
export async function parametrosBot(req: NextRequest): Promise<Record<string, unknown>> {
  if (req.method === "GET") return Object.fromEntries(req.nextUrl.searchParams.entries());
  const cuerpo = await req.json().catch(() => ({}));
  return cuerpo && typeof cuerpo === "object" ? (cuerpo as Record<string, unknown>) : {};
}
