"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import { MessageCircle, PackageCheck, Store, Wallet } from "lucide-react";
import { Campo, Cargando, Encabezado, Insignia, KPI, Tarjeta, Vacio } from "@/components/admin/ui";
import { usePermissions } from "@/components/admin/Permisos";
import { ESCALAS } from "@/components/admin/ClientesExtra";
import { cargarConfig, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, numero, soles } from "@/lib/formato";
import { RUTAS } from "@/lib/permisos";

type TiendaDist = {
  id: string; nombre_negocio: string; contacto_nombre: string | null; distrito: string | null; direccion: string | null;
  whatsapp: string | null; estado: string; tiene_roll_screen: boolean; total_comprado: number; latas_compradas: number;
  por_cobrar: number; ultima_compra: string | null; num_compras: number;
};
type PedidoDist = {
  id: string; fecha: string; crm_cliente_id: string; tienda: string; producto: string | null; canal: string;
  es_pack_4: boolean; cantidad_packs: number | null; latas: number; precio_unitario: number; total_cobrado: number;
  medio_pago: string; estado_pago: string;
};

const PESTANAS = [
  { id: "pedidos", txt: "Mis pedidos" },
  { id: "cotizador", txt: "Cotizar Pack Distribuidor" },
  { id: "tiendas", txt: "Mis tiendas" },
] as const;

export default function Distribuidor() {
  return <Suspense fallback={<Cargando />}><DistribuidorConPestanas /></Suspense>;
}

function DistribuidorConPestanas() {
  const pedida = useSearchParams().get("tab");
  const tab = PESTANAS.find((t) => t.id === pedida)?.id ?? "pedidos";
  const { rol } = usePermissions();
  const { datos, cargando, error } = useDatos(async () => {
    const [tiendas, pedidos, config] = await Promise.all([
      sb().rpc("tiendas_distribuidor"), sb().rpc("pedidos_distribuidor"), cargarConfig(),
    ]);
    return {
      tiendas: req(tiendas) as TiendaDist[],
      pedidos: req(pedidos) as PedidoDist[],
      whatsapp: config.whatsapp_oficial,
    };
  });

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
        {PESTANAS.map((t) => (
          <Link key={t.id} href={`${RUTAS.distribuidor}?tab=${t.id}`}
            className={clsx("rounded-lg px-4 py-2 text-sm font-semibold transition", tab === t.id ? "bg-marino text-white" : "text-slate-600 hover:bg-slate-100")}>
            {t.txt}
          </Link>
        ))}
      </div>
      {rol === "ADMIN" && (
        <p className="mb-4 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
          Esta es la vista del distribuidor. Como administrador no tienes tiendas asignadas aquí: asígnalas a cada distribuidor en Usuarios &amp; Permisos.
        </p>
      )}
      {cargando && !datos ? <Cargando /> : error || !datos
        ? <p className="text-rose-600">No se pudo cargar tu información: {error}</p>
        : tab === "pedidos" ? <MisPedidos pedidos={datos.pedidos} />
        : tab === "tiendas" ? <MisTiendas tiendas={datos.tiendas} />
        : <CotizadorPack tiendas={datos.tiendas} whatsapp={datos.whatsapp} />}
    </>
  );
}

function MisPedidos({ pedidos }: { pedidos: PedidoDist[] }) {
  const total = pedidos.reduce((a, p) => a + Number(p.total_cobrado), 0);
  const porCobrar = pedidos.filter((p) => p.estado_pago === "Pendiente").reduce((a, p) => a + Number(p.total_cobrado), 0);
  const latas = pedidos.reduce((a, p) => a + Number(p.latas), 0);
  return (
    <>
      <Encabezado titulo="Mis pedidos" descripcion="Pedidos registrados a nombre de tus tiendas. Sin costos internos." />
      <div className="grid gap-4 sm:grid-cols-3">
        <KPI etiqueta="Total comprado" icono={<Wallet className="h-5 w-5" />} valor={soles(total)} detalle={`${pedidos.length} pedido${pedidos.length === 1 ? "" : "s"}`} />
        <KPI etiqueta="Por pagar" tono={porCobrar > 0 ? "alerta" : "exito"} valor={soles(porCobrar)} />
        <KPI etiqueta="Latas / cajas" icono={<PackageCheck className="h-5 w-5" />} valor={`${numero(latas)} / ${numero(Math.round((latas / 24) * 10) / 10)}`} />
      </div>
      <Tarjeta className="mt-6" titulo="Historial" sinPadding>
        {pedidos.length === 0 ? <div className="p-5"><Vacio>Aún no hay pedidos registrados para tus tiendas.</Vacio></div> : (
          <div className="overflow-x-auto">
            <table className="tabla">
              <thead><tr><th>Fecha</th><th>Tienda</th><th>Producto</th><th className="num">Latas</th><th className="num">Precio lata</th><th className="num">Total</th><th>Pago</th></tr></thead>
              <tbody>{pedidos.map((p) => (
                <tr key={p.id}>
                  <td>{fecha(p.fecha)}</td>
                  <td className="font-semibold">{p.tienda}</td>
                  <td>{p.producto ?? "—"}{p.es_pack_4 && p.cantidad_packs ? ` ×${p.cantidad_packs}` : ""}</td>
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

function CotizadorPack({ tiendas, whatsapp }: { tiendas: TiendaDist[]; whatsapp: string }) {
  const pack = ESCALAS.find((e) => e.id === "pack")!;
  const [tiendaId, setTiendaId] = useState("");
  const [packs, setPacks] = useState(1);
  const tienda = tiendas.find((t) => t.id === tiendaId);
  const n = Math.max(1, Math.round(packs) || 1);
  const cajas = n * pack.minimo;
  const total = cajas * pack.precioCaja;
  const num = (whatsapp ?? "").replace(/\D/g, "");

  const texto = [
    "Hola FYP Store 👋, quiero hacer un pedido de distribuidor:",
    ...(tienda ? [`• Tienda: ${tienda.nombre_negocio}`] : []),
    `• Pack Distribuidor: ${n} pack${n === 1 ? "" : "s"} (${cajas} cajas, ${numero(cajas * 24)} latas)`,
    `• Precio por caja: ${soles(pack.precioCaja)} (${soles(pack.precioCaja / 24)} por lata)`,
    `• Total: ${soles(total)}`,
    "• Roll Screen publicitario en préstamo",
  ].join("\n");

  return (
    <>
      <Encabezado titulo="Cotizar Pack Distribuidor" descripcion="Precio de distribuidor por packs de 4 cajas. Envía el pedido a FYP Store por WhatsApp." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Tarjeta titulo="Tu pedido">
          <div className="space-y-4">
            <Campo etiqueta="Tienda (opcional)">
              <select className="campo" value={tiendaId} onChange={(e) => setTiendaId(e.target.value)}>
                <option value="">Sin tienda específica</option>
                {tiendas.map((t) => <option key={t.id} value={t.id}>{t.nombre_negocio}</option>)}
              </select>
            </Campo>
            <Campo etiqueta="Cantidad de packs" ayuda={`Cada pack = ${pack.minimo} cajas de 24 latas`}>
              <input className="campo" type="number" min={1} step={1} value={packs} onChange={(e) => setPacks(Number(e.target.value) || 1)} />
            </Campo>
            <div className="grid grid-cols-2 gap-4">
              <KPI etiqueta="Cajas / latas" valor={`${cajas} / ${numero(cajas * 24)}`} />
              <KPI etiqueta="Total" valor={soles(total)} tono="exito" />
            </div>
            <p className="text-xs text-slate-500">El Roll Screen va solo con el pack de 4 cajas y se presta, no se regala. El envío fuera de Lima se cotiza aparte según ciudad y agencia.</p>
          </div>
        </Tarjeta>
        <Tarjeta titulo="Mensaje">
          <pre className="whitespace-pre-wrap rounded-lg bg-niebla p-4 text-sm">{texto}</pre>
          {num ? (
            <a href={`https://wa.me/${num}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 font-semibold text-white hover:bg-emerald-700">
              <MessageCircle className="h-4 w-4" /> Enviar pedido por WhatsApp
            </a>
          ) : <p className="mt-4 text-sm text-slate-500">Falta el WhatsApp oficial en Configuración.</p>}
        </Tarjeta>
      </div>
    </>
  );
}
