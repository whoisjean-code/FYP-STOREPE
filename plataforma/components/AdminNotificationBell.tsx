"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, BellOff, CheckCheck, X } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { sb } from "@/lib/consultas";
import { usePermissions } from "@/components/admin/Permisos";
import { NotificacionItem } from "@/components/admin/NotificacionItem";
import { grupoDia, horaCorta } from "@/lib/notificaciones";

type Notificacion = {
  id: string; usuario_id: string | null; usuario_nombre: string | null; usuario_rol: string | null; modulo: string | null;
  accion: string | null; mensaje: string | null; detalle_cambios: string | null; leido: boolean; created_at: string;
};

const COLUMNAS = "id,usuario_id,usuario_nombre,usuario_rol,modulo,accion,mensaje,detalle_cambios,leido,created_at";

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

  async function marcarUna(id: string) {
    setItems((xs) => xs.map((n) => (n.id === id ? { ...n, leido: true } : n)));
    await sb().from("notificaciones_admin").update({ leido: true }).eq("id", id);
  }

  // Agrupar por día (Hoy, Ayer, …) para leer la lista de un vistazo
  const grupos: { titulo: string; items: Notificacion[] }[] = [];
  for (const n of visibles) {
    const t = grupoDia(n.created_at);
    if (grupos.at(-1)?.titulo !== t) grupos.push({ titulo: t, items: [] });
    grupos.at(-1)!.items.push(n);
  }

  return (
    <div className="relative" ref={caja}>
      <button type="button" onClick={alternar} aria-expanded={abierto} aria-label={`Notificaciones${noLeidas ? `, ${noLeidas} sin leer` : ""}`}
        className={clsx("relative flex h-10 w-10 items-center justify-center rounded-xl border bg-white shadow-sm transition hover:bg-slate-100 hover:text-marino",
          abierto ? "border-marino text-marino" : "border-slate-200 text-slate-600")}>
        <Bell className={clsx("h-5 w-5", noLeidas > 0 && !abierto && "origin-top animate-[campana_1.2s_ease-in-out_1]")} />
        {noLeidas > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[11px] font-bold text-white ring-2 ring-white">
            {noLeidas > 99 ? "99+" : noLeidas}
          </span>
        )}
      </button>
      {abierto && (
        <>
        {/* En celular el panel ocupa el ancho de la pantalla, con fondo oscuro detrás */}
        <div className="fixed inset-0 z-40 bg-slate-900/30 sm:hidden" onClick={() => setAbierto(false)} aria-hidden />
        <div role="dialog" aria-label="Notificaciones" className={clsx(
          "fixed inset-x-3 top-16 z-50 flex max-h-[calc(100dvh-5rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10",
          "sm:absolute sm:inset-x-auto sm:top-full sm:mt-2 sm:max-h-none sm:w-[25rem] sm:max-w-[calc(100vw-2rem)]",
          alLado === "derecha" ? "sm:right-0" : "sm:left-0",
        )}>
          <div className="border-b border-slate-100 px-4 pb-3 pt-3.5">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-marino">Notificaciones</h2>
              {noLeidas > 0 && <span className="hidden whitespace-nowrap rounded-full bg-rose-100 px-2 py-0.5 sm:inline text-[11px] font-bold text-rose-700">{noLeidas} {noLeidas === 1 ? "nueva" : "nuevas"}</span>}
              <div className="ml-auto flex items-center gap-1">
                <button type="button" onClick={marcarTodo} disabled={noLeidas === 0} title="Marcar todas como leídas"
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-semibold text-sky-700 transition hover:bg-sky-50 disabled:cursor-default disabled:text-slate-300 disabled:hover:bg-transparent">
                  <CheckCheck className="h-4 w-4" /> Marcar leídas
                </button>
                <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar" className="rounded-md p-1 text-slate-500 hover:bg-slate-100 sm:hidden">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
              {([["De mi equipo", true], ["Todo, también lo mío", false]] as const).map(([txt, v]) => (
                <button key={txt} type="button" onClick={() => setSoloEquipo(v)}
                  className={clsx("rounded-md px-2.5 py-1.5 transition", soloEquipo === v ? "bg-white text-marino shadow-sm" : "text-slate-500 hover:text-slate-700")}>{txt}</button>
              ))}
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain sm:max-h-[30rem]">
            {visibles.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400"><BellOff className="h-5 w-5" /></span>
                <p className="text-sm font-semibold text-marino">Todo tranquilo por aquí</p>
                <p className="text-xs text-slate-500">{soloEquipo ? "Cuando alguien de tu equipo haga un cambio, lo verás aquí" : "Aún no hay actividad registrada"}</p>
              </div>
            )}
            {grupos.map((g) => (
              <section key={g.titulo}>
                <h3 className="sticky top-0 z-10 border-b border-slate-100 bg-white/95 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400 backdrop-blur">{g.titulo}</h3>
                <ul className="divide-y divide-slate-100">
                  {g.items.map((n) => (
                    <li key={n.id}>
                      <NotificacionItem n={n} hora={horaCorta(n.created_at)} noLeida={!n.leido} onAbrir={n.leido ? undefined : () => marcarUna(n.id)} onIr={() => setAbierto(false)} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <Link href="/admin/configuracion?tab=historial" onClick={() => setAbierto(false)} className="block border-t border-slate-100 px-4 py-2.5 text-center text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-marino">
            Ver historial completo
          </Link>
        </div>
        </>
      )}
    </div>
  );
}
