"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowLeft, ExternalLink, FileText, Package, MessageCircle, Search, Send, ShoppingCart, Sparkles, Store, UserPlus } from "lucide-react";
import { pedirIA, useIAEstado } from "@/lib/ia/cliente";
import { Boton, Campo, Cargando, Modal, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { usePermissions } from "@/components/admin/Permisos";
import { sb } from "@/lib/consultas";
import { RUBROS } from "@/lib/tipos";
import { ultimos9 } from "@/lib/kapso";
import { ModalResumenPdf } from "@/components/admin/ResumenPedidoPdf";
import { ModalPedidosChat } from "@/components/admin/PedidosChat";
import { RetomarChat } from "@/components/admin/RetomarChat";
import { ventanaAbierta, yaRetomado } from "@/lib/retomarChat";

type Conversacion = {
  id: string; telefono: string; nombre_contacto: string | null; crm_cliente_id: string | null;
  ultimo_mensaje: string | null; ultimo_mensaje_at: string | null; no_leidos: number;
  crm_clientes: { id: string; nombre_negocio: string; estado: string; distrito: string | null } | null;
};
type Mensaje = {
  id: string; conversacion_id: string; direccion: "ENTRANTE" | "SALIENTE"; origen: "CLIENTE" | "BOT_KAPSO" | "ASESOR_ERP";
  contenido: string | null; enviado_por: string | null; created_at: string;
};

const COLUMNAS_CONV = "id,telefono,nombre_contacto,crm_cliente_id,ultimo_mensaje,ultimo_mensaje_at,no_leidos,crm_clientes(id,nombre_negocio,estado,distrito)";
const URL_KAPSO = "https://app.kapso.ai";

const RESPUESTAS_RAPIDAS = [
  { txt: "Saludo", msg: "¡Hola! 👋 Gracias por escribir a FYP CORP, distribuidora autorizada de POPPING JACKY en Junín. ¿En qué te ayudamos?" },
  { txt: "Precios", msg: "Nuestros precios de POPPING JACKY:\n• 1 lata (240 ml): S/ 8.00\n• 1 caja x 24 latas: S/ 144.00 (S/ 6.00 c/u)\n• Pack Distribuidor 4 cajas (96 latas): S/ 480.00 (S/ 5.00 c/u)" },
  { txt: "Sabores", msg: "Tenemos 4 sabores con perlas explosivas: Lychee, Durazno, Mango y Fresa Pitahaya 🧋 ¿Cuál te gustaría probar?" },
  { txt: "Envíos", msg: "En El Tambo y Huancayo hacemos delivery el mismo día o dentro de las 24 h hábiles tras confirmar el pago. A todo el Perú enviamos por agencia (Shalom o Marvisur)." },
  { txt: "Pago", msg: "Puedes pagar con Yape, Plin, transferencia o contra entrega (solo entregas locales). Un asesor te confirma los datos de pago al cerrar tu pedido." },
  { txt: "Tiendas", msg: "¿Tienes un negocio? Te dejamos una muestra para degustar y te explicamos cómo ganar desde S/ 2.00 por lata revendiendo POPPING JACKY. ¿Cómo se llama tu negocio y en qué distrito está?" },
  { txt: "Gracias", msg: "¡Gracias por tu compra! 🙌 Cualquier consulta, aquí estamos. Síguenos en TikTok e Instagram como @fypstorepe." },
];

function hora(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const hoy = new Date().toDateString() === d.toDateString();
  return d.toLocaleString("es-PE", hoy ? { hour: "2-digit", minute: "2-digit" } : { day: "2-digit", month: "short" });
}
/** Agrega un mensaje o reemplaza el que ya estaba (el aviso en vivo puede llegar antes que la respuesta). */
const conMensaje = (xs: Mensaje[], m: Mensaje) => (xs.some((x) => x.id === m.id) ? xs.map((x) => (x.id === m.id ? m : x)) : [...xs, m]);
const nombreDe = (c: Conversacion) => c.crm_clientes?.nombre_negocio ?? c.nombre_contacto ?? `+${c.telefono}`;

// Cada uso del contador abre su propio canal: si dos componentes pedían "kapso_badge" a la vez
// (menú lateral + Mi día del VENDEDOR), Supabase devolvía el canal ya suscrito y .on() lanzaba
// un error que tumbaba toda la página ("This page couldn't load").
let canalesBadge = 0;

/** Total de mensajes no leídos (para el badge del menú), en vivo. */
export function useChatsNoLeidos(activo: boolean) {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    if (!activo) return;
    const cargar = async () => {
      const { data } = await sb().from("kapso_conversaciones").select("no_leidos").gt("no_leidos", 0);
      setTotal((data ?? []).reduce((a, c) => a + (c.no_leidos ?? 0), 0));
    };
    cargar();
    const canal = sb().channel(`kapso_badge_${++canalesBadge}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "kapso_conversaciones" }, cargar)
      .subscribe();
    return () => { sb().removeChannel(canal); };
  }, [activo]);
  return total;
}

export function ChatsWhatsApp() {
  const avisar = useAvisos();
  const { can, rol } = usePermissions();
  const [convs, setConvs] = useState<Conversacion[] | null>(null);
  const [selId, setSelId] = useState<string | null>(null);
  const iaEstado = useIAEstado();
  const [sugiriendo, setSugiriendo] = useState(false);
  async function sugerirRespuesta() {
    if (!selId) return;
    setSugiriendo(true);
    try {
      const r = await pedirIA({ tarea: "responder_chat", conversacion_id: selId });
      setTexto(r.texto);
    } catch (e) {
      avisar("error", (e as Error).message);
    } finally {
      setSugiriendo(false);
    }
  }
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [cargadoDe, setCargadoDe] = useState<string | null>(null); // chat al que pertenecen los mensajes en pantalla
  const cargandoMsgs = cargadoDe !== selId;
  const [texto, setTexto] = useState("");
  const [ahora, setAhora] = useState(() => Date.now());
  const [rechazado, setRechazado] = useState<string | null>(null); // chat que WhatsApp rechazó por la ventana de 24 h
  const [enviando, setEnviando] = useState(false);
  const [busca, setBusca] = useState("");
  const [modalCrm, setModalCrm] = useState(false);
  const [modalPdf, setModalPdf] = useState(false);
  const [modalPedidos, setModalPedidos] = useState(false);
  const fondo = useRef<HTMLDivElement>(null);
  const selRef = useRef<string | null>(null);
  selRef.current = selId;

  const cargarConvs = useCallback(async () => {
    const { data, error } = await sb().from("kapso_conversaciones").select(COLUMNAS_CONV)
      .order("ultimo_mensaje_at", { ascending: false, nullsFirst: false }).limit(300);
    if (error) { avisar("error", mensajeError(error)); setConvs([]); return; }
    setConvs(data as unknown as Conversacion[]);
  }, [avisar]);

  const marcarLeido = useCallback(async (id: string) => {
    await sb().from("kapso_conversaciones").update({ no_leidos: 0 }).eq("id", id).gt("no_leidos", 0);
  }, []);

  useEffect(() => {
    cargarConvs();
    const canal = sb().channel("kapso_bandeja")
      .on("postgres_changes", { event: "*", schema: "public", table: "kapso_conversaciones" }, () => cargarConvs())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "kapso_mensajes" }, (p) => {
        const m = p.new as Mensaje;
        if (m.conversacion_id !== selRef.current) return;
        setMensajes((xs) => (xs.some((x) => x.id === m.id) ? xs : [...xs, m]));
        if (m.direccion === "ENTRANTE") { setAhora(Date.now()); setRechazado(null); }
        if (m.direccion === "ENTRANTE" && document.visibilityState === "visible") marcarLeido(m.conversacion_id);
      })
      .subscribe();
    return () => { sb().removeChannel(canal); };
  }, [cargarConvs, marcarLeido]);

  useEffect(() => {
    if (!selId) return;
    let vigente = true;
    setCargadoDe(null);
    setAhora(Date.now());
    sb().from("kapso_mensajes").select("id,conversacion_id,direccion,origen,contenido,enviado_por,created_at")
      .eq("conversacion_id", selId).order("created_at", { ascending: false }).limit(500) // los 500 más recientes
      .then(({ data }) => { if (vigente) { setMensajes(((data ?? []) as Mensaje[]).reverse()); setCargadoDe(selId); } });
    marcarLeido(selId);
    return () => { vigente = false; };
  }, [selId, marcarLeido]);

  // La ventana de 24 h puede cerrarse con el chat abierto
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => { fondo.current?.scrollIntoView({ block: "end" }); }, [mensajes]);

  const lista = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return (convs ?? []).filter((c) => !q || `${nombreDe(c)} ${c.telefono} ${c.nombre_contacto ?? ""}`.toLowerCase().includes(q));
  }, [convs, busca]);
  const sel = convs?.find((c) => c.id === selId) ?? null;
  const cerrada = !cargandoMsgs && (rechazado === selId || !ventanaAbierta(mensajes, ahora));

  async function enviar(e?: React.FormEvent) {
    e?.preventDefault();
    if (!sel || !texto.trim() || enviando) return;
    setEnviando(true);
    const r = await fetch("/api/kapso/reply", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversacion_id: sel.id, texto }),
    });
    const res = (await r.json().catch(() => ({}))) as { error?: string; ventanaCerrada?: boolean; mensaje?: Mensaje };
    setEnviando(false);
    if (res.ventanaCerrada) setRechazado(sel.id);
    if (!r.ok) return avisar("error", res.error ?? "No se pudo enviar el mensaje.");
    setTexto("");
    if (res.mensaje) setMensajes((xs) => conMensaje(xs, res.mensaje!));
  }

  if (!convs) return <Cargando />;

  return (
    <div className="flex h-[calc(100dvh-21rem)] min-h-[22rem] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:h-[calc(100dvh-15.5rem)] lg:min-h-[28rem]">
      {/* Columna 1: conversaciones */}
      <aside className={clsx("w-full flex-col border-r border-slate-200 md:flex md:w-80 md:shrink-0", sel ? "hidden" : "flex")}>
        <div className="border-b border-slate-100 p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="campo !pl-9" placeholder="Buscar nombre o número" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
        </div>
        <ul className="flex-1 divide-y divide-slate-100 overflow-y-auto">
          {lista.length === 0 && (
            <li className="p-4"><Vacio>{convs.length ? "Sin resultados." : "Aún no llegan mensajes. Cuando un cliente escriba al WhatsApp aparecerá aquí."}</Vacio></li>
          )}
          {lista.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => setSelId(c.id)}
                className={clsx("flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-slate-50", c.id === selId && "bg-sky-50")}>
                <span className={clsx("flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white", c.crm_clientes ? "bg-rose-500" : "bg-emerald-500")}>
                  {c.crm_clientes ? <Store className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className={clsx("flex-1 truncate text-sm", c.no_leidos ? "font-bold" : "font-semibold")}>{nombreDe(c)}</span>
                    <span className="shrink-0 text-[11px] text-slate-400">{hora(c.ultimo_mensaje_at)}</span>
                  </span>
                  <span className="mt-0.5 flex items-center gap-2">
                    <span className="flex-1 truncate text-xs text-slate-500">{c.ultimo_mensaje ?? "—"}</span>
                    {c.no_leidos > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[11px] font-bold text-white">{c.no_leidos}</span>}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Columna 2: chat */}
      <section className={clsx("min-w-0 flex-1 flex-col", sel ? "flex" : "hidden md:flex")}>
        {!sel ? (
          <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-slate-500">Elige una conversación para ver los mensajes.</div>
        ) : (
          <>
            <header className="border-b border-slate-100 px-3 py-2.5 md:px-4">
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setSelId(null)} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 md:hidden" aria-label="Volver a la lista">
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{nombreDe(sel)}</p>
                  <p className="truncate text-xs text-slate-500">
                    +{sel.telefono}
                    {sel.crm_clientes
                      ? <span className="ml-2 rounded-full bg-rose-100 px-2 py-0.5 font-semibold text-rose-800">Tienda CRM · {sel.crm_clientes.estado}</span>
                      : <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">No está en CRM</span>}
                  </p>
                </div>
              </div>
              <div className="mt-2 flex gap-2 overflow-x-auto pb-0.5">
                {!sel.crm_clientes && can("crm", "crear") && (
                  <Boton variante="secundario" className="shrink-0 !px-3 !py-1.5 !text-xs" onClick={() => setModalCrm(true)}>
                    <UserPlus className="h-3.5 w-3.5" /> Guardar como tienda
                  </Boton>
                )}
                {can("ventas", "crear") && (
                  <Link href={`/admin/ventas?cliente=${encodeURIComponent(sel.crm_clientes?.nombre_negocio ?? sel.nombre_contacto ?? "")}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                    <ShoppingCart className="h-3.5 w-3.5" /> Registrar Venta
                  </Link>
                )}
                {can("chats", "crear") && (
                  <Boton variante="secundario" className="shrink-0 !px-3 !py-1.5 !text-xs" onClick={() => setModalPdf(true)}>
                    <FileText className="h-3.5 w-3.5" /> Resumen PDF
                  </Boton>
                )}
                <Boton variante="secundario" className="shrink-0 !px-3 !py-1.5 !text-xs" onClick={() => setModalPedidos(true)}>
                  <Package className="h-3.5 w-3.5" /> Pedidos
                </Boton>
                <a href={URL_KAPSO} target="_blank" rel="noopener"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                  <ExternalLink className="h-3.5 w-3.5" /> Abrir en Kapso
                </a>
              </div>
            </header>

            <div className="flex-1 space-y-2 overflow-y-auto bg-[#efeae2] px-3 py-4 md:px-6">
              {cargandoMsgs ? <Cargando /> : mensajes.map((m) => (
                <div key={m.id} className={clsx("flex", m.direccion === "SALIENTE" ? "justify-end" : "justify-start")}>
                  <div className={clsx("max-w-[85%] rounded-xl px-3 py-2 text-sm shadow-sm md:max-w-[70%]", m.direccion === "SALIENTE" ? (m.origen === "BOT_KAPSO" ? "bg-sky-100" : "bg-[#d9fdd3]") : "bg-white")}>
                    <p className="whitespace-pre-wrap break-words">{m.contenido}</p>
                    <p className="mt-1 text-right text-[10px] text-slate-500">
                      {m.origen === "BOT_KAPSO" ? "Bot Kapso · " : m.origen === "ASESOR_ERP" && m.enviado_por ? `${m.enviado_por} · ` : ""}{hora(m.created_at)}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={fondo} />
            </div>

            {can("chats", "crear") && cerrada && (
              <RetomarChat<Mensaje> key={sel.id} conversacionId={sel.id} esAdmin={rol === "ADMIN"} enviado={yaRetomado(mensajes, ahora)}
                onEnviado={(m) => { setAhora(Date.now()); if (m) setMensajes((xs) => conMensaje(xs, m)); }} />
            )}
            {can("chats", "crear") && !cerrada && <form onSubmit={enviar} className="border-t border-slate-100 p-2 md:p-3">
              <div className="mb-2 flex gap-1.5 overflow-x-auto pb-0.5">
                {iaEstado?.configurada && (
                  <button type="button" onClick={sugerirRespuesta} disabled={sugiriendo} title="La IA lee el chat y propone una respuesta (la revisas antes de enviar)"
                    className="borde-ia flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold disabled:opacity-60">
                    <Sparkles className={clsx("h-3.5 w-3.5 text-amber-500", sugiriendo && "animate-spin")} /><span className="texto-ia">{sugiriendo ? "Pensando…" : "Sugerir con IA"}</span>
                  </button>
                )}
                {RESPUESTAS_RAPIDAS.map((r) => (
                  <button key={r.txt} type="button" onClick={() => setTexto(r.msg)}
                    className="shrink-0 rounded-full border border-slate-200 bg-niebla px-3 py-1 text-xs font-semibold text-slate-600 hover:border-marino hover:text-marino">
                    {r.txt}
                  </button>
                ))}
              </div>
              <div className="flex items-end gap-2">
                <textarea className="campo max-h-40 min-h-[2.75rem] flex-1 resize-none" rows={2} placeholder="Escribe una respuesta…" value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && window.matchMedia("(min-width: 768px)").matches) { e.preventDefault(); enviar(); } }} />
                <Boton type="submit" cargando={enviando} disabled={!texto.trim()} aria-label="Enviar" className="!px-3">
                  <Send className="h-4 w-4" />
                </Boton>
              </div>
            </form>}
          </>
        )}
      </section>

      {sel && (
        <ModalResumenPdf abierto={modalPdf} conversacionId={sel.id} cliente={sel.crm_clientes?.nombre_negocio ?? sel.nombre_contacto ?? ""}
          destino={sel.crm_clientes?.distrito ?? null} onCerrar={() => setModalPdf(false)}
          onEnviado={(m) => { if (m) setMensajes((xs) => (xs.some((x) => x.id === m.id) ? xs : [...xs, m])); }} />
      )}
      {sel && (
        <ModalPedidosChat abierto={modalPedidos} conversacionId={sel.id} puedeEditar={can("chats", "crear")} onCerrar={() => setModalPedidos(false)} />
      )}
      {sel && <ModalGuardarCrm abierto={modalCrm} conv={sel} onCerrar={() => setModalCrm(false)} onGuardado={cargarConvs} />}
    </div>
  );
}

function ModalGuardarCrm({ abierto, conv, onCerrar, onGuardado }: {
  abierto: boolean; conv: Conversacion; onCerrar: () => void; onGuardado: () => void;
}) {
  const avisar = useAvisos();
  const [f, setF] = useState({ nombre_negocio: "", contacto_nombre: "", rubro: "Cafetería", distrito: "El Tambo" });
  const [guardando, setGuardando] = useState(false);
  useEffect(() => {
    if (abierto) setF({ nombre_negocio: conv.nombre_contacto ?? "", contacto_nombre: conv.nombre_contacto ?? "", rubro: "Cafetería", distrito: "El Tambo" });
  }, [abierto, conv]);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (!f.nombre_negocio.trim()) return avisar("error", "Escribe el nombre del negocio.");
    setGuardando(true);
    const ins = await sb().from("crm_clientes").insert({
      nombre_negocio: f.nombre_negocio.trim(), contacto_nombre: f.contacto_nombre.trim() || null, rubro: f.rubro,
      distrito: f.distrito.trim() || null, whatsapp: ultimos9(conv.telefono) || conv.telefono, estado: "Prospecto",
      notas: "Agregado desde Chats WhatsApp",
    }).select("id").single();
    if (ins.error) { setGuardando(false); return avisar("error", mensajeError(ins.error)); }
    const up = await sb().from("kapso_conversaciones").update({ crm_cliente_id: ins.data.id }).eq("id", conv.id);
    setGuardando(false);
    if (up.error) return avisar("error", mensajeError(up.error));
    avisar("ok", "Tienda guardada en el CRM");
    onCerrar();
    onGuardado();
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo="Guardar como tienda" ancho="max-w-md">
      <form onSubmit={guardar} className="space-y-3">
        <Campo etiqueta="Nombre del negocio"><input className="campo" value={f.nombre_negocio} onChange={(e) => setF({ ...f, nombre_negocio: e.target.value })} required /></Campo>
        <Campo etiqueta="Contacto"><input className="campo" value={f.contacto_nombre} onChange={(e) => setF({ ...f, contacto_nombre: e.target.value })} /></Campo>
        <div className="grid grid-cols-2 gap-3">
          <Campo etiqueta="Rubro">
            <select className="campo" value={f.rubro} onChange={(e) => setF({ ...f, rubro: e.target.value })}>{RUBROS.map((r) => <option key={r}>{r}</option>)}</select>
          </Campo>
          <Campo etiqueta="Distrito"><input className="campo" value={f.distrito} onChange={(e) => setF({ ...f, distrito: e.target.value })} /></Campo>
        </div>
        <p className="text-xs text-slate-500">WhatsApp: +{conv.telefono} · Estado inicial: Prospecto</p>
        <div className="flex justify-end gap-2 pt-2">
          <Boton type="button" variante="secundario" onClick={onCerrar}>Cancelar</Boton>
          <Boton type="submit" cargando={guardando}>Guardar</Boton>
        </div>
      </form>
    </Modal>
  );
}
