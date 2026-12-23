"use client";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CalendarClock, Check, Copy, Download, ExternalLink, Film, MessageSquareWarning, Music2, Pencil, Plus, Send, Trash2, Undo2 } from "lucide-react";
import { RedactarIA } from "@/components/admin/ia/RedactarIA";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { CampoMarca, EtiquetaMarca, FiltroMarca, useMarcaContenido } from "@/components/admin/Marcas";
import { usePermissions } from "@/components/admin/Permisos";
import { PestanasVideos } from "@/components/admin/PestanasVideos";
import { ReproductorVideo } from "@/components/publico/ReproductorVideo";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { borrarArchivos, capturarMiniatura, subirArchivo, LIMITE_MB } from "@/lib/storage";
import { AUDIOS, LIMITE_DESCRIPCION, REGLAS, SITUACIONES, faltantes, limpiarHashtags, revisarTexto, situacion, textoParaTikTok,
  type DatosTikTok, type Regla, type Situacion, type TipoAudio } from "@/lib/tiktok";
import type { Video } from "@/lib/tipos";

type Form = {
  titulo: string; descripcion: string; hashtags: string; audio_tipo: TipoAudio | ""; audio_detalle: string;
  fecha_propuesta: string; checklist: Partial<Record<Regla, boolean>>;
  archivo: File | null; portada: File | null; marca: string;
};
const vacio: Form = { titulo: "", descripcion: "", hashtags: "", audio_tipo: "", audio_detalle: "", fecha_propuesta: "", checklist: {}, archivo: null, portada: null, marca: "" };

/** "2026-12-20T19:00" (hora local) ⇄ ISO */
const aLocal = (iso?: string | null) => (iso ? new Date(new Date(iso).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "");
const aISO = (local: string) => (local ? new Date(local).toISOString() : null);
const fecha = (iso?: string | null) => (iso ? new Date(iso).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" }) : "—");

const FILTROS: (Situacion | "TODOS")[] = ["TODOS", "PENDIENTE", "CAMBIOS", "APROBADO", "PROGRAMADO", "PUBLICADO"];

export default function VideosTikTok() {
  const avisar = useAvisos();
  const { rol } = usePermissions();
  const admin = rol === "ADMIN";
  const { datos, cargando, recargar } = useDatos(async () => {
    const r = await sb().from("videos_web").select("*").eq("ubicacion", "TIKTOK").order("created_at", { ascending: false });
    return req(r) as (Video & { created_at: string })[];
  });
  const marca = useMarcaContenido("videos_web");
  const [filtro, setFiltro] = useState<Situacion | "TODOS">("TODOS");
  const [modal, setModal] = useState<{ abierto: boolean; v: Video | null }>({ abierto: false, v: null });
  const [f, setF] = useState<Form>(vacio);
  const [guardando, setGuardando] = useState<string | null>(null);
  const [borrar, setBorrar] = useState<Video | null>(null);
  const [vista, setVista] = useState<Video | null>(null);
  const [accion, setAccion] = useState<{ tipo: "cambios" | "programado" | "publicado"; v: Video } | null>(null);
  const [valor, setValor] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    if (!modal.abierto) return;
    const v = modal.v, d = v?.tiktok ?? {};
    setF(v ? { titulo: v.titulo, descripcion: v.descripcion ?? "", hashtags: d.hashtags ?? "", audio_tipo: d.audio_tipo ?? "",
      audio_detalle: d.audio_detalle ?? "", fecha_propuesta: aLocal(d.fecha_propuesta), checklist: { ...(d.checklist ?? {}) }, archivo: null, portada: null, marca: v.marca ?? "" } : { ...vacio, marca: marca.inicial });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const lista = useMemo(() => (datos ?? []).filter(marca.pasa), [datos, marca.marca]);
  const conteo = useMemo(() => {
    const c: Record<string, number> = { TODOS: lista.length };
    for (const v of lista) { const s = situacion(v); c[s] = (c[s] ?? 0) + 1; }
    return c;
  }, [lista]);

  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const visibles = filtro === "TODOS" ? lista : lista.filter((v) => situacion(v) === filtro);

  // Vista previa de lo que se está editando, para avisos y faltantes en vivo.
  const borrador = {
    titulo: f.titulo, descripcion: f.descripcion,
    thumbnail_url: f.portada || f.archivo || modal.v?.thumbnail_url ? "ok" : null,
    video_url: f.archivo || modal.v?.video_url ? "ok" : "",
    tiktok: { audio_tipo: f.audio_tipo || undefined, audio_detalle: f.audio_detalle, checklist: f.checklist } as DatosTikTok,
  };
  const pendientesForm = faltantes(borrador);
  const avisosForm = revisarTexto([f.titulo, f.descripcion, f.hashtags].join("\n"));

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (pendientesForm.length) return avisar("error", `Falta: ${pendientesForm.join(", ")}.`);
    const editando = modal.v;
    const nuevos: string[] = [];
    try {
      let video_url = editando?.video_url ?? "", video_path = editando?.video_path ?? null;
      let thumbnail_url = editando?.thumbnail_url ?? null, thumbnail_path = editando?.thumbnail_path ?? null;
      if (f.archivo) {
        setGuardando("Subiendo video…");
        const r = await subirArchivo(f.archivo, "tiktok");
        nuevos.push(r.path); video_url = r.url; video_path = r.path;
        if (!f.portada) {
          setGuardando("Generando portada…");
          const cap = await capturarMiniatura(f.archivo);
          if (cap) { const t = await subirArchivo(cap, "tiktok", "jpg"); nuevos.push(t.path); thumbnail_url = t.url; thumbnail_path = t.path; }
        }
      }
      if (f.portada) {
        setGuardando("Subiendo portada…");
        const t = await subirArchivo(f.portada, "tiktok");
        nuevos.push(t.path); thumbnail_url = t.url; thumbnail_path = t.path;
      }
      if (!thumbnail_url) throw new Error("No se pudo generar la portada; súbela a mano.");
      setGuardando("Guardando…");
      const tiktok: DatosTikTok = {
        ...(editando?.tiktok ?? {}),
        audio_tipo: f.audio_tipo || undefined, audio_detalle: f.audio_detalle.trim(), hashtags: limpiarHashtags(f.hashtags),
        fecha_propuesta: aISO(f.fecha_propuesta), checklist: f.checklist,
        estado: editando?.tiktok?.estado ?? "BORRADOR",
      };
      const fila = { titulo: f.titulo.trim(), descripcion: f.descripcion.trim(), etiqueta: "TikTok", tipo_fuente: "ARCHIVO_MP4" as const,
        video_url, video_path, thumbnail_url, thumbnail_path, ubicacion: "TIKTOK" as const, activo: true, tiktok, ...marca.fila(f.marca) };
      const r = editando
        ? await sb().from("videos_web").update(fila).eq("id", editando.id)
        : await sb().from("videos_web").insert({ ...fila, orden: 0 });
      if (r.error) throw r.error;
      if (editando) {
        const viejos = [editando.video_path !== video_path ? editando.video_path : null, editando.thumbnail_path !== thumbnail_path ? editando.thumbnail_path : null];
        await borrarArchivos(viejos).catch(() => {});
      }
      avisar("ok", admin ? "Video guardado" : "Enviado a aprobación");
      setModal({ abierto: false, v: null });
      recargar();
    } catch (err) {
      await borrarArchivos(nuevos).catch(() => {});
      avisar("error", mensajeError(err));
    } finally {
      setGuardando(null);
    }
  }

  async function actualizar(v: Video, cambios: { aprobado?: boolean; tiktok: DatosTikTok }, ok: string) {
    setOcupado(true);
    const { error } = await sb().from("videos_web").update(cambios).eq("id", v.id);
    setOcupado(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", ok);
    setAccion(null);
    recargar();
  }

  const aprobar = (v: Video) => actualizar(v, { aprobado: true, tiktok: { ...(v.tiktok ?? {}), nota_admin: null } }, "Aprobado; ya se puede programar");

  function confirmarAccion() {
    if (!accion) return;
    const { tipo, v } = accion, d = v.tiktok ?? {};
    if (tipo === "cambios") {
      if (!valor.trim()) return avisar("error", "Escribe qué hay que cambiar.");
      return actualizar(v, { aprobado: false, tiktok: { ...d, nota_admin: valor.trim() } }, "Se pidió el cambio a Marketing");
    }
    if (tipo === "programado") {
      if (!valor) return avisar("error", "Elige la fecha y hora.");
      return actualizar(v, { tiktok: { ...d, estado: "PROGRAMADO", fecha_propuesta: aISO(valor) } }, "Marcado como programado");
    }
    if (valor && !/^https:\/\/(www\.|vm\.|vt\.)?tiktok\.com\//.test(valor)) return avisar("error", "Pega el enlace de TikTok (https://www.tiktok.com/…).");
    return actualizar(v, { tiktok: { ...d, estado: "PUBLICADO", enlace_publicado: valor || null } }, "Marcado como publicado");
  }

  async function copiar(v: Video) {
    try { await navigator.clipboard.writeText(textoParaTikTok(v.descripcion, v.tiktok?.hashtags)); avisar("ok", "Descripción y hashtags copiados"); }
    catch { avisar("error", "No se pudo copiar"); }
  }

  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("videos_web").delete().eq("id", borrar.id);
    if (error) { setBorrar(null); return avisar("error", mensajeError(error)); }
    await borrarArchivos([borrar.video_path, borrar.thumbnail_path]).catch(() => {});
    setBorrar(null);
    avisar("ok", "Video eliminado");
    recargar();
  }

  const pendientesAdmin = datos.filter((v) => situacion(v) === "PENDIENTE").length;

  return (
    <>
      <PestanasVideos />
      <Encabezado titulo="Videos de TikTok"
        descripcion={admin
          ? "Marketing prepara cada video con título, descripción, audio y portada. Tú lo apruebas o pides cambios; solo lo aprobado se programa o publica. Nada se publica solo desde aquí."
          : "Prepara cada video con título, descripción, audio y portada, revisa las reglas y envíalo a aprobación. El administrador lo aprueba antes de programarlo o publicarlo."}
        acciones={<Boton onClick={() => setModal({ abierto: true, v: null })}><Plus className="h-4 w-4" /> Nuevo video de TikTok</Boton>} />

      {admin && pendientesAdmin > 0 && (
        <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <b>{pendientesAdmin}</b> video{pendientesAdmin === 1 ? "" : "s"} de TikTok esperan tu aprobación.
        </p>
      )}

      <FiltroMarca marcas={marca.marcas} valor={marca.marca} onChange={marca.setMarca} />
      <div className="mb-4 flex flex-wrap gap-2">
        {FILTROS.map((k) => (
          <button key={k} onClick={() => setFiltro(k)}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${filtro === k ? "bg-marino text-white" : "bg-white text-slate-600 shadow-sm hover:bg-slate-100"}`}>
            {k === "TODOS" ? "Todos" : SITUACIONES[k].texto} · {conteo[k] ?? 0}
          </button>
        ))}
      </div>

      <Tarjeta>
        {visibles.length === 0 ? <Vacio>{datos.length ? "No hay videos con este filtro." : "Aún no hay videos de TikTok. Marketing los sube con “Nuevo video de TikTok”."}</Vacio> : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibles.map((v) => {
              const d = v.tiktok ?? {}, s = situacion(v);
              const avisos = revisarTexto([v.titulo, v.descripcion ?? "", d.hashtags ?? ""].join("\n"));
              const falta = faltantes(v);
              return (
                <li key={v.id} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <button onClick={() => setVista(v)} aria-label={`Ver ${v.titulo}`}
                    className="relative aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-xl bg-marino">
                    {v.thumbnail_url ? <img src={v.thumbnail_url} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <Film className="absolute inset-0 m-auto h-6 w-6 text-white/60" />}
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm">
                    <span className={`self-start rounded-full px-2 py-0.5 text-[11px] font-bold ${SITUACIONES[s].color}`}>{SITUACIONES[s].texto}</span>
                    <span className="empty:hidden"><EtiquetaMarca control={marca} fila={v} /></span>
                    <p className="font-semibold leading-tight">{v.titulo}</p>
                    <p className="line-clamp-3 whitespace-pre-line text-xs text-slate-600">{v.descripcion}</p>
                    {d.hashtags && <p className="truncate text-xs text-sky-700">{d.hashtags}</p>}
                    <p className="flex items-center gap-1 text-xs text-slate-500"><Music2 className="h-3.5 w-3.5" /> {d.audio_tipo ? AUDIOS[d.audio_tipo] : "—"}{d.audio_detalle ? `: ${d.audio_detalle}` : ""}</p>
                    <p className="flex items-center gap-1 text-xs text-slate-500"><CalendarClock className="h-3.5 w-3.5" /> {s === "PROGRAMADO" ? "Programado" : "Propuesto"}: {fecha(d.fecha_propuesta)}</p>
                    {d.nota_admin && s === "CAMBIOS" && <p className="rounded-lg bg-rose-50 px-2 py-1 text-xs text-rose-800"><b>Cambios pedidos:</b> {d.nota_admin}</p>}
                    {(avisos.length > 0 || falta.length > 0) && (
                      <ul className="rounded-lg bg-amber-50 px-2 py-1 text-[11px] text-amber-900">
                        {avisos.map((a) => <li key={a} className="flex gap-1"><AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" /> {a}</li>)}
                        {falta.length > 0 && <li className="flex gap-1"><AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" /> Falta: {falta.join(", ")}.</li>}
                      </ul>
                    )}
                    {d.enlace_publicado && <a href={d.enlace_publicado} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700"><ExternalLink className="h-3.5 w-3.5" /> Ver en TikTok</a>}

                    <div className="mt-auto flex flex-wrap items-center gap-1 pt-1">
                      {admin && (s === "PENDIENTE" || s === "CAMBIOS") && <>
                        <Boton variante="exito" className="!px-2 !py-1 !text-xs" cargando={ocupado} onClick={() => aprobar(v)}><Check className="h-3.5 w-3.5" /> Aprobar</Boton>
                        <Boton variante="secundario" className="!px-2 !py-1 !text-xs" onClick={() => { setValor(d.nota_admin ?? ""); setAccion({ tipo: "cambios", v }); }}><MessageSquareWarning className="h-3.5 w-3.5" /> Pedir cambios</Boton>
                      </>}
                      {admin && s === "APROBADO" && (
                        <Boton variante="secundario" className="!px-2 !py-1 !text-xs" onClick={() => { setValor(aLocal(d.fecha_propuesta)); setAccion({ tipo: "programado", v }); }}><CalendarClock className="h-3.5 w-3.5" /> Ya lo programé</Boton>
                      )}
                      {admin && (s === "APROBADO" || s === "PROGRAMADO") && (
                        <Boton variante="secundario" className="!px-2 !py-1 !text-xs" onClick={() => { setValor(""); setAccion({ tipo: "publicado", v }); }}><Send className="h-3.5 w-3.5" /> Ya se publicó</Boton>
                      )}
                      {admin && (s === "PROGRAMADO" || s === "PUBLICADO") && (
                        <button title="Volver a «Aprobado»" onClick={() => actualizar(v, { tiktok: { ...d, estado: "BORRADOR", enlace_publicado: null } }, "Vuelve a «Aprobado»")}
                          className="rounded p-1 text-slate-500 hover:bg-slate-100" aria-label="Volver a aprobado"><Undo2 className="h-4 w-4" /></button>
                      )}
                      <span className="ml-auto flex">
                        <button title="Copiar descripción y hashtags" onClick={() => copiar(v)} className="rounded p-1 text-slate-500 hover:bg-slate-100" aria-label="Copiar texto"><Copy className="h-4 w-4" /></button>
                        <a title="Descargar video" href={v.video_url} download target="_blank" rel="noopener" className="rounded p-1 text-slate-500 hover:bg-slate-100" aria-label="Descargar video"><Download className="h-4 w-4" /></a>
                        {(admin || s !== "PUBLICADO") && <button title="Editar" onClick={() => setModal({ abierto: true, v })} className="rounded p-1 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>}
                        <button title="Eliminar" onClick={() => setBorrar(v)} className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Tarjeta>

      <Modal abierto={modal.abierto} onCerrar={() => !guardando && setModal({ abierto: false, v: null })} titulo={modal.v ? "Editar video de TikTok" : "Nuevo video de TikTok"}
        pie={<><Boton variante="secundario" disabled={!!guardando} onClick={() => setModal({ abierto: false, v: null })}>Cancelar</Boton>
          <Boton type="submit" form="form-tiktok" cargando={!!guardando} disabled={pendientesForm.length > 0}>{guardando ?? (admin ? "Guardar" : "Enviar a aprobación")}</Boton></>}>
        <form id="form-tiktok" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Video (vertical 9:16, sin marcas de agua)" className="sm:col-span-2"
            ayuda={`Máximo ${LIMITE_MB} MB.${modal.v?.video_url && !f.archivo ? " Deja vacío para conservar el actual." : ""}`}>
            <input type="file" accept="video/mp4,video/webm,video/quicktime" className="campo" onChange={(e) => {
              const a = e.target.files?.[0] ?? null;
              setF({ ...f, archivo: a, titulo: f.titulo || (a?.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ") ?? "") });
            }} />
          </Campo>
          <Campo etiqueta="Título (texto de la portada) *" className="sm:col-span-2">
            <input className="campo" maxLength={90} value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} />
          </Campo>
          <CampoMarca control={marca} valor={f.marca} onChange={(v) => setF((x) => ({ ...x, marca: v }))} className="sm:col-span-2" />
          <Campo etiqueta="Descripción *" className="sm:col-span-2" accion={<RedactarIA tipo="tiktok" etiqueta="Escribir con IA" pedidoInicial={f.titulo ? `Video: ${f.titulo}` : ""} onUsar={(t) => {
            const tags = (t.match(/#[\p{L}\p{N}_]+/gu) ?? []).join(" ");
            const desc = t.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/[ \t]+\n/g, "\n").trim().slice(0, LIMITE_DESCRIPCION);
            setF((x) => ({ ...x, descripcion: desc, hashtags: tags || x.hashtags }));
          }} />} ayuda={`${f.descripcion.length} / ${LIMITE_DESCRIPCION}. Sin enlaces, teléfonos ni precios; para contacto: “escríbenos por mensaje”.`}>
            <textarea className="campo min-h-24" maxLength={LIMITE_DESCRIPCION} value={f.descripcion} onChange={(e) => setF({ ...f, descripcion: e.target.value })} />
          </Campo>
          <Campo etiqueta="Hashtags" className="sm:col-span-2" ayuda={f.hashtags ? `Quedará: ${limpiarHashtags(f.hashtags) || "—"}` : "Ej. #poppingjacky #boba #huancayo"}>
            <input className="campo" value={f.hashtags} onChange={(e) => setF({ ...f, hashtags: e.target.value })} />
          </Campo>
          <Campo etiqueta="Audio *">
            <select className="campo" value={f.audio_tipo} onChange={(e) => setF({ ...f, audio_tipo: e.target.value as TipoAudio | "" })}>
              <option value="">Elige…</option>
              {(Object.keys(AUDIOS) as TipoAudio[]).map((k) => <option key={k} value={k}>{AUDIOS[k]}</option>)}
            </select>
          </Campo>
          <Campo etiqueta={f.audio_tipo === "MUSICA_COMERCIAL" ? "Canción (nombre exacto) *" : "Detalle del audio"}>
            <input className="campo" value={f.audio_detalle} onChange={(e) => setF({ ...f, audio_detalle: e.target.value })}
              placeholder={f.audio_tipo === "MUSICA_COMERCIAL" ? "Nombre en la biblioteca" : "Ej. voz de Daniela"} />
          </Campo>
          <Campo etiqueta="Portada" ayuda="Si no subes una, se toma el segundo 1 del video.">
            <div className="flex items-center gap-3">
              {(f.portada || modal.v?.thumbnail_url) && <img src={f.portada ? URL.createObjectURL(f.portada) : modal.v?.thumbnail_url ?? ""} alt="" className="h-20 w-12 rounded-lg object-cover" />}
              <input type="file" accept="image/*" className="campo" onChange={(e) => setF({ ...f, portada: e.target.files?.[0] ?? null })} />
            </div>
          </Campo>
          <Campo etiqueta="Fecha y hora propuestas">
            <input type="datetime-local" className="campo" value={f.fecha_propuesta} onChange={(e) => setF({ ...f, fecha_propuesta: e.target.value })} />
          </Campo>
          <fieldset className="rounded-xl border border-slate-200 p-3 sm:col-span-2">
            <legend className="px-1 text-sm font-semibold">Reglas de TikTok (marca todas)</legend>
            {(Object.keys(REGLAS) as Regla[]).map((r) => (
              <label key={r} className="flex items-start gap-2 py-1 text-sm">
                <input type="checkbox" className="mt-1" checked={!!f.checklist[r]} onChange={(e) => setF({ ...f, checklist: { ...f.checklist, [r]: e.target.checked } })} />
                {REGLAS[r]}
              </label>
            ))}
          </fieldset>
          {avisosForm.length > 0 && (
            <ul className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900 sm:col-span-2">
              {avisosForm.map((a) => <li key={a} className="flex gap-1"><AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" /> {a}</li>)}
            </ul>
          )}
          {pendientesForm.length > 0 && <p className="text-xs text-slate-500 sm:col-span-2">Para enviar falta: {pendientesForm.join(", ")}.</p>}
        </form>
      </Modal>

      <Modal abierto={!!accion} onCerrar={() => !ocupado && setAccion(null)} ancho="max-w-md"
        titulo={accion?.tipo === "cambios" ? "Pedir cambios a Marketing" : accion?.tipo === "programado" ? "Marcar como programado" : "Marcar como publicado"}
        pie={<><Boton variante="secundario" disabled={ocupado} onClick={() => setAccion(null)}>Cancelar</Boton><Boton cargando={ocupado} onClick={confirmarAccion}>Guardar</Boton></>}>
        {accion?.tipo === "cambios" && (
          <Campo etiqueta="¿Qué hay que cambiar?"><textarea className="campo min-h-24" value={valor} onChange={(e) => setValor(e.target.value)} /></Campo>
        )}
        {accion?.tipo === "programado" && (
          <Campo etiqueta="Fecha y hora en que lo programaste" ayuda="Solo lo anota en el panel; la programación se hace en TikTok o en tu herramienta de redes.">
            <input type="datetime-local" className="campo" value={valor} onChange={(e) => setValor(e.target.value)} />
          </Campo>
        )}
        {accion?.tipo === "publicado" && (
          <Campo etiqueta="Enlace del video en TikTok (opcional)"><input className="campo" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="https://www.tiktok.com/@…/video/…" /></Campo>
        )}
      </Modal>

      <Modal abierto={!!vista} onCerrar={() => setVista(null)} titulo={vista?.titulo ?? ""} ancho="max-w-md">
        {vista && <div className="overflow-hidden rounded-xl bg-black"><ReproductorVideo video={vista} controles className="aspect-[9/16] w-full" /></div>}
      </Modal>

      <Confirmar abierto={!!borrar} titulo="Eliminar video de TikTok" onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se borrará <b>{borrar?.titulo}</b> del panel junto con su archivo y su portada. No borra nada que ya esté publicado en TikTok.</>} />
    </>
  );
}
