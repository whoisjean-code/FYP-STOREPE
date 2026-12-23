"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import { PackageCheck, Store, Wallet } from "lucide-react";
import { Cargando, Encabezado, Insignia, KPI, Tarjeta, Vacio } from "@/components/admin/ui";
import { usePermissions } from "@/components/admin/Permisos";
import {
  AdminAvisosDist, AdminMensajesDist, AdminPedidosDist, AvisosDistribuidor, DocumentosDistribuidor,
  HiloMensajes, MargenDistribuidor, MaterialDistribuidor, NuevoPedido, PedidosApp, SELECT_PEDIDO_DIST, pedidosParaPdf,
  type PedidoDist, type ProductoCatalogo,
} from "@/components/admin/Distribucion";
import { cargarConfig, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, numero, soles } from "@/lib/formato";
import { RUTAS } from "@/lib/permisos";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { conFicha, indiceMarcas, type ProductoConMarca } from "@/lib/marcas";
import { reportePedidosDist } from "@/lib/pdf/reportes";

type TiendaDist = {
  id: string; nombre_negocio: string; contacto_nombre: string | null; distrito: string | null; direccion: string | null;
  whatsapp: string | null; estado: string; tiene_roll_screen: boolean; total_comprado: number; latas_compradas: number;
  por_cobrar: number; ultima_compra: string | null; num_compras: number;
};
type CompraDist = {
  id: string; fecha: string; crm_cliente_id: string; tienda: string; producto: string | null; canal: string;
  es_pack_4: boolean; cantidad_packs: number | null; latas: number; precio_unitario: number; total_cobrado: number;
  medio_pago: string; estado_pago: string;
};

const PESTANAS_DIST = [
  { id: "pedidos", txt: "Mis pedidos" },
  { id: "nuevo", txt: "Nuevo pedido" },
  { id: "mensajes", txt: "Mensajes" },
  { id: "documentos", txt: "Documentos" },
  { id: "material", txt: "Material de venta" },
  { id: "margen", txt: "Mi margen" },
  { id: "tiendas", txt: "Mis tiendas" },
] as const;

const PESTANAS_ADMIN = [
  { id: "pedidos", txt: "Pedidos" },
  { id: "mensajes", txt: "Mensajes" },
  { id: "avisos", txt: "Avisos" },
] as const;

export default function Distribuidor() {
  return <Suspense fallback={<Cargando />}><DistribuidorConPestanas /></Suspense>;
}

function DistribuidorConPestanas() {
  const pedida = useSearchParams().get("tab");
  const { rol } = usePermissions();
  const esAdmin = rol === "ADMIN";
  const pestanas = esAdmin ? PESTANAS_ADMIN : PESTANAS_DIST;
  const tab = pestanas.find((t) => t.id === pedida)?.id ?? "pedidos";
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
        {pestanas.map((t) => (
          <Link key={t.id} href={`${RUTAS.distribuidor}?tab=${t.id}`}
            className={clsx("rounded-lg px-4 py-2 text-sm font-semibold transition", tab === t.id ? "bg-marino text-white" : "text-slate-600 hover:bg-slate-100")}>
            {t.txt}
          </Link>
        ))}
      </div>
      {esAdmin
        ? tab === "mensajes" ? <AdminMensajesDist /> : tab === "avisos" ? <AdminAvisosDist /> : <AdminPedidosDist />
        : <PanelDistribuidor tab={tab} />}
    </>
  );
}

function PanelDistribuidor({ tab }: { tab: string }) {
  const { perfil } = usePermissions();
  const { datos, cargando, error, recargar } = useDatos(async () => {
    const [tiendas, compras, config, escalas, pedidos, catalogo, productos] = await Promise.all([
      sb().rpc("tiendas_distribuidor"), sb().rpc("pedidos_distribuidor"), cargarConfig(),
      sb().from("escalas_precio").select("codigo,nombre,precio_lata,latas_por_venta").in("codigo", ["CAJA", "VOLUMEN", "DISTRIBUIDOR"]),
      sb().from("dist_pedidos").select(SELECT_PEDIDO_DIST).order("created_at", { ascending: false }),
      sb().rpc("catalogo_distribuidor"),
      sb().from("productos").select("id,nombre,nombre_corto,marca,fabricante").order("orden"),
    ]);
    const fichas = (productos.data ?? []) as ProductoConMarca[];
    // El catálogo ya trae sus precios; aquí solo se agrega el fabricante
    const fabricante = new Map(conFicha((catalogo.error ? [] : catalogo.data) as ProductoCatalogo[], fichas).map((c) => [c.id, c.fabricante]));
    const latasCaja = config.unidades_por_caja || 24;
    const filasEscala = (escalas.data ?? []) as { codigo: string; nombre: string; precio_lata: number; latas_por_venta: number }[];
    const escala = filasEscala.find((e) => e.codigo === "DISTRIBUIDOR");
    const orden = ["CAJA", "VOLUMEN", "DISTRIBUIDOR"];
    return {
      tiendas: req(tiendas) as TiendaDist[],
      compras: req(compras) as CompraDist[],
      whatsapp: config.whatsapp_oficial,
      precioCaja: Math.round(Number(escala?.precio_lata ?? 5) * latasCaja * 100) / 100,
      cajasPack: Math.max(1, Math.round(Number(escala?.latas_por_venta ?? 96) / latasCaja)),
      // Si las migraciones 10/11 aún no están aplicadas, las listas quedan vacías.
      pedidos: pedidos.error ? [] : (pedidos.data as unknown as PedidoDist[]),
      catalogo: catalogo.error ? [] : (catalogo.data as ProductoCatalogo[]).map((c) => ({ ...c, fabricante: fabricante.get(c.id) })),
      productos: fichas,
      escalasPj: filasEscala.sort((a, b) => orden.indexOf(a.codigo) - orden.indexOf(b.codigo))
        .map((e) => ({ id: e.codigo, txt: e.nombre, precioCaja: Math.round(Number(e.precio_lata) * latasCaja * 100) / 100 })),
    };
  });
  if (cargando && !datos) return <Cargando />;
  if (error || !datos || !perfil) return <p className="text-rose-600">No se pudo cargar tu información: {error}</p>;
  if (tab === "nuevo") return <NuevoPedido tiendas={datos.tiendas} catalogo={datos.catalogo} precioCaja={datos.precioCaja} cajasPack={datos.cajasPack} whatsapp={datos.whatsapp} onCreado={recargar} />;
  if (tab === "margen") return <MargenDistribuidor catalogo={datos.catalogo} precioCaja={datos.precioCaja} cajasPack={datos.cajasPack} escalasPj={datos.escalasPj} />;
  if (tab === "mensajes") return (<><Encabezado titulo="Mensajes" descripcion="Escribe al administrador de FYP CORP. Te responderá aquí mismo." /><HiloMensajes distribuidorId={perfil.id} esAdmin={false} /></>);
  if (tab === "documentos") return <DocumentosDistribuidor pedidos={datos.pedidos} tiendas={datos.tiendas} />;
  if (tab === "material") return <MaterialDistribuidor />;
  if (tab === "tiendas") return <MisTiendas tiendas={datos.tiendas} />;
  return (
    <>
      <AvisosDistribuidor />
      <Encabezado titulo="Mis pedidos" descripcion="Sigue el estado de tus pedidos y revisa tus compras registradas. Sin costos internos."
        acciones={<BotonPdf nombre="Mis_pedidos" etiqueta="Historial en PDF" generar={() => reportePedidosDist(pedidosParaPdf(datos.pedidos, datos.tiendas), { distribuidor: perfil.nombre_completo })} />} />
      <PedidosApp pedidos={datos.pedidos} tiendas={datos.tiendas} recargar={recargar} />
      <div className="mt-8"><MisPedidos pedidos={datos.compras} productos={datos.productos} /></div>
    </>
  );
}

function MisPedidos({ pedidos: todos, productos }: { pedidos: CompraDist[]; productos: ProductoConMarca[] }) {
  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(productos);
  const { deNombre } = indiceMarcas(productos);
  const marcaCompra = (p: CompraDist) => deNombre(p.es_pack_4 ? "Pack 4 Sabores" : p.producto);
  const pedidos = todos.filter((p) => pasa(marcaCompra(p)));
  const total = pedidos.reduce((a, p) => a + Number(p.total_cobrado), 0);
  const porCobrar = pedidos.filter((p) => p.estado_pago === "Pendiente").reduce((a, p) => a + Number(p.total_cobrado), 0);
  const latas = pedidos.reduce((a, p) => a + Number(p.latas), 0);
  return (
    <>
      <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} />
      <div className="grid gap-4 sm:grid-cols-3">
        <KPI etiqueta="Total comprado" icono={<Wallet className="h-5 w-5" />} valor={soles(total)} detalle={`${pedidos.length} compra${pedidos.length === 1 ? "" : "s"} registrada${pedidos.length === 1 ? "" : "s"}`} />
        <KPI etiqueta="Por pagar" tono={porCobrar > 0 ? "alerta" : "exito"} valor={soles(porCobrar)} />
        <KPI etiqueta="Latas / cajas" icono={<PackageCheck className="h-5 w-5" />} valor={`${numero(latas)} / ${numero(Math.round((latas / 24) * 10) / 10)}`} />
      </div>
      <Tarjeta className="mt-6" titulo="Compras registradas" sinPadding>
        {pedidos.length === 0 ? <div className="p-5"><Vacio>Aún no hay pedidos registrados para tus tiendas.</Vacio></div> : (
          <div className="overflow-x-auto">
            <table className="tabla">
              <thead><tr><th>Fecha</th><th>Tienda</th><th>Producto</th><th className="num">Latas</th><th className="num">Precio lata</th><th className="num">Total</th><th>Pago</th></tr></thead>
              <tbody>{pedidos.map((p) => (
                <tr key={p.id}>
                  <td>{fecha(p.fecha)}</td>
                  <td className="font-semibold">{p.tienda}</td>
                  <td>{p.producto ?? "—"}{p.es_pack_4 && p.cantidad_packs ? ` ×${p.cantidad_packs}` : ""}{varias && <span className="block text-xs text-slate-500">{marcaCompra(p)}</span>}</td>
                  <td className="num">{numero(p.latas)}</td>
                  <td className="num">{soles(p.precio_unitario)}</td>
                  <td className="num font-semibold">{soles(p.total_cobrado)}</td>
                  <td><Insignia color={p.estado_pago === "Pagado" ? "verde" : "ambar"}>{p.estado_pago}</Insignia> <span className="text-xs text-slate-500">{p.medio_pago}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Tarjeta>
    </>
  );
}

function MisTiendas({ tiendas }: { tiendas: TiendaDist[] }) {
  return (
    <>
      <Encabezado titulo="Mis tiendas" descripcion="Tiendas que tienes asignadas y lo que han comprado." />
      {tiendas.length === 0 ? <Vacio>Aún no tienes tiendas asignadas. Pide al administrador que te las asigne.</Vacio> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tiendas.map((t) => (
            <Tarjeta key={t.id} titulo={<span className="inline-flex items-center gap-2"><Store className="h-4 w-4" />{t.nombre_negocio}</span>}
              accion={<Insignia color={t.estado === "Cliente Activo" ? "verde" : "gris"}>{t.estado}</Insignia>}>
              <dl className="grid grid-cols-2 gap-2 text-sm">
                <dt className="text-slate-500">Contacto</dt><dd>{t.contacto_nombre ?? "—"}</dd>
                <dt className="text-slate-500">Distrito</dt><dd>{t.distrito ?? "—"}</dd>
                <dt className="text-slate-500">Comprado</dt><dd className="font-semibold">{soles(t.total_comprado)}</dd>
                <dt className="text-slate-500">Por pagar</dt><dd>{soles(t.por_cobrar)}</dd>
                <dt className="text-slate-500">Última compra</dt><dd>{t.ultima_compra ? fecha(t.ultima_compra) : "—"}</dd>
                <dt className="text-slate-500">Roll Screen</dt><dd>{t.tiene_roll_screen ? "Sí (préstamo)" : "No"}</dd>
              </dl>
            </Tarjeta>
          ))}
        </div>
      )}
    </>
  );
}
