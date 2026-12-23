"use client";
import { useEffect } from "react";
import clsx from "clsx";
import { Insignia, Interruptor, Vacio, mensajeError, useAvisos } from "../ui";
import { FiltroMarca, useFiltroMarca } from "../Marcas";
import { FotoProducto, TARJETA } from "./piezas";
import type { DatosProductos } from "./datos";
import { sb } from "@/lib/consultas";
import { numero, soles } from "@/lib/formato";
import { agruparPorMarca, marcaDe, productosDe } from "@/lib/marcas";
import type { Producto } from "@/lib/tipos";

export function PanelCatalogo({ datos, marcaInicial, onEditar, recargar }: {
  datos: DatosProductos; marcaInicial: string; onEditar: (p: Producto) => void; recargar: () => void;
}) {
  const avisar = useAvisos();
  const { marcas, marca, setMarca, pasa } = useFiltroMarca(datos.productos);
  useEffect(() => { setMarca(marcaInicial); }, [marcaInicial, setMarca]);

  async function alternar(p: Producto, activo: boolean) {
    const { error } = await sb().from("productos").update({ activo }).eq("id", p.id);
    if (error) return avisar("error", mensajeError(error));
    recargar();
  }

  if (!datos.productos.length) return <Vacio>Aún no hay productos. Agrega el primero con “Nuevo producto”.</Vacio>;
  return (
    <>
      <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} />
      {agruparPorMarca(datos.productos.filter((p) => pasa(marcaDe(p)))).map((g) => (
        <section key={g.clave} className="mb-8 last:mb-0">
          <h2 className="mb-3 font-display text-lg font-extrabold">{g.marca}</h2>
          <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
            {productosDe(g).map((p) => {
              const s = datos.stockDe.get(p.id);
              return (
                <article key={p.id} className={clsx(TARJETA, "!flex-row items-center gap-1 pr-3")}>
                  <button type="button" onClick={() => onEditar(p)} aria-label={`Editar ${p.nombre}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl p-3 text-left hover:bg-slate-50">
                    <FotoProducto producto={p} className={clsx("h-16 w-14", !p.activo && "opacity-50")} />
                    <span className="min-w-0">
                      <span className="line-clamp-2 text-sm font-bold leading-snug">{p.nombre}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{p.sku} · caja de {p.unidades_por_caja}{p.precio_sugerido_unidad != null && ` · ${soles(p.precio_sugerido_unidad)}`}</span>
                      <span className="mt-1.5 block">
                        {!p.activo ? <Insignia>Oculto</Insignia> : s?.estado === "AGOTADO" ? <Insignia color="rojo">Agotado</Insignia>
                          : <Insignia color={s?.estado === "STOCK BAJO" ? "ambar" : "verde"}>{s?.estado === "STOCK BAJO" ? "Quedan" : "Hay"} {numero(s?.stock_actual)}</Insignia>}
                      </span>
                    </span>
                  </button>
                  <Interruptor activo={p.activo} onChange={(v) => alternar(p, v)} nombre={`${p.nombre} a la venta`} />
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
