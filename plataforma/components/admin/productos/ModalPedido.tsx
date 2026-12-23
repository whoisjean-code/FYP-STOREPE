"use client";
// Pedido a un proveedor en dos pasos: elegir cajas (vienen sugeridas) y enviarlo por WhatsApp.
import { useState } from "react";
import { Copy, Minus, Plus } from "lucide-react";
import { Boton, Campo, Modal, Vacio, mensajeError, useAvisos } from "../ui";
import { EnlaceWhatsApp, FotoProducto } from "./piezas";
import type { DatosProductos, ParaPedir } from "./datos";
import { sb } from "@/lib/consultas";
import { numero, telefonoBonito } from "@/lib/formato";
import { marcaDe } from "@/lib/marcas";
import { enlacePedido, mensajePedido, numeroPedido, type ItemPedido, type PedidoProveedor, type Proveedor } from "@/lib/pedidosProveedor";

const cajasTxt = (n: number) => `${n} ${n === 1 ? "caja" : "cajas"}`;
const detalle = (x: ParaPedir) => [
  x.stock > 0 ? `Quedan ${numero(x.stock)}` : "Agotado",
  x.porDia > 0 && `vendes ${numero(x.porDia, x.porDia < 10 ? 1 : 0)} al día`,
  x.enCamino > 0 && `${cajasTxt(x.enCamino)} en camino`,
].filter(Boolean).join(" · ");

export function ModalPedido({ proveedor, pedido, datos, onCerrar, recargar }: {
  proveedor: Proveedor; pedido: PedidoProveedor | null; datos: DatosProductos; onCerrar: () => void; recargar: () => void;
}) {
  const avisar = useAvisos();
  const [lista] = useState(() => datos.paraPedir(proveedor).sort((a, b) => b.sugerido - a.sugerido));
  const [cajas, setCajas] = useState<Record<string, number>>(() => Object.fromEntries(pedido
    ? pedido.items.map((i) => [i.producto_id, i.cajas]) : lista.map((x) => [x.producto.id, x.sugerido])));
  const [notas, setNotas] = useState(pedido?.notas ?? "");
  const [guardado, setGuardado] = useState(pedido);
  const [paso, setPaso] = useState<1 | 2>(pedido ? 2 : 1);
  const [guardando, setGuardando] = useState(false);

  const items: ItemPedido[] = lista.filter((x) => (cajas[x.producto.id] ?? 0) > 0).map(({ producto: p }) => ({
    producto_id: p.id, sku: p.sku, nombre: p.nombre, marca: marcaDe(p), cajas: cajas[p.id], unidades: cajas[p.id] * p.unidades_por_caja }));
  const total = items.reduce((a, i) => a + i.cajas, 0);
  const poner = (id: string, n: number) => setCajas((c) => ({ ...c, [id]: Math.min(9999, Math.max(0, Math.floor(n) || 0)) }));
  const texto = guardado ? mensajePedido(guardado, proveedor.contacto) : "";

  // Se guarda antes de abrir WhatsApp: si la app se cierra, el pedido queda en "Por enviar"
  async function continuar() {
    setGuardando(true);
    const fila = { proveedor_id: proveedor.id, proveedor: proveedor.nombre, items, cajas: total, notas: notas.trim() || null };
    const r = guardado
      ? await sb().from("pedidos_proveedores").update(fila).eq("id", guardado.id).select("*").single()
      : await sb().from("pedidos_proveedores").insert({ ...fila, numero: numeroPedido() }).select("*").single();
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    setGuardado(r.data as PedidoProveedor);
    setPaso(2);
    recargar();
  }
  async function alEnviar() {
    if (guardado?.estado === "POR_ENVIAR") {
      const { error } = await sb().from("pedidos_proveedores").update({ estado: "ENVIADO", enviado_at: new Date().toISOString(),
        items: guardado.items, cajas: guardado.cajas }) // lo que dice el mensaje, aunque el sistema haya sumado algo mientras tanto
        .eq("id", guardado.id);
      if (error) return avisar("error", mensajeError(error));
    }
    onCerrar();
    recargar();
  }
  async function copiar() {
    try { await navigator.clipboard.writeText(texto); avisar("ok", "Mensaje copiado"); } catch { avisar("error", "No se pudo copiar. Mantén presionado el texto para copiarlo."); }
  }

  if (paso === 2 && guardado) return (
    <Modal abierto onCerrar={onCerrar} titulo="Enviar por WhatsApp" ancho="max-w-lg"
      pie={<div className="grid w-full gap-2">
        <EnlaceWhatsApp href={enlacePedido(proveedor.whatsapp, texto)} onClick={alEnviar}>Abrir WhatsApp</EnlaceWhatsApp>
        <div className="grid grid-cols-2 gap-2">
          {guardado.estado === "POR_ENVIAR" && lista.length > 0
            ? <Boton type="button" variante="secundario" className="min-h-11" onClick={() => setPaso(1)}>Cambiar cajas</Boton>
            : <Boton type="button" variante="secundario" className="min-h-11" onClick={onCerrar}>Cerrar</Boton>}
          <Boton type="button" variante="secundario" className="min-h-11" onClick={copiar}><Copy className="h-4 w-4" /> Copiar</Boton>
        </div>
      </div>}>
      <p className="mb-3 text-sm text-slate-600">Para <b className="text-slate-950">{proveedor.nombre}</b>{proveedor.whatsapp ? `, ${telefonoBonito(proveedor.whatsapp)}` : ". No tiene número guardado: WhatsApp te dejará elegir el contacto"}</p>
      <p className="whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-emerald-50 p-4 text-sm leading-relaxed text-slate-900 ring-1 ring-inset ring-emerald-200">{texto.replace(/\*/g, "")}</p>
    </Modal>
  );

  return (
    <Modal abierto onCerrar={onCerrar} titulo={`Pedido a ${proveedor.nombre}`} ancho="max-w-xl"
      pie={<div className="flex w-full items-center justify-between gap-3">
        <p className="text-sm text-slate-600"><b className="font-display text-xl text-slate-950 tabular-nums">{total}</b> {total === 1 ? "caja" : "cajas"}</p>
        <Boton type="button" className="min-h-11 px-6" onClick={continuar} cargando={guardando} disabled={!total}>Continuar</Boton>
      </div>}>
      {!lista.length ? <Vacio>Este proveedor aún no tiene marcas con productos activos. Abre la marca y elígelo como su proveedor.</Vacio> : <>
        <p className="mb-2 text-sm text-slate-600">{lista.some((x) => x.sugerido > 0) ? "Ya pusimos las cajas que conviene pedir según tu stock y tus ventas. Cámbialas si quieres." : "Tu stock alcanza por ahora. Elige las cajas que quieras pedir."}</p>
        <ul className="divide-y divide-slate-100">
          {lista.map((x) => {
            const p = x.producto, n = cajas[p.id] ?? 0;
            return (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <FotoProducto producto={p} className="h-12 w-10" />
                <div className="min-w-0 flex-1"><p className="line-clamp-2 text-sm font-semibold leading-snug">{p.nombre}</p><p className="mt-0.5 text-xs text-slate-500">{detalle(x)}</p></div>
                <div className="flex shrink-0 items-center rounded-xl border border-slate-300">
                  <button type="button" onClick={() => poner(p.id, n - 1)} disabled={!n} aria-label={`Quitar una caja de ${p.nombre}`} className="flex h-11 w-10 items-center justify-center text-slate-600 disabled:opacity-30"><Minus className="h-4 w-4" /></button>
                  <input inputMode="numeric" aria-label={`Cajas de ${p.nombre}`} value={n} onFocus={(e) => e.target.select()} onChange={(e) => poner(p.id, Number(e.target.value.replace(/\D/g, "")))} className="h-11 w-9 bg-transparent text-center font-display text-base font-bold tabular-nums outline-none focus:bg-amber-50" />
                  <button type="button" onClick={() => poner(p.id, n + 1)} aria-label={`Agregar una caja de ${p.nombre}`} className="flex h-11 w-10 items-center justify-center text-slate-600"><Plus className="h-4 w-4" /></button>
                </div>
              </li>
            );
          })}
        </ul>
        <Campo etiqueta="Nota para el proveedor" className="mt-3"><textarea rows={2} className="campo" value={notas} onChange={(e) => setNotas(e.target.value)} placeholder="Enviar por Marvisur a Huancayo" /></Campo>
      </>}
    </Modal>
  );
}
