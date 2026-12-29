"use client";
// Historial de ventas: resumen del periodo, ventas agrupadas por día y el detalle al tocar una.
import { useMemo, useState } from "react";
import { ChevronRight, MessageSquareWarning, Pencil, Search, SlidersHorizontal, Trash2 } from "lucide-react";
import clsx from "clsx";
import { Boton, Campo, Insignia, Modal, Vacio } from "./ui";
import { FiltroMarca } from "./Marcas";
import { InsigniaCorreccion, type Correccion } from "./CorreccionesVentas";
import { fecha, hoyPeru, numero, soles } from "@/lib/formato";
import {
  agruparPorDia, cantidadVenta, FILTRO_INICIAL, filtrosPuestos, nombreVenta, PERIODOS, resumirVentas, tituloDia, type FiltroHistorial,
} from "@/lib/historialVentas";
import { sumarPorMarca, type Marca } from "@/lib/marcas";
import { CANALES, MEDIOS_PAGO, type VentaDetalle } from "@/lib/tipos";

const POR_VEZ = 60;
// En laptop todas las filas comparten las mismas columnas, para que los montos queden en línea
const COLUMNAS = "md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)_minmax(0,1fr)_7.5rem_1.25rem]";

type Props = {
  /** Ventas ya filtradas (sin el filtro de marca) */
  ventas: VentaDetalle[]; lista: VentaDetalle[];
  /** Todas, sin filtros: el detalle abierto sigue a la vista aunque la venta salga del filtro al pagarse */
  todas: VentaDetalle[];
  filtro: FiltroHistorial; onFiltro: (f: FiltroHistorial) => void;
  marcas: Marca[]; marca: string; onMarca: (m: string) => void; marcaDe: (v: VentaDetalle) => string;
  correccionDe: Map<string, Correccion>;
  verCostos: boolean; verRegistro: boolean; pctInversor: number; pctGestor: number;
  onEditar?: (v: VentaDetalle) => void; onEliminar?: (v: VentaDetalle) => void; onCorregir?: (v: VentaDetalle) => void;
  onCambiarPago?: (v: VentaDetalle) => Promise<void>;
};

export function HistorialVentas(p: Props) {
  const { filtro, onFiltro, lista, marcas, marca } = p;
  const [verFiltros, setVerFiltros] = useState(false);
  const [mostrar, setMostrar] = useState(POR_VEZ);
  const [abierta, setAbierta] = useState<string | null>(null);
  const hoy = hoyPeru();
  const r = useMemo(() => resumirVentas(lista), [lista]);
  const dias = useMemo(() => agruparPorDia(lista, mostrar), [lista, mostrar]);
  const montos = Object.fromEntries(sumarPorMarca(p.ventas, p.marcaDe, (v) => v.total_cobrado).map((m) => [m.clave, soles(m.total)]));
  const cambiar = (x: Partial<FiltroHistorial>) => { onFiltro({ ...filtro, ...x }); setMostrar(POR_VEZ); };
  const puestos = filtrosPuestos(filtro);
  const soloPendientes = filtro.estado === "Pendiente";
  const venta = p.todas.find((v) => v.id === abierta) ?? null;

  return (
    <>
      <div role="group" aria-label="Periodo" className="grid grid-cols-5 gap-1 rounded-xl bg-slate-200/70 p-1 md:inline-grid md:w-[30rem]">
        {PERIODOS.map((x) => (
          <button key={x.id} type="button" aria-pressed={filtro.periodo === x.id} onClick={() => cambiar({ periodo: x.id })}
            className={clsx("min-h-10 rounded-lg text-sm font-semibold transition-colors", filtro.periodo === x.id ? "bg-white text-slate-950 shadow-sm" : "text-slate-600 hover:text-slate-950")}>
            {x.txt}
          </button>
        ))}
      </div>
      {filtro.periodo === "fechas" && (
        <div className="mt-3 grid grid-cols-2 gap-3 md:w-[30rem]">
          <Campo etiqueta="Desde"><input type="date" className="campo" value={filtro.desde} max={filtro.hasta || undefined} onChange={(e) => cambiar({ desde: e.target.value })} /></Campo>
          <Campo etiqueta="Hasta"><input type="date" className="campo" value={filtro.hasta} min={filtro.desde || undefined} onChange={(e) => cambiar({ hasta: e.target.value })} /></Campo>
        </div>
      )}

      <section aria-label="Resumen del periodo" className="mt-4 rounded-2xl bg-tinta p-4 text-white md:flex md:items-end md:justify-between md:gap-8 md:p-5">
        <div>
          <p className="text-sm text-slate-300">Vendido</p>
          <p className="font-display text-3xl font-extrabold tracking-tight tabular-nums md:text-4xl">{soles(r.vendido)}</p>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/15 pt-3 sm:grid-cols-4 md:mt-0 md:gap-x-8 md:border-0 md:pt-0">
          <Dato nombre="Ventas" valor={numero(r.ventas)} />
          <Dato nombre="Latas" valor={numero(r.latas)} />
          {p.verCostos && <Dato nombre="Ganancia" valor={soles(r.ganancia)} />}
          <Dato nombre="Por cobrar" valor={soles(r.porCobrar)} clase={r.porCobrar > 0 ? "text-amber-300" : ""} />
        </dl>
      </section>

      <div className="mt-4 flex flex-wrap gap-2">
        <label className="relative min-w-0 flex-1 md:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="search" className="campo min-h-11 !pl-9" placeholder="Buscar cliente o producto" aria-label="Buscar cliente o producto" value={filtro.texto} onChange={(e) => cambiar({ texto: e.target.value })} />
        </label>
        <Boton variante="secundario" className="min-h-11" aria-expanded={verFiltros} onClick={() => setVerFiltros(!verFiltros)}>
          <SlidersHorizontal className="h-4 w-4" /> Filtros{puestos > 0 && <span className="rounded-full bg-tinta px-1.5 text-xs text-white">{puestos}</span>}
        </Boton>
        {(r.porCobrar > 0 || soloPendientes) && (
          <Boton variante="secundario" aria-pressed={soloPendientes} onClick={() => cambiar({ estado: soloPendientes ? "" : "Pendiente" })}
            className={clsx("min-h-11 max-sm:w-full", soloPendientes && "!border-amber-500 !bg-amber-100 !text-amber-900")}>
            {soloPendientes ? "Ver todas las ventas" : "Ver solo por cobrar"}
          </Boton>
        )}
      </div>
      {verFiltros && (
        <div className="mt-3 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-4 md:items-end">
          <Campo etiqueta="Medio de pago"><select className="campo" value={filtro.medio} onChange={(e) => cambiar({ medio: e.target.value })}>
            <option value="">Todos</option>{MEDIOS_PAGO.map((c) => <option key={c}>{c}</option>)}</select></Campo>
          <Campo etiqueta="Estado"><select className="campo" value={filtro.estado} onChange={(e) => cambiar({ estado: e.target.value })}>
            <option value="">Todos</option><option value="Pagado">Pagado</option><option value="Pendiente">Por cobrar</option></select></Campo>
          <Campo etiqueta="Dónde se vendió" className="max-md:col-span-2"><select className="campo" value={filtro.canal} onChange={(e) => cambiar({ canal: e.target.value })}>
            <option value="">Todos</option>{CANALES.map((c) => <option key={c}>{c}</option>)}</select></Campo>
          <Boton variante="fantasma" className="min-h-10 max-md:col-span-2" disabled={!puestos} onClick={() => cambiar({ canal: "", medio: "", estado: "" })}>Quitar filtros</Boton>
        </div>
      )}
      <FiltroMarca marcas={marcas} valor={marca} onChange={p.onMarca} detalles={montos} className="mt-3 pb-1" />

      {lista.length === 0 ? (
        <div className="mt-4"><Vacio>
          <p>No hay ventas en este periodo o con estos filtros.</p>
          <Boton variante="secundario" className="mt-3" onClick={() => { onFiltro({ ...FILTRO_INICIAL, periodo: "todo" }); p.onMarca(""); }}>Ver todas las ventas</Boton>
        </Vacio></div>
      ) : dias.map((d) => (
        <section key={d.dia} className="mt-5">
          <header className="mb-2 flex items-baseline justify-between gap-3 px-1">
            <h2 className="font-display text-base font-bold">{tituloDia(d.dia, hoy)}</h2>
            <p className="shrink-0 text-sm tabular-nums text-slate-600">{d.cuantas} {d.cuantas === 1 ? "venta" : "ventas"}, <b className="text-slate-950">{soles(d.total)}</b></p>
          </header>
          <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            {d.ventas.map((v) => <li key={v.id}><Fila v={v} correccion={p.correccionDe.get(v.id)} onAbrir={() => setAbierta(v.id)} /></li>)}
          </ul>
        </section>
      ))}
      {lista.length > mostrar && (
        <Boton variante="secundario" className="mt-5 min-h-11 w-full" onClick={() => setMostrar(mostrar + POR_VEZ)}>
          Ver más ventas (quedan {numero(lista.length - mostrar)})
        </Boton>
      )}

      <DetalleVenta {...p} venta={venta} onCerrar={() => setAbierta(null)} />
    </>
  );
}

const Dato = ({ nombre, valor, clase = "" }: { nombre: string; valor: string; clase?: string }) => (
  <div><dt className="text-xs text-slate-300">{nombre}</dt><dd className={clsx("text-base font-bold tabular-nums", clase)}>{valor}</dd></div>
);

const Color = ({ v, className }: { v: VentaDetalle; className: string }) => (
  <span aria-hidden className={clsx("shrink-0 rounded-full", className)}
    style={{ background: v.es_pack_4 ? "conic-gradient(var(--color-mango) 0 25%, var(--color-durazno) 0 50%, var(--color-lychee) 0 75%, var(--color-fresa) 0)" : v.color_hex ?? "#94a3b8" }} />
);

function Fila({ v, correccion, onAbrir }: { v: VentaDetalle; correccion?: Correccion; onAbrir: () => void }) {
  const pendiente = v.estado_pago !== "Pagado";
  const pago = pendiente ? <span className="font-semibold text-amber-700">Por cobrar</span> : v.medio_pago;
  return (
    <button type="button" onClick={onAbrir} aria-haspopup="dialog"
      className={clsx("grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-3 text-left transition-colors hover:bg-slate-50 focus-visible:bg-slate-100 focus-visible:outline-none", COLUMNAS)}>
      <span className="flex min-w-0 items-center gap-3">
        <Color v={v} className="h-3 w-3" />
        <span className="min-w-0">
          <span className="block truncate font-semibold">{nombreVenta(v)}</span>
          <span className="block truncate text-sm text-slate-500">{cantidadVenta(v)}<span className="md:hidden">, {v.cliente_nombre ?? "Público"}</span></span>
          {correccion?.estado === "Pendiente" && <span className="mt-1 block md:hidden"><Insignia color="ambar">Corrección pendiente</Insignia></span>}
        </span>
      </span>
      <span className="hidden truncate text-sm md:block">{v.cliente_nombre ?? "Público"}</span>
      <span className="hidden min-w-0 text-sm text-slate-600 md:block">{pago}{correccion?.estado === "Pendiente" && <span className="block"><Insignia color="ambar">Corrección pendiente</Insignia></span>}</span>
      <span className="text-right">
        <span className="block font-bold tabular-nums">{soles(v.total_cobrado)}</span>
        <span className="block text-sm text-slate-500 md:hidden">{pago}</span>
      </span>
      <ChevronRight aria-hidden className="hidden h-4 w-4 text-slate-400 md:block" />
    </button>
  );
}

function DetalleVenta(p: Props & { venta: VentaDetalle | null; onCerrar: () => void }) {
  const { venta: v, onCerrar } = p;
  const [cambiando, setCambiando] = useState(false);
  if (!v) return null;
  const pendiente = v.estado_pago !== "Pagado";
  const c = p.correccionDe.get(v.id);
  const filas: [string, React.ReactNode][] = [
    ["Fecha", fecha(v.fecha)],
    ["Cliente", v.cliente_nombre ?? "Público"],
    ["Cantidad", v.es_pack_4 ? `${cantidadVenta(v)} (${numero(v.cantidad_unidades)} latas)` : cantidadVenta(v)],
    ["Precio por lata", soles(v.precio_unitario)],
    ["Medio de pago", v.medio_pago],
    ["Dónde se vendió", v.canal],
    ...(p.marcas.length > 1 ? [["Marca", p.marcaDe(v)] as [string, React.ReactNode]] : []),
    ...(v.vendedor ? [["Vendedor", v.vendedor] as [string, React.ReactNode]] : []),
    ...(p.verRegistro && v.registrado_por_nombre ? [["Registrado por", v.registrado_por_nombre] as [string, React.ReactNode]] : []),
    ...(v.notas ? [["Notas", v.notas] as [string, React.ReactNode]] : []),
  ];
  const costos: [string, React.ReactNode][] = p.verCostos ? [
    ["Costo", soles(v.costo_aplicado)],
    ["Ganancia", <span key="g" className={v.ganancia >= 0 ? "text-emerald-700" : "text-rose-700"}>{soles(v.ganancia)}</span>],
    [`Inversor (${numero(p.pctInversor)}%)`, soles(v.parte_inversor)],
    [`FYP CORP (${numero(p.pctGestor)}%)`, soles(v.parte_gestor)],
    ...(v.codigo_lote ? [["Lote", v.codigo_lote] as [string, React.ReactNode]] : []),
  ] : [];
  // Editar, eliminar y corregir abren otra pantalla: primero se cierra esta
  const ir = (f: (v: VentaDetalle) => void) => () => { onCerrar(); f(v); };
  const hayAcciones = p.onEditar || p.onEliminar || (p.onCorregir && c?.estado !== "Pendiente");
  return (
    <Modal abierto onCerrar={onCerrar} titulo="Detalle de la venta" ancho="max-w-md" pie={hayAcciones ? <>
      {p.onEliminar && <Boton variante="fantasma" className="mr-auto min-h-11 !text-rose-700" onClick={ir(p.onEliminar)}><Trash2 className="h-4 w-4" /> Eliminar</Boton>}
      {p.onCorregir && c?.estado !== "Pendiente" && <Boton variante="secundario" className="min-h-11" onClick={ir(p.onCorregir)}><MessageSquareWarning className="h-4 w-4" /> Pedir corrección</Boton>}
      {p.onEditar && <Boton className="min-h-11" onClick={ir(p.onEditar)}><Pencil className="h-4 w-4" /> Editar</Boton>}
    </> : undefined}>
      <div className="flex items-start gap-3">
        <Color v={v} className="mt-1.5 h-4 w-4" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-snug">{nombreVenta(v)}</p>
          <p className="font-display text-3xl font-extrabold tracking-tight tabular-nums">{soles(v.total_cobrado)}</p>
        </div>
        <Insignia color={pendiente ? "ambar" : "verde"}>{pendiente ? "Por cobrar" : "Pagado"}</Insignia>
      </div>
      {c && <div className="mt-3"><InsigniaCorreccion c={c} /><p className="text-sm text-slate-600">{c.respuesta ? `Respuesta: ${c.respuesta}` : c.motivo}</p></div>}
      {p.onCambiarPago && (
        <Boton variante={pendiente ? "exito" : "secundario"} className="mt-4 min-h-11 w-full" cargando={cambiando}
          onClick={async () => { setCambiando(true); await p.onCambiarPago!(v); setCambiando(false); }}>
          {pendiente ? "Marcar como pagado" : "Marcar como por cobrar"}
        </Boton>
      )}
      <Lista filas={filas} />
      {costos.length > 0 && <Lista filas={costos} />}
    </Modal>
  );
}

const Lista = ({ filas }: { filas: [string, React.ReactNode][] }) => (
  <dl className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 px-3 text-sm">
    {filas.map(([k, x]) => (
      <div key={k} className="flex justify-between gap-4 py-2"><dt className="shrink-0 text-slate-500">{k}</dt><dd className="min-w-0 break-words text-right font-medium tabular-nums">{x}</dd></div>
    ))}
  </dl>
);
