import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { contextoNegocio } from "@/lib/ia/contexto";
import { generarTexto, iaConfigurada } from "@/lib/ia/proveedores";
import { limpiarTexto, sistemaAnalisis } from "@/lib/ia/prompts";
import { alertasComoTexto } from "@/lib/alertas";

// Resumen automático de cada mañana (Vercel Cron, ver vercel.json: 8:00 a. m. de Lima).
// Revisa stock, cobranzas, pedidos, chats y eventos; si hay IA activa la usa para
// escribir el resumen con acciones; si no, deja la lista de alertas. El resultado
// llega a la campana del panel como notificación del sistema.
// Vercel manda "Authorization: Bearer CRON_SECRET". Sin CRON_SECRET no se ejecuta.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function autorizado(req: NextRequest): boolean {
  const secreto = process.env.CRON_SECRET;
  if (!secreto) return false;
  const llega = Buffer.from(req.headers.get("authorization") ?? "");
  const espera = Buffer.from(`Bearer ${secreto}`);
  return llega.length === espera.length && timingSafeEqual(llega, espera);
}

export async function GET(req: NextRequest) {
  if (!autorizado(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  if (!supabaseAdminConfigurado()) return NextResponse.json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY" }, { status: 500 });

  const sb = supabaseAdmin();
  // Por si el stock mínimo, el proveedor o los días de entrega cambiaron sin una venta. Sin la migración 25 no hace nada
  await sb.rpc("preparar_pedidos_proveedores");
  const { texto: ctx, alertas } = await contextoNegocio(sb, "ADMIN", { servicio: true });

  let resumen = alertasComoTexto(alertas);
  let conIA = false;
  if (iaConfigurada()) {
    try {
      const r = await generarTexto([{ role: "system", content: sistemaAnalisis() }, { role: "user", content: ctx }], { temperatura: 0.3, maxTokens: 500 });
      resumen = limpiarTexto(r.texto);
      conIA = true;
    } catch {
      // Sin IA (límite o caída): queda la lista de alertas
    }
  }

  const altas = alertas.filter((a) => a.nivel === "alta").length;
  const mensaje = alertas.length
    ? `preparó el resumen del día: ${alertas.length} ${alertas.length === 1 ? "alerta" : "alertas"}${altas ? `, ${altas} urgente${altas === 1 ? "" : "s"}` : ""}`
    : "preparó el resumen del día: todo en orden";
  const detalle = resumen.length > 1000 ? `${resumen.slice(0, 999)}…` : resumen;

  const { error } = await sb.from("notificaciones_admin").insert({
    usuario_id: null, usuario_nombre: "Asistente FYP", usuario_rol: "SISTEMA",
    modulo: "Resumen diario", accion: "AVISO", mensaje, detalle_cambios: detalle,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, alertas: alertas.length, conIA });
}
