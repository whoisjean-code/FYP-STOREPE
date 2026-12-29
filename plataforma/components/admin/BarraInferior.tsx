"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import clsx from "clsx";
import { accesosMovil } from "@/lib/menu";
import { ICONOS } from "./BarraLateral";
import { usePermissions } from "./Permisos";
import { useMenu } from "./useMenu";

/** Accesos principales al alcance del pulgar, solo en celular y tablet. */
export function BarraInferior() {
  const ruta = usePathname();
  const { rol } = usePermissions();
  const { hrefActivo } = useMenu();
  // En Venta rápida ese lugar es de los botones de cobro
  if (!rol || ruta === "/admin/ventas/rapida") return null;
  const accesos = accesosMovil(rol);
  // "Ventas" queda marcada también en su historial
  const abierta = (href: string) => href === hrefActivo || (!href.includes("?") && href === hrefActivo?.split("?")[0]);
  const clase = "flex h-16 min-w-0 flex-1 touch-manipulation flex-col items-center justify-center gap-1 text-xs font-semibold";
  return (
    <nav aria-label="Accesos principales" className="barra-inferior fixed inset-x-0 bottom-0 z-30 flex bg-tinta px-1 lg:hidden">
      {accesos.map((a) => {
        const Icono = ICONOS[a.icono];
        const on = abierta(a.href);
        return (
          <Link key={a.href} href={a.href} aria-current={on ? "page" : undefined} className={clsx(clase, on ? "text-oro" : "text-slate-300")}>
            <Icono className="h-5 w-5" /><span className="max-w-full truncate">{a.txt}</span>
          </Link>
        );
      })}
      <button type="button" onClick={() => window.dispatchEvent(new Event("fyp:abrir-menu"))}
        className={clsx(clase, accesos.some((a) => abierta(a.href)) ? "text-slate-300" : "text-oro")}>
        <Menu className="h-5 w-5" /> Menú
      </button>
    </nav>
  );
}
