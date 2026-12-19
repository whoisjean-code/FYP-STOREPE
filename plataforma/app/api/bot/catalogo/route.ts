import { type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { jsonBot as json, parametrosBot, revisarAccesoBot } from "@/lib/bot";
import { catalogoBot, type EscalaCatalogo, type ProductoCatalogo } from "@/lib/asistente";

// Catálogo en vivo para el asistente de WhatsApp (herramienta ver_catalogo): marcas activas,
// precios del panel y si hay stock (sin cantidades ni costos). Solo lectura.
//   POST https://www.fypstore.online/api/bot/catalogo
//   Header: Authorization: Bearer <KAPSO_BOT_TOKEN>
//   Body:   {} o { "marca": "POPPING JACKY" }
export const dynamic = "force-dynamic";

async function responder(req: NextRequest) {
  const bloqueo = revisarAccesoBot(req);
  if (bloqueo) return bloqueo;
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." }, 500);
  const p = await parametrosBot(req);
  const sb = supabaseAdmin();
  const [prods, stock, escalas] = await Promise.all([
    sb.from("productos").select("id,nombre,nombre_corto,marca,presentacion,activo,orden,unidades_por_caja,precio_sugerido_unidad").eq("activo", true),
    sb.from("v_stock_estado").select("id,stock_actual"),
    sb.from("escalas_precio").select("codigo,nombre,precio_lata,latas_por_venta,nota,activo,orden").eq("activo", true),
  ]);
  if (prods.error || escalas.error) {
    console.error("[bot catalogo]", prods.error?.message ?? escalas.error?.message);
    return json({ error: "No se pudo consultar el catálogo." }, 500);
  }
  // Si el stock no se puede leer, no marcamos nada como agotado (el asesor confirma).
  const mapa = stock.error ? null : new Map(((stock.data ?? []) as { id: string; stock_actual: number }[]).map((s) => [s.id, Number(s.stock_actual)]));
  return json(catalogoBot((prods.data ?? []) as ProductoCatalogo[], mapa, (escalas.data ?? []) as EscalaCatalogo[], p.marca));
}

export const POST = responder;
export const GET = responder;
