"use client";
// Cierre de caja a pantalla completa: totales por medio, conteo del efectivo y, al confirmar, el resumen para enviar.
import { useRef, useState } from "react";
import { Check, LockKeyhole, Send, X } from "lucide-react";
import clsx from "clsx";
import { mensajeError, useAvisos } from "../ui";
import { BotonPdf } from "../BotonPdf";
import { enviar, usePantallaCompleta } from "../pagos/piezas";
import { usePermissions } from "../Permisos";
import { pedirResumen, type EstadoResumen } from "./resumenWhatsapp";
import { COLOR_MEDIO, ICONO_MEDIO } from "../pagos/PantallaCobro";
import { sb } from "@/lib/consultas";
import { diferencia, diferenciaDe, efectivoDe, leerMonto, textoCierre, textoDiferencia, type CierreCaja, type MontoMedio } from "@/lib/cierreCaja";
import { soles } from "@/lib/formato";
import { reporteCierre } from "@/lib/pdf/reportes";
import type { VentaDetalle } from "@/lib/tipos";
import { nombreMedio, type MedioRapido, type ModoVenta } from "@/lib/ventaRapida";

type Props = {
  modo: ModoVenta; evento: string; ventas: VentaDetalle[]; porMedio: MontoMedio[]; total: number; operaciones: number; unidades: string;
  /** Ventas que todavía no llegan a la base: hasta que lleguen no se puede cerrar */
  porEnviar: number;
  marcaDe: (v: VentaDetalle) => string; onRecargar: () => void; onCerrar: () => void; onCerrada: () => void;
};

const tonoDif = (d: number) => (d === 0 ? "bg-emerald-300 text-emerald-950" : d < 0 ? "bg-rose-300 text-rose-950" : "bg-amber-300 text-amber-950");

export function CerrarCaja({ modo, evento, ventas, porMedio, total, operaciones, unidades, porEnviar, marcaDe, onRecargar, onCerrar, onCerrada }: Props) {
  const avisar = useAvisos();
  const { rol } = usePermissions();
  const [resumen, setResumen] = useState<EstadoResumen | null>(null);
  const [guardando, setGuardando] = useState(false);
  const salir = () => { if (!guardando) onCerrar(); };
  const cerrar = usePantallaCompleta(salir);
  // El mismo id en cada intento: si se pierde la respuesta, repetir no crea otro cierre
  const id = useRef<string>(undefined);
  const titulo = modo === "pos" ? "Cerrar caja POS" : "Cerrar caja del evento";
  const tituloHecho = modo === "pos" ? "Caja POS cerrada" : "Caja del evento cerrada";
  const [nombre, setNombre] = useState(evento);
  const [fondo, setFondo] = useState("");
  const [contado, setContado] = useState("");
  const [hecho, setHecho] = useState<{ cierre: CierreCaja; ventas: VentaDetalle[] } | null>(null);

  const efectivo = efectivoDe(porMedio);
  const f = leerMonto(fondo), c = leerMonto(contado);
  const malo = Number.isNaN(f) || Number.isNaN(c);
  const dif = malo ? null : diferencia(f ?? 0, efectivo, c);

  async function confirmar(e: React.FormEvent) {
    e.preventDefault();
    if (malo) return avisar("error", "Escribe los montos solo con números, por ejemplo 120.50");
    setGuardando(true);
    id.current ??= crypto.randomUUID();
    const r = await sb().rpc("cerrar_caja", { p_id: id.current, p_evento: modo === "pos" ? "" : nombre, p_ventas: ventas.map((v) => v.id), p_fondo: f ?? 0, p_contado: c });
    setGuardando(false);
    if (r.error) {
      onRecargar();
      return avisar("error", /fetch|network|load failed/i.test(r.error.message) ? "Sin señal. La caja sigue abierta; vuelve a intentar." : mensajeError(r.error));
    }
    setHecho({ cierre: r.data as CierreCaja, ventas });
    navigator.vibrate?.(40);
    // Sale solo; al vendedor no se le muestra nada porque el mensaje es para el dueño
    if (modo === "eventos") pedirResumen((r.data as CierreCaja).id).then(setResumen);
    onCerrada();
  }

  const compartir = (cierre: CierreCaja) => enviar(textoCierre(cierre)).catch(() => avisar("error", "No se pudo abrir el menú para compartir. Descarga el PDF en su lugar."));
  const difHecha = hecho ? diferenciaDe(hecho.cierre) : null;
  return (
    <div role="dialog" aria-modal="true" aria-label={hecho ? tituloHecho : titulo} className="subir-cobro fixed inset-0 z-50 overflow-y-auto bg-tinta text-white"
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="mx-auto flex min-h-full w-full max-w-md flex-col p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-extrabold">{hecho ? tituloHecho : titulo}</h2>
          <button ref={cerrar} type="button" onClick={salir} aria-label="Volver a vender" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-xl hover:bg-white/15"><X className="h-6 w-6" /></button>
        </div>

        {hecho ? (
          <div className="entrar-arriba flex flex-1 flex-col">
            <div className="m-auto w-full py-6 text-center">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-300 text-emerald-950"><Check className="h-10 w-10" strokeWidth={3} aria-hidden /></span>
              <p className="mt-5 font-display text-5xl font-extrabold tabular-nums">{soles(hecho.cierre.total)}</p>
              {hecho.cierre.evento && <p className="mt-1 text-lg">{hecho.cierre.evento}</p>}
              {difHecha !== null && <p className={clsx("mx-auto mt-4 w-fit rounded-full px-4 py-1.5 font-bold", tonoDif(difHecha))}>{difHecha === 0 ? "El efectivo cuadra" : `${textoDiferencia(difHecha)} en efectivo`}</p>}
              <p className="mt-4 text-slate-300">La próxima venta empieza una caja nueva.</p>
              {modo === "eventos" && rol === "ADMIN" && resumen?.estado !== "APAGADO" && (
                <p role="status" className="mt-2 text-sm text-slate-300">
                  {!resumen ? "Enviando el resumen a tu WhatsApp…" : resumen.estado === "FALLIDO" ? "El resumen no llegó a tu WhatsApp. Reenvíalo desde Cajas cerradas" : "Resumen enviado a tu WhatsApp"}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <button type="button" onClick={() => compartir(hecho.cierre)} className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-oro font-display text-lg font-extrabold text-tinta transition active:scale-[.98]"><Send className="h-5 w-5" aria-hidden /> Compartir resumen</button>
              <div className="grid grid-cols-2 gap-2">
                <BotonPdf nombre="Cierre_caja" etiqueta="PDF" className="h-14 rounded-2xl" generar={() => reporteCierre(hecho.cierre, hecho.ventas, marcaDe)} />
                <button type="button" onClick={onCerrar} className="h-14 rounded-2xl bg-white/15 font-bold transition hover:bg-white/25">Listo</button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={confirmar} className="flex flex-1 flex-col gap-5 pt-3">
            <div>
              <p className="font-display text-5xl font-extrabold tabular-nums">{soles(total)}</p>
              <p className="mt-1 text-slate-300">{operaciones === 1 ? "1 venta" : `${operaciones} ventas`}, {unidades}</p>
            </div>
            <ul className="grid grid-cols-2 gap-2">
              {porMedio.map((m) => {
                const Icono = ICONO_MEDIO[m.medio as MedioRapido];
                return (
                  <li key={m.medio} style={{ background: COLOR_MEDIO[m.medio as MedioRapido] ?? "#475569" }} className={clsx("rounded-2xl p-3", !m.operaciones && "opacity-50")}>
                    <span className="flex items-center gap-1.5 text-sm font-semibold">{Icono && <Icono className="h-4 w-4" aria-hidden />} {nombreMedio(m.medio)}</span>
                    <span className="block font-display text-xl font-extrabold tabular-nums">{soles(m.monto)}</span>
                  </li>
                );
              })}
            </ul>

            <fieldset className="rounded-3xl bg-white/10 p-4">
              <legend className="sr-only">Conteo de efectivo</legend>
              <div className="mb-3 flex min-h-8 flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <p className="font-bold">Cuenta tu efectivo <span className="font-normal text-slate-300">(opcional)</span></p>
                <p aria-live="polite" className={clsx("text-sm font-bold", dif !== null && "rounded-full px-3 py-1", dif !== null && tonoDif(dif))}>
                  {malo ? "Solo números, por ejemplo 120.50" : dif === null ? `Debe haber ${soles((f ?? 0) + efectivo)}` : textoDiferencia(dif)}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Entrada etiqueta="Sencillo inicial" valor={fondo} onCambiar={setFondo} placeholder="0.00" monto />
                <Entrada etiqueta="Efectivo contado" valor={contado} onCambiar={setContado} placeholder={((f || 0) + efectivo).toFixed(2)} monto />
              </div>
            </fieldset>
            {modo === "eventos" && <Entrada etiqueta="Evento" valor={nombre} onCambiar={setNombre} placeholder="Sin nombre" />}

            <div className="sticky bottom-0 -mb-5 mt-auto bg-tinta pb-5 pt-3">
              {porEnviar > 0 && <p role="status" className="mb-3 rounded-xl bg-amber-200 px-3 py-2.5 text-sm font-semibold text-amber-950">{porEnviar === 1 ? "Falta enviar 1 venta" : `Falta enviar ${porEnviar} ventas`}. Podrás cerrar apenas {porEnviar === 1 ? "llegue" : "lleguen"}.</p>}
              <button type="submit" disabled={guardando || porEnviar > 0 || !ventas.length} className="flex h-16 w-full touch-manipulation items-center justify-center gap-2 rounded-2xl bg-oro font-display text-xl font-extrabold text-tinta transition active:scale-[.98] disabled:opacity-50">
                <LockKeyhole className="h-6 w-6" aria-hidden /> {guardando ? "Cerrando…" : "Cerrar caja"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Entrada({ etiqueta, valor, onCambiar, placeholder, monto }: { etiqueta: string; valor: string; onCambiar: (v: string) => void; placeholder: string; monto?: boolean }) {
  return (
    <label className="block min-w-0 scroll-mb-32">
      <span className="mb-1 block text-sm text-slate-300">{etiqueta}</span>
      <span className="flex h-14 items-center gap-1.5 rounded-xl bg-white px-3 text-slate-950 focus-within:ring-4 focus-within:ring-oro">
        {monto && <span className="text-slate-500" aria-hidden>S/</span>}
        <input value={valor} onChange={(e) => onCambiar(e.target.value)} placeholder={placeholder} inputMode={monto ? "decimal" : undefined} maxLength={monto ? 10 : 80} autoComplete="off"
          className={clsx("w-full min-w-0 scroll-mb-32 bg-transparent outline-none placeholder:text-slate-400", monto ? "font-display text-xl font-extrabold tabular-nums" : "text-base font-semibold")} />
      </span>
    </label>
  );
}
