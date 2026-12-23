"use client";
// Reglas de los recordatorios de cobranza automáticos (solo ADMIN). Los envía /api/cron/cobranzas.
import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { Boton, Campo, Insignia, Interruptor, Tarjeta, mensajeError, useAvisos } from "./ui";
import { sb } from "@/lib/consultas";
import { useDatos } from "@/lib/useDatos";
import { soles } from "@/lib/formato";
import type { EstadoCobranzaAuto, ReglasCobranza } from "@/lib/cobranzaAuto";

export const PLANTILLA: Record<string, { txt: string; color: string }> = {
  APPROVED: { txt: "Aprobada por Meta", color: "verde" },
  PENDING: { txt: "En revisión de Meta", color: "ambar" },
  REJECTED: { txt: "Rechazada por Meta", color: "rojo" },
  SIN_CREAR: { txt: "Sin enviar a Meta", color: "gris" },
};

async function pedir<T>(opciones?: RequestInit): Promise<T> {
  const r = await fetch("/api/cobranza/automatico", { cache: "no-store", ...opciones });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error ?? "No se pudo completar");
  return d as T;
}
const accion = (cuerpo: object) => pedir({ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });

export function CobranzaAutomatica() {
  const avisar = useAvisos();
  const { datos, error, recargar } = useDatos(() => pedir<EstadoCobranzaAuto>());
  const [f, setF] = useState<ReglasCobranza | null>(null);
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [celular, setCelular] = useState("");
  useEffect(() => { if (datos) setF(datos.reglas); }, [datos]);

  async function hacer(clave: string, tarea: () => Promise<unknown>, listo: string) {
    setOcupado(clave);
    try { await tarea(); avisar("ok", listo); await recargar(); }
    catch (e) { avisar("error", mensajeError(e)); }
    finally { setOcupado(null); }
  }
  async function guardar(cambios: Partial<ReglasCobranza>) {
    const { data, error } = await sb().from("cobranza_auto").update({ ...cambios, updated_at: new Date().toISOString() }).eq("id", 1).select("id");
    if (error) throw error;
    if (!data?.length) throw new Error("No se guardó. ¿Ya se aplicó la migración 26?");
  }

  if (error) return <Tarjeta className="mt-6" titulo="Recordatorios automáticos"><p className="text-sm text-rose-600">{error}</p></Tarjeta>;
  if (!datos || !f) return <Tarjeta className="mt-6" titulo="Recordatorios automáticos"><p className="text-sm text-slate-500">Cargando…</p></Tarjeta>;

  const { plantilla, turnos, reglas } = datos;
  const aprobada = plantilla.estado === "APPROVED";
  const listo = aprobada && datos.cron;
  const etiqueta = PLANTILLA[plantilla.estado] ?? { txt: plantilla.estado === "ERROR" ? "No se pudo consultar" : plantilla.estado, color: "gris" };
  const n = (k: "dias_primero" | "cada_dias" | "maximo", max: number) => ({
    className: "campo", type: "number", inputMode: "numeric" as const, min: 1, max, required: true, value: f[k] || "",
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: Number(e.target.value) }),
  });

  return (
    <Tarjeta className="mt-6" titulo="Recordatorios automáticos"
      accion={<Interruptor activo={reglas.activo} nombre="Recordatorios automáticos" etiqueta={reglas.activo ? "Activados" : "Apagados"}
        deshabilitado={ocupado !== null || (!listo && !reglas.activo)}
        onChange={(v) => hacer("activo", () => guardar({ activo: v }), v ? "Recordatorios activados" : "Recordatorios apagados")} />}>
      <p className="text-sm text-slate-600">De lunes a viernes, entre 10 y 11 a. m., sin feriados. A cada cliente le llega un solo mensaje, aunque deba varios pedidos.</p>

      <form className="mt-4 grid items-end gap-3 sm:grid-cols-4" onSubmit={(e) => { e.preventDefault();
        hacer("reglas", () => guardar({ dias_primero: f.dias_primero, cada_dias: f.cada_dias, maximo: f.maximo }), "Reglas guardadas"); }}>
        <Campo etiqueta="Primero, días tras la venta"><input {...n("dias_primero", 90)} /></Campo>
        <Campo etiqueta="Repetir cada (días)"><input {...n("cada_dias", 60)} /></Campo>
        <Campo etiqueta="Máximo por deuda"><input {...n("maximo", 10)} /></Campo>
        <Boton variante="secundario" cargando={ocupado === "reglas"}>Guardar reglas</Boton>
      </form>

      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold">Mensaje</p>
          <Insignia color={etiqueta.color}>{etiqueta.txt}</Insignia>
        </div>
        <p className="mt-2 text-sm text-slate-700">{datos.cuerpo.replace("{{cliente}}", "[cliente]").replace("{{monto}}", "[monto]").replace("{{pedidos}}", "[pedidos]")}</p>
        {plantilla.estado === "ERROR" && <p className="mt-2 text-xs text-rose-600">{"motivo" in plantilla ? plantilla.motivo : ""}</p>}
        {plantilla.categoria === "MARKETING" && <p className="mt-2 text-xs text-amber-700">Meta la clasificó como marketing: cada mensaje cuesta más del doble.</p>}
        {plantilla.estado === "SIN_CREAR" && (
          <Boton className="mt-3" cargando={ocupado === "plantilla"} onClick={() => hacer("plantilla", () => accion({ accion: "crear_plantilla" }), "Enviada a Meta para su revisión")}>Enviar a Meta para aprobar</Boton>
        )}
        {aprobada && (
          <form className="mt-3 flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); hacer("prueba", () => accion({ accion: "prueba", telefono: celular }), "Prueba enviada"); }}>
            <input className="campo min-w-0 flex-1 sm:!w-48 sm:flex-none" type="tel" inputMode="tel" required placeholder="Tu celular" aria-label="Celular para la prueba" value={celular} onChange={(e) => setCelular(e.target.value)} />
            <Boton variante="secundario" cargando={ocupado === "prueba"}><Send className="h-4 w-4" /> Enviar prueba</Boton>
          </form>
        )}
        {!datos.cron && <p className="mt-3 text-xs text-amber-700">Falta CRON_SECRET en Vercel. Sin esa clave no sale ningún envío programado.</p>}
      </div>

      <p className="mt-5 text-sm font-semibold">{reglas.activo ? "Quién sigue" : "A quién le llegaría"}</p>
      {turnos.length === 0 ? <p className="mt-1 text-sm text-slate-500">Nadie tiene deudas de {reglas.dias_primero} días o más.</p> : (
        <ul className="mt-2 divide-y divide-slate-100">
          {turnos.map((t) => {
            const pausado = reglas.pausados.includes(t.clienteId);
            return (
              <li key={t.clienteId} className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{t.cliente}</p>
                  <p className={`text-xs ${t.espera ? "text-slate-500" : "font-semibold text-emerald-700"}`}>{soles(t.total)} · {t.espera ?? "En el próximo envío"}</p>
                </div>
                <Interruptor activo={!pausado} nombre={`Recordar a ${t.cliente}`} deshabilitado={ocupado !== null}
                  onChange={(v) => hacer(t.clienteId, () => guardar({ pausados: v ? reglas.pausados.filter((x) => x !== t.clienteId) : [...reglas.pausados, t.clienteId] }),
                    v ? `${t.cliente} recibirá recordatorios` : `${t.cliente} no recibirá recordatorios`)} />
              </li>
            );
          })}
        </ul>
      )}
    </Tarjeta>
  );
}
