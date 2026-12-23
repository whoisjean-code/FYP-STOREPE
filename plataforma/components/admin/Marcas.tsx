"use client";
// Piezas para clasificar por marca en todo el panel. Con una sola marca no se muestra nada.
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { Campo, Insignia } from "./ui";
import { sb } from "@/lib/consultas";
import { fabricanteDe, unirMarcas, type FilaMarca } from "@/lib/pedidosProveedor";
import { agruparPorMarca, claveMarca, marcaDe, marcasDe, productosDe, type ConMarca, type Marca } from "@/lib/marcas";

/** Botones para ver todas las marcas o una sola. `detalles`: texto corto por marca (p. ej. su monto). */
export function FiltroMarca({ marcas, valor, onChange, detalles, className = "mb-4 pb-1" }: {
  marcas: Marca[]; valor: string; onChange: (clave: string) => void; detalles?: Record<string, string>; className?: string;
}) {
  if (marcas.length < 2) return null;
  return (
    <div role="group" aria-label="Filtrar por marca" className={clsx("flex gap-2 overflow-x-auto", className)}>
      {[{ clave: "", marca: "Todas las marcas" }, ...marcas].map((m) => (
        <button key={m.clave} type="button" aria-pressed={valor === m.clave} onClick={() => onChange(m.clave)}
          className={clsx("h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition",
            valor === m.clave ? "border-tinta bg-tinta text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400")}>
          {m.marca}
          {detalles?.[m.clave] && <span className={clsx("ml-2 font-normal tabular-nums", valor === m.clave ? "text-slate-300" : "text-slate-500")}>{detalles[m.clave]}</span>}
        </button>
      ))}
    </div>
  );
}

/** Marca elegida en una pantalla. Si esa marca deja de existir, vuelve a mostrar todas. */
export function useFiltroMarca(productos: ConMarca[] | undefined) {
  const [elegida, setMarca] = useState("");
  const marcas = useMemo(() => marcasDe(productos ?? []), [productos]);
  const marca = marcas.length > 1 && marcas.some((m) => m.clave === elegida) ? elegida : "";
  /** ¿Se muestra algo de la marca `nombre`? */
  const pasa = (nombre: string) => !marca || claveMarca(nombre) === marca;
  return { marcas, varias: marcas.length > 1, marca, setMarca, pasa, nombreMarca: marcas.find((m) => m.clave === marca)?.marca ?? "" };
}

/** <option> de productos, separados por marca si hay varias */
export function OpcionesProductos<P extends ConMarca & { id: string }>({ productos, texto }: { productos: P[]; texto: (p: P) => string }) {
  const grupos = agruparPorMarca(productos);
  const opciones = (ps: P[]) => ps.map((p) => <option key={p.id} value={p.id}>{texto(p)}</option>);
  if (grupos.length < 2) return <>{opciones(productos)}</>;
  return <>{grupos.map((g) => <optgroup key={g.clave} label={g.marca}>{opciones(productosDe(g))}</optgroup>)}</>;
}

// ---------- Contenido y gastos (columna `marca`, migración 21) ----------

type TablaConMarca = "videos_web" | "eventos_web" | "anuncios_web" | "dist_material" | "gastos_operativos";
const GENERAL: Marca = { clave: "general", marca: "General" };

/** Solo se activa con varias marcas y si la base ya tiene la columna; si no, la pantalla queda como antes. */
export function useMarcaContenido(tabla: TablaConMarca) {
  const [opciones, setOpciones] = useState<Marca[]>([]);
  const [elegida, setMarca] = useState("");
  useEffect(() => {
    let vigente = true;
    void Promise.all([sb().from(tabla).select("marca").limit(1), sb().from("productos").select("marca,fabricante").order("orden")])
      .then(([col, prod]) => { if (vigente && !col.error && !prod.error) setOpciones(marcasDe(prod.data as ConMarca[])); });
    return () => { vigente = false; };
  }, [tabla]);
  const activa = opciones.length > 1;
  const marca = activa ? elegida : "";
  return {
    activa, opciones, marca, setMarca, marcas: activa ? [...opciones, GENERAL] : [],
    pasa: (f: { marca?: string | null }) => !marca || (f.marca ? claveMarca(f.marca) : GENERAL.clave) === marca,
    /** Marca para un registro nuevo: la que se está viendo */
    inicial: opciones.find((m) => m.clave === marca)?.marca ?? "",
    /** Lo que se agrega a la fila al guardar */
    fila: (valor: string): { marca?: string | null } => (activa ? { marca: valor || null } : {}),
  };
}
export type MarcaContenido = ReturnType<typeof useMarcaContenido>;

export function CampoMarca({ control, valor, onChange, className }: { control: MarcaContenido; valor: string; onChange: (v: string) => void; className?: string }) {
  if (!control.activa) return null;
  const falta = valor && !control.opciones.some((m) => m.clave === claveMarca(valor));
  return (
    <Campo etiqueta="Marca" className={className}>
      <select className="campo" value={control.opciones.find((m) => m.clave === claveMarca(valor))?.marca ?? valor} onChange={(e) => onChange(e.target.value)}>
        <option value="">General (todas las marcas)</option>
        {falta && <option value={valor}>{valor}</option>}
        {control.opciones.map((m) => <option key={m.clave} value={m.marca}>{m.marca}</option>)}
      </select>
    </Campo>
  );
}

export const EtiquetaMarca = ({ control, fila }: { control: MarcaContenido; fila: { marca?: string | null } }) =>
  control.activa && fila.marca ? <Insignia color="morado">{fila.marca}</Insignia> : null;

const OTRA = "otra";

/** Marca y línea de un producto. La marca se elige de una lista para que siempre quede escrita igual. */
export function CamposMarcaProducto({ productos, marca, linea, onMarca, onLinea }: {
  productos: ConMarca[]; marca: string; linea: string; onMarca: (v: string) => void; onLinea: (v: string) => void;
}) {
  const [tabla, setTabla] = useState<FilaMarca[]>([]);
  const [escribir, setEscribir] = useState(false);
  // Sin la migración 22 la tabla no existe: quedan las marcas de los productos
  useEffect(() => { void sb().from("marcas").select("*").then(({ data }) => setTabla((data ?? []) as FilaMarca[])); }, []);
  const marcas = unirMarcas(tabla, productos);
  // Un producto antiguo sin fabricante usa su línea como marca
  const clave = marca || linea ? claveMarca(marcaDe({ marca: linea, fabricante: marca })) : "";
  const elegida = marcas.find((m) => m.clave === clave);
  const libre = escribir || (!!marca && !elegida);
  const lineas = [...new Set(elegida?.productos.map((p) => p.marca).filter((x): x is string => !!x?.trim()))];
  return (
    <>
      <Campo etiqueta="Marca *">
        <select required className="campo" value={libre ? OTRA : elegida?.clave ?? ""} onChange={(e) => {
          const m = marcas.find((x) => x.clave === e.target.value);
          setEscribir(!m);
          onMarca(m ? fabricanteDe(m) : "");
          onLinea(m?.productos[0]?.marca ?? "");
        }}>
          <option value="" disabled>Elige…</option>
          {marcas.map((m) => <option key={m.clave} value={m.clave}>{m.nombre}</option>)}
          <option value={OTRA}>Otra marca…</option>
        </select>
        {libre && <input required className="campo mt-2" aria-label="Nombre de la marca nueva" value={marca} onChange={(e) => { setEscribir(true); onMarca(e.target.value); }} placeholder="Nombre de la marca" />}
      </Campo>
      <Campo etiqueta="Línea" ayuda="Opcional. Ej. Popping Jacky es una línea de POSSMEI">
        <input className="campo" list="lineas-producto" value={linea} onChange={(e) => onLinea(e.target.value)} />
        <datalist id="lineas-producto">{lineas.map((m) => <option key={m} value={m} />)}</datalist>
      </Campo>
    </>
  );
}
