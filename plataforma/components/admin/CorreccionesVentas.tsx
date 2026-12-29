"use client";
import { useCallback, useEffect, useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { Boton, Campo, Insignia, Modal, Tarjeta, mensajeError, useAvisos } from "@/components/admin/ui";
import { sb } from "@/lib/consultas";
import { fecha, soles } from "@/lib/formato";
import type { VentaDetalle } from "@/lib/tipos";

export type Correccion = {
  id: string; venta_id: string; solicitado_por_nombre: string | null; motivo: string;
  estado: "Pendiente" | "Resuelta" | "Rechazada"; respuesta: string | null; resuelto_por_nombre: string | null; created_at: string;
};

/** Solicitudes de corrección visibles para el usuario (ADMIN: todas; VENDEDOR: las suyas). */
export function useCorrecciones() {
  const [lista, setLista] = useState<Correccion[]>([]);
  const recargar = useCallback(async () => {
    const { data, error } = await sb().from("ventas_correcciones")
      .select("id,venta_id,solicitado_por_nombre,motivo,estado,respuesta,resuelto_por_nombre,created_at")
      .order("created_at", { ascending: false }).limit(300);
    if (!error) setLista((data ?? []) as Correccion[]);
  }, []);
  useEffect(() => { recargar(); }, [recargar]);
  return { correcciones: lista, recargarCorrecciones: recargar };
}

/** Última solicitud de cada venta, para marcar la fila. */
export function ultimaPorVenta(lista: Correccion[]) {
  const m = new Map<string, Correccion>();
  for (const c of lista) if (!m.has(c.venta_id)) m.set(c.venta_id, c); // la lista viene de la más nueva a la más vieja
  return m;
}

export function InsigniaCorreccion({ c }: { c: Correccion | undefined }) {
  if (!c) return null;
  const color = c.estado === "Pendiente" ? "ambar" : c.estado === "Resuelta" ? "verde" : "rojo";
  return (
    <span className="mb-1 block" title={c.respuesta ? `Respuesta: ${c.respuesta}` : c.motivo}>
      <Insignia color={color}>Corrección {c.estado.toLowerCase()}</Insignia>
    </span>
  );
}

/** VENDEDOR: pedir al administrador que corrija una venta suya. */
export function ModalSolicitarCorreccion({ venta, onCerrar, onEnviada }: {
  venta: VentaDetalle | null; onCerrar: () => void; onEnviada: () => void;
}) {
  const avisar = useAvisos();
  const [motivo, setMotivo] = useState("");
  const [enviando, setEnviando] = useState(false);
  useEffect(() => { if (venta) setMotivo(""); }, [venta]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!venta || motivo.trim().length < 3) return avisar("error", "Explica qué hay que corregir.");
    setEnviando(true);
    const { error } = await sb().from("ventas_correcciones").insert({ venta_id: venta.id, motivo: motivo.trim() });
    setEnviando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Solicitud enviada al administrador");
    onCerrar();
    onEnviada();
  }

  return (
    <Modal abierto={!!venta} onCerrar={onCerrar} titulo="Solicitar corrección" ancho="max-w-md">
      {venta && (
        <form onSubmit={enviar} className="space-y-3">
          <p className="rounded-lg bg-niebla px-3 py-2 text-sm text-slate-600">
            {fecha(venta.fecha)} · {venta.es_pack_4 ? `Pack 4 × ${venta.cantidad_packs}` : venta.producto} · {soles(venta.total_cobrado)}
            {venta.cliente_nombre ? ` · ${venta.cliente_nombre}` : ""}
          </p>
          <Campo etiqueta="¿Qué hay que corregir?">
            <textarea className="campo" rows={3} maxLength={500} required value={motivo} onChange={(e) => setMotivo(e.target.value)}
              placeholder="Ej.: eran 2 cajas, no 1; el pago fue por Yape" />
          </Campo>
          <div className="flex justify-end gap-2 pt-1">
            <Boton type="button" variante="secundario" onClick={onCerrar}>Cancelar</Boton>
            <Boton type="submit" cargando={enviando}>Enviar</Boton>
          </div>
        </form>
      )}
    </Modal>
  );
}

/** ADMIN: solicitudes pendientes, con atajo para editar la venta. */
export function PanelCorrecciones({ correcciones, ventas, onEditar, onCambio, className }: {
  correcciones: Correccion[]; ventas: VentaDetalle[]; onEditar: (v: VentaDetalle) => void; onCambio: () => void; className?: string;
}) {
  const avisar = useAvisos();
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const pendientes = correcciones.filter((c) => c.estado === "Pendiente");
  if (pendientes.length === 0) return null;

  async function cerrar(c: Correccion, estado: "Resuelta" | "Rechazada") {
    const { error } = await sb().from("ventas_correcciones")
      .update({ estado, respuesta: respuestas[c.id]?.trim() || null }).eq("id", c.id);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", estado === "Resuelta" ? "Corrección marcada como resuelta" : "Solicitud rechazada");
    onCambio();
  }

  return (
    <Tarjeta className={`border-amber-300 ${className ?? ""}`} titulo={`Correcciones solicitadas (${pendientes.length})`} sinPadding>
      <ul className="divide-y divide-slate-100">
        {pendientes.map((c) => {
          const v = ventas.find((x) => x.id === c.venta_id);
          return (
            <li key={c.id} className="space-y-2 px-4 py-3 text-sm">
              <p>
                <b>{c.solicitado_por_nombre ?? "Vendedor"}</b>
                <span className="text-slate-500"> · {new Date(c.created_at).toLocaleString("es-PE", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
              </p>
              {v && <p className="text-xs text-slate-500">Venta: {fecha(v.fecha)} · {v.es_pack_4 ? `Pack 4 × ${v.cantidad_packs}` : v.producto} · {soles(v.total_cobrado)}{v.cliente_nombre ? ` · ${v.cliente_nombre}` : ""}</p>}
              <p className="rounded-lg bg-amber-50 px-3 py-2">{c.motivo}</p>
              <div className="flex flex-wrap items-center gap-2">
                <input className="campo !w-full !py-1.5 sm:!w-64" placeholder="Respuesta (opcional)" value={respuestas[c.id] ?? ""}
                  onChange={(e) => setRespuestas({ ...respuestas, [c.id]: e.target.value })} />
                {v && <Boton variante="secundario" className="!py-1.5" onClick={() => onEditar(v)}><Pencil className="h-4 w-4" /> Editar venta</Boton>}
                <Boton variante="exito" className="!py-1.5" onClick={() => cerrar(c, "Resuelta")}><Check className="h-4 w-4" /> Resuelta</Boton>
                <Boton variante="fantasma" className="!py-1.5" onClick={() => cerrar(c, "Rechazada")}><X className="h-4 w-4" /> Rechazar</Boton>
              </div>
            </li>
          );
        })}
      </ul>
    </Tarjeta>
  );
}
