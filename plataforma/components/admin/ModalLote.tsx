"use client";
import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Boton, Campo, Modal, mensajeError, useAvisos } from "./ui";
import { Tabla } from "./Tabla";
import { sb } from "@/lib/consultas";
import { prorratearFlete } from "@/lib/calculos";
import { hoyPeru, numero, soles, usd } from "@/lib/formato";
import { FiltroMarca, OpcionesProductos } from "./Marcas";
import { esMarcaEscalas } from "@/lib/asistente";
import { claveMarca, marcaDe, marcasDe } from "@/lib/marcas";
import type { Lote, Producto } from "@/lib/tipos";

/** Compra que nace de un pedido a proveedor */
export type LoteInicial = { proveedor: string; notas: string; items: { producto_id: string; cajas: number }[] };

type Det = { producto_id: string; cajas: string; costo_caja_usd: string; fecha_vencimiento: string };

// US$ 26 es el costo por caja de Popping Jacky; el de otras marcas se escribe
const filaVacia = (p?: Producto): Det => ({ producto_id: p?.id ?? "", cajas: "", costo_caja_usd: p && !esMarcaEscalas(p.marca) ? "" : "26", fecha_vencimiento: "" });

export function ModalLote({ abierto, lote, inicial, productos, tipoCambio, igv, onCerrar, onGuardado }: {
  abierto: boolean; lote: Lote | null; inicial?: LoteInicial; productos: Producto[]; tipoCambio: number; igv: number; onCerrar: () => void; onGuardado: () => void;
}) {
  const avisar = useAvisos();
  const [f, setF] = useState({ codigo_lote: "", fecha: hoyPeru(), proveedor: "BOBA CORPORATION S.A.C. (Boba Market+)", factura_ref: "",
    tipo_cambio: String(tipoCambio), flete_total_pen: "0", transportista: "Expreso Marvisur", guia_ref: "", notas: "" });
  const [det, setDet] = useState<Det[]>([]);
  const [guardando, setGuardando] = useState(false);
  // La columna "Vence" solo aparece si la base ya tiene la migración 18 (fecha_vencimiento).
  const [conVence, setConVence] = useState(false);

  const activos = productos.filter((p) => p.activo);
  const marcas = marcasDe(activos);
  /** Marca del lote nuevo: llena la tabla con sus productos */
  const [marca, setMarca] = useState("");
  function elegirMarca(clave: string) {
    setMarca(clave);
    setDet((actual) => {
      const conCajas = actual.filter((d) => Number(d.cajas) > 0);
      return [...conCajas, ...activos.filter((p) => (!clave || claveMarca(marcaDe(p)) === clave) && !conCajas.some((d) => d.producto_id === p.id)).map(filaVacia)];
    });
  }

  useEffect(() => {
    if (!abierto) return;
    sb().from("lote_detalles").select("fecha_vencimiento").limit(1).then(({ error }) => setConVence(!error));
    if (lote) {
      setF({ codigo_lote: lote.codigo_lote, fecha: lote.fecha, proveedor: lote.proveedor, factura_ref: lote.factura_ref ?? "",
        tipo_cambio: String(lote.tipo_cambio), flete_total_pen: String(lote.flete_total_pen), transportista: lote.transportista ?? "",
        guia_ref: lote.guia_ref ?? "", notas: lote.notas ?? "" });
      // Si la migración 18 (vencimientos) aún no está aplicada, se lee sin la fecha.
      const leer = async () => {
        const con = await sb().from("lote_detalles").select("producto_id,cajas,costo_caja_usd,fecha_vencimiento").eq("lote_id", lote.id);
        const r = con.error ? await sb().from("lote_detalles").select("producto_id,cajas,costo_caja_usd").eq("lote_id", lote.id) : con;
        setDet(((r.data ?? []) as { producto_id: string; cajas: number; costo_caja_usd: number; fecha_vencimiento?: string | null }[]).map((d) => ({
          producto_id: d.producto_id, cajas: String(d.cajas), costo_caja_usd: String(d.costo_caja_usd), fecha_vencimiento: d.fecha_vencimiento ?? "" })));
      };
      void leer();
    } else {
      sb().from("lotes_compras").select("id", { count: "exact", head: true }).then(({ count }) =>
        setF((x) => ({ ...x, codigo_lote: `LOTE-${(count ?? 0) + 2}`, tipo_cambio: String(tipoCambio),
          ...(inicial ? { proveedor: inicial.proveedor, notas: inicial.notas } : {}) })));
      if (inicial) {
        setMarca("");
        setDet(inicial.items.map((i) => ({ ...filaVacia(productos.find((p) => p.id === i.producto_id)), producto_id: i.producto_id, cajas: String(i.cajas) })));
        return;
      }
      const delPack = productos.filter((p) => p.activo && p.incluido_en_pack4);
      setMarca(delPack.length ? claveMarca(marcaDe(delPack[0])) : "");
      setDet(delPack.map(filaVacia));
    }
  }, [abierto, lote, inicial, productos, tipoCambio]);

  const tc = Number(f.tipo_cambio) || 0;
  const filas = useMemo(() => det.map((d) => ({
    ...d, unidades_por_caja: productos.find((p) => p.id === d.producto_id)?.unidades_por_caja ?? 24,
    cajasN: Number(d.cajas) || 0, costoN: Number(d.costo_caja_usd) || 0,
  })), [det, productos]);
  const calc = prorratearFlete(filas.map((x) => ({ cajas: x.cajasN, costo_caja_usd: x.costoN, unidades_por_caja: x.unidades_por_caja })), tc, Number(f.flete_total_pen) || 0);
  const tot = calc.reduce((a, c) => ({ latas: a.latas + c.latas, usd: a.usd + c.total_usd, pen: a.pen + c.costo_total_pen }), { latas: 0, usd: 0, pen: 0 });

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    const validos = filas.filter((x) => x.producto_id && x.cajasN > 0);
    if (validos.length === 0) return avisar("error", "Agrega al menos un producto con cajas.");
    if (new Set(validos.map((x) => x.producto_id)).size !== validos.length) return avisar("error", "Hay un producto repetido en el lote.");
    setGuardando(true);
    try {
      const cab = { codigo_lote: f.codigo_lote.trim(), fecha: f.fecha, proveedor: f.proveedor.trim(), factura_ref: f.factura_ref.trim() || null,
        tipo_cambio: tc, flete_total_pen: Number(f.flete_total_pen) || 0, transportista: f.transportista.trim() || null,
        guia_ref: f.guia_ref.trim() || null, notas: f.notas.trim() || null };
      let id = lote?.id;
      if (id) {
        const r = await sb().from("lotes_compras").update(cab).eq("id", id);
        if (r.error) throw r.error;
        const d = await sb().from("lote_detalles").delete().eq("lote_id", id);
        if (d.error) throw d.error;
      } else {
        const r = await sb().from("lotes_compras").insert(cab).select("id").single();
        if (r.error) throw r.error;
        id = r.data.id;
      }
      // La fecha de vencimiento solo se envía si la base ya tiene la columna (migración 18).
      const ins = await sb().from("lote_detalles").insert(validos.map((x) => ({ lote_id: id, producto_id: x.producto_id, cajas: x.cajasN, costo_caja_usd: x.costoN,
        ...(conVence ? { fecha_vencimiento: x.fecha_vencimiento || null } : {}) })));
      if (ins.error) throw ins.error;
      avisar("ok", lote ? "Lote actualizado" : "Lote registrado: el stock ya subió");
      onGuardado();
      onCerrar();
    } catch (err) {
      avisar("error", mensajeError(err));
    } finally {
      setGuardando(false);
    }
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo={lote ? `Editar ${lote.codigo_lote}` : "Registrar compra / importación"} ancho="max-w-5xl"
      pie={<><Boton variante="secundario" onClick={onCerrar}>Cancelar</Boton><Boton type="submit" form="form-lote" cargando={guardando}>Guardar lote</Boton></>}>
      <form id="form-lote" onSubmit={guardar} className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Campo etiqueta="Código de lote *"><input required className="campo" value={f.codigo_lote} onChange={(e) => setF({ ...f, codigo_lote: e.target.value })} /></Campo>
          <Campo etiqueta="Fecha *"><input required type="date" className="campo" value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} /></Campo>
          <Campo etiqueta="Proveedor *" className="lg:col-span-2"><input required className="campo" value={f.proveedor} onChange={(e) => setF({ ...f, proveedor: e.target.value })} /></Campo>
          <Campo etiqueta="N° factura"><input className="campo" value={f.factura_ref} onChange={(e) => setF({ ...f, factura_ref: e.target.value })} placeholder="F001-0008680" /></Campo>
          <Campo etiqueta="Tipo de cambio *"><input required type="number" step="0.001" min="0" className="campo" value={f.tipo_cambio} onChange={(e) => setF({ ...f, tipo_cambio: e.target.value })} /></Campo>
          <Campo etiqueta="Transportista"><input className="campo" value={f.transportista} onChange={(e) => setF({ ...f, transportista: e.target.value })} /></Campo>
          <Campo etiqueta="Guía de remisión"><input className="campo" value={f.guia_ref} onChange={(e) => setF({ ...f, guia_ref: e.target.value })} /></Campo>
          <Campo etiqueta="Flete total (S/)" ayuda="Se prorratea entre todas las latas del lote."><input type="number" step="0.01" min="0" className="campo" value={f.flete_total_pen} onChange={(e) => setF({ ...f, flete_total_pen: e.target.value })} /></Campo>
          <Campo etiqueta="Notas" className="lg:col-span-3"><input className="campo" value={f.notas} onChange={(e) => setF({ ...f, notas: e.target.value })} /></Campo>
        </div>

        {!lote && marcas.length > 1 && (
          <div>
            <span className="etiqueta">Marca de esta compra</span>
            <FiltroMarca marcas={marcas} valor={marca} onChange={elegirMarca} className="" />
          </div>
        )}
        <Tabla className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="tabla">
            <thead><tr><th>Producto</th><th>Cajas</th><th>US$ por caja (con IGV)</th>{conVence && <th>Vence</th>}<th className="num">Base sin IGV</th><th className="num">Total US$</th>
              <th className="num">Mercadería S/</th><th className="num">Flete prorr.</th><th className="num">Costo caja puesto</th><th className="num">Costo lata puesto</th><th /></tr></thead>
            <tbody>
              {filas.map((x, i) => (
                <tr key={i}>
                  <td>
                    <select className="campo !py-1.5" value={x.producto_id} onChange={(e) => setDet(det.map((d, j) => j === i ? { ...d, producto_id: e.target.value } : d))}>
                      <option value="">Elige…</option>
                      <OpcionesProductos productos={productos} texto={(p) => `${p.sku} · ${p.nombre}`} />
                    </select>
                  </td>
                  <td><input type="number" min={0} className="campo !w-20 !py-1.5" value={x.cajas} onChange={(e) => setDet(det.map((d, j) => j === i ? { ...d, cajas: e.target.value } : d))} /></td>
                  <td><input type="number" step="0.01" min={0} className="campo !w-28 !py-1.5" value={x.costo_caja_usd} onChange={(e) => setDet(det.map((d, j) => j === i ? { ...d, costo_caja_usd: e.target.value } : d))} /></td>
                  {conVence && <td><input type="date" className="campo !w-36 !py-1.5" aria-label="Fecha de vencimiento" value={x.fecha_vencimiento} onChange={(e) => setDet(det.map((d, j) => j === i ? { ...d, fecha_vencimiento: e.target.value } : d))} /></td>}
                  <td className="num text-slate-500">{usd(x.costoN / (1 + igv))}</td>
                  <td className="num">{usd(calc[i].total_usd)}</td>
                  <td className="num">{soles(calc[i].mercaderia_pen)}</td>
                  <td className="num">{soles(calc[i].flete_pen)}</td>
                  <td className="num">{soles(calc[i].costo_caja_pen)}</td>
                  <td className="num font-bold">{soles(calc[i].costo_lata_pen, 4)}</td>
                  <td><button type="button" onClick={() => setDet(det.filter((_, j) => j !== i))} className="rounded p-1.5 text-slate-400 hover:text-rose-600" aria-label="Quitar"><Trash2 className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr className="bg-slate-50 font-semibold">
              <td className="px-3 py-2"><Boton type="button" variante="fantasma" onClick={() => setDet([...det, { ...filaVacia(), costo_caja_usd: marcas.length > 1 ? "" : "26" }])}><Plus className="h-4 w-4" /> Producto</Boton></td>
              <td className="px-3">{numero(filas.reduce((a, x) => a + x.cajasN, 0))} cj · {numero(tot.latas)} latas</td><td /><td />{conVence && <td />}
              <td className="num px-3">{usd(tot.usd)}</td><td colSpan={3} className="num px-3">Costo físico total: {soles(tot.pen)}</td>
              <td className="num px-3">{soles(tot.latas ? tot.pen / tot.latas : 0, 4)}</td><td />
            </tr></tfoot>
          </table>
        </Tabla>
      </form>
    </Modal>
  );
}
