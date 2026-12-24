"use client";
// Pantalla del ganador: tapa todo con el color del premio para que se vea de lejos.
import { useEffect, useRef } from "react";
import { Check, RotateCw } from "lucide-react";
import { Perlas } from "./Perlas";
import { figuraDe } from "./Disco";
import { sinCortar, tintaPara, type Aspecto, type Giro, type ModoRuleta, type Opcion } from "@/lib/ruleta";

/** En automático pasa sola al siguiente turno */
const SEGUNDOS_AUTO = 15;

export function Resultado({ giro, opcion, modo, aspecto, automatico, onCerrar }: {
  giro: Giro; opcion: Opcion; modo: ModoRuleta; aspecto: Aspecto; automatico: boolean;
  /** entregado: se dio el premio ahora mismo */
  onCerrar: (entregado: boolean) => void;
}) {
  const principal = useRef<HTMLButtonElement>(null);
  const cerrar = useRef(onCerrar);
  cerrar.current = onCerrar;
  useEffect(() => {
    principal.current?.focus({ preventScroll: true });
    // En captura: Escape cierra el resultado, no la pantalla completa
    const f = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopImmediatePropagation(); cerrar.current(false); } };
    window.addEventListener("keydown", f, true);
    const t = automatico ? setTimeout(() => cerrar.current(false), SEGUNDOS_AUTO * 1000) : undefined;
    return () => { window.removeEventListener("keydown", f, true); clearTimeout(t); };
  }, [automatico]);

  const figura = figuraDe(opcion), tinta = tintaPara(opcion.color), gano = giro.tipo === "PREMIO", clara = tinta === "#ffffff";
  const persona = modo === "NOMBRES" ? null : giro.participante;
  const titulo = giro.tipo === "OTRA" ? opcion.nombre : giro.premio;
  return (
    <div role="dialog" aria-modal="true" aria-label={gano ? "Tenemos ganador" : opcion.nombre} className="revelar-premio fixed inset-0 z-[55] overflow-y-auto" style={{ background: opcion.color, color: tinta }}>
      {gano && <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden"><div className="rayos" /></div>}
      {gano && <Perlas colores={[...aspecto.perlas, "#ffffff"]} adornos={aspecto.propio?.adornos ?? []} />}
      <div className="relative mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center gap-5 px-5 py-8 text-center" style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}>
        {figura ? <img src={figura} alt="" className="saltar-premio h-[min(38vh,20rem)] object-contain drop-shadow-2xl" />
          : <span className="saltar-premio text-[clamp(5rem,20vh,9rem)] leading-none" aria-hidden>{opcion.emoji || "🏆"}</span>}
        <div aria-live="assertive">
          {gano && aspecto.propio?.frase && <p className="mb-2 font-display text-xl font-extrabold md:text-2xl">{aspecto.propio.frase}</p>}
          {modo === "NOMBRES" ? <>
            <p className="break-words font-display text-[clamp(2.5rem,10vw,6rem)] font-extrabold leading-[1] tracking-tight">{giro.participante}</p>
            <p className="mt-3 text-xl md:text-2xl">Ganó {giro.premio}</p>
          </> : <>
            {persona && <p className="break-words font-display text-[clamp(1.75rem,6vw,3.25rem)] font-extrabold leading-tight">{persona}{gano && " ganó"}</p>}
            <p className="font-display text-[clamp(2.25rem,8.5vw,5rem)] font-extrabold leading-[1.02] tracking-tight text-balance">{sinCortar(titulo)}</p>
            {giro.tipo === "OTRA" && <p className="mt-3 text-lg">{modo === "GRUPO" ? "Este grupo tiene un giro más" : "Tienes un giro más"}</p>}
          </>}
        </div>
        {giro.codigo && <p className="rounded-2xl border-2 border-dashed border-current px-6 py-2.5 text-lg">Código de canje <b className="ml-1 font-display text-2xl font-extrabold tracking-wide">{giro.codigo}</b></p>}
        <div className="flex w-full max-w-md flex-col gap-2">
          <button ref={principal} type="button" onClick={() => onCerrar(gano)}
            className="relative flex h-16 w-full touch-manipulation items-center justify-center gap-2 overflow-hidden rounded-2xl font-display text-xl font-extrabold transition active:scale-[.98] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-current"
            style={{ background: tinta, color: clara ? "#1b0d33" : "#ffffff" }}>
            {gano ? <><Check className="h-6 w-6" strokeWidth={3} aria-hidden /> Premio entregado</> : giro.tipo === "OTRA" ? <><RotateCw className="h-6 w-6" aria-hidden /> Girar otra vez</> : "Siguiente"}
            {automatico && <span aria-hidden className="barra-auto absolute inset-x-0 bottom-0 h-1.5 origin-left bg-current opacity-40" style={{ animationDuration: `${SEGUNDOS_AUTO}s` }} />}
          </button>
          {gano && <button type="button" onClick={() => onCerrar(false)} className="h-12 touch-manipulation rounded-2xl font-bold underline underline-offset-4">Entregar después</button>}
        </div>
      </div>
    </div>
  );
}
