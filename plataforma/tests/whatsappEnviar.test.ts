import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import type { SupabaseClient } from "@supabase/supabase-js";
import { enviarWhatsApp, limpiarParametro } from "../lib/whatsapp/enviar.ts";

const fetchReal = globalThis.fetch;
let pedidos: { url: string; cuerpo: Record<string, any> }[] = [];
let guardados: { tabla: string; fila: Record<string, any> }[] = [];
let respuesta: () => Response;

/** Supabase de mentira: responde cada tabla y anota lo que se guarda */
function base({ conv = true, entrante = false } = {}) {
  const tabla = (nombre: string) => {
    const fila = nombre === "kapso_conversaciones" ? (conv ? { id: "c1", phone_number_id: "111" } : null) : null;
    const q: any = {
      maybeSingle: async () => ({ data: fila, error: null }),
      single: async () => ({ data: { id: "c1" }, error: null }),
      upsert: (f: Record<string, any>) => { guardados.push({ tabla: nombre, fila: f }); return q; },
      then: (ok: (v: unknown) => void) => ok({ data: entrante ? [{ id: "m1" }] : [], error: null }),
    };
    for (const k of ["select", "eq", "gte", "not", "order", "limit"]) q[k] = () => q;
    return q;
  };
  return { from: tabla } as unknown as SupabaseClient;
}
const plantilla = { nombre: "recordatorio_pago", idioma: "es", parametros: { cliente: "Bodega\nSol" } };

beforeEach(() => {
  pedidos = []; guardados = [];
  process.env.KAPSO_API_KEY = "clave"; delete process.env.KAPSO_PHONE_NUMBER_ID;
  respuesta = () => Response.json({ messages: [{ id: "wamid.1" }] });
  globalThis.fetch = (async (url: string, o: RequestInit) => { pedidos.push({ url, cuerpo: JSON.parse(String(o.body)) }); return respuesta(); }) as typeof fetch;
});
afterEach(() => { globalThis.fetch = fetchReal; });

test("con la ventana abierta envía texto y lo guarda en Chats", async () => {
  const r = await enviarWhatsApp(base({ entrante: true }), { telefono: "989 072 351", texto: "Hola", plantilla, autor: "Auto" });
  assert.deepEqual(r, { ok: true, via: "TEXTO", mensajeId: "wamid.1" });
  assert.match(pedidos[0].url, /\/111\/messages$/);
  assert.equal(pedidos[0].cuerpo.to, "51989072351");
  assert.equal(pedidos[0].cuerpo.text.body, "Hola");
  assert.equal(guardados.find((g) => g.tabla === "kapso_mensajes")?.fila.enviado_por, "Auto");
});

test("con la ventana cerrada envía la plantilla con parámetros limpios", async () => {
  const r = await enviarWhatsApp(base(), { telefono: "989072351", texto: "Hola", plantilla, autor: "Auto" });
  assert.equal(r.ok && r.via, "PLANTILLA");
  assert.deepEqual(pedidos[0].cuerpo.template, { name: "recordatorio_pago", language: { code: "es" },
    components: [{ type: "body", parameters: [{ type: "text", parameter_name: "cliente", text: "Bodega Sol" }] }] });
  assert.equal(limpiarParametro("  "), "-");
});

test("solo texto con la ventana cerrada no llama a Kapso", async () => {
  const r = await enviarWhatsApp(base(), { telefono: "989072351", texto: "Hola", autor: "Auto" });
  assert.equal(!r.ok && r.codigo, "SIN_VENTANA");
  assert.equal(pedidos.length, 0);
});

test("interno no guarda nada en Chats", async () => {
  const r = await enviarWhatsApp(base(), { telefono: "989072351", plantilla, autor: "Auto", interno: true });
  assert.equal(r.ok, true);
  assert.equal(guardados.length, 0);
});

test("devuelve el motivo del fallo sin lanzar", async () => {
  respuesta = () => Response.json({ error: { message: "Template not found" } }, { status: 400 });
  const r = await enviarWhatsApp(base(), { telefono: "989072351", plantilla, autor: "Auto" });
  assert.deepEqual(r, { ok: false, codigo: "RECHAZADO", motivo: "Template not found" });
  respuesta = () => { throw new Error("corte"); };
  assert.equal((await enviarWhatsApp(base(), { telefono: "989072351", plantilla, autor: "Auto" }) as any).codigo, "RED");
  assert.equal((await enviarWhatsApp(base(), { telefono: "12", plantilla, autor: "Auto" }) as any).codigo, "TELEFONO");
  assert.equal((await enviarWhatsApp(base({ conv: false }), { telefono: "989072351", plantilla, autor: "Auto" }) as any).codigo, "CONFIG");
});

test("una plantilla sin variables va sin components y se guarda con su texto", async () => {
  const r = await enviarWhatsApp(base(), { telefono: "989072351", plantilla: { nombre: "retomar", idioma: "es", parametros: {} }, contenido: "¿Sigues ahí?", autor: "Ana" });
  assert.equal(r.ok && r.via, "PLANTILLA");
  assert.deepEqual(pedidos[0].cuerpo.template, { name: "retomar", language: { code: "es" } });
  assert.equal(guardados.find((g) => g.tabla === "kapso_mensajes")?.fila.contenido, "¿Sigues ahí?");
});
