"use client";
// Escribir la temática del evento y que la ruleta se arme sola: colores, decorado, emojis y frases.
import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { Boton, useAvisos } from "../ui";
import { pedirTematica } from "@/lib/ia/cliente";
import { conTematica } from "@/lib/tematica";
import type { Ruleta } from "@/lib/ruleta";

const IDEAS = ["Año Nuevo", "Halloween", "Día de la Madre", "Fiestas Patrias", "Aniversario", "Feria universitaria", "Verano", "Anime y gamer"];

export function useTematica() {
  const avisar = useAvisos();
  const [creando, setCreando] = useState(false);
  const ultimo = useRef(0);
  useEffect(() => () => { ultimo.current = -1; }, []);
  /** Entrega cómo aplicar la temática sobre la ruleta que haya en ese momento. Si se pide otra antes, la primera se descarta. */
  async function crear(tematica: string, r: Ruleta, alListo: (aplicar: (r: Ruleta) => Ruleta) => void) {
    const t = tematica.trim();
    if (!t) return;
    const mio = ++ultimo.current;
    setCreando(true);
    // Solo viajan el evento y los premios; los nombres de participantes no salen de aquí
    const { lista, motivo } = await pedirTematica(t, r.modo === "NOMBRES" ? [] : r.opciones.map((o) => o.nombre.trim()));
    if (mio !== ultimo.current) return;
    setCreando(false);
    alListo((x) => conTematica(x, lista));
    if (motivo) avisar("error", `${motivo} Usamos una temática lista; puedes volver a intentar.`);
  }
  return { crear, creando };
}

export function CampoTematica({ valor, onCambiar, creando, onCrear, foco }: { valor: string; onCambiar: (v: string) => void; creando: boolean; onCrear: (v: string) => void; foco?: boolean }) {
  return (
    <div>
      <label className="etiqueta" htmlFor="tematica-ruleta">Temática del evento</label>
      {/* Va dentro de otro formulario: Enter crea la temática, no guarda la ruleta */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="tematica-ruleta" className="campo min-h-12" maxLength={120} value={valor} autoFocus={foco} enterKeyHint="go" disabled={creando} placeholder="Ej. Halloween en la universidad"
          onChange={(e) => onCambiar(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onCrear(valor); } }} />
        <Boton type="button" className="min-h-12 shrink-0" cargando={creando} disabled={creando || !valor.trim()} onClick={() => onCrear(valor)}><Sparkles className="h-4 w-4" /> {creando ? "Creando…" : "Crear con IA"}</Boton>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {IDEAS.map((i) => <button key={i} type="button" disabled={creando} onClick={() => { onCambiar(i); onCrear(i); }} className="min-h-10 touch-manipulation rounded-full bg-slate-100 px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 active:scale-95 disabled:opacity-50">{i}</button>)}
      </div>
      <p className="mt-2 text-sm text-slate-600">Cambia el título, los colores, el decorado y las frases. Tus premios, cantidades y casillas no se tocan.</p>
    </div>
  );
}
