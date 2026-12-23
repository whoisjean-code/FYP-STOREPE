"use client";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, ImagePlus, Megaphone, Pencil, Plus, Trash2, X } from "lucide-react";
import { RedactarIA } from "@/components/admin/ia/RedactarIA";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Insignia, Interruptor, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { CampoMarca, EtiquetaMarca, FiltroMarca, useMarcaContenido } from "@/components/admin/Marcas";
import { usePermissions } from "@/components/admin/Permisos";
import { AvisoAprobacion, PendienteAprobacion } from "@/components/admin/AprobacionWeb";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { borrarArchivos, capturarMiniatura, subirArchivo, LIMITE_MB } from "@/lib/storage";
import { anuncioVigente, hoyLima } from "@/lib/anuncios";
import type { AnuncioWeb, FormatoAnuncio } from "@/lib/tipos";

type Form = {
  titulo: string; enlace: string; desde: string; hasta: string; frecuencia: AnuncioWeb["frecuencia"]; activo: boolean;
  imagen_url: string; video_url: string; archivo: File | null; formato: FormatoAnuncio; marca: string;
};
const vacio: Form = { titulo: "", enlace: "", desde: "", hasta: "", frecuencia: "VISITA", activo: true, imagen_url: "", video_url: "", archivo: null, formato: "AUTO", marca: "" };

const FORMATOS: { valor: FormatoAnuncio; etiqueta: string }[] = [
  { valor: "AUTO", etiqueta: "Tamaño original" },
  { valor: "9:16", etiqueta: "9:16 vertical (historia)" },
  { valor: "4:3", etiqueta: "4:3 horizontal" },
  { valor: "1:1", etiqueta: "1:1 cuadrado" },
];
const ASPECTO: Record<FormatoAnuncio, string> = { AUTO: "", "9:16": "aspect-[9/16] object-cover", "4:3": "aspect-[4/3] object-cover", "1:1": "aspect-square object-cover" };
const esVideoArchivo = (f: File | null) => !!f && f.type.startsWith("video/");

/** Formato más parecido a las medidas del archivo (si no se parece a ninguno, tamaño original). */
function formatoSugerido(ancho: number, alto: number): FormatoAnuncio {
  if (!ancho || !alto) return "AUTO";
  const r = ancho / alto;
  const opciones: [FormatoAnuncio, number][] = [["9:16", 9 / 16], ["4:3", 4 / 3], ["1:1", 1]];
  const [mejor, valor] = opciones.reduce((a, b) => (Math.abs(Math.log(r / b[1])) < Math.abs(Math.log(r / a[1])) ? b : a));
  return Math.abs(Math.log(r / valor)) < 0.12 ? mejor : "AUTO";
}
function medirArchivo(f: File): Promise<{ ancho: number; alto: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(f);
    const fin = (ancho: number, alto: number) => { URL.revokeObjectURL(url); resolve({ ancho, alto }); };
    if (esVideoArchivo(f)) {
      const v = document.createElement("video");
      v.preload = "metadata"; v.muted = true;
      v.onloadedmetadata = () => fin(v.videoWidth, v.videoHeight);
      v.onerror = () => fin(0, 0);
      v.src = url;
    } else {
      const i = new Image();
      i.onload = () => fin(i.naturalWidth, i.naturalHeight);
      i.onerror = () => fin(0, 0);
      i.src = url;
    }
  });
}

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const fechaCorta = (s: string) => { const [y, m, d] = s.split("-").map(Number); return `${d} ${MESES[m - 1]} ${y}`; };
const textoFechas = (a: Pick<AnuncioWeb, "desde" | "hasta">) =>
  a.desde && a.hasta ? `Del ${fechaCorta(a.desde)} al ${fechaCorta(a.hasta)}`
    : a.desde ? `Desde el ${fechaCorta(a.desde)}` : a.hasta ? `Hasta el ${fechaCorta(a.hasta)}` : "Sin fecha de fin";

const ENLACE_OK = /^(https?:\/\/|#|\/)/i;

/** Vista previa con el mismo aspecto que el anuncio de la web. */
function VistaPrevia({ src, alt, video, formato }: { src: string; alt: string; video: boolean; formato: FormatoAnuncio }) {
  const ancho = formato === "4:3" ? "max-w-[300px]" : formato === "9:16" ? "max-w-[220px]" : "max-w-[260px]";
  const clase = `block w-full rounded-[1.1rem] bg-white shadow-2xl ${ASPECTO[formato]}`;
  return (
    <div className={`relative mx-auto w-full ${ancho} rounded-3xl bg-slate-800/60 p-5`}>
      <div className="relative">
        {video
          ? <video src={src} className={`${clase} bg-black`} muted loop autoPlay playsInline />
          // eslint-disable-next-line @next/next/no-img-element
          : <img src={src} alt={alt} className={clase} />}
        <span className="absolute -right-3 -top-3 grid h-9 w-9 place-items-center rounded-full border-[3px] border-[#D4AF37] bg-white text-slate-900 shadow-lg ring-4 ring-[#D4AF37]/30">
          <X className="h-4 w-4" strokeWidth={3.2} />
        </span>
      </div>
    </div>
  );
}

export default function AnunciosAdmin() {
  const avisar = useAvisos();
  const editor = usePermissions().rol === "MARKETING";
  const { datos, cargando, recargar } = useDatos(async () =>
    req(await sb().from("anuncios_web").select("*").order("created_at", { ascending: false })) as AnuncioWeb[]);
  const marca = useMarcaContenido("anuncios_web");
  const [modal, setModal] = useState<{ abierto: boolean; a: AnuncioWeb | null }>({ abierto: false, a: null });
  const [f, setF] = useState<Form>(vacio);
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<AnuncioWeb | null>(null);
  const previaVideo = f.archivo ? esVideoArchivo(f.archivo) : !!f.video_url;
  const previa = useMemo(() => (f.archivo ? URL.createObjectURL(f.archivo) : f.video_url || f.imagen_url), [f.archivo, f.imagen_url, f.video_url]);
  useEffect(() => () => { if (f.archivo) URL.revokeObjectURL(previa); }, [f.archivo, previa]);

  useEffect(() => {
    if (!modal.abierto) return;
    const a = modal.a;
    setF(a ? { titulo: a.titulo, enlace: a.enlace ?? "", desde: a.desde ?? "", hasta: a.hasta ?? "", frecuencia: a.frecuencia, activo: a.activo,
      imagen_url: a.imagen_url, video_url: a.tipo === "VIDEO" ? a.video_url ?? "" : "", archivo: null, formato: a.formato ?? "AUTO", marca: a.marca ?? "" } : { ...vacio, desde: hoyLima(), marca: marca.inicial });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal]);

  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const hoy = hoyLima();
  const visibles = datos.filter(marca.pasa);
  const enWeb = anuncioVigente(datos, hoy);

  const estado = (a: AnuncioWeb) => {
    if (enWeb?.id === a.id) return <Insignia color="verde">En la web ahora</Insignia>;
    if (!a.activo) return <Insignia color="gris">Oculto</Insignia>;
    if (a.hasta && a.hasta < hoy) return <Insignia color="gris">Terminó</Insignia>;
    if (a.desde && a.desde > hoy) return <Insignia color="azul">Programado</Insignia>;
    if (a.aprobado === false) return null;
    return <Insignia color="gris">En espera (hay uno más reciente)</Insignia>;
  };

  async function guardar(ev: React.FormEvent) {
    ev.preventDefault();
    if (!f.archivo && !f.imagen_url) return avisar("error", "Sube la imagen o el video del anuncio.");
    if (f.hasta && f.desde && f.hasta < f.desde) return avisar("error", "La fecha final no puede ser antes que la de inicio.");
    const enlace = f.enlace.trim();
    if (enlace && !ENLACE_OK.test(enlace)) return avisar("error", "El enlace debe empezar con https:// (o # para ir a una sección de la web).");
    setGuardando(true);
    const nuevos: string[] = [];
    try {
      let imagen_url = f.imagen_url, imagen_path = modal.a?.imagen_path ?? null;
      let tipo: "IMAGEN" | "VIDEO" = f.video_url ? "VIDEO" : "IMAGEN";
      let video_url: string | null = f.video_url || null, video_path = f.video_url ? modal.a?.video_path ?? null : null;
      if (f.archivo && esVideoArchivo(f.archivo)) {
        // Video: se sube el video y una miniatura (portada mientras carga y foto en la lista)
        const r = await subirArchivo(f.archivo, "anuncios");
        nuevos.push(r.path); tipo = "VIDEO"; video_url = r.url; video_path = r.path;
        const cap = await capturarMiniatura(f.archivo);
        if (!cap) throw new Error("No se pudo sacar la portada del video. Prueba con otro archivo MP4.");
        const t = await subirArchivo(cap, "anuncios", "jpg");
        nuevos.push(t.path); imagen_url = t.url; imagen_path = t.path;
      } else if (f.archivo) {
        const r = await subirArchivo(f.archivo, "anuncios");
        nuevos.push(r.path); tipo = "IMAGEN"; imagen_url = r.url; imagen_path = r.path; video_url = null; video_path = null;
      }
      const fila = { titulo: f.titulo.trim(), enlace: enlace || null, desde: f.desde || null, hasta: f.hasta || null,
        frecuencia: f.frecuencia, activo: f.activo, imagen_url, imagen_path, tipo, video_url, video_path, formato: f.formato, ...marca.fila(f.marca) };
      const r = modal.a ? await sb().from("anuncios_web").update(fila).eq("id", modal.a.id) : await sb().from("anuncios_web").insert(fila);
      if (r.error) throw r.error;
      const viejos = [modal.a?.imagen_path, modal.a?.video_path].filter((x) => x && x !== imagen_path && x !== video_path);
      if (viejos.length) await borrarArchivos(viejos).catch(() => {});
      avisar("ok", editor ? "Anuncio guardado; queda pendiente de aprobación" : "Anuncio guardado" + (f.activo ? "; sale en la web en un minuto" : " (oculto)"));
      setModal({ abierto: false, a: null });
      recargar();
    } catch (e) {
      if (nuevos.length) await borrarArchivos(nuevos).catch(() => {});
      avisar("error", mensajeError(e));
    } finally {
      setGuardando(false);
    }
  }

  async function alternar(a: AnuncioWeb, activo: boolean) {
    const { error } = await sb().from("anuncios_web").update({ activo }).eq("id", a.id);
    if (error) avisar("error", mensajeError(error));
    recargar();
  }

  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("anuncios_web").delete().eq("id", borrar.id);
    if (!error) await borrarArchivos([borrar.imagen_path, borrar.video_path]).catch(() => {});
    setBorrar(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Anuncio eliminado");
    recargar();
  }

  return (
    <>
      <Encabezado titulo="Anuncio Web"
        descripcion="Una imagen o un video promocional que aparece una sola vez cuando el visitante baja por tu web. Si hay varios visibles, sale el más reciente que esté dentro de sus fechas."
        acciones={<Boton onClick={() => setModal({ abierto: true, a: null })}><Plus className="h-4 w-4" /> Nuevo anuncio</Boton>} />
      <AvisoAprobacion filas={datos} tabla="anuncios_web" onCambio={recargar} />
      <FiltroMarca marcas={marca.marcas} valor={marca.marca} onChange={marca.setMarca} />

      <Tarjeta titulo={<h2 className="font-display text-base font-bold">Tus anuncios <span className="font-normal text-slate-400">· {visibles.length}</span></h2>}>
        {visibles.length === 0
          ? <Vacio><Megaphone className="mx-auto mb-2 h-8 w-8 text-slate-300" />{datos.length ? "No hay anuncios de esta marca." : "Aún no hay anuncios."} Crea uno con tu imagen o video y saldrá en la web.</Vacio>
          : (
            <ul className="space-y-2">
              {visibles.map((a) => (
                <li key={a.id} className={`flex flex-wrap items-center gap-4 rounded-xl border bg-white p-3 ${enWeb?.id === a.id ? "border-emerald-300 ring-2 ring-emerald-100" : "border-slate-200"} ${a.activo ? "" : "opacity-60"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.imagen_url} alt="" className="h-20 w-16 shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-cover" />
                  <div className="min-w-[200px] flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="font-semibold">{a.titulo}</p>
                      {estado(a)}
                      <EtiquetaMarca control={marca} fila={a} />
                      <PendienteAprobacion fila={a} tabla="anuncios_web" onCambio={recargar} />
                    </div>
                    <p className="text-sm text-slate-600">{a.tipo === "VIDEO" ? "Video" : "Imagen"} · {a.formato && a.formato !== "AUTO" ? a.formato : "Tamaño original"} · {textoFechas(a)} · {a.frecuencia === "UNA_VEZ" ? "Una sola vez por persona" : "Una vez por visita"}</p>
                    {a.enlace && (
                      <a href={a.enlace} target="_blank" rel="noopener" className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate text-xs text-sky-700 hover:underline">
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{a.enlace}</span>
                      </a>
                    )}
                  </div>
                  <Interruptor activo={a.activo} onChange={(v) => alternar(a, v)} etiqueta={a.activo ? "Visible" : "Oculto"} />
                  <div className="flex">
                    <button onClick={() => setModal({ abierto: true, a })} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => setBorrar(a)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
      </Tarjeta>

      <Modal abierto={modal.abierto} onCerrar={() => !guardando && setModal({ abierto: false, a: null })} titulo={modal.a ? "Editar anuncio" : "Nuevo anuncio"} ancho="max-w-3xl"
        pie={<><Boton variante="secundario" disabled={guardando} onClick={() => setModal({ abierto: false, a: null })}>Cancelar</Boton>
          <Boton type="submit" form="form-anuncio" cargando={guardando}>Guardar</Boton></>}>
        <form id="form-anuncio" onSubmit={guardar} className="grid gap-5 sm:grid-cols-[1fr_260px]">
          <div className="grid content-start gap-4">
            <Campo etiqueta="Nombre del anuncio *" ayuda="Solo lo ves tú; también sirve como descripción de la imagen." accion={<RedactarIA tipo="anuncio" etiqueta="Idea con IA" onUsar={(t) => setF((x) => ({ ...x, titulo: t.split("\n")[0].slice(0, 80) }))} />}>
              <input required className="campo" maxLength={80} value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} placeholder="Ej. Promo Navidad 20% de descuento" />
            </Campo>
            <CampoMarca control={marca} valor={f.marca} onChange={(v) => setF((x) => ({ ...x, marca: v }))} />
            <Campo etiqueta="Imagen o video *" ayuda={`Imagen JPG o PNG, o video MP4 (sale en silencio y en bucle, con botón para activar el sonido). Máximo ${LIMITE_MB} MB.`}>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-50">
                  <ImagePlus className="h-4 w-4" /> {f.archivo || f.imagen_url ? "Cambiar archivo" : "Subir imagen o video"}
                  <input type="file" accept="image/*,video/mp4,video/webm,video/quicktime" className="hidden" onChange={async (e) => {
                    const archivo = e.target.files?.[0] ?? null;
                    if (!archivo) return;
                    const { ancho, alto } = await medirArchivo(archivo);
                    setF((x) => ({ ...x, archivo, formato: formatoSugerido(ancho, alto) }));
                  }} />
                </label>
                {f.archivo && <span className="truncate text-xs text-slate-500">{f.archivo.name}</span>}
              </div>
            </Campo>
            <Campo etiqueta="Formato" ayuda="Elige la forma del anuncio. Al subir un archivo se elige solo el formato más parecido; si no coincide, se recorta para llenar el recuadro.">
              <div className="flex flex-wrap gap-2">
                {FORMATOS.map((o) => (
                  <button key={o.valor} type="button" onClick={() => setF({ ...f, formato: o.valor })}
                    className={`rounded-lg border px-3 py-1.5 text-sm font-semibold ${f.formato === o.valor ? "border-amber-500 bg-amber-50 text-amber-800" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`}>
                    {o.etiqueta}
                  </button>
                ))}
              </div>
            </Campo>
            <Campo etiqueta="Enlace al tocar el anuncio" ayuda="Opcional. Ej. tu WhatsApp (https://wa.me/51…) o una sección de la web (#puntos).">
              <input className="campo" value={f.enlace} onChange={(e) => setF({ ...f, enlace: e.target.value })} placeholder="https://wa.me/51…" />
            </Campo>
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta="Desde"><input type="date" className="campo" value={f.desde} onChange={(e) => setF({ ...f, desde: e.target.value })} /></Campo>
              <Campo etiqueta="Hasta" ayuda="Vacío = hasta que lo ocultes."><input type="date" min={f.desde || undefined} className="campo" value={f.hasta} onChange={(e) => setF({ ...f, hasta: e.target.value })} /></Campo>
            </div>
            <Campo etiqueta="¿Cuántas veces lo ve cada persona?">
              <select className="campo" value={f.frecuencia} onChange={(e) => setF({ ...f, frecuencia: e.target.value as Form["frecuencia"] })}>
                <option value="VISITA">Una vez por visita</option>
                <option value="UNA_VEZ">Una sola vez (no vuelve a salirle)</option>
              </select>
            </Campo>
            <Interruptor activo={f.activo} onChange={(v) => setF({ ...f, activo: v })} etiqueta={f.activo ? "Visible en la web" : "Oculto"} />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700">Así se verá</p>
            {previa ? <VistaPrevia src={previa} alt={f.titulo} video={previaVideo} formato={f.formato} />
              : <div className="grid aspect-[4/5] place-items-center rounded-3xl border-2 border-dashed border-slate-200 text-center text-sm text-slate-400"><span><ImagePlus className="mx-auto mb-1 h-8 w-8" />Sube una imagen o un video</span></div>}
          </div>
        </form>
      </Modal>

      <Confirmar abierto={!!borrar} titulo="Eliminar anuncio" onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se borrará <b>{borrar?.titulo}</b> y su archivo. Para retirarlo por un tiempo usa el interruptor <b>Oculto</b>.</>} />
    </>
  );
}
