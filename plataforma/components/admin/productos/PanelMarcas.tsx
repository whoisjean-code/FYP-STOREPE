"use client";
import { useState } from "react";
import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { Boton, Campo, Modal, Vacio, mensajeError, useAvisos } from "../ui";
import { FotoProducto, TARJETA } from "./piezas";
import type { DatosProductos } from "./datos";
import { sb } from "@/lib/consultas";
import { numero } from "@/lib/formato";
import type { MarcaPanel } from "@/lib/pedidosProveedor";
import type { Producto } from "@/lib/tipos";

type Marca = MarcaPanel<Producto>;

export function PanelMarcas({ datos, editar, onEditar, onNuevoProducto, recargar }: {
  datos: DatosProductos; editar: Marca | "nueva" | null; onEditar: (m: Marca | "nueva" | null) => void; onNuevoProducto: (m: Marca) => void; recargar: () => void;
}) {
  const { marcas, proveedores, stockDe, activado } = datos;
  return (
    <>
      {!marcas.length ? <Vacio>Aún no hay marcas. Agrega la primera con “Nueva marca”.</Vacio> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {marcas.map((m) => {
            const activos = m.productos.filter((p) => p.activo);
            const unidades = activos.reduce((a, p) => a + Math.max(0, stockDe.get(p.id)?.stock_actual ?? 0), 0);
            const prov = proveedores.find((p) => p.id === m.proveedor_id);
            return (
              <article key={m.clave} className={TARJETA}>
                <div className="flex items-start justify-between gap-2 p-4 pb-3">
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-lg font-extrabold">{m.nombre}</h2>
                    <p className="text-sm text-slate-500">{[m.pais, `${m.productos.length} ${m.productos.length === 1 ? "producto" : "productos"}`].filter(Boolean).join(" · ")}</p>
                  </div>
                  {activado && <button type="button" onClick={() => onEditar(m)} aria-label={`Editar ${m.nombre}`} className="-mr-2 -mt-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><Pencil className="h-4 w-4" /></button>}
                </div>
                <div className="flex gap-2 overflow-hidden px-4">
                  {m.productos.slice(0, 4).map((p) => <FotoProducto key={p.id} producto={p} className="h-16 min-w-0 flex-1" />)}
                  {!m.productos.length && <p className="flex h-16 flex-1 items-center justify-center rounded-xl border border-dashed border-slate-300 text-sm text-slate-500">Sin productos todavía</p>}
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-3 px-4 text-sm">
                  <div><dt className="text-xs text-slate-500">En stock</dt><dd className="font-semibold tabular-nums">{numero(unidades)} unidades</dd></div>
                  <div className="min-w-0"><dt className="text-xs text-slate-500">Proveedor</dt>
                    <dd className="truncate font-semibold">{prov?.nombre ?? (activado
                      ? <button type="button" onClick={() => onEditar(m)} className="text-amber-700 underline underline-offset-2">Elegir proveedor</button> : "—")}</dd></div>
                </dl>
                <div className="mt-auto flex gap-2 p-4">
                  {m.productos.length > 0 && <Link href={`/admin/productos?tab=catalogo&marca=${encodeURIComponent(m.clave)}`} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-slate-300 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Ver productos</Link>}
                  <Boton type="button" variante={m.productos.length ? "secundario" : "primario"} className="min-h-11 flex-1" onClick={() => onNuevoProducto(m)}><Plus className="h-4 w-4" /> Producto</Boton>
                </div>
              </article>
            );
          })}
        </div>
      )}
      {editar && <ModalMarca marca={editar === "nueva" ? null : editar} datos={datos} onCerrar={() => onEditar(null)} onGuardado={recargar} />}
    </>
  );
}

function ModalMarca({ marca, datos, onCerrar, onGuardado }: { marca: Marca | null; datos: DatosProductos; onCerrar: () => void; onGuardado: () => void }) {
  const avisar = useAvisos();
  const [f, setF] = useState({ nombre: marca?.nombre ?? "", pais: marca?.pais ?? "", proveedor_id: marca?.proveedor_id ?? "", notas: marca?.notas ?? "" });
  const [guardando, setGuardando] = useState(false);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    const nombre = f.nombre.trim(), pais = f.pais.trim() || null;
    const extra = { proveedor_id: f.proveedor_id || null, notas: f.notas.trim() || null };
    setGuardando(true);
    try {
      if (!marca) {
        const r = await sb().from("marcas").insert({ nombre, pais, ...extra });
        if (r.error) throw r.error;
      } else {
        // Una marca que solo existía en sus productos se crea primero con el nombre que ya tenía
        const r = marca.id
          ? await sb().from("marcas").update(extra).eq("id", marca.id).select("id").single()
          : await sb().from("marcas").insert({ nombre: marca.nombre, pais: marca.pais, ...extra }).select("id").single();
        if (r.error) throw r.error;
        if (nombre !== marca.nombre || pais !== marca.pais) {
          const c = await sb().rpc("renombrar_marca", { p_id: r.data.id, p_nombre: nombre, p_pais: pais });
          if (c.error) throw c.error;
        }
      }
      avisar("ok", marca ? "Marca actualizada" : "Marca agregada. Ahora agrégale productos");
      onCerrar();
    } catch (err) {
      avisar("error", mensajeError(err));
      setGuardando(false);
    }
    onGuardado();
  }
  async function eliminar() {
    if (!marca?.id) return;
    setGuardando(true);
    const { error } = await sb().from("marcas").delete().eq("id", marca.id);
    if (error) { setGuardando(false); return avisar("error", mensajeError(error)); }
    avisar("ok", "Marca eliminada");
    onCerrar();
    onGuardado();
  }

  return (
    <Modal abierto onCerrar={onCerrar} titulo={marca ? `Editar ${marca.nombre}` : "Nueva marca"} ancho="max-w-lg"
      pie={<>
        {marca?.id && !marca.productos.length && <Boton type="button" variante="fantasma" className="mr-auto !text-rose-700" onClick={eliminar} disabled={guardando}>Eliminar</Boton>}
        <Boton type="button" variante="secundario" onClick={onCerrar}>Cancelar</Boton><Boton form="form-marca" cargando={guardando}>Guardar</Boton>
      </>}>
      <form id="form-marca" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Nombre *" ayuda={marca?.productos.length ? "El cambio llega a todos sus productos" : undefined}>
          <input required className="campo" pattern="[^\(\)]+" title="Sin paréntesis" value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} placeholder="POSSMEI" /></Campo>
        <Campo etiqueta="País"><input className="campo" pattern="[^\(\)]*" title="Sin paréntesis" value={f.pais} onChange={(e) => setF({ ...f, pais: e.target.value })} placeholder="Taiwán" /></Campo>
        <Campo etiqueta="Proveedor" className="sm:col-span-2" ayuda={datos.proveedores.length ? "A quién le compras esta marca" : "Primero agrega un proveedor en la opción Proveedores"}>
          <select className="campo" value={f.proveedor_id} onChange={(e) => setF({ ...f, proveedor_id: e.target.value })}>
            <option value="">Sin proveedor</option>
            {datos.proveedores.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>
        </Campo>
        <Campo etiqueta="Notas" className="sm:col-span-2"><textarea rows={2} className="campo" value={f.notas} onChange={(e) => setF({ ...f, notas: e.target.value })} /></Campo>
      </form>
    </Modal>
  );
}
