"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import clsx from "clsx";
import { useMenu } from "./useMenu";

/** Opciones de la sección abierta, arriba de cada página. Salen del menú, así siempre coinciden. */
export function Subtemas() {
  const { grupoActivo, hrefActivo } = useMenu();
  const lista = useRef<HTMLDivElement>(null);
  // En celular la opción abierta queda a la vista aunque esté al final de la fila
  useEffect(() => {
    const fila = lista.current, activa = fila?.querySelector<HTMLElement>("[aria-current]");
    if (fila && activa) fila.scrollLeft = activa.offsetLeft - (fila.clientWidth - activa.offsetWidth) / 2;
  }, [hrefActivo]);
  if (!grupoActivo || grupoActivo.items.length < 2) return null;
  return (
    <nav aria-label={`Opciones de ${grupoActivo.titulo}`} className="border-b border-slate-200 bg-white">
      <div ref={lista} className="sin-barra relative flex overflow-x-auto px-2 md:px-6">
        {grupoActivo.items.map((i) => {
          const on = i.href === hrefActivo;
          return (
            <Link key={i.href} href={i.href} aria-current={on ? "page" : undefined}
              className={clsx("flex h-11 shrink-0 items-center border-b-2 px-3 text-sm transition-colors",
                on ? "border-oro font-bold text-slate-950" : "border-transparent font-medium text-slate-600 hover:text-slate-950")}>
              {i.txt}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
