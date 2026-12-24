"use client";
// Debajo de la ruleta: cuánto queda de cada premio y quién ganó qué.
import { useState } from "react";
import { Check, RotateCcw, Send, Trash2 } from "lucide-react";
import clsx from "clsx";
import { Boton, Confirmar, useAvisos } from "../ui";
import { enviar } from "../pagos/piezas";
import { fechaHora } from "@/lib/formato";
import { estadoOpciones, probabilidad, textoGanadores, type Giro, type Ruleta } from "@/lib/ruleta";

const PRIMEROS = 12;
const porciento = (p: number) => `${(p * 100).toLocaleString("es-PE", { maximumFractionDigits: p < 0.1 ? 1 : 0 })} %`;

export function Ganadores({ ruleta, giros, onEntregar, onBorrar, onReiniciar }: { ruleta: Ruleta; giros: Giro[]; onEntregar: (g: Giro) => void; onBorrar: (ids: string[]) => void; onReiniciar: () => void }) {
  const avisar = useAvisos();
  const [todos, setTodos] = useState(false);
  const [reiniciar, setReiniciar] = useState(false);
  const [borrar, setBorrar] = useState<Giro | "todos" | null>(null);
  const opciones = ruleta.modo === "NOMBRES" ? [] : estadoOpciones(ruleta, giros);
  const suyos = giros.filter((g) => g.ruleta_id === ruleta.id);
  const ganadores = suyos.filter((g) => g.tipo === "PREMIO");
  const porEntregar = ganadores.filter((g) => !g.entregado_at).length;
  const hayConteo = suyos.some((g) => Date.parse(g.girado_at) >= Date.parse(ruleta.desde));
  return (
    <div className={clsx("mt-8 grid gap-8", opciones.length > 0 && "lg:grid-cols-[2fr_3fr]")}>
      {opciones.length > 0 && (
        <section>
          <h2 className="font-display text-xl font-extrabold">Premios en juego</h2>
          <ul className="mt-3 divide-y divide-slate-200">
            {opciones.map((o) => (
              <li key={o.id} className={clsx("flex min-h-14 items-center gap-3 py-2", o.restan === 0 && "opacity-55")}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 text-xl" style={{ background: o.color }}>
                  {o.imagen ? <img src={o.imagen} alt="" className="h-9 object-contain" /> : o.emoji}
                </span>
                <span className="min-w-0 flex-1 font-medium">{o.nombre}
                  <span className="block text-sm font-normal text-slate-600">{o.restan === null ? "Sin límite" : o.restan === 0 ? "Agotado, ya no sale" : `${o.restan === 1 ? "Queda" : "Quedan"} ${o.restan} de ${o.stock}`}</span>
                </span>
                <b className="shrink-0 font-display tabular-nums">{porciento(probabilidad(o, opciones))}</b>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-extrabold">Ganadores{ganadores.length > 0 && <span className="ml-2 font-normal text-slate-500">{ganadores.length}</span>}</h2>
          <div className="flex gap-2">
            {hayConteo && <Boton type="button" variante="fantasma" onClick={() => setReiniciar(true)}><RotateCcw className="h-4 w-4" /> Empezar de nuevo</Boton>}
            {ganadores.length > 0 && <Boton type="button" variante="secundario" onClick={() => enviar(textoGanadores(ruleta, giros)).catch(() => avisar("error", "No se pudo abrir el menú para compartir."))}><Send className="h-4 w-4" /> Enviar lista</Boton>}
          </div>
        </div>
        {porEntregar > 0 && <p className="mt-1 text-sm font-semibold text-amber-800">{porEntregar === 1 ? "1 premio por entregar" : `${porEntregar} premios por entregar`}</p>}
        {ganadores.length === 0 ? <p className="mt-2 text-sm text-slate-600">Aún no hay ganadores. Cada premio que salga queda aquí con su código.</p> : (
          <ul className="mt-3 divide-y divide-slate-200">
            {(todos ? ganadores : ganadores.slice(0, PRIMEROS)).map((g) => (
              <li key={g.id} className="flex min-h-14 items-center gap-3 py-2">
                <span className="h-9 w-1.5 shrink-0 rounded-full border border-black/10" style={{ background: g.color }} aria-hidden />
                <span className="min-w-0 flex-1 font-medium [overflow-wrap:anywhere]">{g.participante ?? "Participante"}
                  <span className="block text-sm font-normal text-slate-600">{g.premio}, <span className="whitespace-nowrap">{g.codigo}</span></span>
                  <span className="block text-sm font-normal text-slate-500">{fechaHora(g.girado_at)}</span>
                </span>
                <button type="button" aria-pressed={!!g.entregado_at} onClick={() => onEntregar({ ...g, entregado_at: g.entregado_at ? null : new Date().toISOString() })}
                  className={clsx("flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition active:scale-95", g.entregado_at ? "text-emerald-700 hover:bg-emerald-50" : "bg-amber-200 text-amber-950 hover:bg-amber-300")}>
                  {g.entregado_at ? <><Check className="h-4 w-4" /> Entregado</> : "Entregar"}
                </button>
                <button type="button" onClick={() => setBorrar(g)} aria-label={`Borrar a ${g.participante ?? "Participante"}, ${g.premio}`}
                  className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 active:scale-95"><Trash2 className="h-5 w-5" /></button>
              </li>
            ))}
          </ul>
        )}
        {ganadores.length > PRIMEROS && <button type="button" onClick={() => setTodos(!todos)} className="mt-2 min-h-11 text-sm font-semibold text-slate-700 underline underline-offset-4">{todos ? "Ver menos" : `Ver los ${ganadores.length}`}</button>}
        {ganadores.length > 1 && <Boton type="button" variante="fantasma" className="mt-2 min-h-11" onClick={() => setBorrar("todos")}><Trash2 className="h-4 w-4" /> Borrar todos</Boton>}
      </section>
      <Confirmar abierto={borrar !== null} titulo={borrar === "todos" ? `¿Borrar los ${ganadores.length} ganadores?` : "¿Borrar este ganador?"} textoConfirmar="Borrar" onCancelar={() => setBorrar(null)}
        onConfirmar={() => { onBorrar(borrar === "todos" ? suyos.map((g) => g.id) : [borrar!.id]); setBorrar(null); }}
        mensaje={<>{borrar && borrar !== "todos" && <b className="block text-slate-900">{borrar.participante ?? "Participante"}, {borrar.premio}</b>}Úsalo para quitar pruebas. {borrar === "todos" ? "Sus códigos dejan" : "Su código deja"} de aparecer en la lista y no se puede deshacer. Tu inventario no cambia.</>} />
      <Confirmar abierto={reiniciar} titulo="¿Empezar de nuevo?" textoConfirmar="Empezar de nuevo" onCancelar={() => setReiniciar(false)} onConfirmar={() => { setReiniciar(false); onReiniciar(); }}
        mensaje={ruleta.modo === "NOMBRES" ? "Todos los participantes vuelven a la ruleta. La lista de ganadores se conserva." : "Las cantidades de premios vuelven a su número inicial. La lista de ganadores se conserva."} />
    </div>
  );
}
