"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Pencil, Plus, Trash2, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import { legible, type NotificacionBD, type TipoAccion } from "@/lib/notificaciones";

const ESTILO: Record<TipoAccion, { icono: LucideIcon; circulo: string }> = {
  crear: { icono: Plus, circulo: "bg-emerald-100 text-emerald-700 ring-emerald-200" },
  editar: { icono: Pencil, circulo: "bg-sky-100 text-sky-700 ring-sky-200" },
  eliminar: { icono: Trash2, circulo: "bg-rose-100 text-rose-700 ring-rose-200" },
  otro: { icono: Pencil, circulo: "bg-slate-100 text-slate-600 ring-slate-200" },
};

const VISIBLES = 3;

/** Una notificación del panel escrita en lenguaje claro. La usan la campana y el historial. */
export function NotificacionItem({ n, hora, noLeida, onAbrir, onIr, compacto }: {
  n: NotificacionBD; hora: string; noLeida?: boolean; onAbrir?: () => void; onIr?: () => void; compacto?: boolean;
}) {
  const l = legible(n);
  const e = ESTILO[l.tipo];
  const Icono = e.icono;
  const [verTodo, setVerTodo] = useState(false);
  const cambios = verTodo ? l.cambios : l.cambios.slice(0, VISIBLES);
  const ocultos = l.cambios.length - cambios.length;

  return (
    <div onClick={onAbrir} className={clsx("relative flex gap-3 px-4 py-3.5 text-sm transition", onAbrir && "cursor-pointer hover:bg-slate-50", noLeida && "bg-sky-50/50")}>
      {noLeida && <span className="absolute left-1.5 top-[1.9rem] h-2 w-2 rounded-full bg-sky-500" aria-label="Sin leer" />}
      <div className="relative shrink-0 self-start">
        <span className={clsx("flex h-9 w-9 items-center justify-center rounded-full ring-1", e.circulo)}>
          <Icono className="h-4 w-4" strokeWidth={2.5} />
        </span>
        {l.esSistema && (
          <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-slate-200" title="Hecho automáticamente">
            <Bot className="h-3 w-3" />
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <p className="min-w-0 flex-1 leading-snug text-slate-700">
            <span className="font-semibold text-marino">{l.actor}</span> {l.frase}
          </p>
          <time className="shrink-0 whitespace-nowrap pt-0.5 text-[11px] text-slate-400">{hora}</time>
        </div>

        {l.referencia && (
          <p className="mt-1 truncate font-semibold text-marino" title={l.referencia}>{l.referencia}</p>
        )}

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600">{l.seccion}</span>
          {l.rol && <span className="text-slate-400">{l.esSistema ? "Automático" : l.rol}</span>}
        </div>

        {l.texto && (
          <p className={clsx("mt-2.5 whitespace-pre-line rounded-lg border border-amber-100 bg-amber-50/60 p-2.5 text-xs leading-relaxed text-slate-700", !verTodo && "line-clamp-6")}
            onClick={(ev) => { ev.stopPropagation(); setVerTodo((v) => !v); }}>
            {l.texto}
          </p>
        )}

        {l.enlace && (
          <Link href={l.enlace.href} onClick={onIr} className="mt-2.5 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800">
            {l.enlace.txt} <ArrowRight className="h-4 w-4" />
          </Link>
        )}

        {cambios.length > 0 && (
          <ul className={clsx("mt-2.5 space-y-1.5 rounded-lg border border-slate-100 bg-white p-2.5", compacto && "text-[13px]")}>
            {cambios.map((c, i) => {
              const antes = c.antes === "vacío" ? <em>vacío</em> : c.antes;
              const despues = <>{c.despues === "vacío" ? <em className="font-normal text-slate-400">vacío</em> : c.despues}{c.cortado && "…"}</>;
              const largo = c.antes.length + c.despues.length > 34;
              return (
                <li key={i} className="grid grid-cols-[minmax(5.5rem,auto)_1fr] gap-x-2 text-xs">
                  <span className="pt-px font-medium text-slate-500">{c.campo}</span>
                  {largo ? (
                    // Textos largos: antes arriba, ahora abajo, para no mezclar las líneas
                    <span className="min-w-0 space-y-0.5">
                      <span className={clsx("block break-words text-slate-400", c.antes !== "vacío" && "line-through decoration-slate-300")}>{antes}</span>
                      <span className="flex gap-1 break-words font-semibold text-marino"><ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-slate-300" /><span className="min-w-0">{despues}</span></span>
                    </span>
                  ) : (
                    <span className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span className={clsx("break-words text-slate-400", c.antes !== "vacío" && "line-through decoration-slate-300")}>{antes}</span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-slate-300" />
                      <span className="break-words font-semibold text-marino">{despues}</span>
                    </span>
                  )}
                </li>
              );
            })}
            {ocultos > 0 && (
              <li>
                <button type="button" onClick={(ev) => { ev.stopPropagation(); setVerTodo(true); }}
                  className="text-xs font-semibold text-sky-700 hover:underline">
                  Ver {ocultos} {ocultos === 1 ? "cambio más" : "cambios más"}
                </button>
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
