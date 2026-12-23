"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Download, Pencil, Plus, Save } from "lucide-react";
import clsx from "clsx";
import { Boton, Campo, Cargando, Encabezado, Interruptor, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { cargarConfig, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { exportarExcel } from "@/lib/exportar";
import { soles } from "@/lib/formato";
import { HistorialCambios } from "@/components/admin/HistorialCambios";
import { CamposMarcaProducto, FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { agruparPorMarca, lineaDe, marcaDe, productosDe } from "@/lib/marcas";
import type { Configuracion, Producto } from "@/lib/tipos";

type Tab = "empresa" | "catalogo" | "historial" | "respaldo";
const TABS: { id: Tab; txt: string }[] = [
  { id: "empresa", txt: "Empresa & Parámetros" },
  { id: "catalogo", txt: "Catálogo & Marcas" },
  { id: "historial", txt: "Historial de cambios" },
  { id: "respaldo", txt: "Respaldo Excel" },
];
// Datos de contacto fijos de la empresa (no hay columnas para ellos en configuracion_sistema)
const CONTACTO = { telefono: "+1 (267) 440-1343", correo: "fypstorepe@gmail.com", web: "www.fypstore.online" };

export default function Configuracion() {
  return <Suspense fallback={<Cargando />}><Contenido /></Suspense>;
}

function Contenido() {
  const pedida = useSearchParams().get("tab");
  const tab = TABS.find((t) => t.id === pedida)?.id ?? "empresa";
  return (
    <div>
      <Encabezado titulo="Configuración" descripcion="Parámetros del sistema, catálogo de productos y respaldo de datos." />
      <div className="mb-6 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
        {TABS.map((t) => (
          <Link key={t.id} href={`/admin/configuracion?tab=${t.id}`}
            className={clsx("rounded-lg px-4 py-2 text-sm font-semibold transition", tab === t.id ? "bg-marino text-white" : "text-slate-600 hover:bg-slate-100")}>
            {t.txt}
          </Link>
        ))}
      </div>
      {tab === "empresa" ? <Empresa /> : tab === "catalogo" ? <Catalogo /> : tab === "historial" ? <HistorialCambios /> : <Respaldo />}
    </div>
  );
}

function Empresa() {
  const avisar = useAvisos();
  const { datos, cargando, recargar } = useDatos(cargarConfig);
  const [f, setF] = useState<Configuracion | null>(null);
  const [guardando, setGuardando] = useState(false);
  useEffect(() => { if (datos) setF(datos); }, [datos]);
  if ((cargando && !datos) || !f) return <Cargando />;
  const conMeta = Boolean(datos && "meta_ventas_mes" in datos);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (!f) return;
    setGuardando(true);
    const { error } = await sb().from("configuracion_sistema").update({
      tipo_cambio_actual: Number(f.tipo_cambio_actual), unidades_por_caja: Number(f.unidades_por_caja),
      porcentaje_inversor: Number(f.porcentaje_inversor), porcentaje_gestor: 100 - Number(f.porcentaje_inversor),
      whatsapp_oficial: String(f.whatsapp_oficial).replace(/\D/g, ""), updated_at: new Date().toISOString(),
      // La meta solo se guarda si la base ya tiene la columna (migración 19).
      ...(conMeta ? { meta_ventas_mes: Number(f.meta_ventas_mes) > 0 ? Number(f.meta_ventas_mes) : null } : {}),
    }).eq("id", 1);
    setGuardando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Parámetros guardados");
    recargar();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Tarjeta titulo="Parámetros del sistema">
        <form onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Tipo de cambio (S/ por US$)"><input className="campo" type="number" step="0.0001" min="0.0001" required value={f.tipo_cambio_actual} onChange={(e) => setF({ ...f, tipo_cambio_actual: Number(e.target.value) })} /></Campo>
          <Campo etiqueta="Unidades por caja"><input className="campo" type="number" min="1" required value={f.unidades_por_caja} onChange={(e) => setF({ ...f, unidades_por_caja: Number(e.target.value) })} /></Campo>
          <Campo etiqueta="% Inversor"><input className="campo" type="number" step="0.01" min="0" max="100" required value={f.porcentaje_inversor} onChange={(e) => setF({ ...f, porcentaje_inversor: Number(e.target.value), porcentaje_gestor: 100 - Number(e.target.value) })} /></Campo>
          <Campo etiqueta="% Gestor (FYP CORP)" ayuda="Se calcula solo: 100 − % inversor"><input className="campo" value={f.porcentaje_gestor} disabled /></Campo>
          <Campo etiqueta="WhatsApp de la web" ayuda="Número de los botones de WhatsApp de la web pública" className="sm:col-span-2"><input className="campo" inputMode="tel" required value={f.whatsapp_oficial} onChange={(e) => setF({ ...f, whatsapp_oficial: e.target.value })} /></Campo>
          {conMeta && (
            <Campo etiqueta="Meta de ventas del mes (S/)" ayuda="El Resumen muestra el avance y te avisa si el mes va atrasado. Vacío = sin meta" className="sm:col-span-2">
              <input className="campo" type="number" step="0.01" min="0" value={f.meta_ventas_mes ?? ""} onChange={(e) => setF({ ...f, meta_ventas_mes: e.target.value === "" ? null : Number(e.target.value) })} />
            </Campo>
          )}
          <div className="sm:col-span-2"><Boton cargando={guardando}><Save className="h-4 w-4" /> Guardar parámetros</Boton></div>
        </form>
      </Tarjeta>
      <Tarjeta titulo="Datos de la empresa">
        <dl className="space-y-3 text-sm">
          <div><dt className="etiqueta">Teléfono oficial</dt><dd className="font-semibold">{CONTACTO.telefono}</dd></div>
          <div><dt className="etiqueta">Correo</dt><dd className="font-semibold">{CONTACTO.correo}</dd></div>
          <div><dt className="etiqueta">Web</dt><dd className="font-semibold">{CONTACTO.web}</dd></div>
        </dl>
        <p className="mt-4 text-xs text-slate-500">Estos datos son fijos: la tabla configuracion_sistema no tiene columnas para guardarlos.</p>
      </Tarjeta>
    </div>
  );
}

const PRODUCTO_VACIO: Partial<Producto> = { sku: "", nombre: "", marca: "", color_hex: "#0F172A", unidades_por_caja: 24, activo: true };

const numeroONull = (x: unknown) => {
  const t = String(x ?? "").trim().replace(",", ".");
  return t === "" || !Number.isFinite(Number(t)) ? null : Number(t);
};

function Catalogo() {
  const avisar = useAvisos();
  const { datos, cargando, recargar } = useDatos(async () =>
    req(await sb().from("productos").select("*").order("marca").order("orden").order("sku")) as Producto[]);
  const [modal, setModal] = useState<Partial<Producto> | null>(null);
  const [guardando, setGuardando] = useState(false);
  const { marcas, marca, setMarca, pasa } = useFiltroMarca(datos ?? undefined);
  if (cargando && !datos) return <Cargando />;
  const visibles = agruparPorMarca((datos ?? []).filter((p) => pasa(marcaDe(p)))).flatMap(productosDe);
  // Un producto nuevo empieza con la marca que se está viendo
  const nuevo = () => setModal({ ...PRODUCTO_VACIO, ...(marca && visibles[0] ? { marca: visibles[0].marca, fabricante: visibles[0].fabricante } : {}) });
  // Las columnas de precio para distribuidores llegan con la migración 14.
  const tienePreciosDist = Boolean(datos?.length && "minimo_cajas_distribuidor" in datos[0]);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (!modal) return;
    setGuardando(true);
    const fila = {
      sku: modal.sku?.trim().toUpperCase(), nombre: modal.nombre?.trim(), marca: modal.marca?.trim(), fabricante: modal.fabricante?.trim() || null,
      color_hex: modal.color_hex, unidades_por_caja: Number(modal.unidades_por_caja) || 24, activo: Boolean(modal.activo),
      ...(tienePreciosDist ? {
        precio_distribuidor_caja: numeroONull(modal.precio_distribuidor_caja),
        precio_sugerido_unidad: numeroONull(modal.precio_sugerido_unidad),
        minimo_cajas_distribuidor: Math.max(1, Number(modal.minimo_cajas_distribuidor) || 1),
      } : {}),
    };
    const r = modal.id ? await sb().from("productos").update(fila).eq("id", modal.id) : await sb().from("productos").insert(fila);
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    avisar("ok", "Producto guardado");
    setModal(null);
    recargar();
  }

  async function alternar(p: Producto, activo: boolean) {
    const { error } = await sb().from("productos").update({ activo }).eq("id", p.id);
    if (error) return avisar("error", mensajeError(error));
    recargar();
  }

  return (
    <>
      <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} />
      <Tarjeta titulo={`Productos (${visibles.length})`} sinPadding accion={<Boton onClick={nuevo}><Plus className="h-4 w-4" /> Nuevo producto</Boton>}>
        {!datos?.length ? <div className="p-5"><Vacio>No hay productos.</Vacio></div> : (
          <div className="overflow-x-auto"><table className="tabla">
            <thead><tr><th>Color</th><th>SKU</th><th>Nombre</th><th>Marca</th><th className="num">Unid./caja</th>{tienePreciosDist && <><th className="num">Caja distribuidor</th><th className="num">Sugerido c/u</th></>}<th>Activo</th><th /></tr></thead>
            <tbody>{visibles.map((p) => (
              <tr key={p.id}>
                <td><span className="inline-block h-5 w-5 rounded-full border border-slate-200" style={{ background: p.color_hex }} /></td>
                <td className="font-mono text-xs">{p.sku}</td><td className="font-semibold">{p.nombre}</td><td>{marcaDe(p)}{lineaDe(p) && <span className="block text-xs text-slate-500">{lineaDe(p)}</span>}</td>
                <td className="num">{p.unidades_por_caja}</td>
                {tienePreciosDist && <>
                  <td className="num">{p.precio_distribuidor_caja != null ? soles(p.precio_distribuidor_caja) : <span className="text-xs text-slate-400">{p.incluido_en_pack4 ? "Pack" : "Escala"}</span>}</td>
                  <td className="num">{p.precio_sugerido_unidad != null ? soles(p.precio_sugerido_unidad) : <span className="text-xs text-slate-400">—</span>}</td>
                </>}
                <td><Interruptor activo={p.activo} onChange={(v) => alternar(p, v)} /></td>
                <td><button onClick={() => setModal(p)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </Tarjeta>
      <Modal abierto={!!modal} onCerrar={() => setModal(null)} titulo={modal?.id ? "Editar producto" : "Nuevo producto"}
        pie={<><Boton variante="secundario" onClick={() => setModal(null)}>Cancelar</Boton><Boton form="form-producto" cargando={guardando}>Guardar</Boton></>}>
        {modal && (
          <form id="form-producto" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
            <Campo etiqueta="SKU"><input className="campo" required value={modal.sku ?? ""} onChange={(e) => setModal({ ...modal, sku: e.target.value })} /></Campo>
            <Campo etiqueta="Nombre"><input className="campo" required value={modal.nombre ?? ""} onChange={(e) => setModal({ ...modal, nombre: e.target.value })} /></Campo>
            <CamposMarcaProducto productos={datos ?? []} marca={modal.fabricante ?? ""} linea={modal.marca ?? ""}
              onMarca={(v) => setModal({ ...modal, fabricante: v })} onLinea={(v) => setModal({ ...modal, marca: v })} />
            <Campo etiqueta="Unidades por caja"><input className="campo" type="number" min="1" required value={modal.unidades_por_caja ?? 24} onChange={(e) => setModal({ ...modal, unidades_por_caja: Number(e.target.value) })} /></Campo>
            <Campo etiqueta="Color"><input className="h-10 w-full cursor-pointer rounded-lg border border-slate-300" type="color" value={modal.color_hex ?? "#0F172A"} onChange={(e) => setModal({ ...modal, color_hex: e.target.value.toUpperCase() })} /></Campo>
            <Campo etiqueta="Activo"><Interruptor activo={Boolean(modal.activo)} onChange={(v) => setModal({ ...modal, activo: v })} /></Campo>
            {tienePreciosDist && <>
              <p className="sm:col-span-2 mt-2 text-xs font-bold uppercase tracking-wide text-slate-500">Distribuidores</p>
              <Campo etiqueta="Precio por caja (S/)" ayuda="Vacío = escala Pack Distribuidor">
                <input className="campo" inputMode="decimal" value={modal.precio_distribuidor_caja ?? ""} onChange={(e) => setModal({ ...modal, precio_distribuidor_caja: e.target.value as unknown as number })} />
              </Campo>
              <Campo etiqueta="Precio sugerido de reventa c/u (S/)" ayuda="Para el margen del distribuidor. También es el precio en Ventas y Venta rápida, salvo Popping Jacky">
                <input className="campo" inputMode="decimal" value={modal.precio_sugerido_unidad ?? ""} onChange={(e) => setModal({ ...modal, precio_sugerido_unidad: e.target.value as unknown as number })} />
              </Campo>
              <Campo etiqueta="Mínimo de cajas por pedido">
                <input className="campo" type="number" min={1} value={modal.minimo_cajas_distribuidor ?? 1} onChange={(e) => setModal({ ...modal, minimo_cajas_distribuidor: Number(e.target.value) })} />
              </Campo>
            </>}
          </form>
        )}
      </Modal>
    </>
  );
}

function Respaldo() {
  const avisar = useAvisos();
  const [generando, setGenerando] = useState(false);

  async function descargar() {
    setGenerando(true);
    try {
      const [ventas, productos, lotes, crm] = await Promise.all([
        sb().from("ventas").select("*").order("fecha"), sb().from("productos").select("*").order("sku"),
        sb().from("lotes_compras").select("*").order("fecha"), sb().from("crm_clientes").select("*").order("nombre_negocio"),
      ]);
      exportarExcel("Respaldo_FYP_CORP", [
        { nombre: "Ventas", filas: req(ventas) as Record<string, unknown>[] },
        { nombre: "Productos", filas: req(productos) as Record<string, unknown>[] },
        { nombre: "Lotes de compra", filas: req(lotes) as Record<string, unknown>[] },
        { nombre: "CRM Clientes", filas: req(crm) as Record<string, unknown>[] },
      ]);
      avisar("ok", "Respaldo descargado");
    } catch (e) {
      avisar("error", mensajeError(e));
    }
    setGenerando(false);
  }

  return (
    <Tarjeta titulo="Respaldo en Excel">
      <p className="mb-4 text-sm text-slate-600">Descarga un archivo .xlsx con 4 hojas: Ventas, Productos, Lotes de compra y CRM Clientes. Guárdalo en un lugar seguro.</p>
      <Boton onClick={descargar} cargando={generando}><Download className="h-4 w-4" /> Descargar respaldo</Boton>
    </Tarjeta>
  );
}
