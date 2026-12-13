"use client";
import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { Boton, Campo, Interruptor, Modal, mensajeError, useAvisos } from "./ui";
import { sb } from "@/lib/consultas";
import { subirArchivo } from "@/lib/storage";
import type { Producto } from "@/lib/tipos";

const vacio: Partial<Producto> = {
  sku: "", nombre: "", nombre_corto: "", marca: "", fabricante: "", categoria: "Bebidas", presentacion: "",
  descripcion: "", color_hex: "#0F172A", unidades_por_caja: 24, imagen_url: "", stock_inicial: 0,
  stock_minimo: null, incluido_en_pack4: false, orden: 99, activo: true,
};

export function ModalProducto({ abierto, producto, onCerrar, onGuardado }: {
  abierto: boolean; producto: Producto | null; onCerrar: () => void; onGuardado: () => void;
}) {
  const avisar = useAvisos();
  const [f, setF] = useState<Partial<Producto>>(vacio);
  const [guardando, setGuardando] = useState(false);
  const [subiendo, setSubiendo] = useState(false);
  useEffect(() => { if (abierto) setF(producto ?? vacio); }, [abierto, producto]);
  const set = (k: keyof Producto, v: unknown) => setF((x) => ({ ...x, [k]: v }));

  async function subirImagen(archivo: File | undefined) {
    if (!archivo) return;
    setSubiendo(true);
    try {
      const { url } = await subirArchivo(archivo, "productos");
      set("imagen_url", url);
    } catch (e) { avisar("error", mensajeError(e)); }
    setSubiendo(false);
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setGuardando(true);
    const datos = {
      sku: f.sku!.trim().toUpperCase(), nombre: f.nombre!.trim(), nombre_corto: f.nombre_corto?.trim() || null,
      marca: f.marca!.trim(), fabricante: f.fabricante?.trim() || null, categoria: f.categoria?.trim() || "Bebidas",
      presentacion: f.presentacion?.trim() || null, descripcion: f.descripcion?.trim() || null,
      color_hex: f.color_hex, unidades_por_caja: Number(f.unidades_por_caja), imagen_url: f.imagen_url || null,
      stock_inicial: Number(f.stock_inicial ?? 0), stock_minimo: f.stock_minimo === null || f.stock_minimo === undefined || String(f.stock_minimo) === "" ? null : Number(f.stock_minimo),
      incluido_en_pack4: Boolean(f.incluido_en_pack4), orden: Number(f.orden ?? 0), activo: Boolean(f.activo),
    };
    const r = producto
      ? await sb().from("productos").update(datos).eq("id", producto.id)
      : await sb().from("productos").insert(datos);
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    avisar("ok", producto ? "Producto actualizado" : "Producto agregado");
    onGuardado();
    onCerrar();
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo={producto ? `Editar ${producto.nombre}` : "Nuevo producto / marca internacional"} ancho="max-w-3xl"
      pie={<>
        <Boton variante="secundario" onClick={onCerrar}>Cancelar</Boton>
        <Boton type="submit" form="form-producto" cargando={guardando}>Guardar</Boton>
      </>}>
      <form id="form-producto" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="SKU *"><input required className="campo uppercase" value={f.sku ?? ""} onChange={(e) => set("sku", e.target.value)} placeholder="C-A14005" /></Campo>
        <Campo etiqueta="Marca *"><input required className="campo" value={f.marca ?? ""} onChange={(e) => set("marca", e.target.value)} placeholder="POPPING JACKY" /></Campo>
        <Campo etiqueta="Nombre del producto *" className="sm:col-span-2"><input required className="campo" value={f.nombre ?? ""} onChange={(e) => set("nombre", e.target.value)} placeholder="Uva y Té Verde" /></Campo>
        <Campo etiqueta="Nombre corto"><input className="campo" value={f.nombre_corto ?? ""} onChange={(e) => set("nombre_corto", e.target.value)} placeholder="Uva" /></Campo>
        <Campo etiqueta="Fabricante / origen"><input className="campo" value={f.fabricante ?? ""} onChange={(e) => set("fabricante", e.target.value)} placeholder="POSSMEI (Taiwán)" /></Campo>
        <Campo etiqueta="Categoría"><input className="campo" value={f.categoria ?? ""} onChange={(e) => set("categoria", e.target.value)} /></Campo>
        <Campo etiqueta="Presentación"><input className="campo" value={f.presentacion ?? ""} onChange={(e) => set("presentacion", e.target.value)} placeholder="Lata 240 ml" /></Campo>
        <Campo etiqueta="Unidades por caja *"><input required type="number" min={1} className="campo" value={f.unidades_por_caja ?? 24} onChange={(e) => set("unidades_por_caja", e.target.value)} /></Campo>
        <Campo etiqueta="Color identificador">
          <div className="flex gap-2">
            <input type="color" className="h-10 w-14 cursor-pointer rounded border border-slate-300" value={f.color_hex ?? "#0F172A"} onChange={(e) => set("color_hex", e.target.value.toUpperCase())} />
            <input className="campo" value={f.color_hex ?? ""} pattern="#[0-9A-Fa-f]{6}" onChange={(e) => set("color_hex", e.target.value)} />
          </div>
        </Campo>
        <Campo etiqueta="Stock inicial (latas)" ayuda="Latas que ya tenías antes de registrar compras."><input type="number" min={0} className="campo" value={f.stock_inicial ?? 0} onChange={(e) => set("stock_inicial", e.target.value)} /></Campo>
        <Campo etiqueta="Stock mínimo (alerta)" ayuda="Vacío = el de configuración (12)."><input type="number" min={0} className="campo" value={f.stock_minimo ?? ""} onChange={(e) => set("stock_minimo", e.target.value)} /></Campo>
        <Campo etiqueta="Descripción" className="sm:col-span-2"><textarea rows={2} className="campo" value={f.descripcion ?? ""} onChange={(e) => set("descripcion", e.target.value)} /></Campo>
        <Campo etiqueta="Imagen (PNG con fondo transparente)" className="sm:col-span-2">
          <div className="flex items-center gap-3">
            {f.imagen_url && <img src={f.imagen_url} alt="" className="h-16 w-16 rounded-lg bg-slate-50 object-contain" />}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50">
              <Upload className="h-4 w-4" /> {subiendo ? "Subiendo…" : "Subir imagen"}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => subirImagen(e.target.files?.[0])} />
            </label>
            <input className="campo" placeholder="…o pega una URL" value={f.imagen_url ?? ""} onChange={(e) => set("imagen_url", e.target.value)} />
          </div>
        </Campo>
        <div className="flex flex-wrap gap-6 sm:col-span-2">
          <Interruptor activo={Boolean(f.incluido_en_pack4)} onChange={(v) => set("incluido_en_pack4", v)} etiqueta="Forma parte del Pack 4 Sabores" />
          <Interruptor activo={Boolean(f.activo)} onChange={(v) => set("activo", v)} etiqueta="Activo (visible en la web)" />
          <Campo etiqueta="Orden"><input type="number" className="campo w-24" value={f.orden ?? 0} onChange={(e) => set("orden", e.target.value)} /></Campo>
        </div>
      </form>
    </Modal>
  );
}
