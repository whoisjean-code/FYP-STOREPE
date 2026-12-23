"use client";
// Número y encendido del resumen automático de eventos (solo ADMIN; tabla de la migración 27).
import { useEffect, useState } from "react";
import { Save, Send } from "lucide-react";
import { Boton, Campo, Interruptor, Tarjeta, mensajeError, useAvisos } from "../ui";
import { sb } from "@/lib/consultas";
import { telefonoPeru } from "@/lib/cobranzas";
import { useDatos } from "@/lib/useDatos";
import type { ConfigResumen } from "@/lib/resumenEvento";

export function ConfigResumenEvento() {
  const avisar = useAvisos();
  const { datos, recargar } = useDatos(async () => (await sb().from("resumen_evento_config").select("activo,telefono").eq("id", 1).maybeSingle()).data as ConfigResumen | null);
  const [telefono, setTelefono] = useState("");
  const [activo, setActivo] = useState(false);
  const [ocupado, setOcupado] = useState<"guardar" | "probar" | null>(null);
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

  async function probar() {
    setOcupado("probar");
    try {
      const r = await fetch("/api/caja/resumen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prueba: true }) });
      const c = await r.json();
      if (c.estado === "ENVIADO") avisar("ok", "Prueba enviada. Revisa tu WhatsApp");
      else avisar("error", c.codigo === "SIN_VENTANA" ? "Escribe primero un mensaje al WhatsApp de FYP CORP desde ese número y vuelve a probar" : c.motivo ?? c.error ?? "No se pudo enviar la prueba");
    } catch { avisar("error", "Sin señal. Vuelve a intentar"); }
    setOcupado(null);
  }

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
          <Boton type="button" variante="secundario" disabled={!datos.telefono || ocupado !== null} cargando={ocupado === "probar"} onClick={probar}><Send className="h-4 w-4" /> Enviar prueba</Boton>
        </div>
      </form>
    </Tarjeta>
  );
}
