// Arma y envía el resumen de un cierre de caja. Solo servidor: usa la llave service_role y lleva la ganancia.
import type { SupabaseClient } from "@supabase/supabase-js";
import { esCajaPos, type CierreCaja } from "./cierreCaja";
import type { ProductoMarca } from "./rentabilidad";
import {
  datosResumen, motivoClaro, parametrosResumen, PLANTILLA_RESUMEN, textoResumen, type ConfigResumen, type VentaResumen,
} from "./resumenEvento";
import { enviarWhatsApp } from "./whatsapp/enviar";

/** Un envío que quedó a medias (se cortó el servidor) se puede repetir después de este tiempo */
const MS_A_MEDIAS = 2 * 60 * 1000;

export type ResultadoResumen = { estado: "APAGADO" | "ENVIADO" | "ENVIANDO" } | { estado: "FALLIDO"; motivo: string };

export async function leerConfigResumen(sb: SupabaseClient): Promise<ConfigResumen | null> {
  const { data } = await sb.from("resumen_evento_config").select("activo,telefono").eq("id", 1).maybeSingle();
  return data as ConfigResumen | null; // sin la migración 27 no hay tabla: queda apagado
}

/** Reserva el envío. Dos llamadas a la vez (reintento, dos celulares) no mandan dos mensajes. */
async function reservar(sb: SupabaseClient, cierre_id: string): Promise<ResultadoResumen | null> {
  const ahora = new Date();
  const nuevo = { estado: "ENVIANDO", motivo: null, actualizado_at: ahora.toISOString() };
  const ins = await sb.from("cierres_caja_avisos").insert({ cierre_id, ...nuevo });
  if (!ins.error) return null;
  if (ins.error.code !== "23505") return { estado: "FALLIDO", motivo: ins.error.message };
  const vencido = new Date(ahora.getTime() - MS_A_MEDIAS).toISOString();
  const re = await sb.from("cierres_caja_avisos").update(nuevo).eq("cierre_id", cierre_id)
    .or(`estado.eq.FALLIDO,and(estado.eq.ENVIANDO,actualizado_at.lt.${vencido})`).select("cierre_id");
  if (re.error) return { estado: "FALLIDO", motivo: re.error.message };
  if (re.data.length) return null;
  const { data } = await sb.from("cierres_caja_avisos").select("estado").eq("cierre_id", cierre_id).maybeSingle();
  return { estado: data?.estado === "ENVIADO" ? "ENVIADO" : "ENVIANDO" };
}

async function armar(sb: SupabaseClient, c: CierreCaja) {
  const ventas: VentaResumen[] = [];
  // De a 100: los ids viajan en la dirección y una feria grande no entraría
  for (let i = 0; i < c.ventas.length; i += 100) {
    const r = await sb.from("v_ventas_detalle").select("producto_id,producto,es_pack_4,cantidad_unidades,total_cobrado,costo_unitario,costo_aplicado,estado_pago").in("id", c.ventas.slice(i, i + 100));
    if (r.error) throw new Error(r.error.message);
    ventas.push(...(r.data as VentaResumen[]));
  }
  const p = await sb.from("productos").select("id,nombre,nombre_corto,marca,fabricante");
  if (p.error) throw new Error(p.error.message);
  const d = datosResumen(c, ventas, p.data as ProductoMarca[]);
  return { texto: textoResumen(c, d), parametros: parametrosResumen(c, d) };
}

export async function enviarResumenCierre(sb: SupabaseClient, c: CierreCaja): Promise<ResultadoResumen> {
  if (esCajaPos(c)) return { estado: "APAGADO" }; // el resumen automático es de eventos
  const cfg = await leerConfigResumen(sb);
  if (!cfg?.activo || !cfg.telefono) return { estado: "APAGADO" };
  const previo = await reservar(sb, c.id);
  if (previo) return previo;

  let texto = "", motivo = "";
  try {
    const r = await armar(sb, c);
    texto = r.texto;
    const envio = await enviarWhatsApp(sb, {
      telefono: cfg.telefono, texto, plantilla: { nombre: PLANTILLA_RESUMEN.nombre, idioma: PLANTILLA_RESUMEN.idioma, parametros: r.parametros },
      autor: "Asistente FYP", interno: true,
    });
    if (!envio.ok) motivo = motivoClaro(envio.motivo);
  } catch (e) {
    motivo = e instanceof Error ? e.message : String(e);
  }

  await sb.from("cierres_caja_avisos").update({ estado: motivo ? "FALLIDO" : "ENVIADO", motivo: motivo || null, actualizado_at: new Date().toISOString() }).eq("cierre_id", c.id);
  if (!motivo) return { estado: "ENVIADO" };
  // Que el resumen no se pierda: queda en la campana, que solo lee el ADMIN
  if (texto) {
    await sb.from("notificaciones_admin").insert({
      usuario_id: null, usuario_nombre: "Asistente FYP", usuario_rol: "SISTEMA", modulo: "Resumen de evento", accion: "AVISO",
      mensaje: "no pudo enviarte el resumen del evento por WhatsApp", detalle_cambios: texto.replace(/\*/g, "").slice(0, 1000),
    });
  }
  return { estado: "FALLIDO", motivo };
}
