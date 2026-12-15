import { NextResponse, type NextRequest } from "next/server";
import { supabaseAdmin, supabaseAdminConfigurado } from "@/lib/supabase/admin";
import { obtenerSesion } from "@/lib/supabase/sesion";
import { soloDigitos, telefonoWhatsApp } from "@/lib/kapso";
import { puede } from "@/lib/permisos";
import { generarPdfPedido, nombreArchivoPedido, numeroPedido, subtotalPedido, totalPedido, validarPedido, type Pedido } from "@/lib/resumenPedido";
import { validarComprobante } from "@/lib/pedidosClientes";

// Genera el resumen de pedido en PDF y lo envía por WhatsApp (Kapso) al cliente del chat.
// Con { vista: true } solo devuelve el PDF para revisarlo antes de enviarlo.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const json = (cuerpo: unknown, status = 200) => NextResponse.json(cuerpo, { status });

async function leerLogo(origen: string, ruta: string): Promise<Uint8Array | null> {
  try {
    const r = await fetch(`${origen}${ruta}`, { signal: AbortSignal.timeout(4000), cache: "force-cache" });
    return r.ok ? new Uint8Array(await r.arrayBuffer()) : null;
  } catch { return null; }
}

const hoyPeru = () => new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);

export async function POST(req: NextRequest) {
  const { user, perfil } = await obtenerSesion();
  if (!user) return json({ error: "Inicia sesión para continuar." }, 401);
  if (!perfil?.activo || !puede(perfil.rol, "chats", "crear")) {
    return json({ error: "Solo administradores y vendedores pueden enviar resúmenes de pedido." }, 403);
  }
  if (!supabaseAdminConfigurado()) return json({ error: "Falta SUPABASE_SERVICE_ROLE_KEY en Vercel." }, 500);

  const cuerpo = (await req.json().catch(() => ({}))) as { conversacion_id?: unknown; pedido?: unknown; vista?: unknown };
  const convId = typeof cuerpo.conversacion_id === "string" ? cuerpo.conversacion_id : "";
  if (!/^[0-9a-f-]{36}$/i.test(convId)) return json({ error: "Elige una conversación." }, 400);
  const v = validarPedido(cuerpo.pedido);
  if (!v.ok) return json({ error: v.error }, 400);
  const c = validarComprobante(cuerpo.pedido);
  if (!c.ok) return json({ error: c.error }, 400);

  const sb = supabaseAdmin();
  const { data: conv } = await sb.from("kapso_conversaciones").select("id,telefono,phone_number_id").eq("id", convId).maybeSingle();
  if (!conv) return json({ error: "Conversación no encontrada." }, 404);

  // Número único: si ya hay uno en el mismo minuto, se agrega -2, -3…
  const base0 = numeroPedido();
  const { data: usados } = await sb.from("pedidos_clientes").select("numero").like("numero", `${base0}%`);
  const ocupados = new Set((usados ?? []).map((x) => x.numero as string));
  let numero = base0;
  for (let k = 2; ocupados.has(numero); k++) numero = `${base0}-${k}`;

  const pedido: Pedido = {
    ...v.pedido, numero, fecha: hoyPeru(), telefono: soloDigitos(conv.telefono), atendidoPor: perfil.nombre_completo ?? null,
    documento: c.comprobante.documento, comprobante: c.comprobante.comprobante_tipo, razonSocial: c.comprobante.razon_social,
  };
  const origen = req.nextUrl.origin;
  const [fyp, marca] = await Promise.all([
    leerLogo(origen, "/assets/img/logo-fyp.png"), leerLogo(origen, "/assets/img/logo-popping-jacky.png"),
  ]);
  const pdf = await generarPdfPedido(pedido, { fyp, marca });
  const archivo = nombreArchivoPedido(pedido.numero);

  if (cuerpo.vista === true) {
    return new NextResponse(Buffer.from(pdf), {
      headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${archivo}"`, "Cache-Control": "no-store" },
    });
  }

  const apiKey = process.env.KAPSO_API_KEY;
  if (!apiKey) return json({ error: "Falta KAPSO_API_KEY en Vercel." }, 500);
  const phoneNumberId = conv.phone_number_id ?? process.env.KAPSO_PHONE_NUMBER_ID;
  if (!phoneNumberId) return json({ error: "Este chat no tiene número de WhatsApp Business asociado todavía." }, 400);
  const base = `${(process.env.KAPSO_API_URL || "https://api.kapso.ai").replace(/\/+$/, "")}/meta/whatsapp/v24.0/${encodeURIComponent(phoneNumberId)}`;
  const detalle = (x: unknown) => {
    const e = (x as { error?: { message?: string } | string })?.error;
    return typeof e === "string" ? e : e?.message;
  };

  // 1) Subir el PDF a WhatsApp (Kapso) para obtener el id del archivo.
  const form = new FormData();
  form.append("messaging_product", "whatsapp");
  form.append("file", new Blob([Buffer.from(pdf)], { type: "application/pdf" }), archivo);
  const subida = await fetch(`${base}/media`, { method: "POST", headers: { "X-API-Key": apiKey }, body: form });
  const rs = (await subida.json().catch(() => ({}))) as { id?: string };
  if (!subida.ok || !rs.id) {
    const d = detalle(rs);
    return json({ error: `Kapso no aceptó el PDF${d ? `: ${d}` : ""}.` }, 502);
  }

  // 2) Enviarlo como documento.
  const total = totalPedido(pedido).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const caption = `Resumen de tu pedido ${pedido.numero} · Total S/ ${total}. Guárdalo para tu control. ¡Gracias por comprar en FYP Store!`;
  const envio = await fetch(`${base}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-API-Key": apiKey },
    body: JSON.stringify({
      messaging_product: "whatsapp", recipient_type: "individual", to: telefonoWhatsApp(conv.telefono),
      type: "document", document: { id: rs.id, filename: archivo, caption },
    }),
  });
  const re = (await envio.json().catch(() => ({}))) as { messages?: { id?: string }[] };
  if (!envio.ok) {
    const d = detalle(re);
    return json({ error: `Kapso rechazó el envío${d ? `: ${d}` : ""}. Si pasaron más de 24 h desde el último mensaje del cliente, WhatsApp solo permite plantillas.` }, 502);
  }

  // Guardar el pedido para que el equipo actualice su estado y el asistente pueda consultarlo.
  const guardado = await sb.from("pedidos_clientes").insert({
    numero: pedido.numero, conversacion_id: conv.id, telefono: pedido.telefono, cliente: pedido.cliente,
    ...c.comprobante, items: pedido.items, subtotal: subtotalPedido(pedido), costo_envio: pedido.costoEnvio, total: totalPedido(pedido),
    entrega: pedido.entrega, destino: pedido.destino, codigo_seguimiento: pedido.codigoSeguimiento, clave_recojo: pedido.clave,
    medio_pago: pedido.medioPago, estado_pago: pedido.estadoPago === "Pagado" ? "Pagado" : "Pendiente",
    estado: pedido.codigoSeguimiento ? "ENVIADO" : "RECIBIDO", notas: pedido.notas, atendido_por: pedido.atendidoPor,
  });
  const avisoPedido = guardado.error ? ` El PDF se envió, pero el pedido no se guardó para seguimiento: ${guardado.error.message}` : "";

  const ahora = new Date().toISOString();
  const contenido = `📄 ${archivo}\n${caption}`;
  const { data: mensaje, error } = await sb.from("kapso_mensajes").insert({
    conversacion_id: conv.id, external_message_id: re.messages?.[0]?.id ?? null, direccion: "SALIENTE", origen: "ASESOR_ERP",
    contenido, enviado_por: perfil.nombre_completo, created_at: ahora,
  }).select("*").single();
  if (error) return json({ ok: true, numero: pedido.numero, aviso: `Enviado, pero no se pudo guardar en el chat: ${error.message}.${avisoPedido}` });
  await sb.from("kapso_conversaciones").update({ ultimo_mensaje: `📄 Resumen de pedido ${pedido.numero}`, ultimo_mensaje_at: ahora, no_leidos: 0 }).eq("id", conv.id);

  return json({ ok: true, numero: pedido.numero, mensaje, ...(avisoPedido ? { aviso: avisoPedido.trim() } : {}) });
}
