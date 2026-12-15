"use client";
import { useCallback, useEffect, useState } from "react";
import { Boton, Campo, Cargando, Modal, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { sb } from "@/lib/consultas";
import { fecha, soles } from "@/lib/formato";
import { ESTADOS_PEDIDO, ETIQUETA_ESTADO, type EstadoPedido } from "@/lib/pedidosClientes";

type PedidoCliente = {
  id: string; numero: string; created_at: string; cliente: string; comprobante_tipo: "BOLETA" | "FACTURA";
  documento: string | null; razon_social: string | null; total: number; entrega: string | null; destino: string | null;
  codigo_seguimiento: string | null; clave_recojo: string | null; estado_pago: "Pagado" | "Pendiente"; estado: EstadoPedido;
};

const COLUMNAS = "id,numero,created_at,cliente,comprobante_tipo,documento,razon_social,total,entrega,destino,codigo_seguimiento,clave_recojo,estado_pago,estado";

/** Pedidos de este chat: el equipo cambia el estado y el asistente de WhatsApp lo lee. */
export function ModalPedidosChat({ abierto, conversacionId, puedeEditar, onCerrar }: {
  abierto: boolean; conversacionId: string; puedeEditar: boolean; onCerrar: () => void;
}) {
  const avisar = useAvisos();
  const [pedidos, setPedidos] = useState<PedidoCliente[] | null>(null);
  const [guardando, setGuardando] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    const { data, error } = await sb().from("pedidos_clientes").select(COLUMNAS)
      .eq("conversacion_id", conversacionId).order("created_at", { ascending: false }).limit(50);
    if (error) { avisar("error", mensajeError(error)); setPedidos([]); return; }
    setPedidos(data as PedidoCliente[]);
  }, [conversacionId, avisar]);

  useEffect(() => { if (abierto) { setPedidos(null); cargar(); } }, [abierto, cargar]);

  const cambiar = (id: string, c: Partial<PedidoCliente>) =>
    setPedidos((xs) => (xs ?? []).map((p) => (p.id === id ? { ...p, ...c } : p)));

  async function guardar(p: PedidoCliente) {
    setGuardando(p.id);
    const { error } = await sb().from("pedidos_clientes").update({
      estado: p.estado, estado_pago: p.estado_pago,
      codigo_seguimiento: p.codigo_seguimiento?.trim() || null, clave_recojo: p.clave_recojo?.trim() || null,
    }).eq("id", p.id);
    setGuardando(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", `Pedido ${p.numero} actualizado. El asistente ya muestra el nuevo estado.`);
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo="Pedidos de este chat" ancho="max-w-3xl"
      pie={<Boton variante="secundario" onClick={onCerrar}>Cerrar</Boton>}>
      {!pedidos ? <Cargando /> : pedidos.length === 0 ? (
        <Vacio>Aún no hay pedidos. Se crean al enviar un “Resumen PDF” desde este chat.</Vacio>
      ) : (
        <ul className="space-y-3">
          {pedidos.map((p) => (
            <li key={p.id} className="rounded-xl border border-slate-200 p-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{p.numero} <span className="text-xs font-normal text-slate-500">· {fecha(p.created_at)}</span></p>
                <p className="text-sm font-semibold">{soles(p.total)}</p>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                {p.comprobante_tipo === "FACTURA" ? `Factura · RUC ${p.documento ?? "—"} · ${p.razon_social ?? ""}` : `Boleta${p.documento ? ` · DNI ${p.documento}` : ""}`}
                {p.entrega ? ` · ${p.entrega}` : ""}{p.destino ? ` → ${p.destino}` : ""}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-4">
                <Campo etiqueta="Estado">
                  <select className="campo" disabled={!puedeEditar} value={p.estado} onChange={(e) => cambiar(p.id, { estado: e.target.value as EstadoPedido })}>
                    {ESTADOS_PEDIDO.map((x) => <option key={x} value={x}>{ETIQUETA_ESTADO[x]}</option>)}
                  </select>
                </Campo>
                <Campo etiqueta="Pago">
                  <select className="campo" disabled={!puedeEditar} value={p.estado_pago} onChange={(e) => cambiar(p.id, { estado_pago: e.target.value as PedidoCliente["estado_pago"] })}>
                    <option>Pagado</option><option>Pendiente</option>
                  </select>
                </Campo>
                <Campo etiqueta="Código de seguimiento">
                  <input className="campo" disabled={!puedeEditar} value={p.codigo_seguimiento ?? ""} onChange={(e) => cambiar(p.id, { codigo_seguimiento: e.target.value })} />
                </Campo>
                <Campo etiqueta="Clave de recojo" ayuda="No la muestra el asistente.">
                  <input className="campo" disabled={!puedeEditar} value={p.clave_recojo ?? ""} onChange={(e) => cambiar(p.id, { clave_recojo: e.target.value })} />
                </Campo>
              </div>
              {puedeEditar && (
                <div className="mt-2 flex justify-end">
                  <Boton className="!px-3 !py-1.5 !text-xs" cargando={guardando === p.id} onClick={() => guardar(p)}>Guardar cambios</Boton>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}
