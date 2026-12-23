"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import clsx from "clsx";
import { useAvisos } from "../ui";
import type { MedioPago } from "@/lib/mediosPago";

/** Un medio con su QR ya descargado (el bucket es privado, por eso no hay una URL fija) */
export type MedioConQr = MedioPago & { qr: File | null; qrFallo: boolean };

/** URL temporal para mostrar un archivo; se libera sola */
export function useUrl(archivo: Blob | null): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!archivo) return setUrl(null);
    const u = URL.createObjectURL(archivo);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [archivo]);
  return url;
}

/** Vista que tapa todo: enfoca el botón de cerrar, cierra con Escape y mantiene la pantalla encendida */
export function usePantallaCompleta(onCerrar: () => void) {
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
  return cerrar;
}

/** Dato que se copia al tocarlo en cualquier parte de la fila */
export function DatoCopiable({ etiqueta, valor, copia, grande }: { etiqueta: string; valor: string; copia: string; grande?: boolean }) {
  const avisar = useAvisos();
  const [copiado, setCopiado] = useState(false);
  useEffect(() => {
    if (!copiado) return;
    const t = setTimeout(() => setCopiado(false), 1800);
    return () => clearTimeout(t);
  }, [copiado]);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(copia);
      setCopiado(true);
    } catch { avisar("error", "No se pudo copiar. Mantén presionado el número para copiarlo."); }
  }
  return (
    <button type="button" onClick={copiar} aria-label={`Copiar ${etiqueta}: ${valor}`}
      className="block min-h-14 w-full rounded-xl bg-slate-50 px-3 py-2 text-left transition hover:bg-slate-100 active:bg-slate-200">
      <span className="flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500">{etiqueta}</span>
        <span aria-live="polite" className={clsx("flex shrink-0 items-center gap-1.5 text-sm font-semibold", copiado ? "text-emerald-700" : "text-slate-600")}>
          {copiado ? <><Check className="h-4 w-4" /> Copiado</> : <><Copy className="h-4 w-4" /> Copiar</>}
        </span>
      </span>
      <span className={clsx("block select-text break-words font-semibold tabular-nums text-slate-950", grande ? "font-display text-xl font-extrabold" : "text-[15px]")}>{valor}</span>
    </button>
  );
}

/** Abre el menú de compartir del celular; en computadora, WhatsApp con el texto escrito */
export async function enviar(texto: string, qr: File | null = null) {
  const datos: ShareData = { text: texto };
  if (qr && navigator.canShare?.({ files: [qr] })) datos.files = [qr];
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share(datos); } catch (e) { if ((e as Error).name !== "AbortError") throw e; }
    return;
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
}

/** En iPhone guardar en Fotos solo se puede desde el menú de compartir */
export async function guardarQr(qr: File) {
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [qr] })) {
    try { await navigator.share({ files: [qr] }); } catch (e) { if ((e as Error).name !== "AbortError") throw e; }
    return;
  }
  const url = URL.createObjectURL(qr);
  const a = document.createElement("a");
  a.href = url; a.download = qr.name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
