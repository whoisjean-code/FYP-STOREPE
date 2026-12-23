import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { cronAutorizado } from "@/lib/seguridad/cron";
import { cargarCobranza } from "@/lib/cobranzaServidor";
import { PLANTILLA_COBRANZA, diaPeru, esDiaDeCobranza, parametrosCobranza, textoPlantilla } from "@/lib/cobranzaAuto";
import { enviarWhatsApp } from "@/lib/whatsapp/enviar";
import { estadoPlantilla } from "@/lib/whatsapp/plantillas";
import { soles } from "@/lib/cobranzas";

// Recordatorios de cobranza por WhatsApp (Vercel Cron, ver vercel.json: 10:00 a. m. de Lima).
// Solo envía si el ADMIN lo activó en Cobranzas, de lunes a viernes y sin feriados.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Cabe en maxDuration; los que no entren salen al siguiente día hábil
const MAX_POR_DIA = 40;
const LIMITE_MS = 40_000;

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

export async function GET(req: NextRequest) {
  if (!cronAutorizado(req.headers.get("authorization"))) return json({ error: "No autorizado" }, 401);
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY" }, 500);
  const inicio = Date.now();
  const hoy = diaPeru(inicio);
  const sb = supabaseAdmin();

  const avisar = (mensaje: string, detalle: string) => sb.from("notificaciones_admin").insert({
    usuario_id: null, usuario_nombre: "Asistente FYP", usuario_rol: "SISTEMA",
    modulo: "Cobranza automática", accion: "AVISO", mensaje, detalle_cambios: detalle.slice(0, 1000),
  });

  try {
    const { reglas, turnos } = await cargarCobranza(sb);
    if (!reglas.activo) return json({ ok: true, omitido: "apagado" });
    if (!esDiaDeCobranza(hoy)) return json({ ok: true, omitido: "no es día hábil" });
    const tocan = turnos.filter((t) => !t.espera).slice(0, MAX_POR_DIA);
    if (!tocan.length) return json({ ok: true, enviados: 0 });

    // Sin plantilla aprobada Meta rechazaría todos: se avisa una vez y no se gastan los turnos.
    // Si no se pudo consultar, se intenta igual: el envío dirá si falla.
    const p = await estadoPlantilla(sb, PLANTILLA_COBRANZA);
    if (p.estado !== "APPROVED" && p.estado !== "ERROR") {
      await avisar("no pudo enviar los recordatorios de cobranza", "La plantilla de WhatsApp no está aprobada por Meta. Revísala en Clientes › Cobranzas.");
      return json({ ok: true, omitido: `plantilla ${p.estado}` });
    }

    const lineas: string[] = [];
    let enviados = 0, fallidos = 0;
    for (const t of tocan) {
      if (Date.now() - inicio > LIMITE_MS) break;
      // Se aparta el turno antes de enviar: el índice único evita el doble envío si el cron se repite
      const { data: turno, error } = await sb.from("cobranza_recordatorios").insert({
        crm_cliente_id: t.clienteId, cliente_nombre: t.cliente, telefono: t.telefono, monto: t.total, canal: "KAPSO",
        automatico: true, estado: "ENVIANDO", dia: hoy, enviado_por: null,
      }).select("id").single();
      if (error) {
        if (error.code === "23505") continue;
        throw new Error(error.message);
      }
      const parametros = parametrosCobranza(t);
      const r = await enviarWhatsApp(sb, {
        telefono: t.telefono!, texto: textoPlantilla(PLANTILLA_COBRANZA.cuerpo, parametros),
        plantilla: { nombre: PLANTILLA_COBRANZA.nombre, idioma: PLANTILLA_COBRANZA.idioma, parametros }, autor: "Cobranza automática",
      });
      // RED: no se sabe si llegó a salir; queda ENVIANDO, que cuenta como enviado para no repetirlo
      await sb.from("cobranza_recordatorios").update(r.ok ? { estado: "ENVIADO" }
        : { estado: r.codigo === "RED" ? "ENVIANDO" : "FALLIDO", detalle: r.motivo }).eq("id", turno.id);
      if (r.ok) enviados++; else fallidos++;
      lineas.push(`${t.cliente}: ${soles(t.total)}${r.ok ? "" : ` (no salió: ${r.motivo})`}`);
    }
    if (enviados || fallidos) {
      await avisar(`envió ${enviados} ${enviados === 1 ? "recordatorio" : "recordatorios"} de cobranza${fallidos ? ` y ${fallidos} no ${fallidos === 1 ? "salió" : "salieron"}` : ""}`, lineas.join("\n"));
    }
    return json({ ok: true, enviados, fallidos });
  } catch (e) {
    console.error("[cron cobranzas]", e);
    return json({ error: "No se pudieron enviar los recordatorios" }, 500);
  }
}
