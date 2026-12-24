"use client";
// Ruleta de premios para eventos: elegir la ruleta, jugarla y personalizarla.
import { useMemo, useState } from "react";
import clsx from "clsx";
import { Pencil, Plus, Sparkles } from "lucide-react";
import { Boton, Cargando, Encabezado, Modal, useAvisos } from "@/components/admin/ui";
import { usePermissions } from "@/components/admin/Permisos";
import { EditorRuleta, type ProductoRuleta } from "@/components/admin/ruleta/EditorRuleta";
import { Escenario } from "@/components/admin/ruleta/Escenario";
import { Ganadores } from "@/components/admin/ruleta/Ganadores";
import { CampoTematica, useTematica } from "@/components/admin/ruleta/TematicaIA";
import { useRuletas } from "@/components/admin/ruleta/useRuletas";
import { sb } from "@/lib/consultas";
import { hoyPeru } from "@/lib/formato";
import { req, useDatos } from "@/lib/useDatos";
import { desdePlantilla, PLANTILLAS, ruletaInicial, temaDe, type Giro, type Ruleta } from "@/lib/ruleta";
import type { EventoWeb } from "@/lib/tipos";

const CLAVE_ULTIMA = "fyp:ruleta-ultima";
const ahora = () => new Date().toISOString();

export default function RuletaPagina() {
  const avisar = useAvisos();
  const { perfil, rol } = usePermissions();
  const { ruletas, giros, pendientes, estado, detalle, guardarRuleta, guardarGiro, borrarGiros, eliminarRuleta } = useRuletas(perfil?.id ?? "");
  // Solo ayudan a personalizar: si no cargan, la ruleta igual funciona
  const eventos = useDatos(async () => req(await sb().from("eventos_web").select("*").order("fecha")) as EventoWeb[]).datos ?? [];
  const productos = useDatos(async () => req(await sb().from("productos").select("id,nombre,nombre_corto,color_hex,imagen_url").eq("activo", true).order("orden")) as ProductoRuleta[]).datos ?? [];
  const [elegida, setElegida] = useState<string | null>(null);
  const [ultima] = useState(() => { try { return localStorage.getItem(CLAVE_ULTIMA); } catch { return null; } });
  const [editor, setEditor] = useState<{ ruleta: Ruleta; nueva: boolean } | null>(null);
  const [plantillas, setPlantillas] = useState(false);
  const [tematica, setTematica] = useState<string | null>(null);
  /** Cómo estaba la ruleta antes de cambiarle la temática, para volver */
  const [anterior, setAnterior] = useState<Ruleta | null>(null);
  const { crear, creando } = useTematica();

  const hoy = hoyPeru();
  const deHoy = eventos.filter((e) => e.fecha <= hoy && (e.fecha_fin ?? e.fecha) >= hoy);
  const ruleta = useMemo(() => ruletas?.find((r) => r.id === elegida) ?? ruletas?.find((r) => deHoy.some((e) => e.id === r.evento_id))
    ?? ruletas?.find((r) => r.id === ultima) ?? ruletas?.[0],
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [ruletas, elegida, ultima, eventos]);
  if (!ruletas || !ruleta) return <Cargando />;

  const elegir = (id: string) => { setElegida(id); try { localStorage.setItem(CLAVE_ULTIMA, id); } catch { /* sin recordar */ } };
  function guardar(r: Ruleta, aviso: string) {
    if (editor) setAnterior(null);
    try { guardarRuleta(r); } catch { return avisar("error", "Este navegador no deja guardar la ruleta."); }
    elegir(r.id);
    setEditor(null);
    avisar("ok", aviso);
  }
  const marcar = (g: Giro) => { try { guardarGiro(g); } catch { avisar("error", "Este navegador no deja guardar el cambio."); } };
  function borrar(ids: string[]) {
    try { borrarGiros(ids); } catch { return avisar("error", "Este navegador no deja guardar el cambio."); }
    avisar("ok", "Borrado de la ruleta");
  }
  const evento = eventos.find((e) => e.id === ruleta.evento_id)?.nombre ?? "";
  // El evento de hoy o el más cercano de la semana, si todavía no tiene su ruleta
  const semana = new Date(Date.parse(hoy) + 7 * 86_400_000).toISOString().slice(0, 10);
  const proximo = eventos.find((e) => e.activo && (e.fecha_fin ?? e.fecha) >= hoy && e.fecha <= semana && !ruletas.some((r) => r.evento_id === e.id));
  function ponerTematica(t: string) {
    void crear(t, ruleta!, (aplicar) => { setAnterior(ruleta!); setTematica(null); guardar(aplicar(ruleta!), "Temática lista"); });
  }
  function crearParaEvento(e: EventoWeb) {
    // Mismos premios de la ruleta actual, con su propia cuenta y su propia lista de ganadores
    const base: Ruleta = { ...(ruleta!.modo === "NOMBRES" ? ruletaInicial() : ruleta!), id: crypto.randomUUID(), evento_id: e.id, desde: ahora() };
    void crear(e.nombre, base, (aplicar) => { setAnterior(null); guardar(aplicar(base), `Ruleta lista para ${e.nombre}`); });
  }
  const vigentes = eventos.filter((e) => (e.fecha_fin ?? e.fecha) >= hoy || e.id === editor?.ruleta.evento_id);

  return (
    <div className="mx-auto max-w-7xl">
      <Encabezado titulo="Ruleta de premios" acciones={<>
        <Boton variante="secundario" onClick={() => setPlantillas(true)}><Plus className="h-4 w-4" /> Nueva ruleta</Boton>
        <Boton variante="secundario" onClick={() => setTematica(ruleta.propio?.tematica ?? evento)}><Sparkles className="h-4 w-4" /> Temática con IA</Boton>
        <Boton onClick={() => setEditor({ ruleta, nueva: false })}><Pencil className="h-4 w-4" /> Personalizar</Boton>
      </>} />

      {proximo && (
        <div className="mb-4 flex flex-col gap-3 rounded-2xl bg-tinta p-4 text-white sm:flex-row sm:items-center sm:justify-between">
          <p><b className="font-display text-lg">{proximo.nombre}</b> <span className="text-white/80">{proximo.fecha <= hoy ? "es hoy" : `es el ${proximo.fecha.split("-").reverse().slice(0, 2).join("/")}`} y no tiene su ruleta. La IA la prepara con tus premios actuales.</span></p>
          <Boton className="min-h-11 shrink-0 !bg-oro !text-tinta" cargando={creando} disabled={creando} onClick={() => crearParaEvento(proximo)}><Sparkles className="h-4 w-4" /> {creando ? "Creando…" : "Crear su ruleta"}</Boton>
        </div>
      )}
      {anterior?.id === ruleta.id && <p className="mb-3 text-sm text-slate-600">Temática aplicada. <button type="button" className="min-h-11 font-semibold text-tinta underline underline-offset-4" onClick={() => { guardar({ ...anterior, desde: ruleta.desde }, "Volvió el diseño anterior"); setAnterior(null); }}>Volver al diseño anterior</button></p>}

      {ruletas.length > 1 && (
        <div role="group" aria-label="Elegir ruleta" className="sin-barra -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:px-0">
          {ruletas.map((r) => (
            <button key={r.id} type="button" aria-pressed={r.id === ruleta.id} onClick={() => elegir(r.id)}
              className={clsx("h-11 shrink-0 touch-manipulation rounded-full px-5 text-sm font-bold transition-colors", r.id === ruleta.id ? "bg-tinta text-white" : "bg-white text-slate-700 hover:bg-slate-200")}>{r.nombre}</button>
          ))}
        </div>
      )}

      {/* La key reinicia el turno al cambiar de ruleta */}
      <Escenario key={ruleta.id} ruleta={ruleta} giros={giros} evento={evento} onGiro={guardarGiro} onEditar={() => setEditor({ ruleta, nueva: false })} />

      {estado === "equipo" && <p className="mt-3 text-sm text-slate-600">Todo se guarda en este equipo.{rol === "ADMIN" && " Para verlo también en otros, aplica la migración 29 en Supabase."}</p>}
      {(estado === "sin-senal" || estado === "error") && pendientes > 0 && <p role="status" className="mt-3 text-sm font-medium text-amber-900">
        {estado === "sin-senal" ? "Sin señal. Sigue jugando: lo guardado en este equipo se sube solo al volver." : `Guardado en este equipo; no se pudo subir: ${detalle}`}</p>}

      <Ganadores ruleta={ruleta} giros={giros} onEntregar={marcar} onBorrar={borrar} onReiniciar={() => guardar({ ...ruleta, desde: ahora() }, "Listo, la ruleta empieza de nuevo")} />

      <Modal abierto={tematica !== null} onCerrar={() => setTematica(null)} titulo="Temática con IA">
        <CampoTematica valor={tematica ?? ""} onCambiar={setTematica} creando={creando} onCrear={ponerTematica} foco />
      </Modal>

      <Modal abierto={plantillas} onCerrar={() => setPlantillas(false)} titulo="¿Para qué es la ruleta?">
        <ul className="grid gap-3 sm:grid-cols-2">
          {PLANTILLAS.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => { setPlantillas(false); setEditor({ ruleta: desdePlantilla(p, crypto.randomUUID(), ahora()), nueva: true }); }}
                className="h-full w-full rounded-2xl p-4 text-left text-white transition hover:brightness-125 active:scale-[.98] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-oro" style={{ background: temaDe(p.ruleta.tema).fondo }}>
                <span className="mb-3 flex gap-1">{temaDe(p.ruleta.tema).perlas.map((c) => <span key={c} className="h-4 w-4 rounded-full" style={{ background: c }} />)}</span>
                <span className="block font-display text-xl font-extrabold">{p.ruleta.nombre}</span>
                <span className="mt-1 block text-sm text-white/85">{p.detalle}</span>
              </button>
            </li>
          ))}
        </ul>
      </Modal>

      {editor && <EditorRuleta key={`editor-${editor.ruleta.id}`} ruleta={editor.ruleta} nueva={editor.nueva} unica={ruletas.length === 1} eventos={vigentes} productos={productos}
        onGuardar={(r) => guardar(r, "Ruleta guardada")}
        onDuplicar={(r) => setEditor({ ruleta: { ...r, id: crypto.randomUUID(), nombre: `${r.nombre} (copia)`.slice(0, 60), desde: ahora() }, nueva: true })}
        onEliminar={() => { eliminarRuleta(editor.ruleta.id); setElegida(null); setEditor(null); avisar("ok", "Ruleta eliminada"); }}
        onCerrar={() => setEditor(null)} />}
    </div>
  );
}
