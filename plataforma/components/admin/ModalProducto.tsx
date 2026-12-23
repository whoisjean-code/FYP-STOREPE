"use client";
import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { Boton, Campo, Interruptor, Modal, mensajeError, useAvisos } from "./ui";
import { CamposMarcaProducto } from "./Marcas";
import { sb } from "@/lib/consultas";
import { marcaDe } from "@/lib/marcas";
import { subirArchivo } from "@/lib/storage";
import type { Producto } from "@/lib/tipos";

const vacio: Partial<Producto> = {
  sku: "", nombre: "", nombre_corto: "", marca: "", fabricante: "", categoria: "Bebidas", presentacion: "",
  descripcion: "", color_hex: "#0F172A", unidades_por_caja: 24, imagen_url: "", stock_inicial: 0,
  stock_minimo: null, incluido_en_pack4: false, orden: 99, activo: true,
};

const numeroONull = (x: unknown) => {
  const t = String(x ?? "").trim().replace(",", ".");
  return t === "" || !Number.isFinite(Number(t)) ? null : Number(t);
};

export function ModalProducto({ abierto, producto, inicial, productos, onCerrar, onGuardado }: {
  abierto: boolean; producto: Producto | null; /** Datos de partida de un producto nuevo (p. ej. su marca) */ inicial?: Partial<Producto>; productos: Producto[]; onCerrar: () => void; onGuardado: () => void;
}) {
  const avisar = useAvisos();
  const [f, setF] = useState<Partial<Producto>>(vacio);
  const [guardando, setGuardando] = useState(false);
  const [subiendo, setSubiendo] = useState(false);
  useEffect(() => { if (abierto) setF(producto ?? { ...vacio, ...inicial }); }, [abierto, producto, inicial]);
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
      // Sin línea, el producto lleva el nombre de su marca
      marca: f.marca?.trim() || marcaDe({ marca: null, fabricante: f.fabricante }), fabricante: f.fabricante?.trim() || null, categoria: f.categoria?.trim() || "Bebidas",
      presentacion: f.presentacion?.trim() || null, descripcion: f.descripcion?.trim() || null,
      color_hex: f.color_hex, unidades_por_caja: Number(f.unidades_por_caja), imagen_url: f.imagen_url || null,
      stock_inicial: Number(f.stock_inicial ?? 0), stock_minimo: numeroONull(f.stock_minimo),
      incluido_en_pack4: Boolean(f.incluido_en_pack4), orden: Number(f.orden ?? 0), activo: Boolean(f.activo),
      ...(conPrecios ? {
        precio_distribuidor_caja: numeroONull(f.precio_distribuidor_caja), precio_sugerido_unidad: numeroONull(f.precio_sugerido_unidad),
        minimo_cajas_distribuidor: Math.max(1, Number(f.minimo_cajas_distribuidor) || 1),
      } : {}),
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

  // Las columnas de precio para distribuidores llegan con la migración 14
  const conPrecios = productos.length > 0 && "minimo_cajas_distribuidor" in productos[0];

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo={producto ? "Editar producto" : "Nuevo producto"}
      pie={<>
        <Boton variante="secundario" onClick={onCerrar}>Cancelar</Boton>
        <Boton type="submit" form="form-producto" cargando={guardando} disabled={subiendo}>Guardar</Boton>
      </>}>
      <form id="form-producto" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Nombre del producto *" className="sm:col-span-2"><input required className="campo" value={f.nombre ?? ""} onChange={(e) => set("nombre", e.target.value)} placeholder="Uva y Té Verde" /></Campo>
        <CamposMarcaProducto productos={productos} marca={f.fabricante ?? ""} linea={f.marca ?? ""} onMarca={(v) => set("fabricante", v)} onLinea={(v) => set("marca", v)} />
        <Campo etiqueta="Código (SKU) *"><input required className="campo uppercase" value={f.sku ?? ""} onChange={(e) => set("sku", e.target.value)} placeholder="C-A14005" /></Campo>
        <Campo etiqueta="Unidades por caja *"><input required type="number" min={1} className="campo" value={f.unidades_por_caja ?? 24} onChange={(e) => set("unidades_por_caja", e.target.value)} /></Campo>
        {conPrecios && <Campo etiqueta="Precio al público c/u (S/)" ayuda="Popping Jacky usa sus escalas de precio"><input className="campo" inputMode="decimal" value={f.precio_sugerido_unidad ?? ""} onChange={(e) => set("precio_sugerido_unidad", e.target.value)} /></Campo>}
        <Campo etiqueta="Avisar cuando queden" ayuda="Unidades. Vacío = el mínimo general"><input type="number" min={0} className="campo" value={f.stock_minimo ?? ""} onChange={(e) => set("stock_minimo", e.target.value)} /></Campo>
        <div className="sm:col-span-2">
          <span className="etiqueta">Foto</span>
          <div className="flex items-center gap-3">
            {f.imagen_url && <img src={f.imagen_url} alt="" className="h-16 w-16 rounded-lg bg-slate-50 object-contain" />}
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-3.5 text-sm font-semibold focus-within:ring-2 focus-within:ring-slate-400 hover:bg-slate-50">
              <Upload className="h-4 w-4" /> {subiendo ? "Subiendo…" : f.imagen_url ? "Cambiar foto" : "Subir foto"}
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => subirImagen(e.target.files?.[0])} />
            </label>
            <label className="ml-auto flex items-center gap-2 text-sm text-slate-600">Color
              <input type="color" className="h-11 w-12 cursor-pointer rounded-lg border border-slate-300" value={f.color_hex ?? "#0F172A"} onChange={(e) => set("color_hex", e.target.value.toUpperCase())} /></label>
          </div>
        </div>
        <Interruptor activo={Boolean(f.activo)} onChange={(v) => set("activo", v)} etiqueta="A la venta" />
        <details className="group sm:col-span-2">
          <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-slate-700">Más datos</summary>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            {conPrecios && <>
              <Campo etiqueta="Caja para distribuidor (S/)" ayuda="Vacío = escala Pack Distribuidor"><input className="campo" inputMode="decimal" value={f.precio_distribuidor_caja ?? ""} onChange={(e) => set("precio_distribuidor_caja", e.target.value)} /></Campo>
              <Campo etiqueta="Mínimo de cajas por distribuidor"><input className="campo" inputMode="numeric" value={f.minimo_cajas_distribuidor ?? 1} onChange={(e) => set("minimo_cajas_distribuidor", e.target.value)} /></Campo>
            </>}
            <Campo etiqueta="Nombre corto"><input className="campo" value={f.nombre_corto ?? ""} onChange={(e) => set("nombre_corto", e.target.value)} placeholder="Uva" /></Campo>
            <Campo etiqueta="Presentación"><input className="campo" value={f.presentacion ?? ""} onChange={(e) => set("presentacion", e.target.value)} placeholder="Lata 240 ml" /></Campo>
            <Campo etiqueta="Categoría"><input className="campo" value={f.categoria ?? ""} onChange={(e) => set("categoria", e.target.value)} /></Campo>
            <Campo etiqueta="Stock inicial" ayuda="Unidades que ya tenías antes de registrar compras"><input inputMode="numeric" className="campo" value={f.stock_inicial ?? 0} onChange={(e) => set("stock_inicial", e.target.value)} /></Campo>
            <Campo etiqueta="Descripción" className="sm:col-span-2"><textarea rows={2} className="campo" value={f.descripcion ?? ""} onChange={(e) => set("descripcion", e.target.value)} /></Campo>
            <Campo etiqueta="Orden en las listas"><input inputMode="numeric" className="campo" value={f.orden ?? 0} onChange={(e) => set("orden", e.target.value)} /></Campo>
            <Interruptor activo={Boolean(f.incluido_en_pack4)} onChange={(v) => set("incluido_en_pack4", v)} etiqueta="Forma parte del Pack 4 Sabores" />
          </div>
        </details>
      </form>
    </Modal>
  );
}
