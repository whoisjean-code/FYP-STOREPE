"use client";
import { Menu, Search, Sparkles } from "lucide-react";
import { AdminNotificationBell } from "@/components/AdminNotificationBell";
import { usePermissions } from "./Permisos";
import { abrirBuscador } from "./BuscadorComandos";
import { abrirAsistente } from "@/lib/ia/cliente";

function saludo() {
  const h = Number(new Date().toLocaleString("en-US", { hour: "numeric", hour12: false, timeZone: "America/Lima" }));
  return h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
}

/** Barra fija arriba del panel: menú (celular), buscador Ctrl+K, asistente IA y campana. */
export function BarraSuperior() {
  const { perfil } = usePermissions();
  const nombre = perfil?.nombre_completo?.split(" ")[0];
  const iniciales = (perfil?.nombre_completo ?? perfil?.email ?? "?").split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="vidrio sticky top-0 z-30 flex items-center gap-2 px-3 py-2.5 md:px-8">
      <button type="button" onClick={() => window.dispatchEvent(new Event("fyp:abrir-menu"))} aria-label="Abrir menú"
        className="rounded-xl p-2 text-slate-700 hover:bg-slate-100 lg:hidden" title="Menú"><Menu className="h-5 w-5" /></button>
      <img src="/media/img/logo-fyp-icono.png" alt="" className="h-8 w-8 rounded-full object-cover lg:hidden" />
      <p className="hidden text-sm text-slate-500 xl:block">{saludo()}{nombre && <>, <b className="text-slate-800">{nombre}</b></>}</p>

      <button type="button" onClick={abrirBuscador}
        className="ml-auto flex h-10 min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3 text-sm text-slate-400 shadow-sm transition hover:border-slate-300 sm:w-72 xl:ml-6 xl:mr-auto">
        <Search className="h-4 w-4 shrink-0" />
        <span className="hidden flex-1 text-left sm:block">Buscar o ir a…</span>
        <kbd className="hidden rounded-md border border-slate-200 px-1.5 text-[11px] font-semibold sm:block">Ctrl K</kbd>
      </button>

      <button type="button" onClick={() => abrirAsistente()}
        className="borde-ia flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold shadow-sm transition hover:shadow-md">
        <Sparkles className="h-4 w-4 text-amber-500" /><span className="texto-ia hidden sm:inline">Asistente IA</span>
      </button>
      <AdminNotificationBell />
      <span className="hidden h-10 w-10 items-center justify-center rounded-xl bg-tinta text-xs font-bold text-amber-300 md:flex" title={perfil?.nombre_completo}>{iniciales}</span>
    </div>
  );
}
