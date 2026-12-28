"use client";
import { useEffect, useState } from "react";
import { Eye, FileText, Plus, Trash2 } from "lucide-react";
import { Boton, Campo, Modal, useAvisos } from "@/components/admin/ui";
import { esMarcaEscalas } from "@/lib/asistente";
import { marcaCompleta } from "@/lib/marcas";
import { sb } from "@/lib/consultas";
import { crearEnlacePdf, esIOS } from "@/lib/entregarPdf";
import { ENTREGAS, MEDIOS_PAGO } from "@/lib/tipos";
import { soles } from "@/lib/formato";

type Linea = { descripcion: string; cantidad: string; precio: string };
type Escala = { codigo: string; nombre: string; precio_lata: number };
type MensajeEnviado = { id: string; conversacion_id: string; direccion: "ENTRANTE" | "SALIENTE"; origen: "CLIENTE" | "BOT_KAPSO" | "ASESOR_ERP"; contenido: string | null; enviado_por: string | null; created_at: string };

const lineaVacia = (precio = ""): Linea => ({ descripcion: "", cantidad: "", precio });
const n = (s: string) => { const x = Number(s.replace(",", ".")); return Number.isFinite(x) ? x : 0; };

/** Formulario para armar el resumen de pedido y enviarlo en PDF por el chat de WhatsApp. */
export function ModalResumenPdf({ abierto, conversacionId, cliente, destino, onCerrar, onEnviado }: {
  abierto: boolean; conversacionId: string; cliente: string; destino: string | null;
  onCerrar: () => void; onEnviado: (m?: MensajeEnviado) => void;
}) {
  const avisar = useAvisos();
  const [productos, setProductos] = useState<{ nombre: string; marca: string; fabricante: string | null; unidades_por_caja: number }[]>([]);
  const [escalas, setEscalas] = useState<Escala[]>([]);
  const [f, setF] = useState({
    cliente: "", comprobanteTipo: "BOLETA", documento: "", razonSocial: "", direccionFiscal: "", entrega: ENTREGAS[0] as string, destino: "", costoEnvio: "", codigoSeguimiento: "", clave: "",
    medioPago: "", estadoPago: "Pagado", notas: "",
  });
  const [lineas, setLineas] = useState<Linea[]>([lineaVacia()]);
  const [enviando, setEnviando] = useState<"" | "vista" | "enviar">("");

  useEffect(() => {
    if (!abierto) return;
    setF((x) => ({ ...x, cliente, destino: destino ?? "", comprobanteTipo: "BOLETA", documento: "", razonSocial: "", direccionFiscal: "", costoEnvio: "", codigoSeguimiento: "", clave: "", notas: "" }));
    setLineas([lineaVacia()]);
    sb().from("productos").select("nombre,marca,fabricante,unidades_por_caja").eq("activo", true).order("orden")
      .then(({ data }) => setProductos((data ?? []) as typeof productos));
    sb().from("escalas_precio").select("codigo,nombre,precio_lata").order("orden")
      .then(({ data }) => setEscalas((data ?? []) as Escala[]));
  }, [abierto, cliente, destino]);

  // Popping Jacky se escribe por sabor; los demás productos llevan su marca para no confundirlos
  const conMarca = productos.map((p) => ({ ...p, texto: esMarcaEscalas(p.marca) ? p.nombre : `${marcaCompleta(p)} · ${p.nombre}` }));
  const sugerencias = [...conMarca.map((p) => p.texto), "Pack 4 Sabores (1 lata de cada sabor)",
    ...conMarca.map((p) => `Caja x${p.unidades_por_caja}${esMarcaEscalas(p.marca) ? " latas" : ""} · ${p.texto}`)];
  const deOtraMarca = (descripcion: string) => conMarca.some((p) => !esMarcaEscalas(p.marca) && descripcion.includes(p.texto));
  const subtotal = lineas.reduce((a, l) => a + n(l.cantidad) * n(l.precio), 0);
  const total = subtotal + n(f.costoEnvio);
  const esFactura = f.comprobanteTipo === "FACTURA";
  const esAgencia = f.entrega.startsWith("Agencia") || f.entrega === "Otra agencia";

  const cambiarLinea = (i: number, c: Partial<Linea>) => setLineas((xs) => xs.map((l, k) => (k === i ? { ...l, ...c } : l)));
  const aplicarEscala = (codigo: string) => {
    const e = escalas.find((x) => x.codigo === codigo);
    if (e) setLineas((xs) => xs.map((l) => (deOtraMarca(l.descripcion) ? l : { ...l, precio: String(e.precio_lata) })));
  };

  async function ejecutar(vista: boolean) {
    if (enviando) return;
    setEnviando(vista ? "vista" : "enviar");
    const pedido = { ...f, items: lineas.map((l) => ({ descripcion: l.descripcion, cantidad: l.cantidad, precio: l.precio })) };
    // La pestaña se abre antes de la espera para que el navegador no la bloquee.
    const ventana = vista ? window.open("", "_blank") : null;
    try {
      const r = await fetch("/api/kapso/resumen-pdf", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversacion_id: conversacionId, pedido, vista }),
      });
      if (!r.ok || vista && !r.headers.get("content-type")?.includes("pdf")) {
        ventana?.close();
        const e = (await r.json().catch(() => ({}))) as { error?: string };
        return avisar("error", e.error ?? "No se pudo generar el PDF.");
      }
      if (vista) {
        const pdf = await r.blob();
        // En iPhone, un enlace real que se puede compartir; si el rol no puede guardarlo, la vista temporal
        const enlace = esIOS() ? await pdf.arrayBuffer().then((b) => crearEnlacePdf(sb(), new Uint8Array(b), "Resumen_de_pedido.pdf")).catch(() => null) : null;
        const url = enlace ?? URL.createObjectURL(pdf);
        if (ventana) ventana.location.href = url; else window.open(url, "_blank");
        if (!enlace) setTimeout(() => URL.revokeObjectURL(url), 10 * 60_000);
        return;
      }
      const res = (await r.json()) as { numero?: string; aviso?: string; mensaje?: MensajeEnviado };
      avisar(res.aviso ? "error" : "ok", res.aviso ?? `Resumen ${res.numero} enviado por WhatsApp`);
      onEnviado(res.mensaje);
      onCerrar();
    } finally {
      setEnviando("");
    }
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo="Enviar resumen de pedido (PDF)" ancho="max-w-3xl"
      pie={<>
        <Boton variante="secundario" onClick={onCerrar}>Cancelar</Boton>
        <Boton variante="secundario" cargando={enviando === "vista"} onClick={() => ejecutar(true)}><Eye className="h-4 w-4" /> Vista previa</Boton>
        <Boton cargando={enviando === "enviar"} onClick={() => ejecutar(false)}><FileText className="h-4 w-4" /> Enviar por WhatsApp</Boton>
      </>}>
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_9rem_1fr]">
          <Campo etiqueta="Cliente"><input className="campo" value={f.cliente} onChange={(e) => setF({ ...f, cliente: e.target.value })} /></Campo>
          <Campo etiqueta="Comprobante">
            <select className="campo" value={f.comprobanteTipo} onChange={(e) => setF({ ...f, comprobanteTipo: e.target.value })}>
              <option value="BOLETA">Boleta</option><option value="FACTURA">Factura</option>
            </select>
          </Campo>
          <Campo etiqueta={esFactura ? "RUC (10 u 20)" : "DNI (opcional)"}>
            <input className="campo" inputMode="numeric" maxLength={esFactura ? 11 : 8} value={f.documento}
              onChange={(e) => setF({ ...f, documento: e.target.value.replace(/\D/g, "") })} />
          </Campo>
        </div>
        {esFactura && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo etiqueta="Razón social"><input className="campo" value={f.razonSocial} onChange={(e) => setF({ ...f, razonSocial: e.target.value })} /></Campo>
            <Campo etiqueta="Dirección fiscal (opcional)"><input className="campo" value={f.direccionFiscal} onChange={(e) => setF({ ...f, direccionFiscal: e.target.value })} /></Campo>
          </div>
        )}

        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">Productos</p>
            {escalas.length > 0 && (
              <select className="campo !w-auto !py-1 text-xs" defaultValue="" onChange={(e) => { aplicarEscala(e.target.value); e.target.value = ""; }}>
                <option value="" disabled>Poner precio por lata según escala…</option>
                {escalas.map((e) => <option key={e.codigo} value={e.codigo}>{e.nombre} · {soles(e.precio_lata)}</option>)}
              </select>
            )}
          </div>
          <datalist id="productos-pedido">{sugerencias.map((s) => <option key={s} value={s} />)}</datalist>
          <div className="space-y-2">
            {lineas.map((l, i) => (
              <div key={i} className="grid grid-cols-[1fr_4.5rem_5.5rem_2rem] items-center gap-2">
                <input className="campo" list="productos-pedido" placeholder="Producto (ej. Lychee)" value={l.descripcion} onChange={(e) => cambiarLinea(i, { descripcion: e.target.value })} />
                <input className="campo" inputMode="numeric" placeholder="Latas" aria-label="Cantidad" value={l.cantidad} onChange={(e) => cambiarLinea(i, { cantidad: e.target.value })} />
                <input className="campo" inputMode="decimal" placeholder="S/ c/u" aria-label="Precio unitario" value={l.precio} onChange={(e) => cambiarLinea(i, { precio: e.target.value })} />
                <button type="button" onClick={() => setLineas((xs) => (xs.length > 1 ? xs.filter((_, k) => k !== i) : [lineaVacia()]))}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600" aria-label="Quitar línea"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setLineas((xs) => [...xs, lineaVacia(xs.at(-1)?.precio ?? "")])}
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-marino hover:underline"><Plus className="h-3.5 w-3.5" /> Agregar línea</button>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Campo etiqueta="Entrega">
            <select className="campo" value={f.entrega} onChange={(e) => setF({ ...f, entrega: e.target.value })}>{ENTREGAS.map((x) => <option key={x}>{x}</option>)}</select>
          </Campo>
          <Campo etiqueta="Destino (ciudad o dirección)"><input className="campo" value={f.destino} onChange={(e) => setF({ ...f, destino: e.target.value })} /></Campo>
          <Campo etiqueta="Costo de envío (S/)" ayuda="Según la agencia y la ciudad. Vacío = no incluido.">
            <input className="campo" inputMode="decimal" value={f.costoEnvio} onChange={(e) => setF({ ...f, costoEnvio: e.target.value })} />
          </Campo>
        </div>
        {esAgencia && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo etiqueta="Código de seguimiento / N° de orden"><input className="campo" value={f.codigoSeguimiento} onChange={(e) => setF({ ...f, codigoSeguimiento: e.target.value })} /></Campo>
            <Campo etiqueta="Clave de recojo (si la agencia la da)"><input className="campo" value={f.clave} onChange={(e) => setF({ ...f, clave: e.target.value })} /></Campo>
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <Campo etiqueta="Medio de pago">
            <select className="campo" value={f.medioPago} onChange={(e) => setF({ ...f, medioPago: e.target.value })}>
              <option value="">—</option>{MEDIOS_PAGO.map((m) => <option key={m}>{m}</option>)}<option>Contra entrega</option>
            </select>
          </Campo>
          <Campo etiqueta="Estado del pago">
            <select className="campo" value={f.estadoPago} onChange={(e) => setF({ ...f, estadoPago: e.target.value })}>
              <option>Pagado</option><option>Pendiente</option>
            </select>
          </Campo>
        </div>
        <Campo etiqueta="Notas para el cliente (opcional)">
          <textarea className="campo" rows={2} value={f.notas} onChange={(e) => setF({ ...f, notas: e.target.value })} />
        </Campo>

        <div className="flex items-center justify-between rounded-xl bg-niebla px-4 py-3 text-sm">
          <span className="text-slate-600">Productos {soles(subtotal)} · Envío {soles(n(f.costoEnvio))}</span>
          <span className="font-bold">Total {soles(total)}</span>
        </div>
        <p className="text-xs text-slate-500">El PDF es un resumen del pedido para el cliente. No reemplaza la boleta ni la factura (SUNAT). Este envío no registra la venta: usa “Registrar Venta” para eso.</p>
      </div>
    </Modal>
  );
}
