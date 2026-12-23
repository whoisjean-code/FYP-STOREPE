"use client";
import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Campo, Cargando, Encabezado, KPI, Tarjeta, Vacio } from "./ui";
import { FiltroMarca, useFiltroMarca } from "./Marcas";
import { esMarcaEscalas } from "@/lib/asistente";
import { agruparPorMarca, indiceMarcas, productosDe, type ProductoConMarca } from "@/lib/marcas";
import { cargarProductos, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, numero, soles } from "@/lib/formato";
import type { CrmResumen, Producto, VentaDetalle } from "@/lib/tipos";

const norm = (s: string | null | undefined) => (s ?? "").trim().toLowerCase();

/** Ventas que no son de tiendas B2B, agrupadas por cliente_nombre */
export function ClientesDirectos() {
  const { datos, cargando } = useDatos(async () => {
    const [ventas, tiendas, productos] = await Promise.all([
      sb().from("v_ventas_detalle").select("*"), sb().from("crm_clientes").select("id,nombre_negocio"),
      sb().from("productos").select("id,nombre,nombre_corto,marca,fabricante").order("orden"),
    ]);
    return { ventas: req(ventas) as VentaDetalle[], tiendas: req(tiendas) as { id: string; nombre_negocio: string }[], productos: (productos.data ?? []) as ProductoConMarca[] };
  });
  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(datos?.productos);
  const [texto, setTexto] = useState("");

  const clientes = useMemo(() => {
    if (!datos) return [];
    const b2b = new Set(datos.tiendas.map((t) => norm(t.nombre_negocio)));
    const { deVenta } = indiceMarcas(datos.productos);
    const grupos = new Map<string, VentaDetalle[]>();
    for (const v of datos.ventas) {
      if (!pasa(deVenta(v))) continue;
      if (v.crm_cliente_id || !v.cliente_nombre?.trim() || b2b.has(norm(v.cliente_nombre))) continue;
      const k = norm(v.cliente_nombre);
      grupos.set(k, [...(grupos.get(k) ?? []), v]);
    }
    return [...grupos.values()].map((vs) => {
      const porSabor = new Map<string, number>();
      vs.forEach((v) => porSabor.set(v.producto, (porSabor.get(v.producto) ?? 0) + Number(v.cantidad_unidades)));
      return {
        nombre: vs[0].cliente_nombre!.trim(), compras: vs.length,
        latas: vs.reduce((a, v) => a + Number(v.cantidad_unidades), 0),
        gasto: vs.reduce((a, v) => a + Number(v.total_cobrado), 0),
        favorito: [...porSabor.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—",
        marcas: [...new Set(vs.map(deVenta))].join(", "),
        ultima: vs.map((v) => v.fecha).sort().at(-1) ?? null,
      };
    }).sort((a, b) => b.gasto - a.gasto);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [datos, marca]);

  if (cargando && !datos) return <Cargando />;
  const lista = clientes.filter((c) => !texto || norm(c.nombre).includes(norm(texto)));

  return (
    <>
      <Encabezado titulo="Clientes Directos (B2C)" descripcion="Compradores que no son tiendas del CRM, agrupados por el nombre registrado en cada venta." />
      <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} />
      <div className="grid gap-4 sm:grid-cols-3">
        <KPI etiqueta="Clientes directos" valor={numero(clientes.length)} />
        <KPI etiqueta="Latas vendidas" valor={numero(clientes.reduce((a, c) => a + c.latas, 0))} />
        <KPI etiqueta="Gasto acumulado" valor={soles(clientes.reduce((a, c) => a + c.gasto, 0))} tono="exito" />
      </div>
      <Tarjeta className="mt-6" titulo={`Clientes (${lista.length})`} sinPadding
        accion={<input className="campo !w-56 !py-1.5" placeholder="Buscar cliente…" value={texto} onChange={(e) => setTexto(e.target.value)} />}>
        {lista.length === 0 ? <div className="p-5"><Vacio>No hay clientes directos con ese filtro.</Vacio></div> : (
          <div className="overflow-x-auto"><table className="tabla">
            <thead><tr><th>Cliente</th><th className="num">Compras</th><th className="num">Latas</th><th className="num">Gasto acumulado</th><th>Producto favorito</th>{varias && <th>Marcas</th>}<th>Última compra</th></tr></thead>
            <tbody>{lista.map((c) => (
              <tr key={c.nombre}><td className="font-semibold">{c.nombre}</td><td className="num">{c.compras}</td><td className="num">{numero(c.latas)}</td>
                <td className="num font-semibold">{soles(c.gasto)}</td><td>{c.favorito}</td>{varias && <td className="text-xs">{c.marcas}</td>}<td>{fecha(c.ultima)}</td></tr>
            ))}</tbody>
          </table></div>
        )}
      </Tarjeta>
    </>
  );
}

export const ESCALAS = [
  { id: "caja", txt: "Caja x24 · S/ 156", precioCaja: 156, minimo: 1, paso: 1 },
  { id: "volumen", txt: "Volumen +3 cajas · S/ 144 c/u", precioCaja: 144, minimo: 3, paso: 1 },
  { id: "pack", txt: "Pack Distribuidor 4 cajas · S/ 480 + Roll Screen", precioCaja: 120, minimo: 4, paso: 4 },
] as const;

export function CotizadorB2B() {
  const { datos: base, cargando } = useDatos(async () => {
    const [tiendas, productos] = await Promise.all([
      sb().from("crm_clientes").select("id,nombre_negocio,contacto_nombre,whatsapp").order("nombre_negocio"), cargarProductos(),
    ]);
    return { tiendas: req(tiendas) as Pick<CrmResumen, "id" | "nombre_negocio" | "contacto_nombre" | "whatsapp">[], productos: productos.filter((p) => p.activo) };
  });
  const datos = base?.tiendas;
  // Las escalas de abajo son de Popping Jacky; los demás productos se cotizan por caja
  const otros = (base?.productos ?? []).filter((p) => !esMarcaEscalas(p.marca));
  const gruposOtros = agruparPorMarca(otros);
  const [grupo, setGrupo] = useState("");
  const elegido = gruposOtros.find((g) => g.clave === grupo);
  const [lineas, setLineas] = useState<Record<string, { cajas: string; precio?: string }>>({});
  const [tiendaId, setTiendaId] = useState("");
  const [escalaId, setEscalaId] = useState<(typeof ESCALAS)[number]["id"]>("caja");
  const [cajas, setCajas] = useState(1);

  if (cargando && !datos) return <Cargando />;
  const tienda = datos?.find((t) => t.id === tiendaId);
  const escala = ESCALAS.find((e) => e.id === escalaId)!;
  const n = Math.max(escala.minimo, Math.round(cajas / escala.paso) * escala.paso || escala.minimo);
  const precioDe = (p: Producto) => Number((lineas[p.id]?.precio ?? String(p.precio_distribuidor_caja ?? "")).replace(",", ".")) || 0;
  const pedido = (elegido ? productosDe(elegido) : []).map((p) => ({ p, cajas: Math.max(0, Math.round(Number(lineas[p.id]?.cajas) || 0)), precio: precioDe(p) })).filter((l) => l.cajas > 0);
  const total = elegido ? pedido.reduce((a, l) => a + l.cajas * l.precio, 0) : n * escala.precioCaja;
  const cajasTotal = elegido ? pedido.reduce((a, l) => a + l.cajas, 0) : n;
  const latas = elegido ? pedido.reduce((a, l) => a + l.cajas * l.p.unidades_por_caja, 0) : n * 24;
  const falta = elegido ? (pedido.length === 0 ? "Escribe cuántas cajas de cada producto." : pedido.some((l) => !l.precio) ? "Falta el precio por caja de un producto." : "") : "";
  const num = (tienda?.whatsapp ?? "").replace(/\D/g, "").replace(/^51(?=\d{9}$)/, "");

  const saludo = `Hola${tienda?.contacto_nombre ? ` ${tienda.contacto_nombre}` : ""}, te saluda FYP CORP (@fypstorepe) 👋`;
  const texto = elegido ? [
    saludo,
    `Te compartimos la cotización de ${elegido.marca} para ${tienda?.nombre_negocio ?? "tu negocio"}:`,
    "",
    ...pedido.map((l) => `• ${l.p.nombre}: ${l.cajas} caja${l.cajas === 1 ? "" : "s"} x${l.p.unidades_por_caja} a ${soles(l.precio)} = ${soles(l.cajas * l.precio)}`),
    `• *Total: ${soles(total)}*`,
    "",
    "¿Te separamos el pedido?",
  ].join("\n") : [
    saludo,
    `Te compartimos la cotización de POPPING JACKY para ${tienda?.nombre_negocio ?? "tu negocio"}:`,
    "",
    `• Escala: ${escala.id === "pack" ? "Pack Distribuidor (4 cajas)" : escala.id === "volumen" ? "Volumen +3 cajas" : "Caja x24"}`,
    `• Cantidad: ${n} caja${n === 1 ? "" : "s"} (${latas} latas)`,
    `• Precio por caja: ${soles(escala.precioCaja)} (${soles(escala.precioCaja / 24)} por lata)`,
    ...(escala.id === "pack" ? ["• Incluye Roll Screen publicitario en préstamo"] : []),
    `• *Total: ${soles(total)}*`,
    "",
    "Sabores: Lychee, Durazno, Mango y Fresa Pitahaya. ¿Te separamos el pedido? 🧋",
  ].join("\n");

  return (
    <>
      <Encabezado titulo="Cotizador Rápido B2B" descripcion="Arma una cotización para una tienda del CRM y envíala por WhatsApp." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Tarjeta titulo="Datos de la cotización">
          <div className="space-y-4">
            <Campo etiqueta="Tienda">
              <select className="campo" value={tiendaId} onChange={(e) => setTiendaId(e.target.value)}>
                <option value="">Elige una tienda…</option>
                {datos?.map((t) => <option key={t.id} value={t.id}>{t.nombre_negocio}</option>)}
              </select>
            </Campo>
            {gruposOtros.length > 0 && (
              <Campo etiqueta="Marca">
                <select className="campo" value={elegido ? grupo : ""} onChange={(e) => setGrupo(e.target.value)}>
                  <option value="">POSSMEI · Popping Jacky</option>
                  {gruposOtros.map((g) => <option key={g.clave} value={g.clave}>{g.marca}</option>)}
                </select>
              </Campo>
            )}
            {elegido ? productosDe(elegido).map((p) => (
              <div key={p.id} className="flex items-end gap-3">
                <div className="min-w-0 flex-1 pb-1"><p className="font-semibold">{p.nombre}</p><p className="text-xs text-slate-500">Caja x{p.unidades_por_caja}</p></div>
                <Campo etiqueta="Cajas" className="w-20"><input className="campo" type="number" min={0} aria-label={`Cajas de ${p.nombre}`} value={lineas[p.id]?.cajas ?? ""}
                  onChange={(e) => setLineas({ ...lineas, [p.id]: { ...lineas[p.id], cajas: e.target.value } })} /></Campo>
                <Campo etiqueta="S/ por caja" className="w-28"><input className="campo" inputMode="decimal" aria-label={`Precio por caja de ${p.nombre}`} value={lineas[p.id]?.precio ?? p.precio_distribuidor_caja ?? ""}
                  onChange={(e) => setLineas({ ...lineas, [p.id]: { cajas: lineas[p.id]?.cajas ?? "", precio: e.target.value } })} /></Campo>
              </div>
            )) : <>
            <Campo etiqueta="Escala de precio">
              <select className="campo" value={escalaId} onChange={(e) => { const id = e.target.value as typeof escalaId; setEscalaId(id); setCajas(ESCALAS.find((x) => x.id === id)!.minimo); }}>
                {ESCALAS.map((e) => <option key={e.id} value={e.id}>{e.txt}</option>)}
              </select>
            </Campo>
            <Campo etiqueta="Cantidad de cajas" ayuda={escala.paso > 1 ? `En múltiplos de ${escala.paso}` : `Mínimo ${escala.minimo}`}>
              <input className="campo" type="number" min={escala.minimo} step={escala.paso} value={cajas} onChange={(e) => setCajas(Number(e.target.value) || escala.minimo)} />
            </Campo>
            </>}
            <div className="grid grid-cols-2 gap-4">
              <KPI etiqueta={elegido ? "Cajas / unidades" : "Cajas / latas"} valor={`${cajasTotal} / ${numero(latas)}`} />
              <KPI etiqueta="Total" valor={soles(total)} tono="exito" />
            </div>
          </div>
        </Tarjeta>
        <Tarjeta titulo="Mensaje">
          <pre className="whitespace-pre-wrap rounded-lg bg-niebla p-4 text-sm">{texto}</pre>
          {tienda && num && !falta ? (
            <a href={`https://wa.me/51${num}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 font-semibold text-white hover:bg-emerald-700">
              <MessageCircle className="h-4 w-4" /> Enviar Cotización por WhatsApp
            </a>
          ) : <p className="mt-4 text-sm text-slate-500">{falta || (tienda ? "Esta tienda no tiene WhatsApp registrado." : "Elige una tienda para enviar la cotización.")}</p>}
        </Tarjeta>
      </div>
    </>
  );
}
