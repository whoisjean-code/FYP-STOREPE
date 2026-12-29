"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, X, XCircle } from "lucide-react";
import clsx from "clsx";

export function Tarjeta({ titulo, accion, children, className = "", sinPadding = false }: {
  titulo?: React.ReactNode; accion?: React.ReactNode; children: React.ReactNode; className?: string; sinPadding?: boolean;
}) {
  return (
    <section className={clsx("min-w-0 rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgb(15_23_42/.04),0_8px_24px_-12px_rgb(15_23_42/.08)]", className)}>
      {(titulo || accion) && (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5 md:px-5">
          {typeof titulo === "string" ? <h2 className="font-display text-base font-bold">{titulo}</h2> : titulo}
          {accion && <div className="flex flex-wrap items-center gap-2 max-sm:has-[.campo]:w-full">{accion}</div>}
        </header>
      )}
      <div className={sinPadding ? "" : "p-4 md:p-5"}>{children}</div>
    </section>
  );
}

export function KPI({ etiqueta, valor, detalle, icono, tono = "normal", children }: {
  etiqueta: string; valor: React.ReactNode; detalle?: React.ReactNode; icono?: React.ReactNode;
  tono?: "normal" | "alerta" | "exito" | "peligro"; children?: React.ReactNode;
}) {
  const tonos = {
    normal: { caja: "border-slate-200/80 bg-white", chip: "bg-slate-900 text-amber-300" },
    alerta: { caja: "border-amber-200 bg-gradient-to-br from-amber-50 to-white", chip: "bg-amber-500 text-white" },
    exito: { caja: "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white", chip: "bg-emerald-600 text-white" },
    peligro: { caja: "border-rose-200 bg-gradient-to-br from-rose-50 to-white", chip: "bg-rose-600 text-white" },
  };
  return (
    <div className={clsx("group min-w-0 rounded-2xl border p-3 shadow-[0_1px_2px_rgb(15_23_42/.04)] md:p-4", tonos[tono].caja)}>
      <div className="flex items-start justify-between gap-2 md:min-h-8">
        <p className="text-sm font-medium leading-tight text-slate-600">{etiqueta}</p>
        {icono && <span className={clsx("hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:flex [&>svg]:h-4 [&>svg]:w-4", tonos[tono].chip)}>{icono}</span>}
      </div>
      <p className="mt-1.5 font-display text-xl font-extrabold tracking-tight tabular-nums md:text-2xl">{valor}</p>
      {detalle && <p className="mt-1 text-xs text-slate-500">{detalle}</p>}
      {children}
    </div>
  );
}

type Variante = "primario" | "secundario" | "peligro" | "fantasma" | "exito" | "ia";
export function Boton({ variante = "primario", cargando, className, children, ...props }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante; cargando?: boolean }) {
  const v: Record<Variante, string> = {
    primario: "bg-tinta text-white shadow-sm hover:bg-slate-800",
    secundario: "border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50",
    peligro: "bg-rose-600 text-white hover:bg-rose-700",
    fantasma: "text-slate-600 hover:bg-slate-100",
    exito: "bg-emerald-600 text-white hover:bg-emerald-700",
    ia: "bg-gradient-to-r from-amber-400 via-amber-500 to-violet-500 text-white shadow-sm shadow-amber-500/20 hover:brightness-105",
  };
  return (
    <button
      {...props}
      disabled={props.disabled || cargando}
      className={clsx("inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50", v[variante], className)}
    >
      {cargando && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

export function Campo({ etiqueta, ayuda, children, className, accion }: { etiqueta: string; ayuda?: React.ReactNode; children: React.ReactNode; className?: string; accion?: React.ReactNode }) {
  return (
    <label className={clsx("block", className)}>
      {accion ? (
        <span className="mb-1 flex items-center justify-between gap-2"><span className="etiqueta !mb-0">{etiqueta}</span>{accion}</span>
      ) : <span className="etiqueta">{etiqueta}</span>}
      {children}
      {ayuda && <span className="mt-1 block text-xs text-slate-500">{ayuda}</span>}
    </label>
  );
}

/** `nombre`: qué enciende, para lectores de pantalla, cuando no lleva etiqueta visible */
export function Interruptor({ activo, onChange, etiqueta, nombre, deshabilitado }: { activo: boolean; onChange: (v: boolean) => void; etiqueta?: string; nombre?: string; deshabilitado?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={activo}
      aria-label={nombre ?? etiqueta}
      disabled={deshabilitado}
      onClick={() => onChange(!activo)}
      className="inline-flex items-center gap-2 text-xs font-semibold disabled:opacity-50"
    >
      <span className={clsx("relative h-6 w-11 rounded-full transition", activo ? "bg-emerald-500" : "bg-slate-300")}>
        <span className={clsx("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition", activo ? "left-[22px]" : "left-0.5")} />
      </span>
      {etiqueta && <span className={activo ? "text-emerald-700" : "text-slate-500"}>{etiqueta}</span>}
    </button>
  );
}

export function Insignia({ children, color }: { children: React.ReactNode; color?: string }) {
  const mapa: Record<string, string> = {
    verde: "bg-emerald-100 text-emerald-800", ambar: "bg-amber-100 text-amber-800", rojo: "bg-rose-100 text-rose-800",
    azul: "bg-sky-100 text-sky-800", gris: "bg-slate-100 text-slate-700", morado: "bg-violet-100 text-violet-800",
  };
  const esHex = color?.startsWith("#");
  return (
    <span
      className={clsx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold", !esHex && mapa[color ?? "gris"])}
      style={esHex ? { background: `${color}1f`, color } : undefined}
    >
      {children}
    </span>
  );
}

export function Modal({ abierto, onCerrar, titulo, children, pie, ancho = "max-w-2xl" }: {
  abierto: boolean; onCerrar: () => void; titulo: string; children: React.ReactNode; pie?: React.ReactNode; ancho?: string;
}) {
  useEffect(() => {
    if (!abierto) return;
    const f = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [abierto, onCerrar]);
  if (!abierto) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={onCerrar}>
      <div
        role="dialog" aria-modal="true" aria-label={titulo}
        onMouseDown={(e) => e.stopPropagation()}
        className={clsx("entrar-arriba flex max-h-[95vh] w-full flex-col rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl", ancho)}
      >
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
          <h3 className="font-display text-lg font-bold">{titulo}</h3>
          <button onClick={onCerrar} className="rounded-lg p-1 text-slate-500 hover:bg-slate-100" aria-label="Cerrar"><X className="h-5 w-5" /></button>
        </header>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
        {pie && <footer className="flex flex-wrap justify-end gap-2 border-t border-slate-100 px-5 py-3">{pie}</footer>}
      </div>
    </div>
  );
}

export function Confirmar({ abierto, titulo, mensaje, onConfirmar, onCancelar, textoConfirmar = "Eliminar", cargando }: {
  abierto: boolean; titulo: string; mensaje: React.ReactNode; onConfirmar: () => void; onCancelar: () => void; textoConfirmar?: string; cargando?: boolean;
}) {
  return (
    <Modal abierto={abierto} onCerrar={onCancelar} titulo={titulo} ancho="max-w-md"
      pie={<>
        <Boton variante="secundario" onClick={onCancelar}>Cancelar</Boton>
        <Boton variante="peligro" onClick={onConfirmar} cargando={cargando}>{textoConfirmar}</Boton>
      </>}>
      <div className="flex gap-3">
        <AlertTriangle className="h-6 w-6 shrink-0 text-rose-500" />
        <div className="text-sm text-slate-600">{mensaje}</div>
      </div>
    </Modal>
  );
}

export function Vacio({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">{children}</div>;
}

export function Cargando() {
  return <div className="flex items-center justify-center gap-2 p-10 text-sm text-slate-500"><Loader2 className="h-5 w-5 animate-spin" /> Cargando…</div>;
}

export function Encabezado({ titulo, descripcion, acciones }: { titulo: string; descripcion?: string; acciones?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 md:mb-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight lg:text-3xl">{titulo}</h1>
        {descripcion && <p className="mt-1 max-w-2xl text-sm text-slate-500">{descripcion}</p>}
      </div>
      {acciones && <div className="flex flex-wrap gap-2 max-sm:w-full max-sm:[&>*]:min-h-11 max-sm:[&>*]:flex-auto">{acciones}</div>}
    </div>
  );
}

/** Título de un bloque dentro de una página larga */
export function Seccion({ titulo, children, className = "" }: { titulo: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={clsx("mt-8", className)}>
      <h2 className="mb-3 font-display text-lg font-extrabold">{titulo}</h2>
      {children}
    </section>
  );
}

// ---------------- Avisos (toasts) ----------------
type Aviso = { id: number; tipo: "ok" | "error"; texto: string };
const CtxAvisos = createContext<(tipo: Aviso["tipo"], texto: string) => void>(() => {});

export function ProveedorAvisos({ children }: { children: React.ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const n = useRef(0);
  const avisar = useCallback((tipo: Aviso["tipo"], texto: string) => {
    const id = ++n.current;
    setAvisos((a) => [...a, { id, tipo, texto }]);
    setTimeout(() => setAvisos((a) => a.filter((x) => x.id !== id)), tipo === "error" ? 7000 : 3500);
  }, []);
  return (
    <CtxAvisos.Provider value={avisar}>
      {children}
      <div className="fixed bottom-24 right-4 z-[60] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2" aria-live="polite">
        {avisos.map((a) => (
          <div key={a.id} className={clsx("entrar-derecha flex items-start gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-lg",
            a.tipo === "ok" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white")}>
            {a.tipo === "ok" ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <XCircle className="h-5 w-5 shrink-0" />}
            <span>{a.texto}</span>
          </div>
        ))}
      </div>
    </CtxAvisos.Provider>
  );
}
export const useAvisos = () => useContext(CtxAvisos);

/** Traduce errores de Supabase/Postgres a mensajes entendibles */
export function mensajeError(e: unknown): string {
  const m = (e as { message?: string })?.message ?? String(e);
  if (/duplicate key|unique/i.test(m)) return "Ya existe un registro con ese código o nombre.";
  if (/violates foreign key|still referenced/i.test(m)) return "No se puede borrar: hay ventas, compras o ajustes que lo usan. Desactívalo en su lugar.";
  if (/row-level security|permission denied/i.test(m)) return "Tu usuario no tiene permiso de administrador.";
  if (/mime type .* is not supported/i.test(m)) return "Ese tipo de archivo no se puede subir. Usa un video MP4 o MOV, o una imagen JPG o PNG.";
  if (/exceeded the maximum allowed size|Payload too large|413/i.test(m)) return "El archivo es muy pesado (máximo 50 MB).";
  return m;
}
