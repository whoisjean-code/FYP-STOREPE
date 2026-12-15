"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, X } from "lucide-react";
import clsx from "clsx";
import { sb } from "@/lib/consultas";
import { usePermissions } from "@/components/admin/Permisos";

type Notificacion = {
  id: string; usuario_id: string | null; usuario_nombre: string | null; usuario_rol: string | null; modulo: string | null;
  accion: string | null; mensaje: string | null; detalle_cambios: string | null; leido: boolean; created_at: string;
};

const COLUMNAS = "id,usuario_id,usuario_nombre,usuario_rol,modulo,accion,mensaje,detalle_cambios,leido,created_at";

function estiloAccion(accion: string | null) {
  const a = (accion ?? "").toUpperCase();
  if (a.startsWith("CRE") || a === "INSERT") return { txt: "CREÓ", cls: "bg-emerald-100 text-emerald-800" };
  if (a.startsWith("ELI") || a === "DELETE") return { txt: "ELIMINÓ", cls: "bg-rose-100 text-rose-800" };
  if (a.startsWith("EDI") || a === "UPDATE") return { txt: "EDITÓ", cls: "bg-sky-100 text-sky-800" };
  return { txt: a || "—", cls: "bg-slate-100 text-slate-700" };
}

function haceCuanto(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "hace un momento";
  if (s < 3600) return `hace ${Math.floor(s / 60)} min`;
  if (s < 86400) return `hace ${Math.floor(s / 3600)} h`;
  if (s < 172800) return "ayer";
  return new Date(iso).toLocaleDateString("es-PE", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

export function AdminNotificationBell() {
  const { perfil, rol } = usePermissions();
  if (rol !== "ADMIN" || !perfil) return null;
  return <Campana miId={perfil.id} />;
}

function Campana({ miId }: { miId: string }) {
  const [items, setItems] = useState<Notificacion[]>([]);
  const [abierto, setAbierto] = useState(false);
  const [soloEquipo, setSoloEquipo] = useState(true);
  const [alLado, setAlLado] = useState<"izquierda" | "derecha">("derecha");
  const caja = useRef<HTMLDivElement>(null);

  function alternar() {
    // En pantallas medianas la campana puede quedar a la izquierda: el panel se abre hacia donde hay espacio
    const r = caja.current?.getBoundingClientRect();
    if (r) setAlLado(r.right < 360 ? "izquierda" : "derecha");
    setAbierto((v) => !v);
  }

  const cargar = useCallback(async () => {
    const { data } = await sb().from("notificaciones_admin").select(COLUMNAS).order("created_at", { ascending: false }).limit(40);
    if (data) setItems(data as Notificacion[]);
  }, []);

  useEffect(() => {
    cargar();
    const canal = sb().channel("notificaciones_admin")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notificaciones_admin" },
        (p) => setItems((xs) => [p.new as Notificacion, ...xs].slice(0, 40)))
      .subscribe();
    return () => { sb().removeChannel(canal); };
  }, [cargar]);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: MouseEvent) => { if (caja.current && !caja.current.contains(e.target as Node)) setAbierto(false); };
    document.addEventListener("mousedown", cerrar);
    return () => document.removeEventListener("mousedown", cerrar);
  }, [abierto]);

  const visibles = soloEquipo ? items.filter((n) => n.usuario_id !== miId) : items;
  const noLeidas = visibles.filter((n) => !n.leido).length;

  async function marcarTodo() {
    const { error } = await sb().from("notificaciones_admin").update({ leido: true }).eq("leido", false);
    if (!error) setItems((xs) => xs.map((n) => ({ ...n, leido: true })));
  }

  return (
    <div className="relative" ref={caja}>
      <button type="button" onClick={alternar} aria-expanded={abierto} aria-label={`Notificaciones${noLeidas ? `, ${noLeidas} sin leer` : ""}`}
        className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 hover:text-marino">
        <Bell className="h-5 w-5" />
        {noLeidas > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[11px] font-bold text-white">
            {noLeidas > 99 ? "99+" : noLeidas}
          </span>
        )}
      </button>
      {abierto && (
        <>
        {/* En celular el panel ocupa el ancho de la pantalla, con fondo oscuro detrás */}
        <div className="fixed inset-0 z-40 bg-slate-900/30 sm:hidden" onClick={() => setAbierto(false)} aria-hidden />
        <div className={clsx(
          "fixed inset-x-3 top-16 z-50 flex max-h-[calc(100dvh-5rem)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl",
          "sm:absolute sm:inset-x-auto sm:top-full sm:mt-2 sm:max-h-none sm:w-[22rem] sm:max-w-[calc(100vw-2rem)]",
          alLado === "derecha" ? "sm:right-0" : "sm:left-0",
        )}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
            <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
              {[["Solo equipo", true], ["Todos", false]].map(([txt, v]) => (
                <button key={String(txt)} type="button" onClick={() => setSoloEquipo(v as boolean)}
                  className={clsx("rounded-md px-2.5 py-1 transition", soloEquipo === v ? "bg-white text-marino shadow-sm" : "text-slate-500")}>{txt}</button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={marcarTodo} className="text-xs font-semibold text-sky-700 hover:underline">Marcar todo como leído</button>
              <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar" className="rounded-md p-1 text-slate-500 hover:bg-slate-100 sm:hidden">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <ul className="min-h-0 flex-1 sm:max-h-[26rem] divide-y divide-slate-100 overflow-y-auto">
            {visibles.length === 0 && <li className="px-4 py-8 text-center text-sm text-slate-500">Sin actividad reciente.</li>}
            {visibles.map((n) => {
              const a = estiloAccion(n.accion);
              return (
                <li key={n.id} className={clsx("px-4 py-3 text-sm", !n.leido && "bg-sky-50/60")}>
                  <div className="flex items-center gap-2">
                    <span className={clsx("rounded-full px-2 py-0.5 text-[10px] font-bold", a.cls)}>{a.txt}</span>
                    {n.modulo && <span className="text-xs font-semibold text-slate-500">{n.modulo}</span>}
                    <span className="ml-auto whitespace-nowrap text-[11px] text-slate-400">{haceCuanto(n.created_at)}</span>
                  </div>
                  <p className="mt-1 font-semibold">{n.usuario_nombre ?? "Usuario"} <span className="font-normal text-slate-500">· {n.usuario_rol ?? "—"}</span></p>
                  {n.mensaje && <p className="text-slate-700">{n.mensaje}</p>}
                  {n.detalle_cambios && <p className="mt-1 whitespace-pre-wrap text-xs text-slate-500">{n.detalle_cambios}</p>}
                </li>
              );
            })}
          </ul>
        </div>
        </>
      )}
    </div>
  );
}
