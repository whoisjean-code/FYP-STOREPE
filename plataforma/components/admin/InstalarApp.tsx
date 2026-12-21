"use client";
import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { Modal } from "./ui";
import { detectarPlataforma, EVENTO_ABRIR, EVENTO_CAMBIO, PASOS, yaInstalada, type Plataforma } from "@/lib/pwa";

const CLAVE_AVISO = "fyp_instalar_oculto";

/** true cuando el panel se está usando en el navegador y todavía se puede instalar. */
function useInstalable() {
  const [instalable, setInstalable] = useState(false);
  useEffect(() => {
    const modo = window.matchMedia("(display-mode: standalone)");
    const revisar = () => setInstalable(!yaInstalada());
    const instalada = () => setInstalable(false);
    revisar();
    modo.addEventListener("change", revisar);
    window.addEventListener("appinstalled", instalada);
    return () => {
      modo.removeEventListener("change", revisar);
      window.removeEventListener("appinstalled", instalada);
    };
  }, []);
  return instalable;
}

/** Botón del menú lateral. */
export function BotonInstalar({ onClick }: { onClick?: () => void }) {
  if (!useInstalable()) return null;
  return (
    <button type="button" onClick={() => { onClick?.(); window.dispatchEvent(new Event(EVENTO_ABRIR)); }}
      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-oro transition hover:bg-white/5">
      <Download className="h-4 w-4" /> Instalar app
    </button>
  );
}

/** Aviso en celular (se cierra una vez y no vuelve) y ventana con los pasos para instalar. */
export function InstalarApp() {
  const instalable = useInstalable();
  const [aviso, setAviso] = useState(false);
  const [pasos, setPasos] = useState<Plataforma | null>(null);

  const ocultarAviso = () => {
    setAviso(false);
    try { localStorage.setItem(CLAVE_AVISO, "1"); } catch { /* modo privado */ }
  };

  useEffect(() => {
    // En iPhone no hay evento de instalación: se avisa igual y se muestran los pasos.
    const revisar = () => {
      let oculto = false;
      try { oculto = localStorage.getItem(CLAVE_AVISO) === "1"; } catch { /* modo privado */ }
      const ios = detectarPlataforma(navigator.userAgent, navigator.maxTouchPoints) === "ios";
      setAviso(!oculto && (ios || Boolean(window.__fypInstalar)));
    };
    const instalar = async () => {
      const evento = window.__fypInstalar;
      if (!evento) return setPasos(detectarPlataforma(navigator.userAgent, navigator.maxTouchPoints));
      window.__fypInstalar = null; // el navegador solo permite usarlo una vez
      await evento.prompt();
      ocultarAviso();
    };
    revisar();
    window.addEventListener(EVENTO_CAMBIO, revisar);
    window.addEventListener(EVENTO_ABRIR, instalar);
    return () => {
      window.removeEventListener(EVENTO_CAMBIO, revisar);
      window.removeEventListener(EVENTO_ABRIR, instalar);
    };
  }, []);

  return (
    <>
      {instalable && aviso && (
        <div className="flex items-center gap-3 border-b border-white/10 bg-tinta px-4 py-2.5 text-white lg:hidden">
          <img src="/panel/icono-192.png" alt="" className="h-9 w-9" />
          <p className="min-w-0 flex-1 text-sm font-semibold leading-tight">Usa el panel como app en tu celular</p>
          <button type="button" onClick={() => window.dispatchEvent(new Event(EVENTO_ABRIR))}
            className="rounded-lg bg-oro px-3 py-2 text-sm font-bold text-tinta active:brightness-90">Instalar</button>
          <button type="button" onClick={ocultarAviso} aria-label="Cerrar aviso" className="-mr-2 p-2 text-slate-400 active:text-white"><X className="h-5 w-5" /></button>
        </div>
      )}
      <Modal abierto={pasos !== null} onCerrar={() => setPasos(null)} titulo="Instalar la app" ancho="max-w-md">
        <ol className="space-y-4">
          {pasos && PASOS[pasos].map((paso, i) => (
            <li key={paso} className="flex gap-3 text-sm leading-relaxed text-slate-700">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tinta text-xs font-bold text-oro">{i + 1}</span>
              <span className="pt-0.5">{paso}</span>
            </li>
          ))}
        </ol>
      </Modal>
    </>
  );
}
