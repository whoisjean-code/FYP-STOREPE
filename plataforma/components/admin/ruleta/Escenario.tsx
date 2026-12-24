"use client";
// La ruleta en juego: turno de participantes, giro (botón, espacio o arrastrando) y ganador.
// Se ve dentro del panel o a pantalla completa para el evento; es la misma instancia, así un giro no se corta al cambiar.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Maximize, Minimize, Plus, Users, Volume2, VolumeX, X } from "lucide-react";
import clsx from "clsx";
import { useAvisos } from "../ui";
import { Aro, Centro, Disco, figuraDe, Sorbete } from "./Disco";
import { Decorado } from "./Decorado";
import { Resultado } from "./Resultado";
import { activarSonido, sonar } from "./sonido";
import { useGiro } from "./useGiro";
import { armarCasillas, azar, casillaEn, codigoCanje, estadoOpciones, aspectoDe, sinCortar, type Giro, type OpcionViva, type Ruleta } from "@/lib/ruleta";

type Fase = "listo" | "cuenta" | "girando" | "resultado";
const CLAVE_SONIDO = "fyp:ruleta-sonido";
const claveTurno = (id: string) => `fyp:ruleta-turno:${id}`;
/** Impulso mínimo, en grados por segundo, para que arrastrar cuente como girar */
const IMPULSO = 220;
const leer = <T,>(k: string, si: T): T => { try { return (JSON.parse(localStorage.getItem(k) ?? "null") as T) ?? si; } catch { return si; } };
const escribir = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* solo hasta cerrar la página */ } };

export function Escenario({ ruleta, giros, evento, onGiro, onEditar }: { ruleta: Ruleta; giros: Giro[]; evento: string; onGiro: (g: Giro) => void; onEditar: () => void }) {
  const avisar = useAvisos();
  const { modo } = ruleta, aspecto = useMemo(() => aspectoDe(ruleta), [ruleta]);
  const [fase, setFase] = useState<Fase>("listo");
  const [turno, setTurno] = useState<string[]>([]);
  const [nombre, setNombre] = useState("");
  const [segundos, setSegundos] = useState(3);
  const [encendido, setEncendido] = useState<number | null>(null); // a quién apunta la luz en modo GRUPO
  const [final, setFinal] = useState<{ giro: Giro; opcion: OpcionViva; indice: number } | null>(null);
  const [completa, setCompleta] = useState(false);
  const [sonido, setSonido] = useState(true);
  const conSonido = useRef(true);
  const entrada = useRef<HTMLInputElement>(null);
  useEffect(() => { const s = leer(CLAVE_SONIDO, true); setSonido(s); conSonido.current = s; setTurno(leer<string[]>(claveTurno(ruleta.id), [])); }, [ruleta.id]);
  const guardarTurno = (t: string[]) => { setTurno(t); escribir(claveTurno(ruleta.id), t); };

  // Mientras gira o se ve el resultado, la ruleta no cambia aunque el premio se haya agotado
  const actuales = useMemo(() => armarCasillas(estadoOpciones(ruleta, giros)), [ruleta, giros]);
  const [congeladas, setCongeladas] = useState<OpcionViva[] | null>(null);
  const casillas = congeladas ?? actuales;

  // El nombre que va pasando bajo la flecha, en grande y derecho: se lee aunque la ruleta gire
  const vivo = useRef<HTMLSpanElement>(null), enJuego = useRef(casillas);
  enJuego.current = casillas;
  const paso = useCallback((i: number) => {
    if (conSonido.current) sonar.tic();
    if (vivo.current) vivo.current.textContent = enJuego.current[i]?.nombre ?? "";
  }, []);
  const [cerca, setCerca] = useState(false); // últimas casillas: se acerca la ruleta y se apaga lo demás
  const { disco, flecha, angulo, girar, tomar, arrastrar, soltar } = useGiro(casillas.length, paso);

  // Ángulo en que descansa la ruleta: con él, los nombres del lado izquierdo se escriben al revés y nada queda de cabeza
  const [reposo, setReposo] = useState(0);
  const acomodar = (indice: number) => setReposo((-indice * 360) / Math.max(1, casillas.length));

  const vigentes = useMemo(() => [...new Map(casillas.map((o) => [o.id, o])).values()], [casillas]);
  const lleno = modo === "GRUPO" && turno.length >= ruleta.grupo;
  const faltan = modo === "GRUPO" ? Math.max(0, ruleta.grupo - turno.length) : 0;
  const cumple = (t: string[]) => (modo === "GRUPO" ? t.length >= ruleta.grupo : modo === "INDIVIDUAL" && t.length > 0);
  /** En automático, un turno completo arranca solo con cuenta regresiva; un giro extra, siempre */
  const seguir = (t: string[], extra = false) => {
    if ((extra || (ruleta.automatico && cumple(t))) && actuales.length) { setSegundos(3); setFase("cuenta"); } else setFase("listo");
  };

  function lanzar(impulso = 0) {
    if (fase !== "listo" && fase !== "cuenta") return;
    activarSonido();
    if (!actuales.length) {
      setFase("listo");
      return avisar("error", modo === "NOMBRES" ? "No quedan participantes por sortear. Agrega nombres o empieza de nuevo." : "Se acabaron los premios. Agrega más o empieza de nuevo.");
    }
    if (faltan) {
      entrada.current?.focus();
      return avisar("error", faltan === 1 ? "Falta 1 participante para girar." : `Faltan ${faltan} participantes para girar.`);
    }
    const indice = azar(actuales.length), opcion = actuales[indice];
    const quien = modo === "GRUPO" ? azar(turno.length) : 0;
    setCongeladas(actuales);
    setFase("girando");
    // Se voltean a toda velocidad, cuando no se nota
    setTimeout(() => acomodar(indice), 500);
    girar(indice, impulso, (resta) => { if (resta <= 3) setCerca(true); if (modo === "GRUPO") setEncendido((quien + resta) % turno.length); }, () => {
      const persona = modo === "NOMBRES" ? opcion.nombre : modo === "GRUPO" && opcion.tipo === "OTRA" ? null : turno[quien] ?? null;
      const premio = opcion.tipo === "PREMIO";
      const giro: Giro = {
        id: crypto.randomUUID(), ruleta_id: ruleta.id, opcion_id: opcion.id, premio: modo === "NOMBRES" ? ruleta.premio : opcion.nombre, tipo: opcion.tipo, color: opcion.color,
        participante: persona, grupo: modo === "GRUPO" ? turno : [], codigo: premio ? codigoCanje(new Set(giros.flatMap((g) => g.codigo ?? []))) : null,
        girado_at: new Date().toISOString(), entregado_at: null,
      };
      try { onGiro(giro); } catch { avisar("error", "Este navegador no deja guardar el ganador. Anótalo antes de seguir."); }
      setFinal({ giro, opcion, indice });
      // Un respiro para ver dónde cayó antes de tapar la ruleta
      setTimeout(() => {
        setFase("resultado");
        if (conSonido.current) (premio ? sonar.premio : sonar.sinPremio)();
        navigator.vibrate?.(premio ? [60, 50, 140] : 60);
        setCerca(false);
      }, 1300);
    });
  }

  function cerrarResultado(entregado: boolean) {
    if (!final) return;
    const { giro } = final;
    if (entregado) { try { onGiro({ ...giro, entregado_at: new Date().toISOString() }); } catch { /* ya se avisó al guardar */ } }
    // Con otra oportunidad, el mismo turno vuelve a girar
    const queda = giro.tipo === "OTRA" ? turno : modo === "INDIVIDUAL" ? turno.slice(1) : modo === "GRUPO" ? [] : turno;
    guardarTurno(queda);
    setFinal(null); setCongeladas(null); setEncendido(null);
    seguir(queda, giro.tipo === "OTRA");
  }

  const lanzarRef = useRef(lanzar);
  lanzarRef.current = lanzar;
  useEffect(() => {
    if (fase !== "cuenta") return;
    if (segundos === 0) { lanzarRef.current(); return; }
    if (conSonido.current) sonar.cuenta();
    const t = setTimeout(() => setSegundos((s) => s - 1), 900);
    return () => clearTimeout(t);
  }, [fase, segundos]);

  function agregar(e: React.FormEvent) {
    e.preventDefault();
    activarSonido();
    if (lleno) return;
    const limpio = nombre.trim().replace(/\s+/g, " ") || (modo === "GRUPO" ? `Participante ${turno.length + 1}` : "");
    if (!limpio) return entrada.current?.focus();
    const t = [...turno, limpio];
    guardarTurno(t);
    setNombre("");
    if (fase === "listo") seguir(t);
    if (cumple(t) && modo === "GRUPO") entrada.current?.blur(); // baja el teclado para ver el giro
  }
  function completar() {
    activarSonido();
    const t = [...turno];
    while (t.length < ruleta.grupo) t.push(`Participante ${t.length + 1}`);
    guardarTurno(t);
    seguir(t);
  }
  function quitar(i: number) {
    const t = turno.filter((_, k) => k !== i);
    guardarTurno(t);
    if (fase === "cuenta" && !cumple(t)) setFase("listo");
  }

  // ---------- Pantalla completa ----------
  useEffect(() => {
    if (!completa) return;
    document.body.style.overflow = "hidden";
    let bloqueo: WakeLockSentinel | undefined, cerrado = false;
    navigator.wakeLock?.request("screen").then((b) => { if (cerrado) void b.release(); else bloqueo = b; }).catch(() => {});
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") setCompleta(false); };
    // El navegador salió por su cuenta (Escape o gesto)
    const cambio = () => { if (!document.fullscreenElement) setCompleta(false); };
    window.addEventListener("keydown", tecla);
    document.addEventListener("fullscreenchange", cambio);
    return () => {
      document.body.style.overflow = "";
      cerrado = true;
      bloqueo?.release().catch(() => {});
      window.removeEventListener("keydown", tecla);
      document.removeEventListener("fullscreenchange", cambio);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [completa]);
  function alternarCompleta() {
    activarSonido();
    // iPhone no tiene pantalla completa del navegador: ahí solo se tapa el panel
    if (!completa) document.documentElement.requestFullscreen?.().catch(() => {});
    setCompleta(!completa);
  }
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat || (e.target as HTMLElement).closest("input, textarea, select, button, a, summary, [role=dialog]")) return;
      e.preventDefault();
      lanzarRef.current();
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);

  const quieta = fase === "listo" || fase === "cuenta";
  const listaParaGirar = quieta && !faltan && casillas.length > 0;
  const estado = fase === "cuenta" ? "Turno completo, prepárense"
    : !casillas.length ? (modo === "NOMBRES" ? "Agrega participantes para sortear" : "Se acabaron los premios")
    : faltan ? (faltan === 1 ? "Falta 1 participante" : `Faltan ${faltan} participantes`)
    : modo === "GRUPO" ? "Grupo completo, toca Girar"
    : modo === "INDIVIDUAL" && turno[0] ? `Le toca a ${turno[0]}` : "Toca Girar o impulsa la ruleta";

  return (
    <section aria-label={`Ruleta ${ruleta.nombre}`} style={{ background: aspecto.fondo, "--acento": aspecto.acento, ...(completa ? { paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" } : {}) } as React.CSSProperties}
      className={clsx("text-white", completa ? "fixed inset-0 z-50 overflow-y-auto overflow-x-hidden overscroll-contain" : "relative -mx-4 overflow-hidden md:mx-0 md:rounded-[2rem]")}>
      <Decorado aspecto={aspecto} fijo={completa} />
      <div className={clsx("relative mx-auto flex w-full flex-col p-4 md:p-7", completa && "min-h-full max-w-[100rem]", (ruleta.tema === "fiesta" || ruleta.tema === "navidad") && "!pt-12")}>
        {/* En laptop el título va sobre los participantes, para que la ruleta entre completa en la pantalla */}
        <div className="grid flex-1 lg:grid-cols-[minmax(0,1fr)_19rem] lg:grid-rows-[auto_1fr] lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-x-10">
        <div className="flex items-start justify-between gap-3 lg:col-start-2 lg:row-start-1">
          <div className="min-w-0">
            <h2 className="break-words font-display text-3xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-4xl">{ruleta.nombre}</h2>
            {aspecto.propio?.lema && <p className="mt-1.5 text-base font-semibold leading-snug" style={{ color: aspecto.acento }}>{aspecto.propio.lema}</p>}
            {evento && evento !== ruleta.nombre && <p className="mt-1 text-sm text-white/80 md:text-base">{evento}</p>}
          </div>
          <div className="flex shrink-0 gap-1.5">
            <BotonIcono etiqueta={sonido ? "Silenciar" : "Activar sonido"} onClick={() => { conSonido.current = !sonido; setSonido(!sonido); escribir(CLAVE_SONIDO, !sonido); activarSonido(); }}>
              {sonido ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </BotonIcono>
            <BotonIcono etiqueta={completa ? "Salir de pantalla completa" : "Pantalla completa"} onClick={alternarCompleta}>
              {completa ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
            </BotonIcono>
          </div>
        </div>

          <div aria-hidden className={clsx("pointer-events-none inset-0 z-[1] bg-black/60 transition-opacity duration-700", completa ? "fixed" : "absolute", cerca ? "opacity-100" : "opacity-0")} />
          <div className="relative z-[2] flex flex-col items-center lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:justify-center">
            <div className={clsx("relative mt-14 aspect-square transition-transform duration-[1.4s] ease-out", cerca && "scale-[1.06]", "lg:mt-[4.5rem]", completa ? "w-[min(94vw,58dvh)] lg:w-[min(58vw,76dvh)]" : "w-[min(92vw,56dvh)] max-w-full md:w-[min(100%,62dvh)]")}>
              <div aria-hidden className="pointer-events-none absolute -inset-[14%]" style={{ background: `radial-gradient(closest-side, ${aspecto.acento}66 74%, ${aspecto.acento}1f 86%, transparent)` }} />
              <div onPointerDown={(e) => { if (quieta && casillas.length) { activarSonido(); tomar(e); } }} onPointerMove={arrastrar}
                onPointerUp={(e) => { const v = soltar(e); if (Math.abs(v) > IMPULSO) lanzar(v); if (quieta) acomodar(casillaEn(angulo.current, Math.max(1, casillas.length))); }} onPointerCancel={soltar}
                className={clsx("absolute inset-0 select-none rounded-full", completa ? "touch-none" : "touch-pan-y", quieta && "cursor-grab active:cursor-grabbing")}>
                <div ref={disco} className="h-full w-full will-change-transform"><Disco casillas={casillas} ganadora={final?.indice ?? null} reposo={reposo} /></div>
              </div>
              <Aro aspecto={aspecto} girando={fase === "girando"} />
              <div ref={flecha} className="pointer-events-none absolute left-1/2 top-[-13%] w-[10.5%] origin-[50%_18%] drop-shadow-[0_6px_6px_rgb(0_0_0/.45)]" style={{ transform: "translateX(-50%)" }}><Sorbete aspecto={aspecto} /></div>
              <button type="button" onClick={() => lanzar()} aria-disabled={!quieta}
                className={clsx("absolute left-1/2 top-1/2 flex h-[25%] w-[25%] -translate-x-1/2 -translate-y-1/2 touch-manipulation flex-col items-center justify-center rounded-full font-display text-[clamp(1.05rem,4.2vmin,2.3rem)] font-extrabold leading-none transition-transform duration-150 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white",
                  listaParaGirar ? "hover:scale-105 active:scale-95" : "")}
                style={{ color: "#1b0d33" }}>
                <Centro aspecto={aspecto} className={clsx("absolute inset-0 -z-10 h-full w-full transition-[filter] duration-300", !(listaParaGirar || fase !== "listo") && "saturate-[.55]")} />
                {fase === "cuenta" ? <span key={segundos} className="sumar-lata text-[1.9em] tabular-nums">{segundos || "¡Ya!"}</span>
                  : faltan ? <span className="tabular-nums" aria-label={`${turno.length} de ${ruleta.grupo} participantes`}>{turno.length}/{ruleta.grupo}</span>
                  : <span className={fase === "girando" ? "text-[.8em]" : ""}>{fase === "girando" ? "Suerte" : "Girar"}</span>}
              </button>
            </div>
            <p role="status" className={clsx("mt-4 flex min-h-10 items-center text-center font-display font-bold leading-tight", fase === "girando" ? "text-[1.7rem] font-extrabold md:text-4xl" : "text-lg md:text-xl")}>
              {fase === "girando" ? <><span className="sr-only">Girando</span><span ref={vivo} aria-hidden /></> : estado}</p>
          </div>

          <div className="mt-6 min-w-0 pb-2 lg:col-start-2 lg:row-start-2">
            {modo === "NOMBRES" ? (
              <div>
                <p className="text-white/80">Se sortea</p>
                <p className="break-words font-display text-3xl font-extrabold leading-tight" style={{ color: aspecto.acento }}>{ruleta.premio}</p>
                <p className="mt-4 flex items-center gap-2 text-lg"><Users className="h-5 w-5" aria-hidden /> {actuales.length === 1 ? "1 participante" : `${actuales.length} participantes`} en juego</p>
                <button type="button" onClick={onEditar} className="mt-4 h-12 w-full rounded-xl bg-white font-bold text-tinta transition hover:bg-white/90 active:scale-[.98]">{ruleta.nombres.length ? "Editar participantes" : "Agregar participantes"}</button>
              </div>
            ) : <>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-extrabold">{modo === "GRUPO" ? "Participantes" : "En la fila"}</h3>
                <span className="font-display text-xl font-extrabold tabular-nums" style={{ color: aspecto.acento }}>{modo === "GRUPO" ? `${turno.length} de ${ruleta.grupo}` : turno.length}</span>
              </div>
              {!lleno && <form onSubmit={agregar} className="mt-3 flex gap-1.5">
                <input ref={entrada} value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={40} autoComplete="off" enterKeyHint="done" placeholder="Nombre o @usuario" aria-label="Nombre o usuario del participante"
                  className="h-12 min-w-0 flex-1 rounded-xl bg-white px-3.5 text-base text-slate-950 outline-none placeholder:text-slate-500 focus:ring-4 focus:ring-[var(--acento)]" />
                <button type="submit" aria-label="Agregar participante" className="flex h-12 w-14 shrink-0 touch-manipulation items-center justify-center rounded-xl text-tinta transition active:scale-95" style={{ background: aspecto.acento }}><Plus className="h-6 w-6" strokeWidth={3} /></button>
              </form>}
              {(modo === "GRUPO" || turno.length > 0) && (
                <ol className={clsx("mt-3 gap-1.5", modo === "GRUPO" ? "grid grid-cols-2 lg:grid-cols-1" : "flex max-h-56 flex-col overflow-y-auto")}>
                  {Array.from({ length: modo === "GRUPO" ? Math.max(ruleta.grupo, turno.length) : turno.length }, (_, i) => {
                    const luz = encendido === i;
                    return (
                      <li key={i} className={clsx("flex h-11 min-w-0 items-center gap-2 rounded-xl pl-3 lg:h-10 font-semibold transition-colors duration-100", luz ? "text-tinta" : turno[i] ? "bg-white/15" : "border border-dashed border-white/30 text-white/60")}
                        style={luz ? { background: aspecto.acento } : undefined}>
                        <span className="w-5 shrink-0 text-sm tabular-nums">{i + 1}</span>
                        <span className="min-w-0 flex-1 truncate">{turno[i] ?? "Libre"}</span>
                        {turno[i] && quieta && <button type="button" onClick={() => quitar(i)} aria-label={`Quitar a ${turno[i]}`} className="flex h-11 w-10 shrink-0 items-center justify-center text-white/70 hover:text-white"><X className="h-4 w-4" /></button>}
                      </li>
                    );
                  })}
                </ol>
              )}
              {modo === "GRUPO" && faltan > 0 && quieta && <button type="button" onClick={completar} className="mt-1 min-h-11 text-sm font-semibold text-white/85 underline underline-offset-4 hover:text-white">Completar el grupo sin nombres</button>}
              <ul aria-label="Premios en juego" className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm font-semibold">
                {vigentes.map((o) => { const f = figuraDe(o); return (
                  <li key={o.id} className="flex min-w-0 items-center gap-2">
                    <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: o.color }}>{f ? <img src={f} alt="" className="h-7 object-contain" /> : o.emoji}</span>
                    <span className="min-w-0 leading-tight">{sinCortar(o.nombre)}</span>
                  </li>); })}
              </ul>
              {ruleta.requisitos.length > 0 && (
                <div className="mt-3 border-t border-white/20 pt-3">
                  <p className="font-bold">Para participar</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-white/85">{ruleta.requisitos.map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
              )}
            </>}
          </div>
        </div>
      </div>
      {fase === "resultado" && final && <Resultado {...final} modo={modo} aspecto={aspecto} automatico={ruleta.automatico} onCerrar={cerrarResultado} />}
    </section>
  );
}

const BotonIcono = ({ etiqueta, onClick, children }: { etiqueta: string; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick} aria-label={etiqueta} title={etiqueta} className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-xl bg-white/15 transition hover:bg-white/25 active:scale-95">{children}</button>
);
