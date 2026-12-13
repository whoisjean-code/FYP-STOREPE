"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3, Boxes, Calculator, CalendarDays, ExternalLink, Film, MapPin, Menu, ReceiptText, ShoppingCart, Users, X,
} from "lucide-react";
import clsx from "clsx";
import { BotonSalir } from "./BotonSalir";

const items = [
  { href: "/admin", txt: "Resumen Ejecutivo", icono: BarChart3 },
  { href: "/admin/inventario", txt: "Inventario & Stock", icono: Boxes },
  { href: "/admin/ventas", txt: "Ventas & Caja", icono: ShoppingCart },
  { href: "/admin/compras", txt: "Compras & Costos", icono: ReceiptText },
  { href: "/admin/simulador", txt: "Simulador Inversor", icono: Calculator },
  { href: "/admin/crm", txt: "CRM Tiendas", icono: Users },
  { href: "/admin/videos", txt: "Videos Web", icono: Film },
  { href: "/admin/puntos-venta", txt: "Puntos de Venta Web", icono: MapPin },
  { href: "/admin/eventos", txt: "Eventos Web", icono: CalendarDays },
];

export function BarraLateral({ email }: { email: string }) {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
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
      <nav className="flex-1 space-y-0.5 px-3">
        {items.map(({ href, txt, icono: Icono }) => (
          <Link key={href} href={href} onClick={() => setAbierto(false)}
            className={clsx("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
              activo(href) ? "bg-marino text-white" : "text-slate-600 hover:bg-slate-100 hover:text-marino")}>
            <Icono className="h-4 w-4" />
            <span className="flex-1">{txt}</span>
          </Link>
        ))}
      </nav>
      <div className="border-t border-slate-100 p-3">
        <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <ExternalLink className="h-4 w-4" /> Ver web pública
        </a>
        <p className="truncate px-3 pt-2 text-xs text-slate-400" title={email}>{email}</p>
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
