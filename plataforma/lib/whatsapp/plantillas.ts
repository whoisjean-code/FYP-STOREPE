// Plantillas de WhatsApp en Meta, a través de Kapso. SOLO en el servidor.
import type { SupabaseClient } from "@supabase/supabase-js";
import { llamarKapso, numeroEmisor } from "./enviar.ts";

export type DefinicionPlantilla = {
  nombre: string; idioma: string; categoria: "UTILITY" | "MARKETING";
  cuerpo: string;                       // con {{parametro}}
  ejemplos: Record<string, string>;     // Meta exige un ejemplo de cada parámetro
};
export type EstadoPlantilla =
  | { estado: "APPROVED" | "PENDING" | "REJECTED" | "SIN_CREAR" | (string & {}); categoria: string | null }
  | { estado: "ERROR"; categoria: null; motivo: string };

/** Cuenta de WhatsApp Business dueña del número que envía. */
async function cuentaWhatsApp(sb: SupabaseClient): Promise<{ id: string } | { motivo: string }> {
  if (!process.env.KAPSO_API_KEY) return { motivo: "Falta KAPSO_API_KEY en Vercel" };
  const numero = await numeroEmisor(sb);
  if (!numero) return { motivo: "No hay un número de WhatsApp Business conectado" };
  const r = await llamarKapso<{ data?: { phone_number_id?: string; business_account_id?: string | null }[] }>(
    `/platform/v1/whatsapp/phone_numbers?phone_number_id=${encodeURIComponent(numero)}`);
  if (!r.ok) return { motivo: r.motivo };
  const id = r.datos.data?.find((n) => n.phone_number_id === numero)?.business_account_id;
  return id ? { id } : { motivo: "Kapso no devolvió la cuenta de WhatsApp Business" };
}

export async function estadoPlantilla(sb: SupabaseClient, d: DefinicionPlantilla): Promise<EstadoPlantilla> {
  const cuenta = await cuentaWhatsApp(sb);
  if ("motivo" in cuenta) return { estado: "ERROR", categoria: null, motivo: cuenta.motivo };
  const r = await llamarKapso<{ data?: { name: string; language: string; status: string; category: string }[] }>(
    `/meta/whatsapp/v24.0/${encodeURIComponent(cuenta.id)}/message_templates?name=${encodeURIComponent(d.nombre)}&limit=100`);
  if (!r.ok) return { estado: "ERROR", categoria: null, motivo: r.motivo };
  // El filtro de Meta por nombre también trae los que solo lo contienen
  const t = r.datos.data?.find((x) => x.name === d.nombre && x.language === d.idioma);
  return t ? { estado: t.status, categoria: t.category } : { estado: "SIN_CREAR", categoria: null };
}

/** Manda la plantilla a revisión de Meta. No envía mensajes. */
export async function crearPlantilla(sb: SupabaseClient, d: DefinicionPlantilla): Promise<{ ok: true; estado: string } | { ok: false; motivo: string }> {
  const cuenta = await cuentaWhatsApp(sb);
  if ("motivo" in cuenta) return { ok: false, motivo: cuenta.motivo };
  const r = await llamarKapso<{ status?: string }>(`/meta/whatsapp/v24.0/${encodeURIComponent(cuenta.id)}/message_templates`, {
    name: d.nombre, language: d.idioma, category: d.categoria, parameter_format: "NAMED",
    components: [{
      type: "BODY", text: d.cuerpo,
      // Sin variables no se manda "example"
      ...(Object.keys(d.ejemplos).length ? { example: { body_text_named_params: Object.entries(d.ejemplos).map(([param_name, example]) => ({ param_name, example })) } } : {}),
    }],
  });
  return r.ok ? { ok: true, estado: r.datos.status ?? "PENDING" } : { ok: false, motivo: r.motivo };
}
