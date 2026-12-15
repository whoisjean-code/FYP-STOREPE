"use client";
import { useState } from "react";
import { Check, Clock } from "lucide-react";
import { Boton, mensajeError, useAvisos } from "@/components/admin/ui";
import { usePermissions } from "@/components/admin/Permisos";
import { sb } from "@/lib/consultas";

// Lo que crea o edita alguien de MARKETING queda con aprobado = false (trigger en Supabase)
// y no se publica hasta que un ADMIN lo aprueba.
type TablaWeb = "videos_web" | "puntos_venta_web" | "eventos_web" | "anuncios_web" | "dist_material";
type Fila = { id: string; aprobado?: boolean };

export const pendiente = (x: Fila) => x.aprobado === false;

/** Etiqueta de la fila + botón Aprobar para el ADMIN. */
export function PendienteAprobacion({ fila, tabla, onCambio, className }: { fila: Fila; tabla: TablaWeb; onCambio: () => void; className?: string }) {
  const avisar = useAvisos();
  const { rol } = usePermissions();
  const [guardando, setGuardando] = useState(false);
  if (!pendiente(fila)) return null;

  async function aprobar() {
    setGuardando(true);
    const { error } = await sb().from(tabla).update({ aprobado: true }).eq("id", fila.id);
    setGuardando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Aprobado; ya está publicado");
    onCambio();
  }

  return (
    <span className={`inline-flex flex-wrap items-center gap-1.5 ${className ?? ""}`}>
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
        <Clock className="h-3 w-3" /> Pendiente de aprobación
      </span>
      {rol === "ADMIN" && (
        <Boton variante="exito" className="!px-2 !py-0.5 !text-xs" cargando={guardando} onClick={aprobar}>
          <Check className="h-3.5 w-3.5" /> Aprobar
        </Boton>
      )}
    </span>
  );
}

/** Aviso arriba de cada módulo web: al editor le explica el flujo; al admin le muestra lo pendiente. */
export function AvisoAprobacion({ filas, tabla, onCambio }: { filas: Fila[]; tabla: TablaWeb; onCambio: () => void }) {
  const avisar = useAvisos();
  const { rol } = usePermissions();
  const [guardando, setGuardando] = useState(false);
  const pendientes = filas.filter(pendiente);

  if (rol === "MARKETING") {
    return (
      <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Lo que crees o edites queda <b>pendiente de aprobación</b> y se publica cuando el administrador lo aprueba.
        Mostrar, ocultar y reordenar no necesitan aprobación.
        {pendientes.length > 0 && <> Tienes <b>{pendientes.length}</b> pendiente{pendientes.length === 1 ? "" : "s"}.</>}
      </p>
    );
  }
  if (rol !== "ADMIN" || pendientes.length === 0) return null;

  async function aprobarTodo() {
    setGuardando(true);
    const { error } = await sb().from(tabla).update({ aprobado: true }).in("id", pendientes.map((p) => p.id));
    setGuardando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Todo aprobado; ya está publicado");
    onCambio();
  }

  return (
    <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <span className="flex-1"><b>{pendientes.length}</b> cambio{pendientes.length === 1 ? "" : "s"} de Marketing esperan tu aprobación. No se publican hasta que los apruebes.</span>
      <Boton variante="exito" className="!py-1.5" cargando={guardando} onClick={aprobarTodo}><Check className="h-4 w-4" /> Aprobar todo</Boton>
    </div>
  );
}
