"use client";
// Contenedor de las tablas del panel. En celular cada fila se vuelve una ficha con el nombre
// de cada dato (los nombres salen del <thead>), sin tener que deslizar de lado.
//   <th data-titulo>   dato que encabeza la ficha (si no se marca, la primera columna)
//   <th data-detalle>  dato secundario: se oculta hasta tocar "Ver más datos"
import { useLayoutEffect, useRef, useState } from "react";
import { Columns3 } from "lucide-react";
import clsx from "clsx";

const marcar = (el: Element, atributo: string, si: boolean) => { if (si) el.setAttribute(atributo, ""); else el.removeAttribute(atributo); };

export function Tabla({ id, children, className = "overflow-x-auto" }: { id?: string; children: React.ReactNode; className?: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const [todo, setTodo] = useState(false);
  const [conDetalle, setConDetalle] = useState(false);

  // Sin dependencias a propósito: las filas cambian con cada filtro o recarga
  useLayoutEffect(() => {
    const tabla = caja.current?.querySelector("table");
    if (!tabla) return;
    const columnas = [...tabla.querySelectorAll("thead th")];
    if (!columnas.length) return;
    const titulo = Math.max(0, columnas.findIndex((c) => c.hasAttribute("data-titulo")));
    for (const fila of tabla.querySelectorAll("tbody tr, tfoot tr")) {
      let i = 0, iconos = 0;
      for (const celda of fila.children as HTMLCollectionOf<HTMLTableCellElement>) {
        const col = columnas[i];
        const texto = celda.textContent?.trim() ?? "";
        celda.dataset.etiqueta = col?.textContent?.trim() ?? "";
        marcar(celda, "data-titulo", i === titulo);
        marcar(celda, "data-detalle", Boolean(col?.hasAttribute("data-detalle")));
        marcar(celda, "data-vacio", (texto === "" || texto === "—") && !celda.querySelector("a, button, input, select, img, svg, [style]"));
        if (!celda.dataset.etiqueta && i !== titulo && texto === "") iconos = celda.querySelectorAll("button, a").length;
        i += celda.colSpan;
      }
      marcar(fila, "data-iconos", iconos > 0 && iconos < 4);
      (fila as HTMLElement).style.setProperty("--iconos", String(iconos));
    }
    setConDetalle(columnas.some((c) => c.hasAttribute("data-detalle")));
  });

  // Se recuerda por tabla en este equipo
  useLayoutEffect(() => {
    if (!id) return;
    try { setTodo(localStorage.getItem(`fyp_tabla_${id}`) === "1"); } catch { /* modo privado */ }
  }, [id]);
  const alternar = () => {
    setTodo(!todo);
    if (id) try { localStorage.setItem(`fyp_tabla_${id}`, todo ? "0" : "1"); } catch { /* modo privado */ }
  };

  return (
    <div className={clsx("tabla-panel", todo && "con-todo")}>
      {conDetalle && (
        <button type="button" onClick={alternar} aria-pressed={todo}
          className="flex min-h-10 w-full items-center gap-2 border-b border-slate-100 px-5 py-2 text-left text-xs font-semibold text-slate-600 hover:text-slate-950 md:justify-end">
          <Columns3 className="h-4 w-4" /> {todo ? "Ver solo lo principal" : "Ver más datos"}
        </button>
      )}
      <div ref={caja} className={clsx("tabla-caja", className)}>{children}</div>
    </div>
  );
}
