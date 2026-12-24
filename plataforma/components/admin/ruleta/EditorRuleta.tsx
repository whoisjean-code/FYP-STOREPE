"use client";
// Personalizar una ruleta: evento, forma de jugar, premios, participantes y diseño, con vista previa en vivo.
import { useMemo, useState } from "react";
import { Copy, Minus, Plus, Trash2, X } from "lucide-react";
import clsx from "clsx";
import { Boton, Campo, Confirmar, Interruptor, Modal, useAvisos } from "../ui";
import { Aro, Centro, Disco } from "./Disco";
import { CampoTematica, useTematica } from "./TematicaIA";
import { conColores } from "@/lib/tematica";
import {
  armarCasillas, aspectoDe, COLORES, estadoOpciones, GRUPO_MAX, GRUPO_MIN, leerNombres, MAX_CASILLAS, MAX_NOMBRES, MODOS, probabilidad, revisar, TEMAS, TIPOS_OPCION,
  type Opcion, type Ruleta, type TipoOpcion,
} from "@/lib/ruleta";
import type { EventoWeb, Producto } from "@/lib/tipos";

export type ProductoRuleta = Pick<Producto, "id" | "nombre" | "nombre_corto" | "color_hex" | "imagen_url">;
type Props = {
  ruleta: Ruleta; nueva: boolean; unica: boolean; eventos: EventoWeb[]; productos: ProductoRuleta[];
  onGuardar: (r: Ruleta) => void; onDuplicar: (r: Ruleta) => void; onEliminar: () => void; onCerrar: () => void;
};

export function EditorRuleta({ ruleta, nueva, unica, eventos, productos, onGuardar, onDuplicar, onEliminar, onCerrar }: Props) {
  const avisar = useAvisos();
  const [r, setR] = useState(ruleta);
  const [requisitos, setRequisitos] = useState(ruleta.requisitos.join("\n"));
  const [nombres, setNombres] = useState(ruleta.nombres.join("\n"));
  const [borrar, setBorrar] = useState(false);
  const [tematica, setTematica] = useState(ruleta.propio?.tematica ?? "");
  const { crear, creando } = useTematica();
  const crearTematica = (t: string) => crear(t, r, (aplicar) => setR(aplicar));
  const aspecto = useMemo(() => aspectoDe(r), [r]);
  const poner = (x: Partial<Ruleta>) => setR((a) => ({ ...a, ...x }));
  const ponerOpcion = (id: string, x: Partial<Opcion>) => setR((a) => ({ ...a, opciones: a.opciones.map((o) => (o.id === id ? { ...o, ...x } : o)) }));
  const agregar = (x: Partial<Opcion>) => setR((a) => ({ ...a, opciones: [...a.opciones, {
    id: crypto.randomUUID(), nombre: "", emoji: "🎁", color: COLORES.find((c) => !a.opciones.some((o) => o.color === c)) ?? COLORES[a.opciones.length % COLORES.length], casillas: 1, stock: null, tipo: "PREMIO", ...x }] }));

  const lista = useMemo(() => leerNombres(nombres), [nombres]);
  const actual: Ruleta = { ...r, nombre: r.nombre.trim(), premio: r.premio.trim(), nombres: lista, requisitos: requisitos.split("\n").map((x) => x.trim()).filter(Boolean),
    opciones: r.opciones.map((o) => ({ ...o, nombre: o.nombre.trim() })) };
  const vivas = estadoOpciones({ ...r, nombres: lista }, []);
  const casillas = armarCasillas(vivas);
  const conNombres = r.modo === "NOMBRES";
  const listo = (f: (x: Ruleta) => void) => { const falta = revisar(actual); if (falta) avisar("error", falta); else f(actual); };

  return (
    <>
      <Modal abierto onCerrar={onCerrar} titulo={nueva ? "Nueva ruleta" : "Personalizar ruleta"} ancho="max-w-5xl"
        pie={<>
          {!nueva && <div className="mr-auto flex gap-1">
            <Boton type="button" variante="fantasma" onClick={() => listo(onDuplicar)}><Copy className="h-4 w-4" /> Duplicar</Boton>
            {!unica && <Boton type="button" variante="fantasma" onClick={() => setBorrar(true)}><Trash2 className="h-4 w-4" /> Eliminar</Boton>}
          </div>}
          <Boton type="button" variante="secundario" onClick={onCerrar}>Cancelar</Boton>
          <Boton type="submit" form="form-ruleta">Guardar ruleta</Boton>
        </>}>
        <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-0 lg:self-start">
            <div className="rounded-3xl p-4" style={{ background: aspecto.fondo }}>
              <div className="relative mx-auto aspect-square w-44 lg:w-full">
                <Disco casillas={casillas} ganadora={null} /><Aro aspecto={aspecto} girando={false} />
                <Centro aspecto={aspecto} className="absolute left-1/2 top-1/2 w-1/4 -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
            <p className="mt-2 text-center text-sm text-slate-600">{conNombres ? `${lista.length} de ${MAX_NOMBRES} participantes` : `${casillas.length} de ${MAX_CASILLAS} casillas`}</p>
          </div>

          <form id="form-ruleta" noValidate onSubmit={(e) => { e.preventDefault(); listo(onGuardar); }} className="min-w-0 space-y-7">
            <CampoTematica valor={tematica} onCambiar={setTematica} creando={creando} onCrear={crearTematica} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta="Nombre"><input className="campo" maxLength={60} value={r.nombre} onChange={(e) => poner({ nombre: e.target.value })} placeholder="Ej. Feria universitaria" /></Campo>
              <Campo etiqueta="Evento" ayuda="Se abre sola ese día y toma la temática del evento.">
                <select className="campo" value={r.evento_id ?? ""} onChange={(e) => {
                  poner({ evento_id: e.target.value || null });
                  // Con un evento elegido y sin temática escrita, se crea sola con su nombre
                  const evento = eventos.find((x) => x.id === e.target.value)?.nombre;
                  if (evento && !tematica.trim()) { setTematica(evento); void crearTematica(evento); }
                }}>
                  <option value="">Cualquier evento</option>
                  {eventos.map((e) => <option key={e.id} value={e.id}>{e.nombre} ({e.fecha.split("-").reverse().join("/")})</option>)}
                </select>
              </Campo>
            </div>

            <fieldset>
              <legend className="etiqueta">Cómo se juega</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {MODOS.map((m) => <Eleccion key={m.id} nombre="modo" activa={r.modo === m.id} onElegir={() => poner({ modo: m.id })} titulo={m.titulo} detalle={m.detalle} />)}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
                {r.modo === "GRUPO" && <span className="flex items-center gap-3 text-sm font-semibold">Personas por turno <Contador nombre="personas por turno" valor={r.grupo} min={GRUPO_MIN} max={GRUPO_MAX} onCambiar={(grupo) => poner({ grupo })} /></span>}
                {conNombres
                  ? <Interruptor activo={r.quitarGanador} onChange={(quitarGanador) => poner({ quitarGanador })} etiqueta="El ganador sale de la ruleta" />
                  : <Interruptor activo={r.automatico} onChange={(automatico) => poner({ automatico })} etiqueta="Gira sola al completar el turno" />}
              </div>
            </fieldset>

            {conNombres ? <>
              <Campo etiqueta="Qué se sortea"><input className="campo" maxLength={80} value={r.premio} onChange={(e) => poner({ premio: e.target.value })} placeholder="Ej. 1 caja de Popping Jacky" /></Campo>
              <Campo etiqueta="Participantes" ayuda="Uno por línea. Puedes pegar la lista de comentarios; los repetidos cuentan una vez.">
                <textarea className="campo min-h-48" value={nombres} onChange={(e) => setNombres(e.target.value)} placeholder={"@ana.perez\n@luis_h\nRosa Quispe"} />
              </Campo>
            </> : <>
              <fieldset>
                <legend className="etiqueta">Premios y opciones</legend>
                <p className="mb-3 text-sm text-slate-600">Más casillas es más probabilidad. Cuando se acaba la cantidad, el premio sale solo de la ruleta.</p>
                <ul className="space-y-2">
                  {r.opciones.map((o, i) => (
                    <li key={o.id} className="rounded-2xl bg-slate-100 p-3">
                      <div className="flex items-center gap-2">
                        {o.imagen ? (
                          <button type="button" onClick={() => ponerOpcion(o.id, { imagen: null })} aria-label={`Quitar la imagen de ${o.nombre}`} title="Quitar imagen" className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">
                            <img src={o.imagen} alt="" className="h-10 object-contain" /><X className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-slate-700 p-0.5 text-white" />
                          </button>
                        ) : <input className="campo h-11 !w-11 shrink-0 !px-0 text-center !text-xl" maxLength={8} value={o.emoji} onChange={(e) => ponerOpcion(o.id, { emoji: e.target.value })} aria-label={`Emoji de la opción ${i + 1}`} />}
                        <input className="campo h-11 min-w-0" maxLength={40} value={o.nombre} onChange={(e) => ponerOpcion(o.id, { nombre: e.target.value })} aria-label={`Nombre de la opción ${i + 1}`} placeholder="Ej. Llavero" />
                        <input type="color" value={o.color} onChange={(e) => ponerOpcion(o.id, { color: e.target.value })} aria-label={`Color de ${o.nombre || `la opción ${i + 1}`}`} className="h-11 w-11 shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white p-1" />
                        <button type="button" onClick={() => poner({ opciones: r.opciones.filter((x) => x.id !== o.id) })} aria-label={`Eliminar ${o.nombre || `la opción ${i + 1}`}`} className="flex h-11 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-100 hover:text-rose-700"><Trash2 className="h-4 w-4" /></button>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                        <span className="flex items-center gap-2">Casillas <Contador nombre={`casillas de ${o.nombre}`} valor={o.casillas} min={1} max={20} onCambiar={(casillas) => ponerOpcion(o.id, { casillas })} />
                          <b className="w-12 tabular-nums">{(probabilidad(vivas[i], vivas) * 100).toLocaleString("es-PE", { maximumFractionDigits: 1 })} %</b></span>
                        <select className="campo !w-auto" value={o.tipo} onChange={(e) => ponerOpcion(o.id, { tipo: e.target.value as TipoOpcion, ...(e.target.value === "PREMIO" ? {} : { stock: null }) })} aria-label={`Qué pasa si sale ${o.nombre}`}>
                          {TIPOS_OPCION.map((t) => <option key={t.id} value={t.id}>{t.titulo}</option>)}
                        </select>
                        {o.tipo === "PREMIO" && <label className="flex items-center gap-2">Cantidad
                          <input type="number" inputMode="numeric" min={0} step={1} className="campo !w-28" value={o.stock ?? ""} placeholder="Sin límite" onChange={(e) => ponerOpcion(o.id, { stock: e.target.value === "" ? null : Number(e.target.value) })} /></label>}
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Boton type="button" variante="secundario" className="min-h-11" onClick={() => agregar({})}><Plus className="h-4 w-4" /> Agregar opción</Boton>
                  {productos.length > 0 && (
                    <select className="campo min-h-11 !w-auto max-w-full" value="" aria-label="Agregar un producto del catálogo" onChange={(e) => {
                      const p = productos.find((x) => x.id === e.target.value);
                      if (p) agregar({ nombre: (p.nombre_corto ?? p.nombre).slice(0, 40), color: /^#[0-9a-f]{6}$/i.test(p.color_hex) ? p.color_hex : COLORES[0], imagen: p.imagen_url });
                    }}>
                      <option value="">Agregar de tu catálogo…</option>
                      {productos.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                    </select>
                  )}
                </div>
              </fieldset>
              <Campo etiqueta="Requisitos para participar" ayuda="Uno por línea. Se muestran junto a la ruleta; déjalo vacío si no pides nada.">
                <textarea className="campo min-h-24" value={requisitos} onChange={(e) => setRequisitos(e.target.value)} />
              </Campo>
            </>}

            <fieldset>
              <legend className="etiqueta">Diseño</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TEMAS.map((t) => (
                  <Eleccion key={t.id} nombre="tema" activa={r.tema === t.id} onElegir={() => poner({ tema: t.id })} titulo={t.titulo}
                    adorno={<span className="mb-2 flex h-12 items-center justify-center gap-1 rounded-xl" style={{ background: t.fondo }}>{t.perlas.map((c) => <span key={c} className="h-3.5 w-3.5 rounded-full" style={{ background: c }} />)}</span>} />
                ))}
                {r.propio && <Eleccion nombre="tema" activa={r.tema === "propio"} onElegir={() => poner({ tema: "propio" })} titulo={r.propio.tematica}
                  adorno={<span className="mb-2 flex h-12 items-center justify-center gap-1 rounded-xl text-xl" style={{ background: r.propio.fondo }}>{r.propio.adornos.slice(0, 4).join("")}</span>} />}
              </div>
              {r.tema === "propio" && r.propio && <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                {([["fondo", "Fondo"], ["brillo", "Luz"], ["acento", "Destacado"]] as const).map(([k, titulo]) => (
                  <label key={k} className="flex items-center gap-2">{titulo}
                    <input type="color" value={r.propio![k]} onChange={(e) => setR((a) => (a.propio ? { ...a, propio: conColores(a.propio, { [k]: e.target.value }) } : a))} className="h-11 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-1" /></label>
                ))}
              </div>}
            </fieldset>
          </form>
        </div>
      </Modal>
      <Confirmar abierto={borrar} titulo="¿Eliminar esta ruleta?" onCancelar={() => setBorrar(false)} onConfirmar={onEliminar}
        mensaje={<>Se elimina <b>{ruleta.nombre}</b> junto con su lista de ganadores. No se puede recuperar.</>} />
    </>
  );
}

function Eleccion({ nombre, activa, onElegir, titulo, detalle, adorno }: { nombre: string; activa: boolean; onElegir: () => void; titulo: string; detalle?: string; adorno?: React.ReactNode }) {
  return (
    <label className={clsx("block cursor-pointer rounded-2xl border-2 p-3 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-oro/50", activa ? "border-tinta bg-slate-50" : "border-slate-200 hover:border-slate-400")}>
      <input type="radio" name={nombre} checked={activa} onChange={onElegir} className="sr-only" />
      {adorno}
      <span className="block text-sm font-bold">{titulo}</span>
      {detalle && <span className="block text-sm text-slate-600">{detalle}</span>}
    </label>
  );
}

function Contador({ nombre, valor, min, max, onCambiar }: { nombre: string; valor: number; min: number; max: number; onCambiar: (n: number) => void }) {
  const boton = "flex h-11 w-11 touch-manipulation items-center justify-center rounded-lg border border-slate-300 bg-white transition active:scale-95 disabled:opacity-40";
  return (
    <span className="inline-flex items-center gap-1" role="group" aria-label={nombre}>
      <button type="button" className={boton} disabled={valor <= min} onClick={() => onCambiar(valor - 1)} aria-label={`Menos ${nombre}`}><Minus className="h-4 w-4" /></button>
      <b className="w-7 text-center text-base tabular-nums" aria-live="polite">{valor}</b>
      <button type="button" className={boton} disabled={valor >= max} onClick={() => onCambiar(valor + 1)} aria-label={`Más ${nombre}`}><Plus className="h-4 w-4" /></button>
    </span>
  );
}
