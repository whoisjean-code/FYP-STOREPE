"use client";
import * as XLSX from "xlsx";

export type Hoja = { nombre: string; filas: Record<string, unknown>[] };

/** Descarga un .xlsx con una o varias hojas */
export function exportarExcel(nombreArchivo: string, hojas: Hoja[]) {
  const libro = XLSX.utils.book_new();
  for (const h of hojas) {
    const hoja = XLSX.utils.json_to_sheet(h.filas.length ? h.filas : [{ "(sin datos)": "" }]);
    const columnas = Object.keys(h.filas[0] ?? {});
    hoja["!cols"] = columnas.map((c) => ({
      wch: Math.min(40, Math.max(c.length, ...h.filas.map((f) => String(f[c] ?? "").length)) + 2),
    }));
    XLSX.utils.book_append_sheet(libro, hoja, h.nombre.slice(0, 31));
  }
  const fecha = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(libro, `${nombreArchivo}_${fecha}.xlsx`);
}
