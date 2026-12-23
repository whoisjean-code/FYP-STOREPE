"use client";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { Boton, Campo, Confirmar, Insignia, Interruptor, Modal, Vacio, mensajeError, useAvisos } from "../ui";
import { BotonPedir, TARJETA } from "./piezas";
import type { DatosProductos } from "./datos";
import { sb } from "@/lib/consultas";
import { telefonoBonito } from "@/lib/formato";
import { telefonoWhatsApp } from "@/lib/kapso";
import type { Proveedor } from "@/lib/pedidosProveedor";

export function PanelProveedores({ datos, editar, onEditar, onPedir, recargar }: {
  datos: DatosProductos; editar: Proveedor | "nuevo" | null; onEditar: (p: Proveedor | "nuevo" | null) => void; onPedir: (p: Proveedor) => void; recargar: () => void;
}) {
  const { proveedores, marcas } = datos;
  return (
    <>
      {!proveedores.length ? <Vacio>Aún no hay proveedores. Agrega el primero con “Nuevo proveedor”.</Vacio> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {proveedores.map((p) => {
            const suyas = marcas.filter((m) => m.proveedor_id === p.id);
            return (
              <article key={p.id} className={TARJETA}>
                <div className="flex items-start justify-between gap-2 p-4 pb-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-extrabold leading-snug">{p.nombre}</h2>
                    <p className="mt-0.5 text-sm text-slate-500">{[p.contacto, `entrega en ${p.dias_entrega} ${p.dias_entrega === 1 ? "día" : "días"}`].filter(Boolean).join(" · ")}</p>
                  </div>
                  <button type="button" onClick={() => onEditar(p)} aria-label={`Editar ${p.nombre}`} className="-mr-2 -mt-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><Pencil className="h-4 w-4" /></button>
                </div>
                <dl className="space-y-3 px-4 text-sm">
                  <div><dt className="text-xs text-slate-500">WhatsApp</dt><dd className="font-semibold tabular-nums">
                    {p.whatsapp ? telefonoBonito(p.whatsapp) : <button type="button" onClick={() => onEditar(p)} className="text-amber-700 underline underline-offset-2">Agregar número</button>}</dd></div>
                  <div><dt className="text-xs text-slate-500">Marcas que te vende</dt><dd className="mt-1 flex flex-wrap gap-1.5">
                    {suyas.length ? suyas.map((m) => <Insignia key={m.clave} color="morado">{m.nombre}</Insignia>) : <span className="text-slate-500">Ninguna. Elígelo en la marca</span>}</dd></div>
                </dl>
                <div className="mt-auto p-4">
                  {p.activo ? <BotonPedir className="w-full" onClick={() => onPedir(p)}>Hacer pedido</BotonPedir> : <Insignia>Inactivo</Insignia>}
                </div>
              </article>
            );
          })}
        </div>
      )}
      {editar && <ModalProveedor proveedor={editar === "nuevo" ? null : editar} onCerrar={() => onEditar(null)} onGuardado={recargar} />}
    </>
  );
}

function ModalProveedor({ proveedor: p, onCerrar, onGuardado }: { proveedor: Proveedor | null; onCerrar: () => void; onGuardado: () => void }) {
  const avisar = useAvisos();
  const [f, setF] = useState({ nombre: p?.nombre ?? "", contacto: p?.contacto ?? "", whatsapp: p?.whatsapp ?? "", ruc: p?.ruc ?? "",
    dias_entrega: String(p?.dias_entrega ?? 7), notas: p?.notas ?? "", activo: p?.activo ?? true });
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    const whatsapp = telefonoWhatsApp(f.whatsapp);
    if (whatsapp && whatsapp.length < 10) return avisar("error", "El WhatsApp está incompleto. Escribe los 9 dígitos o el número con código de país.");
    setGuardando(true);
    const fila = { nombre: f.nombre.trim(), contacto: f.contacto.trim() || null, whatsapp: whatsapp || null, ruc: f.ruc.trim() || null,
      dias_entrega: Number(f.dias_entrega) || 0, notas: f.notas.trim() || null, activo: f.activo };
    const r = p ? await sb().from("proveedores").update(fila).eq("id", p.id) : await sb().from("proveedores").insert(fila);
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    avisar("ok", p ? "Proveedor actualizado" : "Proveedor agregado. Elígelo en las marcas que te vende");
    onCerrar();
    onGuardado();
  }
  async function eliminar() {
    if (!p) return;
    setGuardando(true);
    const { error } = await sb().from("proveedores").delete().eq("id", p.id);
    setGuardando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Proveedor eliminado");
    onCerrar();
    onGuardado();
  }

  if (borrar && p) return <Confirmar abierto titulo={`Eliminar ${p.nombre}`} cargando={guardando} onCancelar={() => setBorrar(false)} onConfirmar={eliminar}
    mensaje="Sus marcas quedan sin proveedor. Los pedidos que ya hiciste se conservan." />;
  return (
    <Modal abierto onCerrar={onCerrar} titulo={p ? "Editar proveedor" : "Nuevo proveedor"} ancho="max-w-lg"
      pie={<>
        {p && <Boton type="button" variante="fantasma" className="mr-auto !text-rose-700" onClick={() => setBorrar(true)}>Eliminar</Boton>}
        <Boton type="button" variante="secundario" onClick={onCerrar}>Cancelar</Boton><Boton form="form-proveedor" cargando={guardando}>Guardar</Boton>
      </>}>
      <form id="form-proveedor" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Nombre o empresa *" className="sm:col-span-2"><input required className="campo" value={f.nombre} onChange={set("nombre")} /></Campo>
        <Campo etiqueta="WhatsApp" ayuda="Del extranjero, con código de país"><input className="campo" type="tel" inputMode="tel" value={f.whatsapp} onChange={set("whatsapp")} placeholder="999 888 777" /></Campo>
        <Campo etiqueta="Contacto" ayuda="A quién saluda el mensaje"><input className="campo" value={f.contacto} onChange={set("contacto")} /></Campo>
        <Campo etiqueta="Días que tarda en entregar" ayuda="Para avisarte a tiempo"><input className="campo" type="number" min={0} max={365} required value={f.dias_entrega} onChange={set("dias_entrega")} /></Campo>
        <Campo etiqueta="RUC"><input className="campo" inputMode="numeric" value={f.ruc} onChange={set("ruc")} /></Campo>
        <Campo etiqueta="Notas" className="sm:col-span-2"><textarea rows={2} className="campo" value={f.notas} onChange={set("notas")} placeholder="Forma de pago, pedido mínimo…" /></Campo>
        {p && <Interruptor activo={f.activo} onChange={(v) => setF({ ...f, activo: v })} etiqueta="Le sigo comprando" />}
      </form>
    </Modal>
  );
}
