"use client";
// Número y encendido del resumen automático de eventos (solo ADMIN; tabla de la migración 27).
import { useEffect, useState } from "react";
import { Save, Send } from "lucide-react";
import { PLANTILLA } from "../CobranzaAutomatica";
import { Boton, Campo, Insignia, Interruptor, Tarjeta, mensajeError, useAvisos } from "../ui";
import { sb } from "@/lib/consultas";
import { telefonoPeru } from "@/lib/cobranzas";
import { useDatos } from "@/lib/useDatos";
import type { ConfigResumen } from "@/lib/resumenEvento";
import type { EstadoPlantilla } from "@/lib/whatsapp/plantillas";

export function ConfigResumenEvento() {
  const avisar = useAvisos();
  const { datos, recargar } = useDatos(async () => (await sb().from("resumen_evento_config").select("activo,telefono").eq("id", 1).maybeSingle()).data as ConfigResumen | null);
  const plantilla = useDatos(async () => {
    const r = await fetch("/api/caja/resumen", { cache: "no-store" });
    return r.ok ? await r.json() as EstadoPlantilla : null;
  });
  const [telefono, setTelefono] = useState("");
  const [activo, setActivo] = useState(false);
  const [ocupado, setOcupado] = useState<"guardar" | "crear_plantilla" | "prueba" | null>(null);
  // Se queda en pantalla: un aviso flotante tapaba el botón que hay que tocar
  const [fallo, setFallo] = useState("");
  useEffect(() => { if (datos) { setTelefono(datos.telefono ?? ""); setActivo(datos.activo); } }, [datos]);
  if (!datos) return null; // sin la migración 27

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    const numero = telefonoPeru(telefono);
    if (!numero && (activo || telefono.trim())) return avisar("error", "Escribe un número de WhatsApp válido, por ejemplo 987 654 321");
    setOcupado("guardar");
    const { error } = await sb().from("resumen_evento_config").update({ activo, telefono: numero || null, updated_at: new Date().toISOString() }).eq("id", 1);
    setOcupado(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", activo ? "Listo: el resumen te llegará al cerrar cada caja" : "Guardado. El resumen automático está apagado");
    recargar();
  }

  async function hacer(accion: "crear_plantilla" | "prueba", listo: string) {
    setOcupado(accion);
    setFallo("");
    try {
      const r = await fetch("/api/caja/resumen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ accion }) });
      const c = await r.json().catch(() => ({}));
      if (r.ok) avisar("ok", listo); else setFallo(c.error ?? "No se pudo completar");
      plantilla.recargar();
    } catch { setFallo("Sin señal. Vuelve a intentar"); }
    setOcupado(null);
  }

  const p = plantilla.datos;
  const etiqueta = p && (PLANTILLA[p.estado] ?? { txt: p.estado === "ERROR" ? "No se pudo consultar" : p.estado, color: "gris" });
  return (
    <Tarjeta titulo="Resumen de eventos por WhatsApp">
      <form onSubmit={guardar} className="space-y-4">
        <p className="text-sm text-slate-600">Al cerrar la caja te llega un mensaje con ventas, sabores y ganancia. Solo a este número: los vendedores no ven la ganancia</p>
        <Campo etiqueta="Tu WhatsApp" ayuda="Debe ser distinto del WhatsApp de FYP CORP, que es el que envía">
          <input className="campo" inputMode="tel" autoComplete="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="987 654 321" />
        </Campo>
        <Interruptor activo={activo} onChange={setActivo} etiqueta="Enviar al cerrar la caja" />
        <div className="flex flex-wrap gap-2">
          <Boton cargando={ocupado === "guardar"}><Save className="h-4 w-4" /> Guardar</Boton>
          <Boton type="button" variante="secundario" disabled={!datos.telefono || ocupado !== null} cargando={ocupado === "prueba"} onClick={() => hacer("prueba", "Prueba enviada. Revisa tu WhatsApp")}><Send className="h-4 w-4" /> Enviar prueba</Boton>
        </div>
        {fallo && <p role="alert" className="rounded-xl bg-amber-50 px-3 py-2.5 text-sm text-amber-950">{fallo}</p>}
      </form>
      {p && etiqueta && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">Permiso de Meta</p>
            <Insignia color={etiqueta.color}>{etiqueta.txt}</Insignia>
          </div>
          <p className="mt-2 text-sm text-slate-600">{p.estado === "APPROVED" ? "El resumen te llega siempre" : "Hasta que Meta lo apruebe, solo te llega si le escribiste al WhatsApp de FYP CORP en las últimas 24 horas. Si no llega, lo verás en la campana del panel"}</p>
          {p.estado === "ERROR" && <p className="mt-2 text-xs text-rose-600">{"motivo" in p ? String(p.motivo) : ""}</p>}
          {p.estado === "SIN_CREAR" && <Boton type="button" className="mt-3" cargando={ocupado === "crear_plantilla"} onClick={() => hacer("crear_plantilla", "Enviado a Meta para su revisión")}>Enviar a Meta para aprobar</Boton>}
        </div>
      )}
    </Tarjeta>
  );
}
