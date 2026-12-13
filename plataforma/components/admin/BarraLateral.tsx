"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3, Boxes, Calculator, CalendarDays, ExternalLink, Film, MapPin, Menu, ReceiptText, ShieldCheck, ShoppingCart, Users, X,
} from "lucide-react";
import clsx from "clsx";
import { BotonSalir } from "./BotonSalir";
import { usePermissions } from "./Permisos";
import { MODULOS, NOMBRES_MODULO, RUTAS, type Modulo, type Rol } from "@/lib/permisos";

const ICONOS: Record<Modulo, typeof BarChart3> = {
  resumen: BarChart3, inventario: Boxes, ventas: ShoppingCart, compras: ReceiptText, simulador: Calculator,
  crm: Users, videos: Film, puntos_venta: MapPin, eventos: CalendarDays, usuarios: ShieldCheck,
};

export const COLOR_ROL: Record<Rol, string> = {
  ADMIN: "bg-marino text-white",
  VENDEDOR: "bg-emerald-100 text-emerald-800",
  INVERSOR: "bg-amber-100 text-amber-800",
  EDITOR_WEB: "bg-sky-100 text-sky-800",
};

export function BarraLateral() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const { perfil, rol, etiqueta, can, isReadOnly } = usePermissions();
  const items = MODULOS.filter((m) => can(m, "ver")).map((m) => ({
    href: RUTAS[m], txt: NOMBRES_MODULO[m], icono: ICONOS[m], lectura: isReadOnly(m),
  }));
  const activo = (href: string) => (href === "/admin" ? ruta === "/admin" : ruta.startsWith(href));

  const contenido = (
    <>
      <div className="flex items-center gap-3 px-5 py-5">
        <img src="/media/img/logo-fyp-icono.png" alt="" className="h-10 w-10 rounded-full object-cover" />
        <div>
          <p className="font-display text-lg leading-none font-extrabold">FYP STORE</p>
          <p className="mt-1 text-xs text-slate-500">ERP · CMS</p>
        </div>
      </div>
      {perfil && rol && (
        <div className="mx-3 mb-3 rounded-xl border border-slate-200 bg-niebla px-3 py-2.5">
          <p className="truncate text-sm font-semibold" title={perfil.nombre_completo}>{perfil.nombre_completo}</p>
          <p className="truncate text-xs text-slate-500" title={perfil.email}>{perfil.email}</p>
          <span className={clsx("mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold", COLOR_ROL[rol])}>{etiqueta}</span>
        </div>
      )}
      <nav className="flex-1 space-y-0.5 px-3">
        {items.map(({ href, txt, icono: Icono, lectura }) => (
          <Link key={href} href={href} onClick={() => setAbierto(false)}
            className={clsx("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
              activo(href) ? "bg-marino text-white" : "text-slate-600 hover:bg-slate-100 hover:text-marino")}>
            <Icono className="h-4 w-4" />
            <span className="flex-1">{txt}</span>
            {lectura && rol !== "INVERSOR" && <span className={clsx("text-[10px] font-semibold uppercase", activo(href) ? "text-slate-300" : "text-slate-400")}>lectura</span>}
          </Link>
        ))}
      </nav>
      <div className="border-t border-slate-100 p-3">
        <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <ExternalLink className="h-4 w-4" /> Ver web pública
        </a>
        <BotonSalir />
      </div>
    </>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <span className="font-display font-extrabold">FYP STORE · Panel</span>
        <button onClick={() => setAbierto(true)} aria-label="Abrir menú"><Menu /></button>
      </div>
      {abierto && (
        <div className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={() => setAbierto(false)}>
          <aside className="flex h-full w-72 flex-col bg-white" onClick={(e) => e.stopPropagation()}>
            <button className="absolute left-60 top-4 rounded p-1 text-slate-500" onClick={() => setAbierto(false)} aria-label="Cerrar menú"><X /></button>
            {contenido}
          </aside>
        </div>
      )}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        {contenido}
      </aside>
    </>
  );
}
