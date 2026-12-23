"use client";
// Pantalla completa para que el cliente escanee desde el celular del vendedor.
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useUrl, type MedioConQr } from "./piezas";
import { celularBonito, colorDe, nombreDe } from "@/lib/mediosPago";

export function VistaCliente({ medios, medio: m, onCambiar, onCerrar }: { medios: MedioConQr[]; medio: MedioConQr; onCambiar: (m: MedioConQr) => void; onCerrar: () => void }) {
  const url = useUrl(m.qr);
  const cerrar = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    cerrar.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; antes?.focus(); };
  }, []);
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onCerrar]);
  // Con la pantalla apagándose el cliente no alcanza a escanear
  useEffect(() => {
    let bloqueo: WakeLockSentinel | undefined, cerrado = false;
    navigator.wakeLock?.request("screen").then((b) => { if (cerrado) b.release(); else bloqueo = b; }).catch(() => {});
    return () => { cerrado = true; bloqueo?.release().catch(() => {}); };
  }, []);

  return (
    <div role="dialog" aria-modal="true" aria-label={`QR de ${nombreDe(m)}`} className="fixed inset-0 z-50 flex flex-col overflow-y-auto text-white transition-colors duration-200"
      style={{ background: colorDe(m), paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="sin-barra flex gap-1 overflow-x-auto">
          {medios.length > 1 && medios.map((x) => (
            <button key={x.id} type="button" onClick={() => onCambiar(x)} aria-pressed={x.id === m.id}
              className={`h-11 shrink-0 rounded-xl px-4 text-sm font-semibold ${x.id === m.id ? "bg-white text-slate-950" : "text-white hover:bg-white/15"}`}>
              {nombreDe(x)}{medios.some((y) => y.id !== x.id && y.tipo === x.tipo) && ` ${x.titular.split(" ")[0]}`}
            </button>
          ))}
        </div>
        <button ref={cerrar} type="button" onClick={onCerrar} aria-label="Cerrar" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl hover:bg-white/15"><X className="h-6 w-6" /></button>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-5 pb-10 text-center">
        <p className="font-display text-3xl font-extrabold">Paga con {nombreDe(m)}</p>
        <div className="aspect-square w-full max-w-[min(26rem,58vh)] rounded-3xl bg-white p-4 shadow-2xl">
          {url && <img src={url} alt={`QR de ${nombreDe(m)} de ${m.titular}`} className="h-full w-full object-contain" />}
        </div>
        <div>
          {m.celular && <p className="font-display text-3xl font-extrabold tabular-nums">{celularBonito(m.celular)}</p>}
          <p className="mt-1 text-lg">{m.titular}</p>
        </div>
      </div>
    </div>
  );
}
