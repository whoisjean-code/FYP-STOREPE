// Lectura de la cobranza automática con la llave service_role. SOLO en el servidor.
import type { SupabaseClient } from "@supabase/supabase-js";
import { diaPeru, turnosCobranza, type ClienteCobranza, type RecordatorioPrevio, type ReglasCobranza, type TurnoCobranza, type VentaPendiente } from "./cobranzaAuto.ts";

function datosDe<T>(r: { data: unknown; error: { message: string } | null }): T {
  if (r.error) throw new Error(r.error.message);
  return r.data as T;
}

export async function cargarCobranza(sb: SupabaseClient): Promise<{ reglas: ReglasCobranza; turnos: TurnoCobranza[] }> {
  const [reglas, ventas, clientes] = await Promise.all([
    sb.from("cobranza_auto").select("activo,dias_primero,cada_dias,maximo,pausados").eq("id", 1).single(),
    sb.from("ventas").select("id,fecha,cliente_nombre,crm_cliente_id,total_cobrado").eq("estado_pago", "Pendiente").order("fecha"),
    sb.from("crm_clientes").select("id,nombre_negocio,whatsapp"),
  ]);
  const r = datosDe<ReglasCobranza>(reglas);
  const pendientes = datosDe<VentaPendiente[]>(ventas);
  if (!pendientes.length) return { reglas: r, turnos: [] };
  const previos = datosDe<RecordatorioPrevio[]>(await sb.from("cobranza_recordatorios")
    .select("crm_cliente_id,cliente_nombre,created_at,automatico,estado")
    .gte("created_at", `${pendientes[0].fecha}T00:00:00-05:00`).order("created_at", { ascending: false }));
  return { reglas: r, turnos: turnosCobranza(pendientes, datosDe<ClienteCobranza[]>(clientes), previos, r, diaPeru(Date.now())) };
}
