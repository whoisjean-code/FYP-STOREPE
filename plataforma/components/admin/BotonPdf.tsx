"use client";
import { useState } from "react";
import { FileDown } from "lucide-react";
import { Boton, useAvisos } from "./ui";
import { usePermissions } from "./Permisos";
import type { ReportePdf } from "@/lib/pdf/reporte";

let logo: Promise<Uint8Array | null> | null = null;
const cargarLogo = () => (logo ??= fetch("/media/img/logo-fyp-icono.png").then((r) => (r.ok ? r.arrayBuffer() : null)).then((b) => (b ? new Uint8Array(b) : null)).catch(() => null));

/** Arma el PDF en el navegador y lo descarga. */
export async function descargarPdf(rep: ReportePdf, nombreArchivo: string) {
  const { generarPdfReporte } = await import("@/lib/pdf/reporte");
  const bytes = await generarPdfReporte(rep, await cargarLogo());
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${nombreArchivo.replace(/[^\w\-áéíóúñÁÉÍÓÚÑ]+/g, "_")}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Botón "PDF": `generar` devuelve el reporte (puede consultar datos antes). */
export function BotonPdf({ generar, nombre, etiqueta = "PDF", variante = "secundario", className }: {
  generar: () => ReportePdf | Promise<ReportePdf>; nombre: string; etiqueta?: string; variante?: "secundario" | "primario" | "fantasma"; className?: string;
}) {
  const avisar = useAvisos();
  const { perfil } = usePermissions();
  const [cargando, setCargando] = useState(false);
  return (
    <Boton type="button" variante={variante} cargando={cargando} className={className}
      onClick={async () => {
        setCargando(true);
        try {
          const rep = await generar();
          await descargarPdf({ autor: perfil?.nombre_completo, ...rep }, `${nombre}_${new Date().toISOString().slice(0, 10)}`);
        } catch (e) {
          avisar("error", `No se pudo crear el PDF: ${(e as Error).message}`);
        } finally {
          setCargando(false);
        }
      }}>
      {!cargando && <FileDown className="h-4 w-4" />} {etiqueta}
    </Boton>
  );
}
