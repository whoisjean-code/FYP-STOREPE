"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  BarChart3, Briefcase, CalendarDays, ChevronDown, ExternalLink, Globe, Home, LayoutDashboard, MessageCircle, Megaphone, PackageCheck, PiggyBank,
  QrCode, Tags, Settings, ShoppingCart, Store, Truck, Users, Wallet, X, Zap,
} from "lucide-react";
import clsx from "clsx";
import { BotonSalir } from "./BotonSalir";
import { BotonInstalar } from "./InstalarApp";
import { useChatsNoLeidos } from "./ChatsWhatsApp";
import { useMensajesDistNoLeidos } from "./Distribucion";
import { usePermissions } from "./Permisos";
import type { Rol } from "@/lib/permisos";
import { useMenu } from "./useMenu";
import type { IconoMenu, ItemMenu } from "@/lib/menu";

export const ICONOS: Record<IconoMenu, typeof BarChart3> = {
  inicio: Home, resumen: LayoutDashboard, operaciones: Truck, finanzas: Wallet, clientes: Users, distribucion: PackageCheck, eventos: CalendarDays, productos: Tags,
  web: Globe, config: Settings, rapida: Zap, vender: ShoppingCart, inversion: PiggyBank, contenido: Megaphone, pedidos: Briefcase,
  mensajes: MessageCircle, negocio: Store, pagos: QrCode,
};

export const COLOR_ROL: Record<Rol, string> = {
  ADMIN: "bg-marino text-white",
  VENDEDOR: "bg-emerald-100 text-emerald-800",
  INVERSOR: "bg-amber-100 text-amber-800",
  MARKETING: "bg-sky-100 text-sky-800",
  DISTRIBUIDOR: "bg-violet-100 text-violet-800",
};

export function BarraLateral() {
  const [abierto, setAbierto] = useState(false);
  const { perfil, rol, etiqueta, can, isReadOnly } = usePermissions();
  const chatsNoLeidos = useChatsNoLeidos(can("chats", "ver"));
  const distNoLeidos = useMensajesDistNoLeidos(can("distribuidor", "ver"), rol === "ADMIN");
  const { grupos, hrefActivo, grupoActivo: grupo } = useMenu();
  const grupoActivo = grupo?.id;
  // Una sola sección abierta a la vez: así el menú entero cabe en la pantalla
  const [expandido, setExpandido] = useState<string | undefined>();
  useEffect(() => { setExpandido(grupoActivo); }, [grupoActivo]);
  const alternar = (id: string) => setExpandido((e) => (e === id ? undefined : id));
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
        className={clsx("flex items-center gap-2 rounded-lg py-2.5 pl-12 pr-3 text-sm lg:py-1 font-medium transition",
          on ? "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-400/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
        <span className="flex-1">{i.txt}</span>
        {lectura && <span className={clsx("text-[10px] font-semibold uppercase", on ? "text-slate-300" : "text-slate-500")}>lectura</span>}
        {insignia(i)}
      </Link>
    );
  };

  const contenido = (
    <>
      <div className="flex items-center gap-3 px-5 py-3">
        <img src="/media/img/logo-fyp-icono.png" alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-oro/40" />
        <div>
          <p className="font-display text-lg leading-none font-extrabold tracking-tight text-white">FYP <span className="text-oro">CORP</span></p>
          <p className="mt-1 text-xs text-slate-400">Panel de gestión</p>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-3">
        {grupos.map((g) => {
          const Icono = ICONOS[g.icono];
          if (g.directo) {
            const i = g.items[0];
            const on = i.href === hrefActivo;
            return (
              <Link key={g.id} href={i.href} onClick={() => setAbierto(false)}
                className={clsx("flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm lg:py-1.5 font-semibold transition",
                  on ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white")}>
                <span className={clsx("flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white", g.color)}><Icono className="h-4 w-4" /></span>
                <span className="flex-1">{g.titulo}</span>
                {insignia(i)}
              </Link>
            );
          }
          const abiertoG = expandido === g.id;
          const pendientes = g.items.some((i) => insignia(i));
          return (
            <div key={g.id}>
              {g.zona && <p className="px-2 pb-0.5 pt-2 text-xs font-medium text-slate-400">{g.zona}</p>}
              <button type="button" onClick={() => alternar(g.id)} aria-expanded={abiertoG}
                className={clsx("flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left lg:py-1.5 text-sm font-semibold transition hover:bg-white/5",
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
      <div className="border-t border-white/10 px-3 py-2" style={{ paddingBottom: "max(.5rem, env(safe-area-inset-bottom))" }}>
        <BotonInstalar onClick={() => setAbierto(false)} />
        {perfil && rol && (
          <div className="flex items-center gap-1 pl-3">
            <div className="min-w-0 flex-1" title={perfil.email}>
              <p className="truncate text-sm font-semibold text-white">{perfil.nombre_completo}</p>
              <p className="truncate text-xs text-slate-400" title={etiqueta}>{etiqueta}</p>
            </div>
            <a href="/" target="_blank" aria-label="Ver web pública" title="Ver web pública" className="rounded-lg p-3 text-slate-400 transition hover:bg-white/5 hover:text-white">
              <ExternalLink className="h-4 w-4" />
            </a>
            <BotonSalir compacto oscuro />
          </div>
        )}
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
