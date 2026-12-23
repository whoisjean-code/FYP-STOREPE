"use client";
import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import clsx from "clsx";
import { Boton, Cargando, Tarjeta, Vacio } from "@/components/admin/ui";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { exportarExcel } from "@/lib/exportar";
import { NotificacionItem } from "@/components/admin/NotificacionItem";

type Cambio = {
  id: string; usuario_nombre: string | null; usuario_rol: string | null; modulo: string | null;
  accion: string | null; mensaje: string | null; detalle_cambios: string | null; created_at: string;
};

// Las tablas de precios caen en estos módulos (nombres que pone fn_notificar_cualquier_cambio).
const MODULOS_PRECIO = ["Escalas Precio", "Configuración"];
const esDePrecio = (c: Cambio) => MODULOS_PRECIO.includes(c.modulo ?? "") || /precio|costo|porcentaje/i.test(c.detalle_cambios ?? "");

const fechaHora = (iso: string) => new Date(iso).toLocaleString("es-PE", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** Historial completo de cambios del panel (ADMIN). La campana solo muestra los últimos 40. */
export function HistorialCambios() {
  const { datos, cargando, error } = useDatos(async () =>
    req(await sb().from("notificaciones_admin")
      .select("id,usuario_nombre,usuario_rol,modulo,accion,mensaje,detalle_cambios,created_at")
      .order("created_at", { ascending: false }).limit(1000)) as Cambio[]);
  const [f, setF] = useState({ soloPrecios: true, modulo: "", usuario: "", desde: "", hasta: "", texto: "" });

  const modulos = useMemo(() => [...new Set((datos ?? []).map((c) => c.modulo).filter(Boolean) as string[])].sort(), [datos]);
  const usuarios = useMemo(() => [...new Set((datos ?? []).map((c) => c.usuario_nombre).filter(Boolean) as string[])].sort(), [datos]);
  const lista = useMemo(() => (datos ?? []).filter((c) => {
    const dia = c.created_at.slice(0, 10);
    return (!f.soloPrecios || esDePrecio(c)) && (!f.modulo || c.modulo === f.modulo) && (!f.usuario || c.usuario_nombre === f.usuario)
      && (!f.desde || dia >= f.desde) && (!f.hasta || dia <= f.hasta)
      && (!f.texto || `${c.mensaje} ${c.detalle_cambios}`.toLowerCase().includes(f.texto.toLowerCase()));
  }), [datos, f]);

  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudo cargar el historial: {error}</p>;

  return (
    <Tarjeta titulo={`Historial de cambios (${lista.length})`} sinPadding accion={
      <Boton variante="secundario" onClick={() => exportarExcel("Historial_cambios_FYP_CORP", [{
        nombre: "Historial", filas: lista.map((c) => ({
          Fecha: fechaHora(c.created_at), Usuario: c.usuario_nombre, Rol: c.usuario_rol, Módulo: c.modulo,
          Acción: c.accion, Mensaje: c.mensaje, Cambios: c.detalle_cambios,
        })),
      }])}><Download className="h-4 w-4" /> Excel</Boton>}>
      <div className="flex flex-wrap gap-2 border-b border-slate-100 p-3">
        <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
          {([["Solo precios", true], ["Todo", false]] as const).map(([txt, v]) => (
            <button key={txt} type="button" onClick={() => setF({ ...f, soloPrecios: v })}
              className={clsx("rounded-md px-3 py-1.5 transition", f.soloPrecios === v ? "bg-white text-marino shadow-sm" : "text-slate-500")}>{txt}</button>
          ))}
        </div>
        <select className="campo sm:!w-auto sm:!py-1.5" value={f.modulo} onChange={(e) => setF({ ...f, modulo: e.target.value })} aria-label="Módulo">
          <option value="">Todos los módulos</option>{modulos.map((m) => <option key={m}>{m}</option>)}
        </select>
        <select className="campo sm:!w-auto sm:!py-1.5" value={f.usuario} onChange={(e) => setF({ ...f, usuario: e.target.value })} aria-label="Usuario">
          <option value="">Todos los usuarios</option>{usuarios.map((u) => <option key={u}>{u}</option>)}
        </select>
        <input type="date" className="campo sm:!w-auto sm:!py-1.5" value={f.desde} onChange={(e) => setF({ ...f, desde: e.target.value })} aria-label="Desde" />
        <input type="date" className="campo sm:!w-auto sm:!py-1.5" value={f.hasta} onChange={(e) => setF({ ...f, hasta: e.target.value })} aria-label="Hasta" />
        <input className="campo sm:!w-44 sm:!py-1.5" placeholder="Buscar…" value={f.texto} onChange={(e) => setF({ ...f, texto: e.target.value })} />
      </div>
      {lista.length === 0 ? <div className="p-5"><Vacio>{f.soloPrecios ? "No hay cambios de precios con esos filtros." : "No hay cambios con esos filtros."}</Vacio></div> : (
        <ul className="max-h-[640px] divide-y divide-slate-100 overflow-y-auto">
          {lista.map((c) => (
            <li key={c.id}><NotificacionItem n={c} hora={fechaHora(c.created_at)} /></li>
          ))}
        </ul>
      )}
    </Tarjeta>
  );
}
