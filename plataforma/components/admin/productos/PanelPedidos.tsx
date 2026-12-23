"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Boton, Confirmar, Insignia, Modal, Seccion, Vacio, mensajeError, useAvisos } from "../ui";
import { ModalLote, type LoteInicial } from "../ModalLote";
import { BotonPedir, FotoProducto, TARJETA } from "./piezas";
import type { DatosProductos } from "./datos";
import { sb } from "@/lib/consultas";
import { fecha } from "@/lib/formato";
import { enCamino, ESTADOS, type EstadoPedido, type PedidoProveedor, type Proveedor } from "@/lib/pedidosProveedor";

const cajasTxt = (n: number) => `${n} ${n === 1 ? "caja" : "cajas"}`;
/** Día del pedido en hora de Perú */
const dia = (iso: string) => fecha(new Date(new Date(iso).getTime() - 5 * 3600_000).toISOString());

export function PanelPedidos({ datos, onPedir, recargar }: { datos: DatosProductos; onPedir: (p: Proveedor, pedido?: PedidoProveedor) => void; recargar: () => void }) {
  const avisar = useAvisos();
  const [llego, setLlego] = useState<PedidoProveedor | null>(null);
  const [cancelar, setCancelar] = useState<PedidoProveedor | null>(null);
  const [lote, setLote] = useState<{ pedido: PedidoProveedor; inicial: LoteInicial } | null>(null);

  const activos = datos.proveedores.filter((p) => p.activo);
  const compras = activos.map((p) => {
    const falta = datos.paraPedir(p).filter((x) => x.sugerido > 0);
    return { p, falta, cajas: falta.reduce((a, x) => a + x.sugerido, 0) };
  });
  const porReponer = compras.filter((c) => c.falta.length);
  const alDia = compras.filter((c) => !c.falta.length);
  const sinProveedor = datos.marcas.filter((m) => !activos.some((p) => p.id === m.proveedor_id) && m.productos.some((p) => p.activo));
  const porEnviar = datos.pedidos.filter((p) => p.estado === "POR_ENVIAR");
  const enCurso = datos.pedidos.filter((p) => enCamino(p) && p.estado !== "POR_ENVIAR"), cerrados = datos.pedidos.filter((p) => !enCamino(p));

  async function cambiar(p: PedidoProveedor, estado: EstadoPedido) {
    const { error } = await sb().from("pedidos_proveedores").update({ estado }).eq("id", p.id);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", `Pedido ${ESTADOS[estado].txt.toLowerCase()}`);
    recargar();
  }

  return (
    <>
      {sinProveedor.length > 0 && (
        <p className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Falta elegir proveedor en {sinProveedor.map((m) => m.nombre).join(", ")}. <Link href="/admin/productos?tab=marcas" className="font-semibold underline underline-offset-2">Ir a Marcas</Link>
        </p>
      )}

      {porEnviar.length > 0 && (
        <div className="mb-4 grid gap-4 lg:grid-cols-2">
          {porEnviar.map((p) => {
            const prov = datos.proveedores.find((x) => x.id === p.proveedor_id);
            return (
              <article key={p.id} className={TARJETA}>
                <div className="p-4">
                  <p className="text-sm font-semibold text-emerald-700">Listo para enviar</p>
                  <h2 className="mt-0.5 font-display text-lg font-extrabold leading-snug">{p.proveedor}</h2>
                  <p className="mt-0.5 text-xs text-slate-500">{p.automatico ? "Se preparó solo porque bajó tu stock · " : ""}{dia(p.created_at)}</p>
                  <ul className="mt-3 space-y-2">
                    {p.items.map((i) => (
                      <li key={i.producto_id} className="flex items-center gap-3 text-sm"><span className="min-w-0 flex-1 truncate">{i.nombre}</span><b className="shrink-0 tabular-nums">{cajasTxt(i.cajas)}</b></li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto flex gap-2 p-4 pt-0 [&>*]:min-h-11">
                  {prov && <BotonPedir className="flex-1" onClick={() => onPedir(prov, p)}>Enviar {cajasTxt(p.cajas)}</BotonPedir>}
                  <Boton type="button" variante="fantasma" onClick={() => setCancelar(p)}>Cancelar</Boton>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {porReponer.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {porReponer.map(({ p, falta, cajas }) => (
            <article key={p.id} className={TARJETA}>
              <div className="p-4">
                <p className="text-sm font-semibold text-amber-700">Toca reponer</p>
                <h2 className="mt-0.5 font-display text-lg font-extrabold leading-snug">{p.nombre}</h2>
                <ul className="mt-3 space-y-2">
                  {falta.slice(0, 5).map((x) => (
                    <li key={x.producto.id} className="flex items-center gap-3 text-sm">
                      <FotoProducto producto={x.producto} className="h-9 w-8" />
                      <span className="min-w-0 flex-1 truncate">{x.producto.nombre}</span>
                      <b className="shrink-0 tabular-nums">{cajasTxt(x.sugerido)}</b>
                    </li>
                  ))}
                  {falta.length > 5 && <li className="text-sm text-slate-500">y {falta.length - 5} más</li>}
                </ul>
              </div>
              <div className="mt-auto p-4 pt-0"><BotonPedir className="w-full" onClick={() => onPedir(p)}>Pedir {cajasTxt(cajas)}</BotonPedir></div>
            </article>
          ))}
        </div>
      ) : porEnviar.length > 0 ? null : activos.length > 0 ? (
        <p className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"><CheckCircle2 className="h-5 w-5 shrink-0" /> Nada por reponer ahora</p>
      ) : <Vacio>Agrega un proveedor para empezar a pedir. <Link href="/admin/productos?tab=proveedores" className="font-semibold text-slate-950 underline underline-offset-2">Ir a Proveedores</Link></Vacio>}

      {alDia.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-600">Pedir de todos modos a</span>
          {alDia.map(({ p }) => <Boton key={p.id} type="button" variante="secundario" className="min-h-11 max-w-full" onClick={() => onPedir(p)}><span className="truncate">{p.nombre}</span></Boton>)}
        </div>
      )}

      {enCurso.length > 0 && (
        <Seccion titulo="En curso">
          <div className="grid gap-4 lg:grid-cols-2">
            {enCurso.map((p) => {
              const prov = datos.proveedores.find((x) => x.id === p.proveedor_id);
              return (
                <article key={p.id} className={TARJETA}>
                  <div className="p-4 pb-3">
                    <div className="flex items-center justify-between gap-2"><p className="text-xs text-slate-500">{p.numero} · {dia(p.created_at)}</p><Insignia color={ESTADOS[p.estado].color}>{ESTADOS[p.estado].txt}</Insignia></div>
                    <h3 className="mt-1 font-display text-base font-extrabold leading-snug">{p.proveedor}</h3>
                    <p className="mt-1 text-sm text-slate-600"><b className="text-slate-950">{cajasTxt(p.cajas)}</b>: {p.items.map((i) => `${i.cajas} ${i.nombre}`).join(", ")}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 p-4 pt-0 [&>*]:min-h-11 [&>*]:flex-auto">
                    {p.estado === "ENVIADO" && <Boton type="button" onClick={() => cambiar(p, "CONFIRMADO")}>Me confirmó</Boton>}
                    <Boton type="button" variante={p.estado === "CONFIRMADO" ? "primario" : "secundario"} onClick={() => setLlego(p)}>Ya llegó</Boton>
                    {p.estado === "ENVIADO" && prov && <Boton type="button" variante="secundario" onClick={() => onPedir(prov, p)}>Reenviar</Boton>}
                    <Boton type="button" variante="fantasma" onClick={() => setCancelar(p)}>Cancelar</Boton>
                  </div>
                </article>
              );
            })}
          </div>
        </Seccion>
      )}

      {cerrados.length > 0 && (
        <Seccion titulo="Historial">
          <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white">
            {cerrados.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0"><p className="truncate font-semibold">{p.proveedor}</p><p className="text-xs text-slate-500">{dia(p.created_at)} · {cajasTxt(p.cajas)} · {p.numero}</p></div>
                <Insignia color={ESTADOS[p.estado].color}>{ESTADOS[p.estado].txt}</Insignia>
              </li>
            ))}
          </ul>
        </Seccion>
      )}

      {llego && (
        <Modal abierto onCerrar={() => setLlego(null)} titulo="¿Ya llegó el pedido?" ancho="max-w-md"
          pie={<div className="grid w-full gap-2 [&>*]:min-h-11">
            <Boton type="button" onClick={() => {
              setLote({ pedido: llego, inicial: { proveedor: llego.proveedor, notas: `Pedido ${llego.numero}`, items: llego.items } });
              setLlego(null);
            }}>Registrar la compra y subir stock</Boton>
            <Boton type="button" variante="secundario" onClick={() => { void cambiar(llego, "RECIBIDO"); setLlego(null); }}>Ya registré la compra</Boton>
          </div>}>
          <p className="text-sm text-slate-600">Abrimos la compra con las {cajasTxt(llego.cajas)} ya puestas. Solo revisas el costo y el flete.</p>
        </Modal>
      )}
      {lote && <ModalLote abierto lote={null} inicial={lote.inicial} productos={datos.productos} tipoCambio={datos.config.tipo_cambio_actual} igv={datos.config.igv}
        onCerrar={() => setLote(null)} onGuardado={() => void cambiar(lote.pedido, "RECIBIDO")} />}
      <Confirmar abierto={!!cancelar} titulo="Cancelar pedido" textoConfirmar="Cancelar pedido" onCancelar={() => setCancelar(null)}
        mensaje={cancelar?.estado !== "POR_ENVIAR" ? "Solo cambia aquí en el panel. Si ya lo enviaste, avísale también al proveedor."
          : cancelar.automatico ? "El sistema no volverá a preparar estos productos por 7 días. Igual puedes pedirlos tú." : "Este pedido aún no se envió."}
        onConfirmar={() => { if (cancelar) void cambiar(cancelar, "CANCELADO"); setCancelar(null); }} />
    </>
  );
}
