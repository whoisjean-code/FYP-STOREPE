"use client";
// Funciones del rol DISTRIBUIDOR (y su lado ADMIN): pedidos con estado, mensajes
// internos, documentos, material de venta y avisos. Tablas de la migración 10.
import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { Copy, Download, ExternalLink, FileText, Megaphone, Pencil, Plus, Send, Trash2, Upload, X } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Insignia, Interruptor, KPI, Modal, Tarjeta, Vacio, useAvisos, mensajeError } from "./ui";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, numero, soles } from "@/lib/formato";
import { ENTREGAS, MEDIOS_PAGO } from "@/lib/tipos";
import { borrarArchivos, subirArchivo } from "@/lib/storage";
import { generarPdfPedido, nombreArchivoPedido, type Pedido } from "@/lib/resumenPedido";

// ---------------------------------------------------------------------
// Tipos y utilidades
// ---------------------------------------------------------------------
export type EstadoPedido = "RECIBIDO" | "PREPARACION" | "ENVIADO" | "ENTREGADO" | "CANCELADO";
export type PedidoDist = {
  id: string; numero: number; usuario_id: string; crm_cliente_id: string | null; packs: number; cajas: number;
  precio_caja: number; total: number; comprobante_tipo: "BOLETA" | "FACTURA"; documento: string | null;
  razon_social: string | null; entrega: string | null; destino: string | null; notas: string | null;
  estado: EstadoPedido; agencia: string | null; codigo_seguimiento: string | null; costo_envio: number | null;
  comprobante_path: string | null; venta_id: string | null; created_at: string;
  perfiles_usuarios?: { nombre_completo: string; email: string } | null;
  crm_clientes?: { nombre_negocio: string } | null;
};
export type TiendaBasica = { id: string; nombre_negocio: string };
type Mensaje = { id: string; distribuidor_id: string; de_admin: boolean; texto: string; leido: boolean; created_at: string };
type Aviso = { id: string; titulo: string; texto: string | null; activo: boolean; created_at: string };
type Material = {
  id: string; titulo: string; tipo: "IMAGEN" | "VIDEO" | "PDF" | "OTRO"; url: string; path: string | null;
  texto_sugerido: string | null; orden: number; activo: boolean;
};

export const ESTADOS: Record<EstadoPedido, { txt: string; color: string }> = {
  RECIBIDO: { txt: "Recibido", color: "azul" },
  PREPARACION: { txt: "En preparación", color: "ambar" },
  ENVIADO: { txt: "Enviado", color: "morado" },
  ENTREGADO: { txt: "Entregado", color: "verde" },
  CANCELADO: { txt: "Cancelado", color: "gris" },
};
const PASOS: EstadoPedido[] = ["RECIBIDO", "PREPARACION", "ENVIADO", "ENTREGADO"];
const SELECT_PEDIDO = "*, perfiles_usuarios(nombre_completo,email), crm_clientes(nombre_negocio)";

const hora = (iso: string) => new Date(iso).toLocaleString("es-PE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

function descargar(bytes: Uint8Array, nombre: string) {
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url; a.download = nombre; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Descarga el resumen del pedido en PDF (mismo formato que el de WhatsApp). */
export function BotonResumenPdf({ p, cliente }: { p: PedidoDist; cliente: string }) {
  const avisar = useAvisos();
  const [ocupado, setOcupado] = useState(false);
  async function generar() {
    setOcupado(true);
    try {
      const pedido: Pedido = {
        numero: `D-${String(p.numero).padStart(5, "0")}`,
        fecha: p.created_at.slice(0, 10),
        cliente: p.razon_social || cliente,
        telefono: "",
        documento: p.documento,
        items: [{ descripcion: `Pack Distribuidor (${p.cajas} cajas de 24 latas)`, cantidad: p.cajas, precio: Number(p.precio_caja) }],
        entrega: p.agencia || p.entrega || "Por coordinar",
        destino: p.destino,
        costoEnvio: Number(p.costo_envio ?? 0),
        codigoSeguimiento: p.codigo_seguimiento,
        clave: null,
        medioPago: null,
        estadoPago: ESTADOS[p.estado].txt,
        notas: [p.comprobante_tipo === "FACTURA" ? "Comprobante: factura" : "Comprobante: boleta", p.notas].filter(Boolean).join(" · "),
        atendidoPor: null,
      };
      descargar(await generarPdfPedido(pedido), nombreArchivoPedido(pedido.numero));
    } catch (e) { avisar("error", mensajeError(e)); }
    finally { setOcupado(false); }
  }
  return <Boton variante="secundario" className="!px-2 !py-1 text-xs" onClick={generar} cargando={ocupado}><FileText className="h-3.5 w-3.5" /> Resumen PDF</Boton>;
}

async function abrirComprobante(path: string) {
  const { data, error } = await sb().storage.from("documentos").createSignedUrl(path, 120);
  if (error || !data) throw new Error(error?.message ?? "No se pudo abrir el comprobante");
  window.open(data.signedUrl, "_blank", "noopener");
}

function BotonComprobante({ path }: { path: string }) {
  const avisar = useAvisos();
  return (
    <Boton variante="secundario" className="!px-2 !py-1 text-xs" onClick={() => abrirComprobante(path).catch((e) => avisar("error", mensajeError(e)))}>
      <Download className="h-3.5 w-3.5" /> Comprobante
    </Boton>
  );
}

function Seguimiento({ estado }: { estado: EstadoPedido }) {
  if (estado === "CANCELADO") return <Insignia color="gris">Cancelado</Insignia>;
  const i = PASOS.indexOf(estado);
  return (
    <div className="flex items-center gap-1">
      {PASOS.map((s, k) => (
        <span key={s} title={ESTADOS[s].txt} className={clsx("h-1.5 w-6 rounded-full", k <= i ? "bg-emerald-500" : "bg-slate-200")} />
      ))}
      <span className="ml-1 text-xs font-semibold text-slate-700">{ESTADOS[estado].txt}</span>
    </div>
  );
}

/** Mensajes sin leer del otro lado (para el badge del menú). */
export function useMensajesDistNoLeidos(activo: boolean, esAdmin: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!activo) return;
    let vivo = true;
    const contar = async () => {
      const { count } = await sb().from("dist_mensajes").select("id", { count: "exact", head: true })
        .eq("leido", false).eq("de_admin", !esAdmin);
      if (vivo) setN(count ?? 0);
    };
    contar();
    const t = setInterval(contar, 30000);
    return () => { vivo = false; clearInterval(t); };
  }, [activo, esAdmin]);
  return n;
}

// ---------------------------------------------------------------------
// DISTRIBUIDOR
// ---------------------------------------------------------------------
export function AvisosDistribuidor() {
  const { datos } = useDatos(async () => {
    const r = await sb().from("dist_avisos").select("*").eq("activo", true).order("created_at", { ascending: false }).limit(5);
    return r.error ? [] : (r.data as Aviso[]);
  });
  if (!datos?.length) return null;
  return (
    <div className="mb-6 space-y-2">
      {datos.map((a) => (
        <div key={a.id} className="flex gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3">
          <Megaphone className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
          <div>
            <p className="text-sm font-bold text-indigo-900">{a.titulo}</p>
            {a.texto && <p className="whitespace-pre-line text-sm text-indigo-800">{a.texto}</p>}
            <p className="mt-1 text-[11px] text-indigo-500">{fecha(a.created_at.slice(0, 10))}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PedidosApp({ pedidos, tiendas, recargar }: { pedidos: PedidoDist[]; tiendas: TiendaBasica[]; recargar: () => void }) {
  const avisar = useAvisos();
  const [cancelar, setCancelar] = useState<PedidoDist | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const nombre = new Map(tiendas.map((t) => [t.id, t.nombre_negocio]));
  async function confirmarCancelar() {
    if (!cancelar) return;
    setOcupado(true);
    const { error } = await sb().rpc("dist_cancelar_pedido", { p_pedido: cancelar.id });
    setOcupado(false); setCancelar(null);
    if (error) return avisar("error", error.message);
    avisar("ok", "Pedido cancelado"); recargar();
  }
  return (
    <Tarjeta titulo="Pedidos enviados desde el sistema" sinPadding>
      {pedidos.length === 0 ? <div className="p-5"><Vacio>Aún no has enviado pedidos. Usa “Nuevo pedido”.</Vacio></div> : (
        <div className="overflow-x-auto">
          <table className="tabla">
            <thead><tr><th>N.º</th><th>Fecha</th><th>Tienda</th><th className="num">Cajas</th><th className="num">Total</th><th>Estado</th><th>Envío</th><th /></tr></thead>
            <tbody>{pedidos.map((p) => (
              <tr key={p.id}>
                <td className="font-mono text-xs">D-{String(p.numero).padStart(5, "0")}</td>
                <td>{fecha(p.created_at.slice(0, 10))}</td>
                <td>{(p.crm_cliente_id && nombre.get(p.crm_cliente_id)) || "—"}</td>
                <td className="num">{p.cajas}</td>
                <td className="num font-semibold">{soles(Number(p.total) + Number(p.costo_envio ?? 0))}</td>
                <td><Seguimiento estado={p.estado} /></td>
                <td className="text-xs">{p.agencia || p.entrega || "—"}{p.codigo_seguimiento && <div className="font-mono text-slate-500">{p.codigo_seguimiento}</div>}</td>
                <td className="whitespace-nowrap space-x-1">
                  <BotonResumenPdf p={p} cliente={(p.crm_cliente_id && nombre.get(p.crm_cliente_id)) || "Distribuidor"} />
                  {p.comprobante_path && <BotonComprobante path={p.comprobante_path} />}
                  {p.estado === "RECIBIDO" && <Boton variante="fantasma" className="!px-2 !py-1 text-xs" onClick={() => setCancelar(p)}><X className="h-3.5 w-3.5" /> Cancelar</Boton>}
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <Confirmar abierto={!!cancelar} titulo="Cancelar pedido" textoConfirmar="Cancelar pedido" cargando={ocupado}
        mensaje={`¿Cancelar el pedido D-${String(cancelar?.numero ?? 0).padStart(5, "0")}? Solo se puede mientras no esté en preparación.`}
        onCancelar={() => setCancelar(null)} onConfirmar={confirmarCancelar} />
    </Tarjeta>
  );
}

export function NuevoPedido({ tiendas, precioCaja, cajasPack, whatsapp, onCreado }: {
  tiendas: TiendaBasica[]; precioCaja: number; cajasPack: number; whatsapp: string; onCreado: () => void;
}) {
  const avisar = useAvisos();
  const [f, setF] = useState({
    packs: 1, tienda: "", comprobante: "BOLETA" as "BOLETA" | "FACTURA", documento: "", razon: "",
    entrega: ENTREGAS[0] as string, destino: "", notas: "",
  });
  const [enviando, setEnviando] = useState(false);
  const n = Math.max(1, Math.round(f.packs) || 1);
  const cajas = n * cajasPack;
  const total = cajas * precioCaja;
  const doc = f.documento.replace(/\D/g, "");
  const docOk = f.comprobante === "FACTURA" ? /^(10|20)\d{9}$/.test(doc) : doc === "" || /^\d{8}$/.test(doc);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!docOk) return avisar("error", f.comprobante === "FACTURA" ? "El RUC debe tener 11 dígitos y empezar con 10 o 20." : "El DNI debe tener 8 dígitos.");
    if (f.comprobante === "FACTURA" && !f.razon.trim()) return avisar("error", "Escribe la razón social para la factura.");
    setEnviando(true);
    const { error } = await sb().from("dist_pedidos").insert({
      packs: n, cajas, precio_caja: precioCaja, total, crm_cliente_id: f.tienda || null,
      comprobante_tipo: f.comprobante, documento: doc || null, razon_social: f.razon.trim() || null,
      entrega: f.entrega, destino: f.destino.trim() || null, notas: f.notas.trim() || null,
    });
    setEnviando(false);
    if (error) return avisar("error", error.message);
    avisar("ok", "Pedido enviado. Te avisaremos aquí cuando cambie de estado.");
    setF({ ...f, packs: 1, notas: "" });
    onCreado();
  }

  const texto = [
    "Hola FYP Store 👋, acabo de enviar un pedido de distribuidor desde el panel:",
    `• ${n} pack${n === 1 ? "" : "s"} (${cajas} cajas, ${numero(cajas * 24)} latas) · ${soles(total)}`,
  ].join("\n");

  return (
    <>
      <Encabezado titulo="Nuevo pedido" descripcion="Pide Packs Distribuidor de 4 cajas. El pedido llega al administrador y verás su estado en “Mis pedidos”." />
      <form onSubmit={enviar} className="grid gap-6 lg:grid-cols-2">
        <Tarjeta titulo="Pedido">
          <div className="space-y-4">
            <Campo etiqueta="Cantidad de packs" ayuda={`Cada pack = ${cajasPack} cajas de 24 latas · ${soles(precioCaja)} por caja`}>
              <input className="campo" type="number" min={1} step={1} value={f.packs} onChange={(e) => setF({ ...f, packs: Number(e.target.value) || 1 })} />
            </Campo>
            <Campo etiqueta="Tienda (opcional)">
              <select className="campo" value={f.tienda} onChange={(e) => setF({ ...f, tienda: e.target.value })}>
                <option value="">Para mí (sin tienda específica)</option>
                {tiendas.map((t) => <option key={t.id} value={t.id}>{t.nombre_negocio}</option>)}
              </select>
            </Campo>
            <div className="grid grid-cols-2 gap-4">
              <KPI etiqueta="Cajas / latas" valor={`${cajas} / ${numero(cajas * 24)}`} />
              <KPI etiqueta="Total productos" valor={soles(total)} tono="exito" />
            </div>
            <p className="text-xs text-slate-500">El Roll Screen va con el pack de 4 cajas y se presta, no se regala. El envío por Shalom o Marvisur se cotiza aparte según ciudad y agencia.</p>
          </div>
        </Tarjeta>
        <Tarjeta titulo="Comprobante y envío">
          <div className="space-y-4">
            <div>
              <span className="etiqueta">Comprobante</span>
              <div className="flex gap-2">
                {(["BOLETA", "FACTURA"] as const).map((c) => (
                  <button type="button" key={c} onClick={() => setF({ ...f, comprobante: c })}
                    className={clsx("flex-1 rounded-lg border px-3 py-2 text-sm font-semibold", f.comprobante === c ? "border-marino bg-marino text-white" : "border-slate-300 bg-white text-slate-600")}>
                    {c === "BOLETA" ? "Boleta" : "Factura"}
                  </button>
                ))}
              </div>
            </div>
            <Campo etiqueta={f.comprobante === "FACTURA" ? "RUC (10 o 20) *" : "DNI (opcional)"}>
              <input className="campo" inputMode="numeric" maxLength={11} value={f.documento} onChange={(e) => setF({ ...f, documento: e.target.value })} />
            </Campo>
            {f.comprobante === "FACTURA" && (
              <Campo etiqueta="Razón social *"><input className="campo" value={f.razon} onChange={(e) => setF({ ...f, razon: e.target.value })} /></Campo>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta="Entrega">
                <select className="campo" value={f.entrega} onChange={(e) => setF({ ...f, entrega: e.target.value })}>
                  {ENTREGAS.map((x) => <option key={x}>{x}</option>)}
                </select>
              </Campo>
              <Campo etiqueta="Ciudad / dirección"><input className="campo" value={f.destino} onChange={(e) => setF({ ...f, destino: e.target.value })} /></Campo>
            </div>
            <Campo etiqueta="Notas"><textarea className="campo" rows={2} value={f.notas} onChange={(e) => setF({ ...f, notas: e.target.value })} /></Campo>
            <div className="flex flex-wrap items-center gap-3">
              <Boton type="submit" cargando={enviando}><Send className="h-4 w-4" /> Enviar pedido</Boton>
              {whatsapp && <a className="text-sm font-semibold text-emerald-700 hover:underline" target="_blank" rel="noopener" href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`}>Avisar también por WhatsApp</a>}
            </div>
          </div>
        </Tarjeta>
      </form>
    </>
  );
}

/** Hilo de mensajes entre un distribuidor y el administrador. */
export function HiloMensajes({ distribuidorId, esAdmin, alta = "h-[60vh]" }: { distribuidorId: string; esAdmin: boolean; alta?: string }) {
  const avisar = useAvisos();
  const [mensajes, setMensajes] = useState<Mensaje[] | null>(null);
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const fin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let vivo = true;
    setMensajes(null);
    const cargar = async () => {
      const r = await sb().from("dist_mensajes").select("*").eq("distribuidor_id", distribuidorId).order("created_at").limit(500);
      if (!vivo) return;
      if (r.error) { setMensajes([]); return; }
      setMensajes(r.data as Mensaje[]);
      if ((r.data as Mensaje[]).some((m) => !m.leido && m.de_admin !== esAdmin)) {
        await sb().rpc("dist_marcar_leidos", { p_distribuidor: esAdmin ? distribuidorId : null });
      }
    };
    cargar();
    const t = setInterval(cargar, 8000);
    return () => { vivo = false; clearInterval(t); };
  }, [distribuidorId, esAdmin]);

  useEffect(() => { fin.current?.scrollIntoView({ block: "end" }); }, [mensajes?.length]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    setEnviando(true);
    const { data, error } = await sb().from("dist_mensajes").insert({ distribuidor_id: distribuidorId, texto: t }).select().single();
    setEnviando(false);
    if (error) return avisar("error", error.message);
    setTexto("");
    setMensajes((m) => [...(m ?? []), data as Mensaje]);
  }

  return (
    <div className={clsx("flex flex-col rounded-xl border border-slate-200 bg-white", alta)}>
      <div className="flex-1 space-y-2 overflow-y-auto bg-niebla p-4">
        {mensajes === null ? <Cargando /> : mensajes.length === 0
          ? <p className="py-10 text-center text-sm text-slate-500">{esAdmin ? "Aún no hay mensajes con este distribuidor." : "Escribe tu consulta y el administrador te responderá aquí."}</p>
          : mensajes.map((m) => {
              const mio = m.de_admin === esAdmin;
              return (
                <div key={m.id} className={clsx("flex", mio ? "justify-end" : "justify-start")}>
                  <div className={clsx("max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm", mio ? "bg-marino text-white" : "bg-white text-slate-800")}>
                    <p className="whitespace-pre-wrap break-words">{m.texto}</p>
                    <p className={clsx("mt-1 text-[10px]", mio ? "text-slate-300" : "text-slate-400")}>
                      {m.de_admin ? "FYP Store" : "Distribuidor"} · {hora(m.created_at)}{mio && m.leido ? " · leído" : ""}
                    </p>
                  </div>
                </div>
              );
            })}
        <div ref={fin} />
      </div>
      <form onSubmit={enviar} className="flex gap-2 border-t border-slate-100 p-3">
        <textarea className="campo min-h-0 flex-1 resize-none" rows={1} placeholder="Escribe un mensaje…" value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); (e.currentTarget.form as HTMLFormElement).requestSubmit(); } }} />
        <Boton type="submit" cargando={enviando} aria-label="Enviar"><Send className="h-4 w-4" /></Boton>
      </form>
    </div>
  );
}

export function DocumentosDistribuidor({ pedidos, tiendas }: { pedidos: PedidoDist[]; tiendas: TiendaBasica[] }) {
  const nombre = new Map(tiendas.map((t) => [t.id, t.nombre_negocio]));
  const validos = pedidos.filter((p) => p.estado !== "CANCELADO");
  return (
    <>
      <Encabezado titulo="Documentos" descripcion="Resumen de cada pedido en PDF y tus boletas o facturas cuando el administrador las suba." />
      <Tarjeta sinPadding>
        {validos.length === 0 ? <div className="p-5"><Vacio>Aún no hay documentos. Aparecerán cuando hagas tu primer pedido.</Vacio></div> : (
          <div className="overflow-x-auto">
            <table className="tabla">
              <thead><tr><th>Pedido</th><th>Fecha</th><th>Comprobante</th><th className="num">Total</th><th>Archivos</th></tr></thead>
              <tbody>{validos.map((p) => (
                <tr key={p.id}>
                  <td className="font-mono text-xs">D-{String(p.numero).padStart(5, "0")}</td>
                  <td>{fecha(p.created_at.slice(0, 10))}</td>
                  <td className="text-xs">{p.comprobante_tipo === "FACTURA" ? `Factura · RUC ${p.documento ?? "—"}` : `Boleta${p.documento ? ` · DNI ${p.documento}` : ""}`}</td>
                  <td className="num">{soles(Number(p.total) + Number(p.costo_envio ?? 0))}</td>
                  <td className="space-x-1 whitespace-nowrap">
                    <BotonResumenPdf p={p} cliente={(p.crm_cliente_id && nombre.get(p.crm_cliente_id)) || "Distribuidor"} />
                    {p.comprobante_path ? <BotonComprobante path={p.comprobante_path} /> : <span className="text-xs text-slate-400">Comprobante pendiente</span>}
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Tarjeta>
    </>
  );
}

export function MaterialDistribuidor() {
  const avisar = useAvisos();
  const { datos, cargando } = useDatos(async () => {
    const r = await sb().from("dist_material").select("*").eq("activo", true).order("orden").order("created_at", { ascending: false });
    return r.error ? [] : (r.data as Material[]);
  });
  if (cargando && !datos) return <Cargando />;
  return (
    <>
      <Encabezado titulo="Material de venta" descripcion="Fotos, videos y flyers de la marca para compartir con tus tiendas, con el texto listo para copiar." />
      {!datos?.length ? <Vacio>Pronto encontrarás aquí el material de la marca.</Vacio> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {datos.map((m) => <TarjetaMaterial key={m.id} m={m} onCopiar={() => avisar("ok", "Texto copiado")} />)}
        </div>
      )}
    </>
  );
}

function TarjetaMaterial({ m, onCopiar, acciones }: { m: Material; onCopiar?: () => void; acciones?: React.ReactNode }) {
  return (
    <div className={clsx("overflow-hidden rounded-xl border border-slate-200 bg-white", !m.activo && "opacity-60")}>
      <div className="flex aspect-video items-center justify-center bg-slate-100">
        {m.tipo === "IMAGEN" ? <img src={m.url} alt={m.titulo} className="h-full w-full object-cover" />
          : m.tipo === "VIDEO" ? <video src={m.url} controls preload="metadata" className="h-full w-full object-cover" />
          : <FileText className="h-10 w-10 text-slate-400" />}
      </div>
      <div className="space-y-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold">{m.titulo}</p>
          <Insignia color="gris">{m.tipo}</Insignia>
        </div>
        {m.texto_sugerido && <p className="line-clamp-4 whitespace-pre-line rounded-lg bg-niebla p-2 text-xs text-slate-600">{m.texto_sugerido}</p>}
        <div className="flex flex-wrap gap-2">
          <a href={m.url} target="_blank" rel="noopener" download className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50">
            <ExternalLink className="h-3.5 w-3.5" /> Abrir / descargar
          </a>
          {m.texto_sugerido && onCopiar && (
            <button type="button" onClick={() => navigator.clipboard.writeText(m.texto_sugerido ?? "").then(onCopiar)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50">
              <Copy className="h-3.5 w-3.5" /> Copiar texto
            </button>
          )}
          {acciones}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------
// ADMIN
// ---------------------------------------------------------------------
export function AdminPedidosDist() {
  const avisar = useAvisos();
  const [filtro, setFiltro] = useState<"activos" | "todos">("activos");
  const { datos, cargando, error, recargar } = useDatos(async () => ({
    pedidos: req(await sb().from("dist_pedidos").select(SELECT_PEDIDO).order("created_at", { ascending: false }).limit(500)) as PedidoDist[],
    nSabores: (req(await sb().from("productos").select("id").eq("incluido_en_pack4", true).eq("activo", true)) as { id: string }[]).length,
  }));
  const [edit, setEdit] = useState<PedidoDist | null>(null);
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudieron cargar los pedidos: {error}. ¿Ya se aplicó la migración 10?</p>;
  const lista = datos.pedidos.filter((p) => filtro === "todos" || !["ENTREGADO", "CANCELADO"].includes(p.estado));
  const pendientes = datos.pedidos.filter((p) => p.estado === "RECIBIDO").length;
  const enCurso = datos.pedidos.filter((p) => ["PREPARACION", "ENVIADO"].includes(p.estado)).length;
  const sinVenta = datos.pedidos.filter((p) => p.estado !== "CANCELADO" && !p.venta_id).length;
  return (
    <>
      <Encabezado titulo="Pedidos de distribuidores" descripcion="Cambia el estado, agrega el envío, sube la boleta o factura y regístralo como venta." />
      <div className="grid gap-4 sm:grid-cols-3">
        <KPI etiqueta="Nuevos (por atender)" valor={pendientes} tono={pendientes ? "alerta" : "normal"} />
        <KPI etiqueta="En preparación / enviados" valor={enCurso} />
        <KPI etiqueta="Sin registrar como venta" valor={sinVenta} tono={sinVenta ? "alerta" : "exito"} />
      </div>
      <Tarjeta className="mt-6" titulo={`Pedidos (${lista.length})`} sinPadding
        accion={<select className="campo !w-40 !py-1.5" value={filtro} onChange={(e) => setFiltro(e.target.value as typeof filtro)}>
          <option value="activos">En curso</option><option value="todos">Todos</option></select>}>
        {lista.length === 0 ? <div className="p-5"><Vacio>No hay pedidos {filtro === "activos" ? "en curso" : ""}.</Vacio></div> : (
          <div className="overflow-x-auto">
            <table className="tabla">
              <thead><tr><th>N.º</th><th>Fecha</th><th>Distribuidor</th><th>Tienda</th><th className="num">Cajas</th><th className="num">Total</th><th>Comprobante</th><th>Estado</th><th>Venta</th><th /></tr></thead>
              <tbody>{lista.map((p) => (
                <tr key={p.id}>
                  <td className="font-mono text-xs">D-{String(p.numero).padStart(5, "0")}</td>
                  <td>{fecha(p.created_at.slice(0, 10))}</td>
                  <td className="font-semibold">{p.perfiles_usuarios?.nombre_completo ?? "—"}</td>
                  <td>{p.crm_clientes?.nombre_negocio ?? "—"}</td>
                  <td className="num">{p.cajas}</td>
                  <td className="num font-semibold">{soles(p.total)}</td>
                  <td className="text-xs">{p.comprobante_tipo === "FACTURA" ? `Factura ${p.documento ?? ""}` : "Boleta"}{p.comprobante_path ? " ✓" : ""}</td>
                  <td><Insignia color={ESTADOS[p.estado].color}>{ESTADOS[p.estado].txt}</Insignia></td>
                  <td>{p.venta_id ? <Insignia color="verde">Registrada</Insignia> : <span className="text-xs text-slate-400">—</span>}</td>
                  <td><button onClick={() => setEdit(p)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Gestionar pedido"><Pencil className="h-4 w-4" /></button></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Tarjeta>
      {edit && <ModalPedidoAdmin p={edit} nSabores={datos.nSabores} onCerrar={() => setEdit(null)} onGuardado={() => { setEdit(null); recargar(); avisar("ok", "Pedido actualizado"); }} />}
    </>
  );
}

function ModalPedidoAdmin({ p, nSabores, onCerrar, onGuardado }: { p: PedidoDist; nSabores: number; onCerrar: () => void; onGuardado: () => void }) {
  const avisar = useAvisos();
  const [f, setF] = useState({
    estado: p.estado, agencia: p.agencia ?? p.entrega ?? "", codigo: p.codigo_seguimiento ?? "",
    envio: p.costo_envio != null ? String(p.costo_envio) : "",
  });
  const [archivo, setArchivo] = useState<File | null>(null);
  const [venta, setVenta] = useState({ registrar: false, medio: MEDIOS_PAGO[0] as string, estadoPago: "Pendiente" });
  const [guardando, setGuardando] = useState(false);
  const latas = p.cajas * 24;

  async function guardar() {
    setGuardando(true);
    try {
      let comprobante_path = p.comprobante_path;
      if (archivo) {
        if (archivo.size > 10 * 1024 * 1024) throw new Error("El comprobante pesa más de 10 MB.");
        const ext = (archivo.name.split(".").pop() || "pdf").toLowerCase();
        const path = `${p.usuario_id}/D-${String(p.numero).padStart(5, "0")}-${Date.now()}.${ext}`;
        const up = await sb().storage.from("documentos").upload(path, archivo, { contentType: archivo.type || undefined, upsert: false });
        if (up.error) throw up.error;
        if (comprobante_path) await sb().storage.from("documentos").remove([comprobante_path]);
        comprobante_path = path;
      }
      let venta_id = p.venta_id;
      if (venta.registrar && !venta_id) {
        if (!nSabores || latas % nSabores !== 0) throw new Error("No se pudo calcular el Pack 4 Sabores para este pedido. Regístralo a mano en Ventas.");
        const ins = await sb().from("ventas").insert({
          fecha: new Date().toISOString().slice(0, 10),
          cliente_nombre: p.crm_clientes?.nombre_negocio ?? p.razon_social ?? p.perfiles_usuarios?.nombre_completo ?? "Distribuidor",
          crm_cliente_id: p.crm_cliente_id, canal: "Tienda Aliada / Mayorista", es_pack_4: true,
          cantidad_packs: latas / nSabores, cantidad_unidades: latas,
          precio_unitario: Math.round((Number(p.precio_caja) / 24) * 100) / 100, total_cobrado: Number(p.total),
          medio_pago: venta.medio, estado_pago: venta.estadoPago, vendedor: "Distribuidor",
          notas: `Pedido distribuidor D-${String(p.numero).padStart(5, "0")} · ${p.perfiles_usuarios?.nombre_completo ?? ""}`,
        }).select("id").single();
        if (ins.error) throw ins.error;
        venta_id = ins.data.id as string;
      }
      const { error } = await sb().from("dist_pedidos").update({
        estado: f.estado, agencia: f.agencia.trim() || null, codigo_seguimiento: f.codigo.trim() || null,
        costo_envio: f.envio === "" ? null : Number(f.envio.replace(",", ".")), comprobante_path, venta_id,
      }).eq("id", p.id);
      if (error) throw error;
      onGuardado();
    } catch (e) { avisar("error", mensajeError(e)); }
    finally { setGuardando(false); }
  }

  return (
    <Modal abierto onCerrar={onCerrar} titulo={`Pedido D-${String(p.numero).padStart(5, "0")}`} ancho="max-w-2xl"
      pie={<><Boton variante="secundario" onClick={onCerrar}>Cerrar</Boton><Boton onClick={guardar} cargando={guardando}>Guardar</Boton></>}>
      <div className="space-y-4">
        <div className="grid gap-2 rounded-xl bg-niebla p-3 text-sm sm:grid-cols-2">
          <p><b>Distribuidor:</b> {p.perfiles_usuarios?.nombre_completo} <span className="text-slate-500">({p.perfiles_usuarios?.email})</span></p>
          <p><b>Tienda:</b> {p.crm_clientes?.nombre_negocio ?? "—"}</p>
          <p><b>Pedido:</b> {p.packs} pack(s) · {p.cajas} cajas · {soles(p.total)}</p>
          <p><b>Comprobante:</b> {p.comprobante_tipo === "FACTURA" ? `Factura · RUC ${p.documento} · ${p.razon_social ?? ""}` : `Boleta${p.documento ? ` · DNI ${p.documento}` : ""}`}</p>
          <p><b>Entrega:</b> {p.entrega ?? "—"} · {p.destino ?? "—"}</p>
          {p.notas && <p className="sm:col-span-2"><b>Notas:</b> {p.notas}</p>}
        </div>
        <div>
          <span className="etiqueta">Estado</span>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(ESTADOS) as EstadoPedido[]).map((s) => (
              <button type="button" key={s} onClick={() => setF({ ...f, estado: s })}
                className={clsx("rounded-full border px-3 py-1 text-sm font-semibold", f.estado === s ? "border-marino bg-marino text-white" : "border-slate-300 bg-white text-slate-600")}>
                {ESTADOS[s].txt}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Campo etiqueta="Agencia">
            <input className="campo" list="agencias-dist" value={f.agencia} onChange={(e) => setF({ ...f, agencia: e.target.value })} />
            <datalist id="agencias-dist">{ENTREGAS.map((x) => <option key={x} value={x} />)}</datalist>
          </Campo>
          <Campo etiqueta="Código de seguimiento"><input className="campo" value={f.codigo} onChange={(e) => setF({ ...f, codigo: e.target.value })} /></Campo>
          <Campo etiqueta="Costo de envío (S/)"><input className="campo" inputMode="decimal" value={f.envio} onChange={(e) => setF({ ...f, envio: e.target.value })} /></Campo>
        </div>
        <Campo etiqueta={`Boleta / factura (PDF o imagen)${p.comprobante_path ? " · ya hay un archivo, subir otro lo reemplaza" : ""}`}>
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
            <Upload className="h-4 w-4" /> {archivo ? archivo.name : "Elegir archivo"}
            <input type="file" accept="application/pdf,image/jpeg,image/png" className="hidden" onChange={(e) => setArchivo(e.target.files?.[0] ?? null)} />
          </label>
        </Campo>
        {p.venta_id ? <p className="text-sm text-emerald-700">Este pedido ya está registrado como venta.</p> : (
          <div className="rounded-xl border border-slate-200 p-3">
            <Interruptor activo={venta.registrar} onChange={(v) => setVenta({ ...venta, registrar: v })} etiqueta="Registrar como venta al guardar" />
            {venta.registrar && (
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Campo etiqueta="Medio de pago">
                  <select className="campo" value={venta.medio} onChange={(e) => setVenta({ ...venta, medio: e.target.value })}>{MEDIOS_PAGO.map((m) => <option key={m}>{m}</option>)}</select>
                </Campo>
                <Campo etiqueta="Estado de pago">
                  <select className="campo" value={venta.estadoPago} onChange={(e) => setVenta({ ...venta, estadoPago: e.target.value })}><option>Pendiente</option><option>Pagado</option></select>
                </Campo>
                <p className="text-xs text-slate-500 sm:col-span-2">Se registra como Pack 4 Sabores en el canal Tienda Aliada / Mayorista: {numero(latas)} latas a {soles(Number(p.precio_caja) / 24)} c/u, total {soles(p.total)}. Descuenta el stock.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}

export function AdminMensajesDist() {
  const { datos, cargando, error } = useDatos(async () => {
    const [dist, mens] = await Promise.all([
      sb().from("perfiles_usuarios").select("id,nombre_completo,email,activo").eq("rol", "DISTRIBUIDOR").order("nombre_completo"),
      sb().from("dist_mensajes").select("distribuidor_id,de_admin,leido,created_at,texto").order("created_at", { ascending: false }).limit(1000),
    ]);
    return {
      dist: req(dist) as { id: string; nombre_completo: string; email: string; activo: boolean }[],
      mens: req(mens) as Pick<Mensaje, "distribuidor_id" | "de_admin" | "leido" | "created_at" | "texto">[],
    };
  });
  const [sel, setSel] = useState<string | null>(null);
  const resumen = useMemo(() => {
    const m = new Map<string, { noLeidos: number; ultimo?: { texto: string; created_at: string } }>();
    for (const x of datos?.mens ?? []) {
      const r = m.get(x.distribuidor_id) ?? { noLeidos: 0 };
      if (!x.de_admin && !x.leido) r.noLeidos++;
      if (!r.ultimo) r.ultimo = { texto: x.texto, created_at: x.created_at };
      m.set(x.distribuidor_id, r);
    }
    return m;
  }, [datos]);
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudieron cargar los mensajes: {error}. ¿Ya se aplicó la migración 10?</p>;
  const lista = [...datos.dist].sort((a, b) => (resumen.get(b.id)?.ultimo?.created_at ?? "").localeCompare(resumen.get(a.id)?.ultimo?.created_at ?? ""));
  const actual = sel ?? lista[0]?.id ?? null;
  return (
    <>
      <Encabezado titulo="Mensajes de distribuidores" descripcion="Conversaciones internas con cada distribuidor. Se actualizan solas cada pocos segundos." />
      {lista.length === 0 ? <Vacio>Aún no hay usuarios con rol Distribuidor.</Vacio> : (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-1">
            {lista.map((d) => {
              const r = resumen.get(d.id);
              return (
                <button key={d.id} onClick={() => setSel(d.id)}
                  className={clsx("w-full rounded-xl border p-3 text-left transition", actual === d.id ? "border-marino bg-white ring-2 ring-marino/15" : "border-slate-200 bg-white hover:border-slate-300")}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold">{d.nombre_completo}</span>
                    {!!r?.noLeidos && actual !== d.id && <span className="rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white">{r.noLeidos}</span>}
                  </div>
                  <p className="truncate text-xs text-slate-500">{r?.ultimo?.texto ?? d.email}</p>
                </button>
              );
            })}
          </div>
          {actual && <HiloMensajes key={actual} distribuidorId={actual} esAdmin />}
        </div>
      )}
    </>
  );
}

export function AdminAvisosDist() {
  const avisar = useAvisos();
  const { datos, cargando, error, recargar } = useDatos(async () =>
    req(await sb().from("dist_avisos").select("*").order("created_at", { ascending: false })) as Aviso[]);
  const [f, setF] = useState({ titulo: "", texto: "" });
  const [borrar, setBorrar] = useState<Aviso | null>(null);
  const [guardando, setGuardando] = useState(false);
  async function publicar(e: React.FormEvent) {
    e.preventDefault();
    if (!f.titulo.trim()) return;
    setGuardando(true);
    const { error } = await sb().from("dist_avisos").insert({ titulo: f.titulo.trim(), texto: f.texto.trim() || null });
    setGuardando(false);
    if (error) return avisar("error", error.message);
    setF({ titulo: "", texto: "" }); avisar("ok", "Aviso publicado"); recargar();
  }
  async function alternar(a: Aviso, activo: boolean) {
    const { error } = await sb().from("dist_avisos").update({ activo }).eq("id", a.id);
    if (error) return avisar("error", error.message);
    recargar();
  }
  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("dist_avisos").delete().eq("id", borrar.id);
    setBorrar(null);
    if (error) return avisar("error", error.message);
    recargar();
  }
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudieron cargar los avisos: {error}. ¿Ya se aplicó la migración 10?</p>;
  return (
    <>
      <Encabezado titulo="Avisos para distribuidores" descripcion="Promociones, cambios de precio o llegada de un nuevo lote. Los activos salen arriba en el panel del distribuidor." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Tarjeta titulo="Nuevo aviso">
          <form onSubmit={publicar} className="space-y-4">
            <Campo etiqueta="Título *"><input required className="campo" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} placeholder="Llegó el nuevo lote 🎉" /></Campo>
            <Campo etiqueta="Detalle"><textarea className="campo" rows={4} value={f.texto} onChange={(e) => setF({ ...f, texto: e.target.value })} /></Campo>
            <Boton type="submit" cargando={guardando}><Megaphone className="h-4 w-4" /> Publicar</Boton>
          </form>
        </Tarjeta>
        <Tarjeta titulo={`Publicados (${datos.length})`}>
          {datos.length === 0 ? <Vacio>Aún no hay avisos.</Vacio> : (
            <ul className="divide-y divide-slate-100">
              {datos.map((a) => (
                <li key={a.id} className={clsx("flex items-start gap-3 py-3", !a.activo && "opacity-60")}>
                  <div className="flex-1">
                    <p className="font-semibold">{a.titulo}</p>
                    {a.texto && <p className="whitespace-pre-line text-sm text-slate-600">{a.texto}</p>}
                    <p className="text-[11px] text-slate-400">{fecha(a.created_at.slice(0, 10))}</p>
                  </div>
                  <Interruptor activo={a.activo} onChange={(v) => alternar(a, v)} />
                  <button onClick={() => setBorrar(a)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar aviso"><Trash2 className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>
      </div>
      <Confirmar abierto={!!borrar} titulo="Eliminar aviso" mensaje={`¿Eliminar “${borrar?.titulo}”?`} onCancelar={() => setBorrar(null)} onConfirmar={eliminar} />
    </>
  );
}

export function AdminMaterialDist() {
  const avisar = useAvisos();
  const { datos, cargando, error, recargar } = useDatos(async () =>
    req(await sb().from("dist_material").select("*").order("orden").order("created_at", { ascending: false })) as Material[]);
  const vacio = { titulo: "", tipo: "IMAGEN" as Material["tipo"], url: "", texto: "" };
  const [f, setF] = useState(vacio);
  const [archivo, setArchivo] = useState<File | null>(null);
  const [abierto, setAbierto] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<Material | null>(null);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (!archivo && !f.url.trim()) return avisar("error", "Sube un archivo o pega un enlace.");
    setGuardando(true);
    try {
      let url = f.url.trim(); let path: string | null = null;
      if (archivo) ({ url, path } = await subirArchivo(archivo, "material"));
      const tipo = archivo ? (archivo.type.startsWith("image/") ? "IMAGEN" : archivo.type.startsWith("video/") ? "VIDEO" : archivo.type === "application/pdf" ? "PDF" : "OTRO") : f.tipo;
      const { error } = await sb().from("dist_material").insert({ titulo: f.titulo.trim(), tipo, url, path, texto_sugerido: f.texto.trim() || null });
      if (error) throw error;
      setF(vacio); setArchivo(null); setAbierto(false); avisar("ok", "Material agregado"); recargar();
    } catch (err) { avisar("error", mensajeError(err)); }
    finally { setGuardando(false); }
  }
  async function alternar(m: Material, activo: boolean) {
    const { error } = await sb().from("dist_material").update({ activo }).eq("id", m.id);
    if (error) return avisar("error", error.message);
    recargar();
  }
  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("dist_material").delete().eq("id", borrar.id);
    if (!error && borrar.path) await borrarArchivos([borrar.path]).catch(() => undefined);
    setBorrar(null);
    if (error) return avisar("error", error.message);
    recargar();
  }
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudo cargar el material: {error}. ¿Ya se aplicó la migración 10?</p>;
  return (
    <>
      <Encabezado titulo="Material de venta" descripcion="Lo que subas aquí lo ven y descargan los distribuidores para compartir con sus tiendas."
        acciones={<Boton onClick={() => setAbierto(true)}><Plus className="h-4 w-4" /> Agregar material</Boton>} />
      {datos.length === 0 ? <Vacio>Aún no hay material. Sube fotos, videos o el flyer.</Vacio> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {datos.map((m) => (
            <TarjetaMaterial key={m.id} m={m} acciones={<>
              <Interruptor activo={m.activo} onChange={(v) => alternar(m, v)} etiqueta={m.activo ? "Visible" : "Oculto"} />
              <button onClick={() => setBorrar(m)} className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
            </>} />
          ))}
        </div>
      )}
      <Modal abierto={abierto} onCerrar={() => setAbierto(false)} titulo="Agregar material"
        pie={<><Boton variante="secundario" onClick={() => setAbierto(false)}>Cancelar</Boton><Boton type="submit" form="form-material" cargando={guardando}>Guardar</Boton></>}>
        <form id="form-material" onSubmit={guardar} className="space-y-4">
          <Campo etiqueta="Título *"><input required className="campo" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} /></Campo>
          <Campo etiqueta="Archivo (foto, video o PDF)">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
              <Upload className="h-4 w-4" /> {archivo ? archivo.name : "Elegir archivo"}
              <input type="file" accept="image/*,video/*,application/pdf" className="hidden" onChange={(e) => setArchivo(e.target.files?.[0] ?? null)} />
            </label>
          </Campo>
          {!archivo && (
            <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
              <Campo etiqueta="…o enlace"><input className="campo" type="url" value={f.url} onChange={(e) => setF({ ...f, url: e.target.value })} placeholder="https://" /></Campo>
              <Campo etiqueta="Tipo">
                <select className="campo" value={f.tipo} onChange={(e) => setF({ ...f, tipo: e.target.value as Material["tipo"] })}>
                  <option value="IMAGEN">Imagen</option><option value="VIDEO">Video</option><option value="PDF">PDF</option><option value="OTRO">Otro</option>
                </select>
              </Campo>
            </div>
          )}
          <Campo etiqueta="Texto sugerido para compartir"><textarea className="campo" rows={4} value={f.texto} onChange={(e) => setF({ ...f, texto: e.target.value })} /></Campo>
        </form>
      </Modal>
      <Confirmar abierto={!!borrar} titulo="Eliminar material" mensaje={`¿Eliminar “${borrar?.titulo}”?`} onCancelar={() => setBorrar(null)} onConfirmar={eliminar} />
    </>
  );
}
