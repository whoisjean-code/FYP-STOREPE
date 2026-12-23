"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertOctagon, AlertTriangle, ArrowRight, CheckCircle2, Info, RefreshCw, Sparkles } from "lucide-react";
import clsx from "clsx";
import type { Alerta, NivelAlerta } from "@/lib/alertas";
import { pedirIA, useIAEstado } from "@/lib/ia/cliente";
import { usePermissions } from "./Permisos";
import { Boton, Tarjeta } from "./ui";
import { TextoIA } from "./ia/TextoIA";

const ESTILO: Record<NivelAlerta, { icono: typeof Info; caja: string; chip: string; txt: string }> = {
  alta: { icono: AlertOctagon, caja: "border-rose-200 bg-rose-50/70", chip: "bg-rose-600 text-white", txt: "Urgente" },
  media: { icono: AlertTriangle, caja: "border-amber-200 bg-amber-50/70", chip: "bg-amber-500 text-white", txt: "Atender" },
  info: { icono: Info, caja: "border-sky-200 bg-sky-50/60", chip: "bg-sky-600 text-white", txt: "Para hoy" },
};

/** Centro de alertas automáticas + análisis con IA (este último solo para el ADMIN). */
export function CentroAlertas() {
  const { can } = usePermissions();
  const ia = useIAEstado();
  const [alertas, setAlertas] = useState<Alerta[] | null>(null);
  const [cargando, setCargando] = useState(false);
  const [analisis, setAnalisis] = useState<string | null>(null);
  const [analizando, setAnalizando] = useState(false);
  const [errorIA, setErrorIA] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    try {
      const r = await fetch("/api/alertas", { cache: "no-store" });
      const j = await r.json();
      setAlertas(Array.isArray(j.alertas) ? j.alertas : []);
    } catch {
      setAlertas([]);
    } finally {
      setCargando(false);
    }
  }, []);
  useEffect(() => {
    cargar();
    const t = setInterval(cargar, 5 * 60_000);
    return () => clearInterval(t);
  }, [cargar]);

  async function analizar() {
    setAnalizando(true);
    setErrorIA(null);
    try {
      setAnalisis((await pedirIA({ tarea: "analisis" })).texto);
    } catch (e) {
      setErrorIA((e as Error).message);
    } finally {
      setAnalizando(false);
    }
  }

  const puedeAnalizar = can("resumen", "costos") && ia?.configurada;
  const [verTodas, setVerTodas] = useState(false);
  const urgentes = alertas?.filter((a) => a.nivel === "alta").length ?? 0;

  return (
    <Tarjeta className="mb-6 overflow-hidden"
      titulo={<h2 className="flex items-center gap-2 font-display text-base font-bold">
        Centro de alertas
        {alertas && <span className={clsx("rounded-full px-2 py-0.5 text-[11px] font-bold", urgentes ? "bg-rose-100 text-rose-700" : alertas.length ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700")}>
          {alertas.length ? `${alertas.length} ${alertas.length === 1 ? "aviso" : "avisos"}` : "todo en orden"}
        </span>}
        <span className="hidden text-xs font-normal text-slate-400 sm:inline">· se revisa solo cada 5 min</span>
      </h2>}
      accion={<>
        <button type="button" onClick={cargar} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700" title="Revisar ahora" aria-label="Revisar ahora">
          <RefreshCw className={clsx("h-4 w-4", cargando && "animate-spin")} />
        </button>
        {puedeAnalizar && <Boton variante="ia" onClick={analizar} cargando={analizando}><Sparkles className="h-4 w-4" /> Analizar con IA</Boton>}
      </>}>
      {(analisis || errorIA) && (
        <div className={clsx("mb-4 rounded-2xl p-4", errorIA ? "bg-rose-50 text-rose-700" : "borde-ia")}>
          {errorIA ? <p className="text-sm">{errorIA}</p> : <>
            <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide"><Sparkles className="h-3.5 w-3.5 text-amber-500" /><span className="texto-ia">Análisis del Asistente FYP</span></p>
            <TextoIA texto={analisis!} />
          </>}
        </div>
      )}
      {!alertas ? (
        <div className="grid gap-3 md:grid-cols-2">{[0, 1].map((i) => <div key={i} className="h-20 animate-pulse rounded-2xl bg-slate-100" />)}</div>
      ) : !alertas.length ? (
        <p className="flex items-center gap-2 text-sm text-emerald-700"><CheckCircle2 className="h-5 w-5" /> Sin pendientes: stock, cobranzas, pedidos y chats al día</p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {alertas.map((a, i) => {
            const e = ESTILO[a.nivel];
            const Icono = e.icono;
            return (
              <li key={a.id} className={clsx("gap-3 rounded-2xl border p-3.5", i >= 3 && !verTodas ? "hidden md:flex" : "flex", e.caja)}>
                <span className={clsx("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", e.chip)}><Icono className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug text-slate-900">{a.titulo}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{a.detalle}</p>
                  <Link href={a.href} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:underline">{a.accion} <ArrowRight className="h-3.5 w-3.5" /></Link>
                </div>
                <span className="hidden shrink-0 text-[10px] font-bold uppercase tracking-wide text-slate-400 sm:block">{e.txt}</span>
              </li>
            );
          })}
        </ul>
      )}
      {alertas && alertas.length > 3 && !verTodas && (
        <button type="button" onClick={() => setVerTodas(true)} className="mt-3 min-h-11 w-full rounded-xl bg-slate-100 text-sm font-semibold text-slate-700 md:hidden">Ver los {alertas.length} avisos</button>
      )}
    </Tarjeta>
  );
}
