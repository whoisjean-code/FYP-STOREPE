"use client";
// Cobro de Venta rápida a pantalla completa: el cliente ve cuánto pagar y el QR, la cuenta o su vuelto.
// Se cambia de medio tocando arriba o deslizando.
import Link from "next/link";
import { useRef, useState } from "react";
import { Banknote, Check, Landmark, QrCode, Send, Smartphone, X, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import { useAvisos } from "../ui";
import { DatoCopiable, enviar, usePantallaCompleta, useUrl, type MedioConQr } from "./piezas";
import { cciBonito, celularBonito, detalleCuenta, textoMedio } from "@/lib/mediosPago";
import { soles } from "@/lib/formato";
import { cuentasDe, MEDIOS_RAPIDOS, nombreMedio, opcionesEfectivo, type MedioRapido } from "@/lib/ventaRapida";

export const COLOR_MEDIO: Record<MedioRapido, string> = { Yape: "#7c2bb0", Plin: "#007c9e", Efectivo: "#16804a", "Transferencia BCP": "#1f3f94" };
export const ICONO_MEDIO: Record<MedioRapido, LucideIcon> = { Yape: QrCode, Plin: Smartphone, Efectivo: Banknote, "Transferencia BCP": Landmark };
/** Parecidos a los billetes reales, para reconocerlos de un vistazo */
const COLOR_BILLETE: Record<number, string> = { 10: "#3c7a4c", 20: "#a3562a", 50: "#a03e58", 100: "#2f619f", 200: "#6d5c80" };

type Props = {
  medio: MedioRapido; total: number; cuentas: MedioConQr[]; fallo: boolean; puedeConfigurar: boolean;
  onCambiar: (m: MedioRapido) => void; onCerrar: () => void; onPagado: (m: MedioRapido, vuelto?: number) => void;
};

export function PantallaCobro({ medio, total, cuentas, fallo, puedeConfigurar, onCambiar, onCerrar, onPagado }: Props) {
  const cerrar = usePantallaCompleta(onCerrar);
  const [elegida, setElegida] = useState<string | null>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const i = MEDIOS_RAPIDOS.indexOf(medio);
  const opciones = cuentasDe(medio, cuentas);
  const cuenta = opciones.find((c) => c.id === elegida) ?? opciones[0];

  function soltar(e: React.TouchEvent) {
    const de = toque.current, a = e.changedTouches[0];
    toque.current = null;
    if (!de) return;
    const dx = a.clientX - de.x;
    if (Math.abs(dx) < 60 || Math.abs(dx) < 1.5 * Math.abs(a.clientY - de.y)) return;
    const otro = MEDIOS_RAPIDOS[i + (dx < 0 ? 1 : -1)];
    if (otro) onCambiar(otro);
  }

  return (
    <div role="dialog" aria-modal="true" aria-label={`Cobrar ${soles(total)}`} className="subir-cobro fixed inset-0 z-50 flex flex-col text-white transition-colors duration-300"
      style={{ background: COLOR_MEDIO[medio], paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
      onTouchStart={(e) => { toque.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }} onTouchEnd={soltar}>
      <div className="mx-auto w-full max-w-xl p-3 pb-0">
        <div role="group" aria-label="Medio de pago" className="relative grid grid-cols-4 rounded-2xl bg-black/25 p-1">
          <span aria-hidden className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-xl bg-white transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `translateX(${i * 100}%)` }} />
          {MEDIOS_RAPIDOS.map((m) => {
            const Icono = ICONO_MEDIO[m];
            return (
              <button key={m} type="button" aria-pressed={m === medio} onClick={() => onCambiar(m)}
                className={clsx("relative flex h-14 touch-manipulation flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white sm:text-sm", m === medio ? "text-slate-950" : "text-white")}>
                <Icono className="h-5 w-5" aria-hidden /> {nombreMedio(m)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-5">
        <button ref={cerrar} type="button" onClick={onCerrar} aria-label="Cerrar" className="absolute right-3 top-2 z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl hover:bg-white/15"><X className="h-6 w-6" /></button>
        <div className="m-auto flex w-full max-w-md flex-col items-center gap-4 py-2 text-center">
          <p><span className="block text-base">Total a pagar</span><span className="block font-display text-5xl font-extrabold leading-tight tabular-nums">{soles(total)}</span></p>
          <div key={`${medio}${cuenta?.id}`} className="entrar-arriba flex w-full flex-col items-center gap-4">
            {opciones.length > 1 && (
              <div className="flex flex-wrap justify-center gap-2">
                {opciones.map((c) => (
                  <button key={c.id} type="button" aria-pressed={c.id === cuenta.id} onClick={() => setElegida(c.id)}
                    className={clsx("h-11 rounded-full px-4 text-sm font-semibold", c.id === cuenta.id ? "bg-white text-slate-950" : "bg-black/25")}>{c.titular}</button>
                ))}
              </div>
            )}
            {medio === "Efectivo" ? <Billetes total={total} onElegir={(vuelto) => onPagado("Efectivo", vuelto)} />
              : cuenta ? (cuenta.tipo === "BANCO" ? <Cuenta cuenta={cuenta} /> : <Qr cuenta={cuenta} />)
              : (
                <div className="w-full rounded-3xl bg-black/20 p-6">
                  <p className="font-display text-xl font-extrabold">{fallo ? "No se pudieron cargar tus medios de pago" : `Aún no hay ${medio === "Transferencia BCP" ? "una cuenta BCP en soles" : `un QR de ${medio}`}`}</p>
                  <p className="mt-1">{fallo ? "Vuelve a entrar cuando tengas señal." : puedeConfigurar ? "Agrégalo una vez y saldrá aquí en cada venta." : "Pídele al administrador que lo agregue."} Igual puedes registrar el pago.</p>
                  {!fallo && puedeConfigurar && <Link href="/admin/medios-pago" className="mt-4 inline-flex h-11 items-center rounded-xl bg-white px-4 text-sm font-bold text-slate-950">Ir a Medios de pago</Link>}
                </div>
              )}
          </div>
        </div>
      </div>

      {medio !== "Efectivo" && (
        <div className="mx-auto w-full max-w-md px-4 pb-4 pt-2">
          <button type="button" onClick={() => onPagado(medio)} className="flex h-16 w-full touch-manipulation items-center justify-center gap-2 rounded-2xl bg-white font-display text-xl font-extrabold text-slate-950 transition active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><Check className="h-6 w-6" strokeWidth={3} aria-hidden /> Ya pagó</button>
        </div>
      )}
    </div>
  );
}

function Qr({ cuenta: c }: { cuenta: MedioConQr }) {
  const url = useUrl(c.qr);
  return (
    <>
      {c.qr_path && !c.qrFallo && (
        <div className="flex aspect-square w-full max-w-[min(24rem,40dvh)] items-center justify-center rounded-3xl bg-white p-4 shadow-2xl">
          {url ? <img src={url} alt={`QR de ${c.titular}`} className="h-full w-full object-contain" /> : <span className="text-sm text-slate-600">Cargando el QR…</span>}
        </div>
      )}
      {c.qrFallo && <p className="rounded-2xl bg-black/20 px-4 py-3">No se pudo cargar el QR. {c.celular ? "Que pague al número." : "Usa otro medio."}</p>}
      <div>
        {c.celular && <p className="font-display text-3xl font-extrabold tabular-nums">{celularBonito(c.celular)}</p>}
        <p className="text-lg">{c.titular}</p>
      </div>
    </>
  );
}

function Cuenta({ cuenta: c }: { cuenta: MedioConQr }) {
  const avisar = useAvisos();
  return (
    <div className="w-full space-y-2 rounded-3xl bg-white p-4 text-left text-slate-950 shadow-2xl">
      <div className="px-1 pb-1">
        <p className="font-display text-xl font-extrabold">{c.banco}</p>
        <p className="text-sm text-slate-600">{detalleCuenta(c)}, a nombre de {c.titular}</p>
      </div>
      {c.cuenta && <DatoCopiable etiqueta="N.º de cuenta" valor={c.cuenta} copia={c.cuenta} grande />}
      {c.cci && <DatoCopiable etiqueta="CCI, desde otro banco" valor={cciBonito(c.cci)} copia={c.cci} />}
      <button type="button" onClick={() => enviar(textoMedio(c)).catch(() => avisar("error", "No se pudo abrir el menú para compartir. Copia los números en su lugar."))}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-slate-950 ring-1 ring-slate-300 transition hover:bg-slate-50"><Send className="h-4 w-4" /> Enviar al cliente</button>
    </div>
  );
}

function Billetes({ total, onElegir }: { total: number; onElegir: (vuelto: number) => void }) {
  return (
    <div className="w-full">
      <p className="mb-3">¿Con cuánto paga?</p>
      <div className="grid grid-cols-2 gap-3">
        {opcionesEfectivo(total).map((o) => (
          <button key={o.paga} type="button" onClick={() => onElegir(o.vuelto)} style={o.vuelto ? { background: COLOR_BILLETE[o.paga] } : undefined}
            className={clsx("h-24 touch-manipulation rounded-2xl px-4 text-left shadow-lg transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white", o.vuelto ? "text-white ring-1 ring-white/30" : "bg-white text-slate-950")}>
            <span className="block font-display text-2xl font-extrabold leading-tight">{o.vuelto ? `S/ ${o.paga}` : "Exacto"}</span>
            <span className="block text-sm">{o.vuelto ? `Vuelto ${soles(o.vuelto)}` : "Sin vuelto"}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
