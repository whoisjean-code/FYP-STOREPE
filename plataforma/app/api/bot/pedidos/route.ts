import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { soloDigitos, ultimos9 } from "@/lib/kapso";
import { respuestaParaBot, type PedidoParaBot } from "@/lib/pedidosClientes";

// Estado de pedido para el asistente de WhatsApp (Kapso). Solo lectura.
//   POST https://www.fypstore.online/api/bot/pedidos
//   Header: Authorization: Bearer <KAPSO_BOT_TOKEN>
//   Body:   { "telefono": "{{context.phone_number}}", "numero": "FYP-261215-1035" (opcional) }
// El teléfono debe venir del contexto de Kapso (el número que escribe), nunca de lo que tipea el cliente:
// así cada persona solo ve sus propios pedidos.
export const dynamic = "force-dynamic";

const json = (cuerpo: unknown, status = 200) =>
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

const COLUMNAS = "numero,created_at,estado,estado_pago,total,entrega,destino,codigo_seguimiento,comprobante_tipo,telefono";

async function consultar(telefonoCrudo: unknown, numeroCrudo: unknown) {
  const tel = ultimos9(typeof telefonoCrudo === "string" || typeof telefonoCrudo === "number" ? String(telefonoCrudo) : "");
  if (tel.length !== 9) return json({ error: "Falta el teléfono del cliente (usa el número del contexto de Kapso)." }, 400);
  const numero = typeof numeroCrudo === "string" ? numeroCrudo.trim().toUpperCase().slice(0, 30) : "";

  // Teléfonos guardados como 51XXXXXXXXX o XXXXXXXXX: buscamos por los últimos 9 dígitos.
  let q = supabaseAdmin().from("pedidos_clientes").select(COLUMNAS)
    .like("telefono", `%${tel}`).order("created_at", { ascending: false }).limit(numero ? 1 : 3);
  if (numero) q = q.eq("numero", numero);
  const { data, error } = await q;
  if (error) {
    console.error("[bot pedidos]", error.message);
    return json({ error: "No se pudo consultar el pedido." }, 500);
  }
  const propios = (data ?? []).filter((p) => ultimos9(soloDigitos(p.telefono)) === tel) as unknown as PedidoParaBot[];
  return json(respuestaParaBot(propios));
}

export async function POST(req: NextRequest) {
  if (!tokenValido(req)) return json({ error: "No autorizado" }, 401);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);
  const cuerpo = (await req.json().catch(() => ({}))) as { telefono?: unknown; numero?: unknown };
  return consultar(cuerpo.telefono, cuerpo.numero);
}

export async function GET(req: NextRequest) {
  if (!tokenValido(req)) return json({ error: "No autorizado" }, 401);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);
  return consultar(req.nextUrl.searchParams.get("telefono"), req.nextUrl.searchParams.get("numero"));
}
