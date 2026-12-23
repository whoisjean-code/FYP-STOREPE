"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Link as LinkIcon, MapPin, Pencil, Plus, Store, Trash2, Upload } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Insignia, Interruptor, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { AvisoSoloLectura, usePermissions } from "@/components/admin/Permisos";
import { AvisoAprobacion, PendienteAprobacion } from "@/components/admin/AprobacionWeb";
import { cargarProductos, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { borrarArchivos, subirArchivo } from "@/lib/storage";
import { RUBROS, type PuntoVenta } from "@/lib/tipos";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { agruparPorMarca, marcaDe, marcasDe, productosDe } from "@/lib/marcas";
import { reportePuntosVenta } from "@/lib/pdf/reportes";

type Ubigeo = Record<string, Record<string, string[]>>;

/** Lista oficial de departamentos, provincias y distritos (la misma que usa la web). */
function useUbigeo() {
  const [u, setU] = useState<Ubigeo>({});
  useEffect(() => {
    fetch("/ubigeo-peru.js").then((r) => r.text()).then((t) => {
      try { setU(JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1))); } catch { /* sin lista: se escribe a mano */ }
    }).catch(() => {});
  }, []);
  return u;
}

const ubicacionTexto = (p: Pick<PuntoVenta, "departamento" | "provincia" | "distrito">) =>
  [p.distrito, p.provincia, p.departamento].filter((x, i, a) => x && a.indexOf(x) === i).join(" · ");

type Form = Omit<PuntoVenta, "id" | "orden" | "latitud" | "longitud"> & { latitud: string; longitud: string; archivo: File | null };
const vacio = (skus: string[]): Form => ({ crm_cliente_id: null, nombre_publico: "", rubro: "Cafetería", zona: "El Tambo",
  departamento: "Junín", provincia: "Huancayo", distrito: "El Tambo", etiqueta: "", direccion: "", referencia: "",
  horario: "", google_maps_url: "", latitud: "", longitud: "", imagen_url: "", imagen_path: null, sabores_disponibles: skus, activo: true, archivo: null });

export default function PuntosVentaAdmin() {
  const avisar = useAvisos();
  const { can, rol } = usePermissions();
  const editor = rol === "MARKETING";
  const puedeCrear = can("puntos_venta", "crear");
  const puedeEditar = can("puntos_venta", "editar");
  const puedeEliminar = can("puntos_venta", "eliminar");
  const { datos, cargando, recargar } = useDatos(async () => {
    const [puntos, productos, crm] = await Promise.all([
      sb().from("puntos_venta_web").select("*").order("orden"),
      cargarProductos(),
      sb().from("crm_clientes").select("id,nombre_negocio").order("nombre_negocio"),
    ]);
    return { puntos: req(puntos) as PuntoVenta[], productos, crm: req(crm) as { id: string; nombre_negocio: string }[] };
  });
  const [lista, setLista] = useState<PuntoVenta[]>([]);
  useEffect(() => { if (datos) setLista(datos.puntos); }, [datos]);
  const [modal, setModal] = useState<{ abierto: boolean; p: PuntoVenta | null }>({ abierto: false, p: null });
  const [f, setF] = useState<Form>(vacio([]));
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<PuntoVenta | null>(null);
  const [filtroZona, setFiltroZona] = useState("");
  const ubigeo = useUbigeo();
  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(datos?.productos);

  useEffect(() => {
    if (!modal.abierto || !datos) return;
    const p = modal.p;
    setF(p ? { ...p, provincia: p.provincia ?? "", distrito: p.distrito ?? "", etiqueta: p.etiqueta ?? "", direccion: p.direccion ?? "", referencia: p.referencia ?? "", horario: p.horario ?? "", google_maps_url: p.google_maps_url ?? "",
      imagen_url: p.imagen_url ?? "", latitud: p.latitud?.toString() ?? "", longitud: p.longitud?.toString() ?? "", archivo: null }
      : vacio(datos.productos.filter((x) => x.activo).map((x) => x.sku)));
  }, [modal, datos]);

  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const { productos, crm } = datos;
  const porSku = new Map(productos.map((p) => [p.sku, p]));
  const productosPunto = (p: PuntoVenta) => p.sabores_disponibles.flatMap((s) => porSku.get(s) ?? []);
  const vistos = lista.filter((p) => (!filtroZona || p.departamento === filtroZona) && (!marca || productosPunto(p).some((x) => pasa(marcaDe(x)))));
  const departamentosUsados = [...new Set(lista.map((p) => p.departamento))].sort();
  const provincias = Object.keys(ubigeo[f.departamento] ?? {});
  const distritos = (f.provincia && ubigeo[f.departamento]?.[f.provincia]) || [];

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setGuardando(true);
    let nuevoPath: string | null = null;
    try {
      let imagen_url = f.imagen_url || null, imagen_path = f.imagen_path;
      if (f.archivo) {
        const r = await subirArchivo(f.archivo, "puntos-venta");
        nuevoPath = r.path; imagen_url = r.url; imagen_path = r.path;
      } else if (modal.p && imagen_url !== modal.p.imagen_url) {
        imagen_path = null;
      }
      const lat = f.latitud.trim() ? Number(f.latitud) : null, lng = f.longitud.trim() ? Number(f.longitud) : null;
      const fila = { crm_cliente_id: f.crm_cliente_id || null, nombre_publico: f.nombre_publico.trim(), rubro: f.rubro || null,
        zona: f.distrito || f.provincia || f.departamento, departamento: f.departamento,
        provincia: f.provincia || null, distrito: f.distrito || null, etiqueta: f.etiqueta?.trim() || null,
        direccion: f.direccion?.trim() || null, referencia: f.referencia?.trim() || null, horario: f.horario?.trim() || null,
        google_maps_url: f.google_maps_url?.trim() || null, latitud: lat, longitud: lng, imagen_url, imagen_path,
        sabores_disponibles: f.sabores_disponibles, activo: f.activo };
      if (modal.p) {
        const r = await sb().from("puntos_venta_web").update(fila).eq("id", modal.p.id);
        if (r.error) throw r.error;
        if (modal.p.imagen_path && modal.p.imagen_path !== imagen_path) await borrarArchivos([modal.p.imagen_path]).catch(() => {});
      } else {
        const r = await sb().from("puntos_venta_web").insert({ ...fila, orden: Math.max(0, ...lista.map((x) => x.orden)) + 1 });
        if (r.error) throw r.error;
      }
      avisar("ok", editor ? "Punto de venta guardado; queda pendiente de aprobación" : f.activo ? "Punto de venta publicado en la web" : "Punto de venta guardado (oculto)");
      setModal({ abierto: false, p: null });
      recargar();
    } catch (err) {
      if (nuevoPath) await borrarArchivos([nuevoPath]).catch(() => {});
      avisar("error", mensajeError(err));
    } finally {
      setGuardando(false);
    }
  }

  async function alternar(p: PuntoVenta, activo: boolean) {
    setLista(lista.map((x) => (x.id === p.id ? { ...x, activo } : x)));
    const { error } = await sb().from("puntos_venta_web").update({ activo }).eq("id", p.id);
    if (error) { avisar("error", mensajeError(error)); recargar(); }
  }

  async function mover(id: string, delta: number) {
    const orden = [...lista].sort((a, b) => a.orden - b.orden);
    const i = orden.findIndex((x) => x.id === id), j = i + delta;
    if (j < 0 || j >= orden.length) return;
    [orden[i], orden[j]] = [orden[j], orden[i]];
    const nuevos = orden.map((x, k) => ({ ...x, orden: k + 1 }));
    setLista(nuevos);
    const res = await Promise.all(nuevos.map((x) => sb().from("puntos_venta_web").update({ orden: x.orden }).eq("id", x.id)));
    const err = res.find((r) => r.error)?.error;
    if (err) { avisar("error", mensajeError(err)); recargar(); }
  }

  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("puntos_venta_web").delete().eq("id", borrar.id);
    if (error) { setBorrar(null); return avisar("error", mensajeError(error)); }
    await borrarArchivos([borrar.imagen_path]).catch(() => {});
    setBorrar(null);
    avisar("ok", "Punto de venta eliminado");
    recargar();
  }

  function leerCoordenadas(url: string) {
    const m = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) ?? url.match(/[?&]q(?:uery)?=(-?\d+\.\d+),(-?\d+\.\d+)/);
    return m ? { latitud: m[1], longitud: m[2] } : {};
  }

  return (
    <>
      <Encabezado titulo="Puntos de venta" descripcion={`Conectado a la sección "¿Dónde encontrarnos?" de la web. Desde el CRM puedes publicar un cliente con un clic.`}
        acciones={<>
          <BotonPdf nombre="Puntos_de_venta" generar={() => reportePuntosVenta(vistos.map((p) => ({
            nombre: p.nombre_publico, departamento: p.departamento, provincia: p.provincia, distrito: p.distrito, direccion: p.direccion, horario: p.horario, activo: p.activo })))} />
          {puedeCrear && <Boton onClick={() => setModal({ abierto: true, p: null })}><Plus className="h-4 w-4" /> Nuevo punto de venta</Boton>}
        </>} />
      <AvisoSoloLectura modulo="puntos_venta" texto="Solo lectura · direcciones y horarios de los puntos de venta" />
      <AvisoAprobacion filas={lista} tabla="puntos_venta_web" onCambio={recargar} />

      <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} />
      <Tarjeta titulo={`${lista.filter((p) => p.activo).length} visibles de ${lista.length}`} accion={
        <select className="campo sm:!w-auto sm:!py-1.5" value={filtroZona} onChange={(e) => setFiltroZona(e.target.value)}>
          <option value="">Todos los departamentos</option>{departamentosUsados.map((z) => <option key={z}>{z}</option>)}
        </select>}>
        {vistos.length === 0 ? <Vacio>No hay puntos de venta{marca ? " con esta marca" : ""}{filtroZona ? " en este departamento" : ""}.</Vacio> : (
          <ul className="grid gap-3 md:grid-cols-2">
            {[...vistos].sort((a, b) => a.orden - b.orden).map((p) => (
              <li key={p.id} className={`flex gap-3 rounded-xl border border-slate-200 p-3 ${p.activo ? "" : "opacity-60"}`}>
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-niebla">
                  {p.imagen_url ? <img src={p.imagen_url} alt="" className="h-full w-full object-contain" /> : <Store className="h-8 w-8 text-slate-300" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{p.nombre_publico}</p>
                      <p className="text-xs text-slate-500">{p.rubro ?? "—"} · {ubicacionTexto(p)}{p.crm_cliente_id ? " · vinculado al CRM" : ""}</p>
                      <PendienteAprobacion fila={p} tabla="puntos_venta_web" onCambio={recargar} className="mt-1" />
                    </div>
                    {puedeEditar ? <Interruptor activo={p.activo} onChange={(a) => alternar(p, a)} etiqueta={p.activo ? "Visible" : "Oculto"} />
                      : <Insignia color={p.activo ? "verde" : undefined}>{p.activo ? "Visible" : "Oculto"}</Insignia>}
                  </div>
                  {p.direccion && <p className="mt-1 flex items-center gap-1 truncate text-xs text-slate-600"><MapPin className="h-3.5 w-3.5 shrink-0" />{p.direccion}</p>}
                  {varias && productosPunto(p).length > 0 && <p className="mt-0.5 text-xs font-semibold text-slate-600">{marcasDe(productosPunto(p)).map((m) => m.marca).join(", ")}</p>}
                  {p.horario && <p className="mt-0.5 truncate text-xs text-slate-500">🕒 {p.horario}</p>}
                  <div className="mt-2 flex flex-wrap items-center gap-1">
                    {p.sabores_disponibles.map((s) => porSku.get(s) && <Insignia key={s} color={porSku.get(s)!.color_hex}>{porSku.get(s)!.nombre_corto ?? s}</Insignia>)}
                    <div className="ml-auto flex">
                      {puedeEditar && <>
                        <button onClick={() => mover(p.id, -1)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Subir"><ArrowUp className="h-4 w-4" /></button>
                        <button onClick={() => mover(p.id, 1)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Bajar"><ArrowDown className="h-4 w-4" /></button>
                        <button onClick={() => setModal({ abierto: true, p })} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>
                      </>}
                      {puedeEliminar && <button onClick={() => setBorrar(p)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Tarjeta>

      <Modal abierto={modal.abierto} onCerrar={() => setModal({ abierto: false, p: null })} titulo={modal.p ? `Editar ${modal.p.nombre_publico}` : "Nuevo punto de venta"} ancho="max-w-3xl"
        pie={<><Boton variante="secundario" onClick={() => setModal({ abierto: false, p: null })}>Cancelar</Boton><Boton type="submit" form="form-pv" cargando={guardando}>Guardar</Boton></>}>
        <form id="form-pv" onSubmit={guardar} className="grid gap-3 sm:grid-cols-2">
          <Campo etiqueta="Nombre público de la tienda *" className="sm:col-span-2"><input required className="campo" value={f.nombre_publico} onChange={(e) => setF({ ...f, nombre_publico: e.target.value })} /></Campo>
          <Campo etiqueta="Rubro"><select className="campo" value={f.rubro ?? ""} onChange={(e) => setF({ ...f, rubro: e.target.value })}>{RUBROS.map((r) => <option key={r}>{r}</option>)}</select></Campo>
          <Campo etiqueta="Etiqueta dorada (opcional)" ayuda='Texto sobre el nombre en la web. Vacío = "Punto de venta oficial".'>
            <input className="campo" value={f.etiqueta ?? ""} onChange={(e) => setF({ ...f, etiqueta: e.target.value })} placeholder="Distribuidor de Huancayo" /></Campo>
          <div className="grid gap-3 sm:col-span-2 sm:grid-cols-3">
            <Campo etiqueta="Departamento *">
              <select required className="campo" value={f.departamento} onChange={(e) => setF({ ...f, departamento: e.target.value, provincia: "", distrito: "" })}>
                {(Object.keys(ubigeo).length ? Object.keys(ubigeo) : [f.departamento]).map((d) => <option key={d}>{d}</option>)}
              </select></Campo>
            <Campo etiqueta="Provincia">
              <select className="campo" value={f.provincia ?? ""} onChange={(e) => setF({ ...f, provincia: e.target.value, distrito: "" })}>
                <option value="">Elige la provincia</option>
                {(provincias.length ? provincias : f.provincia ? [f.provincia] : []).map((d) => <option key={d}>{d}</option>)}
              </select></Campo>
            <Campo etiqueta="Distrito">
              <select className="campo" value={f.distrito ?? ""} onChange={(e) => setF({ ...f, distrito: e.target.value })} disabled={!f.provincia}>
                <option value="">Elige el distrito</option>
                {(distritos.length ? distritos : f.distrito ? [f.distrito] : []).map((d) => <option key={d}>{d}</option>)}
              </select></Campo>
          </div>
          <Campo etiqueta="Dirección exacta" className="sm:col-span-2"><input className="campo" value={f.direccion ?? ""} onChange={(e) => setF({ ...f, direccion: e.target.value })} /></Campo>
          <Campo etiqueta="Referencia"><input className="campo" value={f.referencia ?? ""} onChange={(e) => setF({ ...f, referencia: e.target.value })} placeholder="Frente al parque…" /></Campo>
          <Campo etiqueta="Horario de atención"><input className="campo" value={f.horario ?? ""} onChange={(e) => setF({ ...f, horario: e.target.value })} placeholder="Lun–Sáb 9:00 a. m. – 9:00 p. m." /></Campo>
          <Campo etiqueta="Enlace de Google Maps" className="sm:col-span-2" ayuda="En Google Maps: Compartir → Copiar vínculo. Si el enlace trae coordenadas, se llenan solas.">
            <div className="flex items-center gap-2"><LinkIcon className="h-4 w-4 text-slate-400" />
              <input className="campo" value={f.google_maps_url ?? ""} onChange={(e) => setF({ ...f, google_maps_url: e.target.value, ...leerCoordenadas(e.target.value) })} placeholder="https://maps.app.goo.gl/…" /></div>
          </Campo>
          <Campo etiqueta="Latitud (opcional)"><input className="campo" inputMode="decimal" value={f.latitud} onChange={(e) => setF({ ...f, latitud: e.target.value })} placeholder="-12.0464" /></Campo>
          <Campo etiqueta="Longitud (opcional)"><input className="campo" inputMode="decimal" value={f.longitud} onChange={(e) => setF({ ...f, longitud: e.target.value })} placeholder="-75.2137" /></Campo>
          <Campo etiqueta="Logo (cuadrado 1:1, ej. 500×500 px)" className="sm:col-span-2">
            <div className="flex items-center gap-3">
              {(f.archivo || f.imagen_url) && <img src={f.archivo ? URL.createObjectURL(f.archivo) : f.imagen_url!} alt="" className="aspect-square h-16 w-16 rounded-xl border border-slate-200 bg-white p-1 object-contain" />}
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50">
                <Upload className="h-4 w-4" /> Subir foto
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setF({ ...f, archivo: e.target.files?.[0] ?? null })} />
              </label>
              {(f.archivo || f.imagen_url) && <button type="button" className="text-xs font-semibold text-rose-600" onClick={() => setF({ ...f, archivo: null, imagen_url: "" })}>Quitar</button>}
            </div>
          </Campo>
          <div className="space-y-3 sm:col-span-2">
            <span className="etiqueta">Productos disponibles</span>
            {agruparPorMarca(productos.filter((p) => p.activo)).map((g) => (
            <div key={g.clave}>
            {varias && <p className="mb-1.5 text-xs font-semibold text-slate-500">{g.marca}</p>}
            <div className="flex flex-wrap gap-2">
              {productosDe(g).map((p) => {
                const on = f.sabores_disponibles.includes(p.sku);
                return (
                  <button type="button" key={p.id} onClick={() => setF({ ...f, sabores_disponibles: on ? f.sabores_disponibles.filter((s) => s !== p.sku) : [...f.sabores_disponibles, p.sku] })}
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold transition"
                    style={on ? { background: p.color_hex, borderColor: p.color_hex, color: "white" } : { borderColor: "#cbd5e1", color: "#64748b" }}>
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: on ? "white" : p.color_hex }} />{p.nombre_corto ?? p.nombre}
                  </button>
                );
              })}
            </div>
            </div>
            ))}
          </div>
          <Campo etiqueta="Vincular con cliente del CRM">
            <select className="campo" value={f.crm_cliente_id ?? ""} onChange={(e) => setF({ ...f, crm_cliente_id: e.target.value || null })}>
              <option value="">Sin vincular</option>{crm.map((c) => <option key={c.id} value={c.id}>{c.nombre_negocio}</option>)}
            </select>
          </Campo>
          <div className="flex items-end"><Interruptor activo={f.activo} onChange={(a) => setF({ ...f, activo: a })} etiqueta={f.activo ? "Visible en la web" : "Oculto"} /></div>
        </form>
      </Modal>
      <Confirmar abierto={!!borrar} titulo="Eliminar punto de venta" onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se quitará <b>{borrar?.nombre_publico}</b> de la web{borrar?.imagen_path ? " y se borrará su foto de Storage" : ""}. Para retirarlo temporalmente usa el interruptor <b>Oculto</b>.</>} />
    </>
  );
}
