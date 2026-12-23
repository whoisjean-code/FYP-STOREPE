"use client";
import { useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ImageUp, Loader2 } from "lucide-react";
import clsx from "clsx";
import { Boton, Campo, Confirmar, Interruptor, Modal, mensajeError, useAvisos } from "../ui";
import { useUrl, type MedioConQr } from "./piezas";
import { sb } from "@/lib/consultas";
import { avisoCci, BANCOS, celularBonito, cciBonito, NOMBRE_TIPO, nombreDe, prepararMedio, type FormMedio, type TipoMedio } from "@/lib/mediosPago";
import { prepararQr, type QrListo } from "@/lib/qr";

export const BUCKET_QR = "medios-pago";
const borrarQr = (path: string | null | undefined) => (path ? sb().storage.from(BUCKET_QR).remove([path]) : null);

export function ModalMedio({ medio: m, tipoInicial, onCerrar, onGuardado }: { medio: MedioConQr | null; tipoInicial: TipoMedio; onCerrar: () => void; onGuardado: () => void }) {
  const avisar = useAvisos();
  const [f, setF] = useState<FormMedio>({
    tipo: m?.tipo ?? tipoInicial, titular: m?.titular ?? "", celular: m?.celular ? celularBonito(m.celular) : "", banco: m?.banco ?? "BCP",
    tipo_cuenta: m?.tipo_cuenta ?? "AHORROS", moneda: m?.moneda ?? "PEN", cuenta: m?.cuenta ?? "", cci: m?.cci ? cciBonito(m.cci) : "", activo: m?.activo ?? true,
  });
  const [otroBanco, setOtroBanco] = useState(Boolean(m?.banco && !BANCOS.some((b) => b.nombre === m.banco)));
  const [qr, setQr] = useState<QrListo | null>(null);
  const [leyendo, setLeyendo] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState(false);
  const selector = useRef<HTMLInputElement>(null);
  const vista = useUrl(qr?.imagen ?? m?.qr ?? null);
  const banco = f.tipo === "BANCO";
  const set = (k: "titular" | "celular" | "cuenta" | "cci" | "banco") => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const aviso = avisoCci(f.banco, f.cci);

  async function elegir(archivo: File | undefined) {
    if (!archivo) return;
    setLeyendo(true);
    try { setQr(await prepararQr(archivo)); } catch (e) { avisar("error", mensajeError(e)); } finally { setLeyendo(false); }
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    const r = prepararMedio(f, Boolean(qr || m?.qr_path));
    if ("error" in r) return avisar("error", r.error);
    setGuardando(true);
    let nuevo: string | null = null;
    try {
      if (qr && !banco) {
        const path = `${crypto.randomUUID()}.png`;
        const s = await sb().storage.from(BUCKET_QR).upload(path, qr.imagen, { contentType: "image/png", cacheControl: "31536000" });
        if (s.error) throw s.error;
        nuevo = path;
      }
      const fila = { ...r.fila, ...(nuevo ? { qr_path: nuevo, qr_fecha: new Date().toISOString() } : {}) };
      const g = m ? await sb().from("medios_pago").update(fila).eq("id", m.id) : await sb().from("medios_pago").insert(fila);
      if (g.error) throw g.error;
    } catch (err) {
      await borrarQr(nuevo);
      setGuardando(false);
      return avisar("error", mensajeError(err));
    }
    if (nuevo) await borrarQr(m?.qr_path);
    avisar("ok", m ? "Medio de pago actualizado" : "Medio de pago agregado");
    onCerrar();
    onGuardado();
  }

  async function eliminar() {
    if (!m) return;
    setGuardando(true);
    const { error } = await sb().from("medios_pago").delete().eq("id", m.id);
    if (error) { setGuardando(false); return avisar("error", mensajeError(error)); }
    await borrarQr(m.qr_path);
    avisar("ok", "Medio de pago eliminado");
    onCerrar();
    onGuardado();
  }

  if (borrar && m) return <Confirmar abierto titulo={`Eliminar ${nombreDe(m)} de ${m.titular}`} cargando={guardando} onCancelar={() => setBorrar(false)} onConfirmar={eliminar}
    mensaje="Vendedores y distribuidores dejan de verlo. Si solo quieres esconderlo un tiempo, apágalo en vez de eliminarlo." />;
  return (
    <Modal abierto onCerrar={onCerrar} titulo={m ? `Editar ${nombreDe(m)}` : "Agregar medio de pago"} ancho="max-w-lg"
      pie={<>
        {m && <Boton type="button" variante="fantasma" className="mr-auto !text-rose-700" onClick={() => setBorrar(true)}>Eliminar</Boton>}
        <Boton type="button" variante="secundario" onClick={onCerrar}>Cancelar</Boton><Boton form="form-medio" cargando={guardando} disabled={leyendo}>Guardar</Boton>
      </>}>
      <form id="form-medio" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        {!m && (
          <div role="group" aria-label="Tipo de medio de pago" className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 sm:col-span-2">
            {(Object.keys(NOMBRE_TIPO) as TipoMedio[]).map((t) => (
              <button key={t} type="button" aria-pressed={f.tipo === t} onClick={() => setF({ ...f, tipo: t })}
                className={clsx("min-h-11 rounded-lg px-2 text-sm font-semibold transition", f.tipo === t ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-950")}>{NOMBRE_TIPO[t]}</button>
            ))}
          </div>
        )}
        {!banco && (
          <div className="sm:col-span-2">
            <input ref={selector} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-label="Imagen del QR" onChange={(e) => { elegir(e.target.files?.[0]); e.target.value = ""; }} />
            <button type="button" disabled={leyendo} onClick={() => selector.current?.click()}
              onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); elegir(e.dataTransfer.files[0]); }}
              className="flex w-full items-center gap-4 rounded-2xl border-2 border-dashed border-slate-300 p-3 text-left transition hover:border-slate-500">
              <span className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-slate-500">
                {leyendo ? <Loader2 className="h-6 w-6 animate-spin" /> : vista ? <img src={vista} alt="QR elegido" className="h-full w-full bg-white object-contain p-1" /> : <ImageUp className="h-7 w-7" />}
              </span>
              <span className="min-w-0 text-sm">
                <span className="block font-semibold text-slate-950">{leyendo ? "Leyendo el QR…" : vista ? "Cambiar el QR" : `Subir el QR de ${NOMBRE_TIPO[f.tipo]}`}</span>
                <span className="mt-0.5 block text-slate-500">Sirve la captura de pantalla completa: el QR se recorta solo</span>
              </span>
            </button>
            {qr && (qr.leido
              ? <p className="mt-2 flex items-start gap-2 text-sm font-medium text-emerald-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> El QR se lee bien</p>
              : <p className="mt-2 flex items-start gap-2 text-sm font-medium text-amber-800"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> No encontramos un QR en la imagen. Prueba con otra captura o escanéalo tú antes de guardar</p>)}
          </div>
        )}
        {!banco && <Campo etiqueta={`Celular de ${NOMBRE_TIPO[f.tipo]}`}><input className="campo" type="tel" inputMode="tel" autoComplete="off" value={f.celular} onChange={set("celular")} placeholder="999 888 777" /></Campo>}
        {banco && <>
          <Campo etiqueta="Banco *" className={otroBanco ? undefined : "sm:col-span-2"}>
            <select className="campo" value={otroBanco ? "otro" : f.banco} onChange={(e) => { const o = e.target.value === "otro"; setOtroBanco(o); setF({ ...f, banco: o ? "" : e.target.value }); }}>
              {BANCOS.map((b) => <option key={b.nombre}>{b.nombre}</option>)}
              <option value="otro">Otro banco o caja</option>
            </select>
          </Campo>
          {otroBanco && <Campo etiqueta="Nombre del banco *"><input required className="campo" value={f.banco} onChange={set("banco")} /></Campo>}
          <Campo etiqueta="Tipo de cuenta"><select className="campo" value={f.tipo_cuenta} onChange={(e) => setF({ ...f, tipo_cuenta: e.target.value as FormMedio["tipo_cuenta"] })}><option value="AHORROS">Ahorros</option><option value="CORRIENTE">Corriente</option></select></Campo>
          <Campo etiqueta="Moneda"><select className="campo" value={f.moneda} onChange={(e) => setF({ ...f, moneda: e.target.value as FormMedio["moneda"] })}><option value="PEN">Soles</option><option value="USD">Dólares</option></select></Campo>
          <Campo etiqueta="Número de cuenta" className="sm:col-span-2"><input className="campo tabular-nums" inputMode="numeric" autoComplete="off" value={f.cuenta} onChange={set("cuenta")} /></Campo>
          <Campo etiqueta="CCI" className="sm:col-span-2" ayuda={aviso ? <span className="font-medium text-amber-800">{aviso}</span> : "20 dígitos, para depositar desde otro banco"}>
            <input className="campo tabular-nums" inputMode="numeric" autoComplete="off" value={f.cci} onChange={set("cci")} /></Campo>
        </>}
        <Campo etiqueta="A nombre de *" className={banco ? "sm:col-span-2" : undefined}><input required className="campo" autoComplete="off" value={f.titular} onChange={set("titular")} placeholder="Como sale al pagar" /></Campo>
        <div className="sm:col-span-2"><Interruptor activo={f.activo} onChange={(v) => setF({ ...f, activo: v })} etiqueta="Visible para vendedores y distribuidores" /></div>
      </form>
    </Modal>
  );
}
