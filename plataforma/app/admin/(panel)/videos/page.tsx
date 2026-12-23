"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Film, Link2, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Insignia, Interruptor, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { CampoMarca, EtiquetaMarca, FiltroMarca, useMarcaContenido } from "@/components/admin/Marcas";
import { usePermissions } from "@/components/admin/Permisos";
import { AvisoAprobacion, PendienteAprobacion } from "@/components/admin/AprobacionWeb";
import { PestanasVideos } from "@/components/admin/PestanasVideos";
import { ReproductorVideo } from "@/components/publico/ReproductorVideo";
import { cargarProductos, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { borrarArchivos, capturarMiniatura, subirArchivo, LIMITE_MB } from "@/lib/storage";
import { resolverVideo } from "@/lib/embed";
import { UBICACIONES, type Video } from "@/lib/tipos";

type Form = {
  titulo: string; descripcion: string; etiqueta: string; tipo_fuente: Video["tipo_fuente"]; video_url: string;
  thumbnail_url: string; ubicacion: Video["ubicacion"]; activo: boolean;
  archivo: File | null; miniatura: File | null; marca: string;
};
/** Secciones en el mismo orden y con el mismo nombre que en la web. */
const SECCIONES: { ub: Video["ubicacion"]; titulo: string; ayuda: string; fondo: string }[] = [
  { ub: "GALERIA_SABORES", titulo: "Nuestros videos", ayuda: "Página Popping Jacky, carrusel “Nuestros videos”. Se ven de izquierda a derecha en este orden.", fondo: "bg-[#1f7a45]" },
  { ub: "FERIAS_EVENTOS", titulo: "Eventos", ayuda: "Portada, sección “Llevamos la experiencia a tu evento”, mezclados con las fotos.", fondo: "bg-marino" },
];

const vacio: Form = { titulo: "", descripcion: "", etiqueta: "", tipo_fuente: "ARCHIVO_MP4", video_url: "", thumbnail_url: "",
  ubicacion: "GALERIA_SABORES", activo: true, archivo: null, miniatura: null, marca: "" };

export default function Videos() {
  return <Suspense fallback={<Cargando />}><VideosWeb /></Suspense>;
}

function VideosWeb() {
  // ?tab=eventos (menú Eventos): solo los videos de la sección Eventos de la web
  const soloEventos = useSearchParams().get("tab") === "eventos";
  const secciones = soloEventos ? SECCIONES.filter((s) => s.ub === "FERIAS_EVENTOS") : SECCIONES;
  const avisar = useAvisos();
  const editor = usePermissions().rol === "MARKETING";
  const { datos, cargando, recargar } = useDatos(async () => {
    const [videos, productos] = await Promise.all([
      sb().from("videos_web").select("*").neq("ubicacion", "TIKTOK").order("ubicacion").order("orden"),
      cargarProductos(),
    ]);
    return { videos: req(videos) as Video[], productos };
  });
  const marca = useMarcaContenido("videos_web");
  const [lista, setLista] = useState<Video[]>([]);
  useEffect(() => { if (datos) setLista(datos.videos); }, [datos]);
  const [modal, setModal] = useState<{ abierto: boolean; v: Video | null }>({ abierto: false, v: null });
  const [f, setF] = useState<Form>(vacio);
  const [guardando, setGuardando] = useState<string | null>(null);
  const [borrar, setBorrar] = useState<Video | null>(null);
  const [arrastrando, setArrastrando] = useState<string | null>(null);
  const [vista, setVista] = useState<Video | null>(null);

  useEffect(() => {
    if (!modal.abierto) return;
    const v = modal.v;
    setF(v ? { titulo: v.titulo, descripcion: v.descripcion ?? "", etiqueta: v.etiqueta ?? "", tipo_fuente: v.tipo_fuente, video_url: v.video_url,
      thumbnail_url: v.thumbnail_url ?? "", ubicacion: v.ubicacion, activo: v.activo, archivo: null, miniatura: null, marca: v.marca ?? "" } : { ...vacio, marca: marca.inicial, ubicacion: soloEventos ? "FERIAS_EVENTOS" : vacio.ubicacion });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal, soloEventos]);

  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const etiquetas = [...datos.productos.map((p) => p.nombre_corto ?? p.nombre), "Corporativo", "Reel", "Degustación", "Feria", "Evento"];

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    const editando = modal.v;
    if (f.tipo_fuente === "ARCHIVO_MP4" && !f.archivo && !editando?.video_url) return avisar("error", "Elige el archivo de video.");
    if (f.tipo_fuente === "URL_EXTERNA" && !/^https?:\/\//.test(f.video_url)) return avisar("error", "Pega un enlace válido de TikTok, YouTube o Instagram.");
    const nuevos: string[] = [];
    try {
      let video_url = f.video_url, video_path = editando?.video_path ?? null;
      let thumbnail_url = f.thumbnail_url || null, thumbnail_path = editando?.thumbnail_path ?? null;
      if (f.tipo_fuente === "ARCHIVO_MP4" && f.archivo) {
        setGuardando("Subiendo video…");
        const r = await subirArchivo(f.archivo, "videos");
        nuevos.push(r.path); video_url = r.url; video_path = r.path;
        if (!f.miniatura && (!thumbnail_url || thumbnail_url === editando?.thumbnail_url)) {
          setGuardando("Generando miniatura…");
          const cap = await capturarMiniatura(f.archivo);
          if (cap) { const t = await subirArchivo(cap, "miniaturas", "jpg"); nuevos.push(t.path); thumbnail_url = t.url; thumbnail_path = t.path; }
        }
      }
      if (f.tipo_fuente === "URL_EXTERNA") video_path = null;
      if (f.miniatura) {
        setGuardando("Subiendo miniatura…");
        const t = await subirArchivo(f.miniatura, "miniaturas");
        nuevos.push(t.path); thumbnail_url = t.url; thumbnail_path = t.path;
      } else if (thumbnail_url !== editando?.thumbnail_url && !nuevos.some((p) => p === thumbnail_path)) {
        thumbnail_path = null; // URL pegada a mano
      }
      setGuardando("Guardando…");
      const fila = { titulo: f.titulo.trim(), descripcion: f.descripcion.trim() || null, etiqueta: f.etiqueta.trim() || null,
        tipo_fuente: f.tipo_fuente, video_url, video_path, thumbnail_url, thumbnail_path, ubicacion: f.ubicacion, activo: f.activo, ...marca.fila(f.marca) };
      if (editando) {
        const r = await sb().from("videos_web").update({ ...fila, ...(editando.ubicacion !== f.ubicacion ? { orden: 999 } : {}) }).eq("id", editando.id);
        if (r.error) throw r.error;
        const viejos = [editando.video_path !== video_path ? editando.video_path : null, editando.thumbnail_path !== thumbnail_path ? editando.thumbnail_path : null];
        await borrarArchivos(viejos).catch(() => {});
      } else {
        const orden = Math.max(0, ...lista.filter((v) => v.ubicacion === f.ubicacion).map((v) => v.orden)) + 1;
        const r = await sb().from("videos_web").insert({ ...fila, orden });
        if (r.error) throw r.error;
      }
      avisar("ok", editor ? "Video guardado; queda pendiente de aprobación" : "Video guardado; ya está en la web" + (f.activo ? "" : " (oculto)"));
      setModal({ abierto: false, v: null });
      recargar();
    } catch (err) {
      await borrarArchivos(nuevos).catch(() => {});
      avisar("error", mensajeError(err));
    } finally {
      setGuardando(null);
    }
  }

  async function alternar(v: Video, activo: boolean) {
    setLista(lista.map((x) => (x.id === v.id ? { ...x, activo } : x)));
    const { error } = await sb().from("videos_web").update({ activo }).eq("id", v.id);
    if (error) { avisar("error", mensajeError(error)); recargar(); }
  }

  async function guardarOrden(ubicacion: Video["ubicacion"], ordenados: Video[]) {
    const resto = lista.filter((v) => v.ubicacion !== ubicacion);
    const nuevos = ordenados.map((v, i) => ({ ...v, orden: i + 1 }));
    setLista([...resto, ...nuevos]);
    const res = await Promise.all(nuevos.map((v) => sb().from("videos_web").update({ orden: v.orden }).eq("id", v.id)));
    const err = res.find((r) => r.error)?.error;
    if (err) { avisar("error", mensajeError(err)); recargar(); }
  }

  function mover(ubicacion: Video["ubicacion"], id: string, delta: number) {
    const grupo = lista.filter((v) => v.ubicacion === ubicacion).sort((a, b) => a.orden - b.orden);
    const i = grupo.findIndex((v) => v.id === id), j = i + delta;
    if (j < 0 || j >= grupo.length) return;
    [grupo[i], grupo[j]] = [grupo[j], grupo[i]];
    guardarOrden(ubicacion, grupo);
  }

  function soltar(ubicacion: Video["ubicacion"], destinoId: string) {
    if (!arrastrando || arrastrando === destinoId) return;
    const grupo = lista.filter((v) => v.ubicacion === ubicacion).sort((a, b) => a.orden - b.orden);
    const desde = grupo.findIndex((v) => v.id === arrastrando), hasta = grupo.findIndex((v) => v.id === destinoId);
    if (desde < 0 || hasta < 0) return;
    const [item] = grupo.splice(desde, 1);
    grupo.splice(hasta, 0, item);
    guardarOrden(ubicacion, grupo);
    setArrastrando(null);
  }

  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("videos_web").delete().eq("id", borrar.id);
    if (error) { setBorrar(null); return avisar("error", mensajeError(error)); }
    try { await borrarArchivos([borrar.video_path, borrar.thumbnail_path]); }
    catch (e) { avisar("error", `Video quitado de la web, pero no se pudo limpiar Storage: ${mensajeError(e)}`); }
    setBorrar(null);
    avisar("ok", "Video eliminado");
    recargar();
  }

  const emb = f.tipo_fuente === "URL_EXTERNA" && f.video_url ? resolverVideo(f.video_url) : null;

  return (
    <>
      {!soloEventos && <PestanasVideos />}
      <Encabezado titulo={soloEventos ? "Videos de eventos" : "Videos Web"} descripcion="Lo que publiques aquí aparece al instante en www.fypstore.online. Cada sección se ve igual que en la página. Arrastra o usa las flechas para cambiar el orden; el interruptor muestra u oculta el video."
        acciones={<Boton onClick={() => setModal({ abierto: true, v: null })}><Plus className="h-4 w-4" /> Subir / agregar video</Boton>} />
      <AvisoAprobacion filas={soloEventos ? lista.filter((v) => v.ubicacion === "FERIAS_EVENTOS") : lista} tabla="videos_web" onCambio={recargar} />

      <FiltroMarca marcas={marca.marcas} valor={marca.marca} onChange={marca.setMarca} />
      {marca.marca && <p className="-mt-2 mb-4 text-xs text-slate-500">Para cambiar el orden de los videos, vuelve a “Todas las marcas”.</p>}

      <div className="space-y-6">
        {secciones.map(({ ub, titulo, ayuda, fondo }) => {
          const grupo = lista.filter((v) => v.ubicacion === ub && marca.pasa(v)).sort((a, b) => a.orden - b.orden);
          return (
            <Tarjeta key={ub} titulo={<div><h2 className="font-display text-base font-bold">{titulo} <span className="font-normal text-slate-400">· {grupo.filter((g) => g.activo).length} visibles de {grupo.length}</span></h2>
              <p className="text-xs text-slate-500">{ayuda}</p></div>}>
              {grupo.length === 0 ? <Vacio>No hay videos en esta sección.</Vacio> : (
                <ul className={`grid grid-cols-2 gap-4 rounded-2xl p-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ${fondo}`}>
                  {grupo.map((v, i) => (
                    <li key={v.id} draggable={!marca.marca} onDragStart={() => setArrastrando(v.id)} onDragOver={(e) => e.preventDefault()} onDrop={() => soltar(ub, v.id)}
                      className={`flex flex-col gap-2 transition ${arrastrando === v.id ? "scale-95 opacity-70" : ""}`}>
                      <button onClick={() => setVista(v)} aria-label={`Ver ${v.titulo}`}
                        className={`relative aspect-[9/16] w-full cursor-grab overflow-hidden rounded-2xl border-4 border-white bg-marino shadow-lg ${v.activo ? "" : "opacity-40 grayscale"}`}>
                        {v.thumbnail_url ? <img src={v.thumbnail_url} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <Film className="absolute inset-0 m-auto h-8 w-8 text-white/60" />}
                        <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">{i + 1}</span>
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-10 text-left font-serif text-sm font-bold leading-tight text-white">{v.titulo}</span>
                        {!v.activo && <span className="absolute right-2 top-2 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700">Oculto</span>}
                      </button>
                      <div className="mt-1 empty:hidden"><EtiquetaMarca control={marca} fila={v} /></div>
                      <PendienteAprobacion fila={v} tabla="videos_web" onCambio={recargar} />
                      <div className="flex flex-wrap items-center justify-between gap-y-1 rounded-xl bg-white px-2 py-1 shadow-sm">
                        <Interruptor activo={v.activo} onChange={(a) => alternar(v, a)} etiqueta={v.activo ? "Visible" : "Oculto"} />
                        <div className="flex">
                          <button disabled={i === 0} onClick={() => mover(ub, v.id, -1)} className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30" aria-label="Mover a la izquierda"><ArrowLeft className="h-4 w-4" /></button>
                          <button disabled={i === grupo.length - 1} onClick={() => mover(ub, v.id, 1)} className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30" aria-label="Mover a la derecha"><ArrowRight className="h-4 w-4" /></button>
                          <button onClick={() => setModal({ abierto: true, v })} className="rounded p-1 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>
                          <button onClick={() => setBorrar(v)} className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Tarjeta>
          );
        })}
      </div>

      <Modal abierto={modal.abierto} onCerrar={() => !guardando && setModal({ abierto: false, v: null })} titulo={modal.v ? "Editar video" : "Subir / agregar video"}
        pie={<><Boton variante="secundario" disabled={!!guardando} onClick={() => setModal({ abierto: false, v: null })}>Cancelar</Boton>
          <Boton type="submit" form="form-video" cargando={!!guardando}>{guardando ?? "Guardar"}</Boton></>}>
        <form id="form-video" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 sm:col-span-2">
            {([["ARCHIVO_MP4", "Subir archivo .mp4 / .webm", Upload], ["URL_EXTERNA", "Enlace TikTok / YouTube / Reels", Link2]] as const).map(([k, txt, Ic]) => (
              <button key={k} type="button" onClick={() => setF({ ...f, tipo_fuente: k })}
                className={`flex items-center justify-center gap-2 rounded-md py-2 text-sm font-semibold ${f.tipo_fuente === k ? "bg-white shadow" : "text-slate-500"}`}>
                <Ic className="h-4 w-4" /> {txt}
              </button>
            ))}
          </div>
          {f.tipo_fuente === "ARCHIVO_MP4" ? (
            <Campo etiqueta="Archivo de video" className="sm:col-span-2" ayuda={`Máximo ${LIMITE_MB} MB. Si no subes miniatura, se genera sola del segundo 1.${modal.v?.video_url && !f.archivo ? " Deja vacío para conservar el actual." : ""}`}>
              <input type="file" accept="video/mp4,video/webm" className="campo" onChange={(e) => {
                const a = e.target.files?.[0] ?? null;
                setF({ ...f, archivo: a, titulo: f.titulo || (a?.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ") ?? "") });
              }} />
            </Campo>
          ) : (
            <Campo etiqueta="Enlace del video" className="sm:col-span-2"
              ayuda={emb ? (emb.plataforma === "video" ? "⚠️ No reconozco el enlace; se intentará reproducir como archivo." : `✓ Detectado: ${emb.plataforma}`) : "Ej. https://www.tiktok.com/@fypstorepe/video/…"}>
              <input className="campo" value={f.video_url} onChange={(e) => setF({ ...f, video_url: e.target.value })} placeholder="https://" />
            </Campo>
          )}
          <CampoMarca control={marca} valor={f.marca} onChange={(v) => setF({ ...f, marca: v })} className="sm:col-span-2" />
          <Campo etiqueta="Título *" className="sm:col-span-2"><input required className="campo" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} /></Campo>
          <Campo etiqueta="Descripción corta" className="sm:col-span-2"><input className="campo" maxLength={160} value={f.descripcion} onChange={(e) => setF({ ...f, descripcion: e.target.value })} /></Campo>
          <Campo etiqueta="Etiqueta (sabor o categoría)">
            <input className="campo" list="etiquetas-video" value={f.etiqueta} onChange={(e) => setF({ ...f, etiqueta: e.target.value })} />
            <datalist id="etiquetas-video">{etiquetas.map((t) => <option key={t} value={t} />)}</datalist>
          </Campo>
          <Campo etiqueta="Ubicación en la web">
            <select className="campo" value={f.ubicacion} onChange={(e) => setF({ ...f, ubicacion: e.target.value as Video["ubicacion"] })}>
              {SECCIONES.map(({ ub, titulo }) => <option key={ub} value={ub}>{titulo} ({UBICACIONES[ub]})</option>)}
            </select>
          </Campo>
          <Campo etiqueta="Miniatura (opcional)" className="sm:col-span-2">
            <div className="flex items-center gap-3">
              {(f.miniatura || f.thumbnail_url) && <img src={f.miniatura ? URL.createObjectURL(f.miniatura) : f.thumbnail_url} alt="" className="h-20 w-14 rounded-lg object-cover" />}
              <input type="file" accept="image/*" className="campo" onChange={(e) => setF({ ...f, miniatura: e.target.files?.[0] ?? null })} />
            </div>
          </Campo>
          <div className="sm:col-span-2"><Interruptor activo={f.activo} onChange={(a) => setF({ ...f, activo: a })} etiqueta={f.activo ? "Activo (se muestra en la web)" : "Oculto"} /></div>
        </form>
      </Modal>

      <Modal abierto={!!vista} onCerrar={() => setVista(null)} titulo={vista?.titulo ?? ""} ancho="max-w-md">
        {vista && <div className="overflow-hidden rounded-xl bg-black"><ReproductorVideo video={vista} controles className="aspect-[9/16] w-full" /></div>}
        {vista && <a href={vista.video_url} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-700"><ExternalLink className="h-4 w-4" /> Abrir original</a>}
      </Modal>

      <Confirmar abierto={!!borrar} titulo="Eliminar video" onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se quitará <b>{borrar?.titulo}</b> de la web{borrar?.video_path ? " y se borrarán su archivo y su miniatura de Storage" : ""}. Si solo quieres pausarlo, usa el interruptor <b>Oculto</b>.</>} />
    </>
  );
}
