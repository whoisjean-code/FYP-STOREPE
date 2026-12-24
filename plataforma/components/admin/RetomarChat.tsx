"use client";
// Reemplaza la caja de texto cuando pasaron 24 h desde el último mensaje del cliente.
import { useState } from "react";
import { Clock, Send } from "lucide-react";
import { Boton, mensajeError, useAvisos } from "./ui";
import { useDatos } from "@/lib/useDatos";
import { PLANTILLA_RETOMAR } from "@/lib/retomarChat";
import type { EstadoPlantilla } from "@/lib/whatsapp/plantillas";

async function pedir<T>(cuerpo?: object): Promise<T> {
  const r = await fetch("/api/kapso/retomar", cuerpo
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) } : { cache: "no-store" });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error ?? "No se pudo completar. Inténtalo otra vez.");
  return d as T;
}

export function RetomarChat<M>({ conversacionId, esAdmin, enviado, onEnviado }: {
  conversacionId: string; esAdmin: boolean; enviado: boolean; onEnviado: (m: M | null) => void;
}) {
  const avisar = useAvisos();
  const { datos, error, cargando, recargar } = useDatos(() => pedir<EstadoPlantilla>());
  const [ocupado, setOcupado] = useState(false);

  async function hacer(tarea: () => Promise<void>) {
    setOcupado(true);
    try { await tarea(); } catch (e) { avisar("error", mensajeError(e)); } finally { setOcupado(false); }
  }
  const retomar = () => hacer(async () => {
    const r = await pedir<{ mensaje: M | null }>({ conversacion_id: conversacionId });
    avisar("ok", "Mensaje enviado");
    onEnviado(r.mensaje);
  });
  const crear = () => hacer(async () => {
    await pedir({ accion: "crear_plantilla" });
    avisar("ok", "Enviado a Meta para su revisión");
    await recargar();
  });

  const estado = datos?.estado;
  const fallo = error ?? (datos && "motivo" in datos ? datos.motivo : null);
  return (
    <div className="border-t border-slate-100 p-3">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-amber-900"><Clock className="h-4 w-4 shrink-0" /> Pasaron más de 24 horas</p>
        {enviado ? (
          <p className="mt-1 text-sm text-amber-900">Ya le escribiste. Cuando responda, podrás chatear normal.</p>
        ) : (
          <>
            <p className="mt-1 text-xs text-amber-900">WhatsApp solo permite enviarle este mensaje. Cuando responda, podrás chatear normal.</p>
            <p className="mt-2 rounded-lg bg-[#d9fdd3] px-3 py-2 text-sm text-slate-800">{PLANTILLA_RETOMAR.cuerpo}</p>
            <div className="mt-3">
              {estado === "APPROVED" ? (
                <>
                  <Boton type="button" className="w-full sm:w-auto" cargando={ocupado} onClick={retomar}><Send className="h-4 w-4" /> Retomar conversación</Boton>
                  <p className="mt-2 text-xs text-amber-800">Meta cobra cada envío.</p>
                </>
              ) : estado === "SIN_CREAR" ? (
                esAdmin
                  ? <Boton type="button" className="w-full sm:w-auto" cargando={ocupado} onClick={crear}>Enviar a Meta para aprobar</Boton>
                  : <p className="text-xs text-amber-900">Un administrador debe enviarlo a Meta para su aprobación.</p>
              ) : cargando && !datos ? (
                <p className="text-xs text-amber-900">Consultando a Meta…</p>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="min-w-0 flex-1 text-xs text-amber-900">
                    {fallo ? `No se pudo consultar a Meta: ${fallo}`
                      : estado === "PENDING" ? "Meta está revisando este mensaje. Podrás enviarlo cuando lo apruebe."
                      : estado === "REJECTED" ? "Meta rechazó este mensaje. Hay que cambiar el texto."
                      : "Meta no permite usar este mensaje por ahora."}
                  </p>
                  <Boton type="button" variante="secundario" className="!px-3 !py-1.5 !text-xs" cargando={cargando} onClick={recargar}>Actualizar</Boton>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
