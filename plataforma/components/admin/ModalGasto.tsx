"use client";
import { useEffect, useState } from "react";
import { Boton, Campo, Modal, mensajeError, useAvisos } from "./ui";
import { CampoMarca, type MarcaContenido } from "./Marcas";
import { sb } from "@/lib/consultas";
import { hoyPeru } from "@/lib/formato";
import { CATEGORIAS_GASTO, MEDIOS_PAGO, TIPOS_COSTO, type Gasto } from "@/lib/tipos";

export function ModalGasto({ abierto, gasto, lotes, marca, onCerrar, onGuardado }: {
  abierto: boolean; gasto: Gasto | null; lotes: { id: string; codigo_lote: string }[]; marca: MarcaContenido; onCerrar: () => void; onGuardado: () => void;
}) {
  const avisar = useAvisos();
  const vacio = { fecha: hoyPeru(), concepto: "", categoria: "Marketing Digital", tipo_costo: "RECURRENTE" as Gasto["tipo_costo"],
    lote_id: lotes[0]?.id ?? "", monto_presupuestado: "0", monto_real: "0", medio_pago: "", comprobante: "", notas: "", marca: marca.inicial };
  const [f, setF] = useState(vacio);
  const [guardando, setGuardando] = useState(false);
  useEffect(() => {
    if (!abierto) return;
    setF(gasto ? { fecha: gasto.fecha, concepto: gasto.concepto, categoria: gasto.categoria, tipo_costo: gasto.tipo_costo, lote_id: gasto.lote_id ?? "",
      monto_presupuestado: String(gasto.monto_presupuestado), monto_real: String(gasto.monto_real), medio_pago: gasto.medio_pago ?? "",
      comprobante: gasto.comprobante ?? "", notas: gasto.notas ?? "", marca: gasto.marca ?? "" } : vacio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierto, gasto]);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setGuardando(true);
    const fila = { fecha: f.fecha, concepto: f.concepto.trim(), categoria: f.categoria, tipo_costo: f.tipo_costo, lote_id: f.lote_id || null,
      monto_presupuestado: Number(f.monto_presupuestado) || 0, monto_real: Number(f.monto_real) || 0, medio_pago: f.medio_pago || null,
      comprobante: f.comprobante.trim() || null, notas: f.notas.trim() || null, ...marca.fila(f.marca) };
    const r = gasto ? await sb().from("gastos_operativos").update(fila).eq("id", gasto.id) : await sb().from("gastos_operativos").insert(fila);
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    avisar("ok", "Gasto guardado");
    onGuardado();
    onCerrar();
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo={gasto ? "Editar gasto" : "Nuevo gasto operativo"}
      pie={<><Boton variante="secundario" onClick={onCerrar}>Cancelar</Boton><Boton type="submit" form="form-gasto" cargando={guardando}>Guardar</Boton></>}>
      <form id="form-gasto" onSubmit={guardar} className="grid gap-3 sm:grid-cols-2">
        <Campo etiqueta="Concepto *" className="sm:col-span-2"><input required className="campo" value={f.concepto} onChange={(e) => setF({ ...f, concepto: e.target.value })} placeholder="Ej. Banner Roll Screen" /></Campo>
        <Campo etiqueta="Nivel de costo *">
          <select className="campo" value={f.tipo_costo} onChange={(e) => setF({ ...f, tipo_costo: e.target.value as Gasto["tipo_costo"] })}>
            {Object.entries(TIPOS_COSTO).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </Campo>
        <Campo etiqueta="Categoría"><select className="campo" value={f.categoria} onChange={(e) => setF({ ...f, categoria: e.target.value })}>{CATEGORIAS_GASTO.map((c) => <option key={c}>{c}</option>)}</select></Campo>
        <Campo etiqueta="Lote asociado" ayuda={f.tipo_costo === "FISICO" ? "Los gastos físicos con lote se suman al costo por lata (prorrateo)." : undefined}>
          <select className="campo" value={f.lote_id} onChange={(e) => setF({ ...f, lote_id: e.target.value })}>
            <option value="">Sin lote (gasto general)</option>
            {lotes.map((l) => <option key={l.id} value={l.id}>{l.codigo_lote}</option>)}
          </select>
        </Campo>
        <CampoMarca control={marca} valor={f.marca} onChange={(v) => setF({ ...f, marca: v })} />
        <Campo etiqueta="Fecha"><input type="date" className="campo" value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} /></Campo>
        <Campo etiqueta="Monto presupuestado (S/)"><input type="number" step="0.01" min="0" className="campo" value={f.monto_presupuestado} onChange={(e) => setF({ ...f, monto_presupuestado: e.target.value })} /></Campo>
        <Campo etiqueta="Monto real pagado (S/)"><input type="number" step="0.01" min="0" className="campo font-semibold" value={f.monto_real} onChange={(e) => setF({ ...f, monto_real: e.target.value })} /></Campo>
        <Campo etiqueta="Medio de pago"><select className="campo" value={f.medio_pago} onChange={(e) => setF({ ...f, medio_pago: e.target.value })}><option value="">—</option>{MEDIOS_PAGO.map((m) => <option key={m}>{m}</option>)}</select></Campo>
        <Campo etiqueta="Comprobante"><input className="campo" value={f.comprobante} onChange={(e) => setF({ ...f, comprobante: e.target.value })} placeholder="Boleta / factura" /></Campo>
        <Campo etiqueta="Notas" className="sm:col-span-2"><input className="campo" value={f.notas} onChange={(e) => setF({ ...f, notas: e.target.value })} /></Campo>
      </form>
    </Modal>
  );
}
