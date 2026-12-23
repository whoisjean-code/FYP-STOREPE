"use client";
import { Download, EyeOff, Landmark, Maximize2, Pencil, QrCode, Send } from "lucide-react";
import { Boton, useAvisos } from "../ui";
import { DatoCopiable, enviar, guardarQr, useUrl, type MedioConQr } from "./piezas";
import { TARJETA } from "../productos/piezas";
import { celularBonito, cciBonito, colorDe, detalleCuenta, nombreDe, textoMedio } from "@/lib/mediosPago";

type Props = { medio: MedioConQr; puedeEnviar: boolean; onEditar?: () => void; onMostrar: () => void };

const Editar = ({ medio, onEditar, claro }: { medio: MedioConQr; onEditar?: () => void; claro?: boolean }) => onEditar ? (
  <button type="button" onClick={onEditar} aria-label={`Editar ${nombreDe(medio)} de ${medio.titular}`}
    className={`-my-2 -mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${claro ? "text-white hover:bg-white/15" : "text-slate-500 hover:bg-slate-100"}`}><Pencil className="h-4 w-4" /></button>
) : null;
const Oculto = () => <p className="flex items-center gap-2 text-sm font-medium text-amber-800"><EyeOff className="h-4 w-4 shrink-0" /> Oculto para vendedores y distribuidores</p>;

/** Yape o Plin: el QR manda, porque es lo que el cliente escanea */
export function TarjetaQr({ medio: m, puedeEnviar, onEditar, onMostrar }: Props) {
  const avisar = useAvisos();
  const url = useUrl(m.qr);
  const fallo = () => avisar("error", "No se pudo abrir el menú para compartir. Copia el número en su lugar.");
  return (
    <article className={`${TARJETA} overflow-hidden`}>
      <div className="px-4 pb-20 pt-4 text-white" style={{ background: colorDe(m) }}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-extrabold leading-none">{nombreDe(m)}</h3>
            <p className="mt-1.5 break-words text-sm text-white/90">{m.titular}</p>
          </div>
          <Editar medio={m} onEditar={onEditar} claro />
        </div>
      </div>
      <div className="-mt-16 flex flex-1 flex-col gap-3 p-4 pt-0">
        {url ? (
          <button type="button" onClick={onMostrar} aria-label={`Ver en grande el QR de ${nombreDe(m)}`}
            className="group relative mx-auto aspect-square w-full max-w-60 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-200">
            <img src={url} alt={`QR de ${nombreDe(m)} de ${m.titular}`} className="h-full w-full object-contain" />
            <span className="absolute -bottom-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full bg-tinta text-white shadow-lg transition group-hover:scale-105"><Maximize2 className="h-4 w-4" /></span>
          </button>
        ) : (
          <div className="mx-auto flex aspect-square w-full max-w-60 flex-col items-center justify-center gap-2 rounded-2xl bg-white p-6 text-center text-sm text-slate-500 shadow-lg ring-1 ring-slate-200">
            <QrCode className="h-9 w-9 text-slate-300" />
            {m.qrFallo ? "No se pudo cargar el QR. Actualiza la página." : m.qr_path ? "Cargando el QR…" : onEditar
              ? <button type="button" onClick={onEditar} className="min-h-11 font-semibold text-amber-700 underline underline-offset-2">Subir el QR</button> : "Paga con el número de celular"}
          </div>
        )}
        <div className="mt-auto space-y-3 pt-2">
          {m.celular && <DatoCopiable etiqueta="Celular" valor={celularBonito(m.celular)} copia={m.celular} grande />}
          <div className="flex gap-2 [&>*]:min-h-11 [&>*]:flex-1">
            {m.qr && <Boton variante="secundario" onClick={() => guardarQr(m.qr!).catch(fallo)}><Download className="h-4 w-4" /> Guardar QR</Boton>}
            {puedeEnviar && <Boton variante="secundario" onClick={() => enviar(textoMedio(m), m.qr).catch(fallo)}><Send className="h-4 w-4" /> Enviar</Boton>}
          </div>
          {!m.activo && <Oculto />}
        </div>
      </div>
    </article>
  );
}

export function TarjetaBanco({ medio: m, puedeEnviar, onEditar }: Omit<Props, "onMostrar">) {
  const avisar = useAvisos();
  return (
    <article className={`${TARJETA} gap-4 p-4`}>
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: colorDe(m) }}><Landmark className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-extrabold leading-tight">{nombreDe(m)}</h3>
          <p className="text-sm text-slate-600">{detalleCuenta(m)}</p>
        </div>
        <Editar medio={m} onEditar={onEditar} />
      </div>
      <div className="space-y-2">
        {m.cuenta && <DatoCopiable etiqueta="N.º de cuenta" valor={m.cuenta} copia={m.cuenta} />}
        {m.cci && <DatoCopiable etiqueta="CCI, desde otro banco" valor={cciBonito(m.cci)} copia={m.cci} />}
      </div>
      <div className="mt-auto flex items-end justify-between gap-3">
        <p className="min-w-0 text-sm"><span className="block text-xs text-slate-500">A nombre de</span><span className="break-words font-semibold">{m.titular}</span></p>
        {puedeEnviar && <Boton variante="secundario" className="min-h-11 shrink-0" onClick={() => enviar(textoMedio(m)).catch(() => avisar("error", "No se pudo abrir el menú para compartir. Copia los números en su lugar."))}><Send className="h-4 w-4" /> Enviar</Boton>}
      </div>
      {!m.activo && <Oculto />}
    </article>
  );
}
