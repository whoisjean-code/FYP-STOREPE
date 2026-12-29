"use client";
// Últimos cierres de Venta rápida: total, cuadre del efectivo, resumen, PDF y, para el ADMIN, reabrir.
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LockKeyholeOpen, MessageCircle, Send } from "lucide-react";
import clsx from "clsx";
import { Boton, Confirmar, mensajeError, useAvisos } from "../ui";
import { BotonPdf } from "../BotonPdf";
import { enviar } from "../pagos/piezas";
import { pedirResumen } from "./resumenWhatsapp";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { diferenciaDe, textoCierre, textoDiferencia, type CierreCaja } from "@/lib/cierreCaja";
import { fechaHora, soles } from "@/lib/formato";
import type { ConfigResumen, EstadoAviso } from "@/lib/resumenEvento";
import { reporteCierre } from "@/lib/pdf/reportes";
import type { VentaDetalle } from "@/lib/tipos";
import { CANAL_MODO, nombreMedio, type ModoVenta } from "@/lib/ventaRapida";

type Props = { modo: ModoVenta; /** false: falta la migración 31 y todos los cierres son de Eventos */ porModo: boolean; version: number; puedeReabrir: boolean; vista: string; marcaDe: (v: VentaDetalle) => string; onReabierta: () => void };

export function CajasCerradas({ modo, porModo, version, puedeReabrir, vista, marcaDe, onReabierta }: Props) {
  const avisar = useAvisos();
  const { datos, error, recargar } = useDatos(async () => {
    const todas = sb().from("cierres_caja").select("*");
    return req(await (porModo ? todas.eq("canal", CANAL_MODO[modo]) : todas).order("cerrado_at", { ascending: false }).limit(20)) as CierreCaja[];
  });
  // Solo el ADMIN puede leer estas tablas; sin la migración 27 o apagado no se muestra nada
  const avisos = useDatos(async () => {
    if (!puedeReabrir || modo === "pos") return null;
    const cfg = (await sb().from("resumen_evento_config").select("activo,telefono").eq("id", 1).maybeSingle()).data as ConfigResumen | null;
    if (!cfg?.activo) return null;
    const { data } = await sb().from("cierres_caja_avisos").select("*").order("actualizado_at", { ascending: false }).limit(50);
    return new Map(((data ?? []) as EstadoAviso[]).map((a) => [a.cierre_id, a]));
  });
  const [enviandoResumen, setEnviandoResumen] = useState<string | null>(null);
  async function mandarResumen(id: string) {
    setEnviandoResumen(id);
    const r = await pedirResumen(id, [0]);
    setEnviandoResumen(null);
    if (r.estado === "FALLIDO") avisar("error", r.motivo ?? "No se pudo enviar el resumen");
    else avisar("ok", "Resumen enviado a tu WhatsApp");
    avisos.recargar();
  }
  const [reabrir, setReabrir] = useState<CierreCaja | null>(null);
  const [borrando, setBorrando] = useState(false);
  const leida = useRef(version);
  useEffect(() => {
    if (leida.current === version) return;
    leida.current = version;
    recargar();
  }, [version, recargar]);

  async function pdf(c: CierreCaja) {
    const ventas: VentaDetalle[] = [];
    // De a 100: los ids viajan en la dirección y una feria grande no entraría
    for (let i = 0; i < c.ventas.length; i += 100) ventas.push(...req(await sb().from(vista).select("*").in("id", c.ventas.slice(i, i + 100))) as VentaDetalle[]);
    return reporteCierre(c, ventas, marcaDe);
  }

  async function confirmar() {
    if (!reabrir) return;
    setBorrando(true);
    const { error: e } = await sb().from("cierres_caja").delete().eq("id", reabrir.id);
    setBorrando(false);
    setReabrir(null);
    if (e) return avisar("error", mensajeError(e));
    avisar("ok", "Caja reabierta. Sus ventas volvieron a la caja abierta");
    onReabierta();
  }

  if (error && !datos) return <p className="mt-8 text-sm text-rose-700">No se pudieron cargar las cajas cerradas: {error}</p>;
  if (!datos?.length) return null;
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl font-extrabold">{modo === "pos" ? "Cajas POS cerradas" : "Eventos cerrados"}</h2>
      <ul className="mt-3 space-y-2">
        {datos.map((c) => {
          const d = diferenciaDe(c), aviso = avisos.datos?.get(c.id);
          return (
            <li key={c.id}>
              <details className="group rounded-2xl bg-white" onToggle={(e) => { if (e.currentTarget.open) avisos.recargar(); }}>
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{modo === "pos" ? "Caja POS" : c.evento || "Sin nombre"}</span>
                    <span className="block text-sm text-slate-600">{fechaHora(c.cerrado_at)}</span>
                  </span>
                  <span className="text-right">
                    <span className="block font-display text-lg font-extrabold tabular-nums">{soles(c.total)}</span>
                    {d !== null && <span className={clsx("block text-sm font-semibold", d === 0 ? "text-emerald-700" : d < 0 ? "text-rose-700" : "text-amber-700")}>{textoDiferencia(d)}</span>}
                  </span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="px-4 pb-4">
                  <dl className="space-y-1.5 border-t border-slate-200 pt-3 text-sm">
                    {c.por_medio.map((m) => <Fila key={m.medio} nombre={`${nombreMedio(m.medio)} (${m.operaciones})`} valor={soles(m.monto)} />)}
                    {c.efectivo_contado !== null && <>
                      <Fila nombre="Sencillo inicial" valor={soles(c.fondo)} />
                      <Fila nombre="Efectivo contado" valor={soles(c.efectivo_contado)} />
                    </>}
                    {c.cerrado_nombre && <Fila nombre="Cerró" valor={c.cerrado_nombre} />}
                    {aviso?.estado === "ENVIADO" && <Fila nombre="Resumen a tu WhatsApp" valor="Enviado" />}
                  </dl>
                  {aviso?.estado === "FALLIDO" && <p className="mt-3 text-sm text-rose-700">El resumen no llegó a tu WhatsApp: {aviso.motivo}</p>}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Boton type="button" variante="secundario" onClick={() => enviar(textoCierre(c)).catch(() => avisar("error", "No se pudo abrir el menú para compartir."))}><Send className="h-4 w-4" /> Enviar</Boton>
                    {avisos.datos && aviso?.estado !== "ENVIADO" && <Boton type="button" variante="secundario" cargando={enviandoResumen === c.id} onClick={() => mandarResumen(c.id)}><MessageCircle className="h-4 w-4" /> Enviar a mi WhatsApp</Boton>}
                    <BotonPdf nombre="Cierre_caja" generar={() => pdf(c)} />
                    {puedeReabrir && <Boton type="button" variante="fantasma" onClick={() => setReabrir(c)}><LockKeyholeOpen className="h-4 w-4" /> Reabrir</Boton>}
                  </div>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
      <Confirmar abierto={!!reabrir} titulo="¿Reabrir esta caja?" textoConfirmar="Reabrir" cargando={borrando} onCancelar={() => setReabrir(null)} onConfirmar={confirmar}
        mensaje="Se borra el cierre y su conteo de efectivo. Las ventas no se borran: las de los últimos 3 días vuelven a la caja abierta." />
    </section>
  );
}

const Fila = ({ nombre, valor }: { nombre: string; valor: string }) => (
  <div className="flex justify-between gap-4"><dt className="text-slate-600">{nombre}</dt><dd className="font-semibold tabular-nums">{valor}</dd></div>
);
