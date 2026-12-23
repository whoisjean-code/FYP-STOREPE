"use client";
import clsx from "clsx";
import { MessageCircle } from "lucide-react";
import type { Producto } from "@/lib/tipos";

/** Foto del producto o, si no tiene, su inicial sobre su color */
export function FotoProducto({ producto: p, className = "h-12 w-12" }: { producto: Producto; className?: string }) {
  return (
    <span className={clsx("flex shrink-0 items-center justify-center overflow-hidden rounded-xl", className)} style={{ background: `${p.color_hex}1f` }}>
      {p.imagen_url
        ? <img src={p.imagen_url} alt="" loading="lazy" className="h-full w-full object-contain p-1" />
        : <span className="font-display text-lg font-extrabold" style={{ color: p.color_hex }}>{p.nombre.charAt(0).toUpperCase()}</span>}
    </span>
  );
}

export const TARJETA = "flex min-w-0 flex-col rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgb(15_23_42/.04),0_8px_24px_-12px_rgb(15_23_42/.08)]";
const VERDE = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-[.98] disabled:opacity-50";

export const BotonPedir = ({ children, className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) =>
  <button type="button" {...p} className={clsx(VERDE, className)}><MessageCircle className="h-4 w-4" /> {children}</button>;
/** Enlace a WhatsApp. Es un enlace y no window.open para que el iPhone no lo bloquee. */
export const EnlaceWhatsApp = ({ children, className, ...p }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
  <a target="_blank" rel="noopener" {...p} className={clsx(VERDE, className)}><MessageCircle className="h-4 w-4" /> {children}</a>;
