import { NextResponse, type NextRequest } from "next/server";
import { obtenerSesion } from "@/lib/supabase/sesion";
import { puede, NOMBRES_ROL } from "@/lib/permisos";
import { ErrorIA, generarTexto, iaConfigurada, proveedoresActivos, type MensajeIA } from "@/lib/ia/proveedores";
import { esTipoRedaccion, limpiarTexto, recortarHistorial, sistemaAnalisis, sistemaAsistente, sistemaRedactor, sistemaRespuestaChat, TIPOS_REDACCION } from "@/lib/ia/prompts";
import { leerTematica, pedidoTematica } from "@/lib/tematica";
import { contextoNegocio } from "@/lib/ia/contexto";
import { demasiadosIntentos, limitador, REGLAS } from "@/lib/seguridad/limite";

// IA del panel (Gemini / Groq gratis). Solo usuarios del panel con sesión.
//   GET                                         → { configurada, proveedores }
//   POST { tarea: "asistente", mensajes }       → chat con los datos del negocio (según el rol)
//   POST { tarea: "redactar", tipo, pedido }    → textos para la web, TikTok o WhatsApp
//   POST { tarea: "responder_chat", conversacion_id } → borrador de respuesta de WhatsApp
//   POST { tarea: "tematica", tematica, opciones } → colores, decorado y textos de la ruleta para un evento
//   POST { tarea: "analisis" }                  → resumen del negocio con acciones (ADMIN)
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });
const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function GET() {
  const { user, perfil } = await obtenerSesion();
  if (!user || !perfil?.activo) return json({ error: "Inicia sesión para continuar." }, 401);
  return json({ configurada: iaConfigurada(), proveedores: proveedoresActivos().map((p) => p.nombre) });
}

export async function POST(req: NextRequest) {
  const { sb, user, perfil } = await obtenerSesion();
  if (!user || !perfil?.activo) return json({ error: "Inicia sesión para continuar." }, 401);

  const limite = limitador.intentar(`ia:${user.id}`, REGLAS.ia);
  if (!limite.permitido) return demasiadosIntentos(limite, "Muchas consultas seguidas a la IA. Espera un minuto.");

  const cuerpo = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const rol = perfil.rol;

  try {
    switch (cuerpo.tarea) {
      case "asistente": {
        const lista = Array.isArray(cuerpo.mensajes) ? cuerpo.mensajes : [];
        const mensajes = recortarHistorial(
          lista
            .filter((m): m is { role: string; content: string } => !!m && typeof (m as { content?: unknown }).content === "string")
            .map((m) => ({ role: m.role === "assistant" ? "assistant" as const : "user" as const, content: m.content })),
        );
        if (!mensajes.length || mensajes[mensajes.length - 1].role !== "user") return json({ error: "Escribe tu pregunta." }, 400);
        const { texto: ctx } = await contextoNegocio(sb, rol);
        const r = await generarTexto([{ role: "system", content: sistemaAsistente(NOMBRES_ROL[rol], ctx) }, ...mensajes], { temperatura: 0.4 });
        return json({ texto: limpiarTexto(r.texto), proveedor: r.proveedor });
      }

      case "redactar": {
        if (!esTipoRedaccion(cuerpo.tipo)) return json({ error: "Tipo de texto no válido." }, 400);
        const pedido = texto(cuerpo.pedido, 1500);
        if (!pedido) return json({ error: "Cuenta qué quieres que escriba." }, 400);
        const extra = texto(cuerpo.contexto, 1500);
        const mensajes: MensajeIA[] = [
          { role: "system", content: sistemaRedactor(cuerpo.tipo) },
          { role: "user", content: extra ? `${pedido}\n\nDatos para usar:\n${extra}` : pedido },
        ];
        const r = await generarTexto(mensajes, { temperatura: 0.85, maxTokens: 400 });
        const t = TIPOS_REDACCION[cuerpo.tipo];
        return json({ texto: limpiarTexto(r.texto, { web: t.web, whatsapp: cuerpo.tipo === "whatsapp" }), proveedor: r.proveedor });
      }

      case "responder_chat": {
        if (!puede(rol, "chats", "crear")) return json({ error: "Tu rol no responde chats." }, 403);
        const id = texto(cuerpo.conversacion_id, 40);
        if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Elige un chat." }, 400);
        const { data, error } = await sb.from("kapso_mensajes").select("direccion,contenido,created_at")
          .eq("conversacion_id", id).order("created_at", { ascending: false }).limit(16);
        if (error) return json({ error: "No se pudo leer el chat." }, 500);
        const historial = (data ?? []).reverse().filter((m) => m.contenido)
          .map((m) => ({ role: m.direccion === "ENTRANTE" ? "user" as const : "assistant" as const, content: String(m.contenido) }));
        if (!historial.length || historial[historial.length - 1].role !== "user") {
          return json({ error: "El último mensaje no es del cliente: no hay nada que responder." }, 400);
        }
        const r = await generarTexto([{ role: "system", content: sistemaRespuestaChat() }, ...recortarHistorial(historial, 16)], { temperatura: 0.6, maxTokens: 300 });
        return json({ texto: limpiarTexto(r.texto, { whatsapp: true }), proveedor: r.proveedor });
      }

      case "tematica": {
        if (!puede(rol, "eventos", "editar")) return json({ error: "Tu rol no personaliza la ruleta." }, 403);
        const tematica = texto(cuerpo.tematica, 120);
        if (!tematica) return json({ error: "Escribe la temática del evento." }, 400);
        const opciones = (Array.isArray(cuerpo.opciones) ? cuerpo.opciones : []).slice(0, 60).map((o) => texto(o, 40));
        const { sistema, usuario } = pedidoTematica(tematica, opciones);
        const r = await generarTexto([{ role: "system", content: sistema }, { role: "user", content: usuario }], { temperatura: 0.9, maxTokens: 4000, json: true });
        const lista = leerTematica(r.texto, tematica, opciones.length);
        return lista ? json({ tematica: lista, proveedor: r.proveedor }) : json({ error: "La IA respondió algo que no se pudo usar." }, 502);
      }

      case "analisis": {
        if (!puede(rol, "resumen", "costos")) return json({ error: "Solo el administrador ve el análisis del negocio." }, 403);
        const { texto: ctx, alertas } = await contextoNegocio(sb, rol);
        const r = await generarTexto([{ role: "system", content: sistemaAnalisis() }, { role: "user", content: ctx }], { temperatura: 0.3, maxTokens: 500 });
        return json({ texto: limpiarTexto(r.texto), proveedor: r.proveedor, alertas: alertas.length });
      }

      default:
        return json({ error: "Tarea no válida." }, 400);
    }
  } catch (e) {
    if (e instanceof ErrorIA) return json({ error: e.message }, e.status);
    console.error("[ia]", e);
    return json({ error: "La IA no pudo responder. Inténtalo otra vez." }, 500);
  }
}
