import { type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { jsonBot as json, parametrosBot, revisarAccesoBot } from "@/lib/bot";
import { cotizarEnvioBot, pedidoDesde } from "@/lib/asistente";
import type { TarifaEnvio } from "@/lib/envios";

// Costo referencial de envío por agencia para el asistente de WhatsApp (herramienta cotizar_envio).
// Usa las mismas tarifas que la calculadora de la web (/admin/envios). Solo lectura.
//   POST https://www.fypstore.online/api/bot/envio
//   Header: Authorization: Bearer <KAPSO_BOT_TOKEN>
//   Body:   { "ciudad": "Cusco", "latas": 24 }  o  { "ciudad": "Ica", "cajas": 2, "agencia": "Shalom" }
export const dynamic = "force-dynamic";

async function responder(req: NextRequest) {
  const bloqueo = revisarAccesoBot(req);
  if (bloqueo) return bloqueo;
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);
  const p = await parametrosBot(req);
  const { data, error } = await supabaseAdmin().from("tarifas_envio").select("*").eq("activo", true);
  if (error) {
    console.error("[bot envio]", error.message);
    return json({ error: "No se pudo consultar las tarifas." }, 500);
  }
  return json(cotizarEnvioBot((data ?? []) as TarifaEnvio[], p.ciudad, pedidoDesde(p.latas, p.cajas), p.agencia));
}

export const POST = responder;
export const GET = responder;
