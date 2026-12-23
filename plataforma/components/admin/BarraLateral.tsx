"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  BarChart3, Briefcase, CalendarDays, ChevronDown, ExternalLink, Globe, Home, LayoutDashboard, MessageCircle, Megaphone, PackageCheck, PiggyBank,
  Settings, ShoppingCart, Sparkles, Store, Truck, Users, Wallet, X, Zap,
} from "lucide-react";
import clsx from "clsx";
import { BotonSalir } from "./BotonSalir";
import { BotonInstalar } from "./InstalarApp";
import { useChatsNoLeidos } from "./ChatsWhatsApp";
import { useMensajesDistNoLeidos } from "./Distribucion";
import { usePermissions } from "./Permisos";
import type { Rol } from "@/lib/permisos";
import { enlaceActivo, menuDeRol, type IconoMenu, type ItemMenu } from "@/lib/menu";

const ICONOS: Record<IconoMenu, typeof BarChart3> = {
  inicio: Home, resumen: LayoutDashboard, operaciones: Truck, finanzas: Wallet, clientes: Users, distribucion: PackageCheck, eventos: CalendarDays,
  web: Globe, config: Settings, rapida: Zap, vender: ShoppingCart, inversion: PiggyBank, contenido: Megaphone, pedidos: Briefcase,
  mensajes: MessageCircle, negocio: Store,
};

export const COLOR_ROL: Record<Rol, string> = {
  ADMIN: "bg-marino text-white",
  VENDEDOR: "bg-emerald-100 text-emerald-800",
  INVERSOR: "bg-amber-100 text-amber-800",
  MARKETING: "bg-sky-100 text-sky-800",
  DISTRIBUIDOR: "bg-violet-100 text-violet-800",
};

export function BarraLateral() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const { perfil, rol, etiqueta, can, isReadOnly } = usePermissions();
  const tabActual = useSearchParams().get("tab");
  const chatsNoLeidos = useChatsNoLeidos(can("chats", "ver"));
  const distNoLeidos = useMensajesDistNoLeidos(can("distribuidor", "ver"), rol === "ADMIN");
  const grupos = useMemo(() => (rol ? menuDeRol(rol) : []), [rol]);
  const hrefActivo = rol ? enlaceActivo(grupos, ruta, tabActual, rol) : null;
  const grupoActivo = grupos.find((g) => g.items.some((i) => i.href === hrefActivo))?.id;
  const [expandidos, setExpandidos] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (grupoActivo) setExpandidos((e) => ({ ...e, [grupoActivo]: true }));
  }, [grupoActivo]);
  const alternar = (id: string) => setExpandidos((e) => ({ ...e, [id]: !e[id] }));
  // La barra superior abre el menú en celular
  useEffect(() => {
    const abrir = () => setAbierto(true);
    window.addEventListener("fyp:abrir-menu", abrir);
    return () => window.removeEventListener("fyp:abrir-menu", abrir);
  }, []);

  const insignia = (i: ItemMenu) => {
    const n = i.insignia === "chats" ? chatsNoLeidos : i.insignia === "dist" ? distNoLeidos : 0;
    if (n <= 0) return null;
    return <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[11px] font-bold text-white">{n > 99 ? "99+" : n}</span>;
  };

  const subEnlace = (i: ItemMenu) => {
    const on = i.href === hrefActivo;
    const lectura = i.modulo && rol !== "INVERSOR" && rol !== "DISTRIBUIDOR" && isReadOnly(i.modulo);
    return (
      <Link key={i.href} href={i.href} onClick={() => setAbierto(false)}
        className={clsx("flex items-center gap-2 rounded-lg py-2 pl-11 pr-3 text-sm font-medium transition",
          on ? "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-400/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
        <span className="flex-1">{i.txt}</span>
        {lectura && <span className={clsx("text-[10px] font-semibold uppercase", on ? "text-slate-300" : "text-slate-500")}>lectura</span>}
        {insignia(i)}
      </Link>
    );
  };

  const contenido = (
    <>
      <div className="flex items-center gap-3 px-5 py-5">
        <img src="/media/img/logo-fyp-icono.png" alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-oro/40" />
        <div>
          <p className="font-display text-lg leading-none font-extrabold tracking-tight text-white">FYP <span className="text-oro">CORP</span></p>
          <p className="mt-1 flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-slate-500"><Sparkles className="h-3 w-3 text-oro" /> Panel inteligente</p>
        </div>
      </div>
      {perfil && rol && (
        <div className="mx-3 mb-3 rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5">
          <p className="truncate text-sm font-semibold text-white" title={perfil.nombre_completo}>{perfil.nombre_completo}</p>
          <p className="truncate text-xs text-slate-400" title={perfil.email}>{perfil.email}</p>
          <span className={clsx("mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold", rol === "ADMIN" ? "bg-amber-400 text-tinta" : COLOR_ROL[rol])}>{etiqueta}</span>
        </div>
      )}
      <p className="px-6 pb-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Menú principal</p>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-3">
        {grupos.map((g) => {
          const Icono = ICONOS[g.icono];
          if (g.directo) {
            const i = g.items[0];
            const on = i.href === hrefActivo;
            return (
              <Link key={g.id} href={i.href} onClick={() => setAbierto(false)}
                className={clsx("flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold transition",
                  on ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white")}>
                <span className={clsx("flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white", g.color)}><Icono className="h-4 w-4" /></span>
                <span className="flex-1">{g.titulo}</span>
                {insignia(i)}
              </Link>
            );
          }
          const abiertoG = !!expandidos[g.id];
          const pendientes = g.items.some((i) => insignia(i));
          return (
            <div key={g.id}>
              <button type="button" onClick={() => alternar(g.id)} aria-expanded={abiertoG}
                className={clsx("flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm font-semibold transition hover:bg-white/5",
                  grupoActivo === g.id ? "text-white" : "text-slate-300")}>
                <span className={clsx("flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white", g.color)}><Icono className="h-4 w-4" /></span>
                <span className="flex-1">{g.titulo}</span>
                {!abiertoG && pendientes && <span className="h-2 w-2 rounded-full bg-emerald-500" aria-label="Hay mensajes sin leer" />}
                <ChevronDown className={clsx("h-4 w-4 text-slate-400 transition-transform", abiertoG && "rotate-180")} />
              </button>
              {abiertoG && <div className="mt-0.5 space-y-0.5">{g.items.map(subEnlace)}</div>}
            </div>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <BotonInstalar onClick={() => setAbierto(false)} />
        <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-4 w-4" /> Ver web pública
        </a>
        <BotonSalir oscuro />
      </div>
    </>
  );

  return (
    <>
      {abierto && (
        <div className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden" onClick={() => setAbierto(false)}>
          <aside className="relative flex h-full w-72 flex-col bg-tinta text-slate-300 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button className="absolute right-3 top-4 rounded p-1 text-slate-400 hover:text-white" onClick={() => setAbierto(false)} aria-label="Cerrar menú"><X /></button>
            {contenido}
          </aside>
        </div>
      )}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/5 bg-tinta text-slate-300 lg:flex">
        {contenido}
      </aside>
    </>
  );
}
