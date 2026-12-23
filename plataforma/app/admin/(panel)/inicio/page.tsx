"use client";
// Página de inicio de cada rol: Mi día (VENDEDOR), Mi tablero (MARKETING) y Mi negocio
// (DISTRIBUIDOR). ADMIN e INVERSOR tienen su inicio en /admin.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import clsx from "clsx";
import {
  ArrowRight, Boxes, CalendarDays, CalendarPlus, Clapperboard, FileText, Images, MapPin, Megaphone, MessageCircle, PackagePlus,
  Receipt, ShoppingCart, Sparkles, Store, Truck, Wallet,
} from "lucide-react";
import { Boton, Cargando, Insignia, KPI, Tarjeta, Vacio } from "@/components/admin/ui";
import { Tabla } from "@/components/admin/Tabla";
import { usePermissions } from "@/components/admin/Permisos";
import { CentroAlertas } from "@/components/admin/CentroAlertas";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { useChatsNoLeidos } from "@/components/admin/ChatsWhatsApp";
import { AvisosDistribuidor, SELECT_PEDIDO_DIST, Seguimiento, detallePedido, pedidosParaPdf, useMensajesDistNoLeidos, type PedidoDist } from "@/components/admin/Distribucion";
import { abrirAsistente, useIAEstado } from "@/lib/ia/cliente";
import { cargarStockOperativo, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, hoyPeru, numero, soles } from "@/lib/formato";
import { reporteEventos, reportePedidosDist, reportePuntosVenta, reporteVentas } from "@/lib/pdf/reportes";
import { SITUACIONES, situacion, type DatosTikTok } from "@/lib/tiktok";
import type { EventoWeb, PuntoVenta, VentaDetalle } from "@/lib/tipos";
import { FiltroMarca, useFiltroMarca } from "@/components/admin/Marcas";
import { indiceMarcas, marcaDe } from "@/lib/marcas";
import { ClicsWhatsapp } from "@/components/admin/ClicsWhatsapp";

const GRUPOS_PAGO = ["Yape / Plin", "Efectivo", "Transferencia BCP"];

export default function InicioRol() {
  const { rol } = usePermissions();
  const router = useRouter();
  const propio = rol === "VENDEDOR" || rol === "MARKETING" || rol === "DISTRIBUIDOR";
  useEffect(() => { if (rol && !propio) router.replace("/admin"); }, [rol, propio, router]);
  if (rol === "VENDEDOR") return <MiDia />;
  if (rol === "MARKETING") return <MiTablero />;
  if (rol === "DISTRIBUIDOR") return <MiNegocio />;
  return <Cargando />;
}

// ---------- Piezas comunes ----------

function saludo() {
  const h = Number(new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(11, 13));
  return h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
}

function Bienvenida({ titulo, texto, acciones }: { titulo: string; texto: string; acciones?: React.ReactNode }) {
  const { perfil } = usePermissions();
  const nombre = perfil?.nombre_completo?.split(" ")[0] ?? "";
  const f = new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long", timeZone: "America/Lima" });
  const hoy = f.charAt(0).toUpperCase() + f.slice(1);
  return (
    <section className="relative mb-6 overflow-hidden rounded-2xl bg-tinta px-5 py-6 text-white shadow-lg md:px-7">
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-oro/20 blur-3xl" />
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-oro">{titulo} · <span className="normal-case">{hoy}</span></p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight md:text-3xl">{saludo()}{nombre ? `, ${nombre}` : ""}</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-300">{texto}</p>
        </div>
        {acciones && <div className="flex flex-wrap gap-2">{acciones}</div>}
      </div>
    </section>
  );
}

type Accion = { href?: string; onClick?: () => void; txt: string; detalle: string; icono: typeof Wallet; color: string; insignia?: number };

function AccionesRapidas({ acciones }: { acciones: Accion[] }) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {acciones.map((a) => {
        const Icono = a.icono;
        const cuerpo = (
          <>
            <span className={clsx("flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", a.color)}><Icono className="h-5 w-5" /></span>
            <span className="mt-3 flex items-center gap-2 font-semibold text-slate-900">
              {a.txt}
              {!!a.insignia && <span className="rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white">{a.insignia > 99 ? "99+" : a.insignia}</span>}
            </span>
            <span className="mt-0.5 text-xs text-slate-500">{a.detalle}</span>
            <ArrowRight className="absolute right-4 top-4 h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500" />
          </>
        );
        const clase = "group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md";
        return a.href
          ? <Link key={a.txt} href={a.href} className={clase}>{cuerpo}</Link>
          : <button key={a.txt} type="button" onClick={a.onClick} className={clase}>{cuerpo}</button>;
      })}
    </div>
  );
}

function VerTodo({ href, txt = "Ver todo" }: { href: string; txt?: string }) {
  return <Link href={href} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900">{txt} <ArrowRight className="h-3.5 w-3.5" /></Link>;
}

// ---------- VENDEDOR: Mi día ----------

function MiDia() {
  const chats = useChatsNoLeidos(true);
  const { datos, cargando, error } = useDatos(async () => {
    const [ventas, stock] = await Promise.all([
      sb().from("v_ventas_vendedor").select("*").order("fecha", { ascending: false }).order("created_at", { ascending: false }).limit(500),
      cargarStockOperativo(),
    ]);
    return { ventas: req(ventas) as VentaDetalle[], stock: stock.filter((s) => s.activo) };
  });
  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(datos?.stock);
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudo cargar tu día: {error}</p>;

  const hoy = hoyPeru();
  const mes = hoy.slice(0, 7);
  const deHoy = datos.ventas.filter((v) => v.fecha === hoy);
  const delMes = datos.ventas.filter((v) => v.fecha.startsWith(mes));
  const arqueo = GRUPOS_PAGO.map((g) => {
    const del = deHoy.filter((v) => v.estado_pago === "Pagado" && v.grupo_pago === g);
    return { grupo_pago: g, monto: del.reduce((a, v) => a + Number(v.total_cobrado), 0), operaciones: del.length };
  });
  const cobradoHoy = arqueo.reduce((a, x) => a + x.monto, 0);
  const pendientes = datos.ventas.filter((v) => v.estado_pago !== "Pagado");
  const activos = datos.stock;
  const { deVenta } = indiceMarcas(activos);
  const totalLatas = activos.reduce((a, s) => a + Math.max(0, s.stock_actual), 0);
  const max = Math.max(1, ...activos.map((s) => s.stock_actual));

  return (
    <>
      <Bienvenida titulo="Mi día" texto="Tus ventas, tu caja y el stock disponible, todo en un vistazo."
        acciones={<>
          <BotonPdf nombre="Arqueo_del_dia" etiqueta="Arqueo del día" generar={() => reporteVentas(deHoy, { verCostos: false, marcaDe: deVenta, titulo: "Arqueo de caja del día", subtitulo: `Día ${fecha(hoy)}`, arqueo })} />
          <BotonPdf nombre="Mis_ventas_del_mes" etiqueta="Ventas del mes" generar={() => reporteVentas(delMes, { verCostos: false, marcaDe: deVenta, titulo: "Mis ventas del mes" })} />
        </>} />

      <AccionesRapidas acciones={[
        { href: "/admin/ventas/rapida", txt: "Venta rápida", detalle: "Para eventos: toca y cobra", icono: ShoppingCart, color: "from-emerald-400 to-emerald-600" },
        { href: "/admin/crm?tab=cotizador", txt: "Cotizar", detalle: "Precio por cajas para tiendas", icono: Receipt, color: "from-sky-400 to-sky-600" },
        { href: "/admin/chats", txt: "Chats de WhatsApp", detalle: "Responde a tus clientes", icono: MessageCircle, color: "from-green-400 to-green-600", insignia: chats },
        { href: "/admin/crm?tab=cobranzas", txt: "Cobranzas", detalle: `${pendientes.length} venta(s) por cobrar`, icono: Wallet, color: "from-amber-400 to-orange-500" },
      ]} />

      <div className="mb-6 grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <KPI etiqueta="Cobrado hoy" tono="exito" icono={<Wallet className="h-5 w-5" />} valor={soles(cobradoHoy)} detalle={`${deHoy.length} venta(s) hoy`} />
        <KPI etiqueta="Vendido este mes" valor={soles(delMes.reduce((a, v) => a + Number(v.total_cobrado), 0))} detalle={`${numero(delMes.reduce((a, v) => a + Number(v.cantidad_unidades), 0))} latas`} />
        <KPI etiqueta="Por cobrar" tono={pendientes.length ? "alerta" : "exito"} valor={soles(pendientes.reduce((a, v) => a + Number(v.total_cobrado), 0))} detalle={pendientes.length ? `${pendientes.length} venta(s) pendientes` : "Todo cobrado"} />
        <KPI etiqueta="Stock disponible" icono={<Boxes className="h-5 w-5" />} valor={`${numero(totalLatas)} latas`} detalle={`${activos.filter((s) => s.estado !== "OK").length} producto(s) con poco stock`} />
      </div>

      <CentroAlertas />

      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <Tarjeta titulo="Caja de hoy" accion={<VerTodo href="/admin/ventas" txt="Ir a ventas" />}>
          <ul className="divide-y divide-slate-100">
            {arqueo.map((a) => (
              <li key={a.grupo_pago} className="flex items-center justify-between py-2.5 text-sm">
                <span className="font-medium">{a.grupo_pago}<span className="ml-2 text-xs text-slate-400">{a.operaciones} op.</span></span>
                <span className="font-semibold tabular-nums">{soles(a.monto)}</span>
              </li>
            ))}
            <li className="flex items-center justify-between pt-3 text-sm font-bold"><span>Total</span><span className="tabular-nums text-emerald-700">{soles(cobradoHoy)}</span></li>
          </ul>
          <h3 className="mb-2 mt-6 text-xs font-bold uppercase tracking-wider text-slate-500">Stock por producto</h3>
          <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} className="mb-3" />
          <ul className="space-y-2.5">
            {activos.filter((s) => pasa(marcaDe(s))).map((s) => (
              <li key={s.id}>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium"><span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color_hex }} /><span>{s.nombre_corto ?? s.nombre}{varias && !marca && <span className="block text-xs font-normal text-slate-500">{marcaDe(s)}</span>}</span></span>
                  <span className={clsx("tabular-nums font-semibold", s.estado === "AGOTADO" ? "text-rose-600" : s.estado === "STOCK BAJO" ? "text-amber-600" : "")}>{numero(s.stock_actual)}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: `${Math.max(0, (s.stock_actual / max) * 100)}%`, background: s.color_hex }} /></div>
              </li>
            ))}
          </ul>
        </Tarjeta>

        <Tarjeta titulo="Mis últimas ventas" sinPadding accion={<VerTodo href="/admin/ventas" />}>
          {datos.ventas.length === 0 ? <div className="p-5"><Vacio>Aún no registras ventas. Empieza con “Registrar venta”.</Vacio></div> : (
            <Tabla>
              <table className="tabla">
                <thead><tr><th>Fecha</th><th>Cliente</th><th>Producto</th><th className="num">Total</th><th>Pago</th></tr></thead>
                <tbody>{datos.ventas.slice(0, 8).map((v) => (
                  <tr key={v.id}>
                    <td>{fecha(v.fecha)}</td>
                    <td>{v.cliente_nombre || "Público"}</td>
                    <td className="text-xs">{v.producto}{varias && <span className="block text-slate-500">{deVenta(v)}</span>}</td>
                    <td className="num font-semibold">{soles(v.total_cobrado)}</td>
                    <td><Insignia color={v.estado_pago === "Pagado" ? "verde" : "ambar"}>{v.estado_pago}</Insignia></td>
                  </tr>
                ))}</tbody>
              </table>
            </Tabla>
          )}
        </Tarjeta>
      </div>
    </>
  );
}

// ---------- MARKETING: Mi tablero ----------

type VideoTikTok = { id: string; titulo: string; aprobado?: boolean; tiktok: DatosTikTok | null; created_at: string };

function MiTablero() {
  const ia = useIAEstado();
  const { datos, cargando, error } = useDatos(async () => {
    const [tiktok, eventos, puntos, anuncios, videosWeb] = await Promise.all([
      sb().from("videos_web").select("id,titulo,aprobado,tiktok,created_at").eq("ubicacion", "TIKTOK").order("created_at", { ascending: false }),
      sb().from("eventos_web").select("*").order("fecha"),
      sb().from("puntos_venta_web").select("*").order("orden"),
      sb().from("anuncios_web").select("id,aprobado,activo"),
      sb().from("videos_web").select("id,aprobado").neq("ubicacion", "TIKTOK"),
    ]);
    return {
      tiktok: req(tiktok) as VideoTikTok[],
      eventos: req(eventos) as EventoWeb[],
      puntos: req(puntos) as PuntoVenta[],
      anuncios: (anuncios.error ? [] : anuncios.data) as { id: string; aprobado?: boolean; activo: boolean }[],
      videosWeb: (videosWeb.error ? [] : videosWeb.data) as { id: string; aprobado?: boolean }[],
    };
  });
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudo cargar tu tablero: {error}</p>;

  const hoy = hoyPeru();
  const proximos = datos.eventos.filter((e) => (e.fecha_fin || e.fecha) >= hoy);
  const porSituacion = (s: string) => datos.tiktok.filter((v) => situacion(v) === s).length;
  const pendientesAprob = [...datos.tiktok, ...datos.eventos, ...datos.puntos, ...datos.anuncios, ...datos.videosWeb].filter((x) => x.aprobado === false).length;
  const cambios = porSituacion("CAMBIOS");

  return (
    <>
      <Bienvenida titulo="Mi tablero" texto="Tu contenido, tus eventos y lo que espera aprobación del administrador."
        acciones={<>
          <BotonPdf nombre="Calendario_eventos" etiqueta="Calendario PDF" generar={() => reporteEventos(datos.eventos, hoy)} />
          <BotonPdf nombre="Puntos_de_venta" etiqueta="Puntos de venta PDF" generar={() => reportePuntosVenta(datos.puntos.map((p) => ({
            nombre: p.nombre_publico, departamento: p.departamento, provincia: p.provincia, distrito: p.distrito, direccion: p.direccion, horario: p.horario, activo: p.activo })))} />
        </>} />

      <AccionesRapidas acciones={[
        { href: "/admin/videos/tiktok", txt: "Nuevo TikTok", detalle: "Sube y envía a aprobación", icono: Clapperboard, color: "from-fuchsia-400 to-violet-600", insignia: cambios },
        { href: "/admin/eventos", txt: "Agregar evento", detalle: "Sale en el calendario web", icono: CalendarPlus, color: "from-sky-400 to-sky-600" },
        { href: "/admin/anuncios", txt: "Anuncio web", detalle: "Ventana emergente de la web", icono: Megaphone, color: "from-rose-400 to-rose-600" },
        ia?.configurada
          ? { onClick: () => abrirAsistente("Dame 5 ideas de TikTok para esta semana con nuestras marcas"), txt: "Ideas con IA", detalle: "Guiones, textos y hashtags", icono: Sparkles, color: "from-amber-300 to-amber-600" }
          : { href: "/admin/material", txt: "Material de venta", detalle: "Fotos y PDF para distribuidores", icono: Images, color: "from-amber-300 to-amber-600" },
      ]} />

      <div className="mb-6 grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <KPI etiqueta="Esperan aprobación" tono={pendientesAprob ? "alerta" : "exito"} valor={numero(pendientesAprob)} detalle={pendientesAprob ? "El administrador los revisa" : "Nada pendiente"} />
        <KPI etiqueta="Cambios pedidos" tono={cambios ? "peligro" : "normal"} valor={numero(cambios)} detalle="Videos de TikTok para corregir" />
        <KPI etiqueta="Próximos eventos" icono={<CalendarDays className="h-5 w-5" />} valor={numero(proximos.length)} detalle={proximos[0] ? `El próximo: ${fecha(proximos[0].fecha)}` : "Sin fechas próximas"} />
        <KPI etiqueta="Puntos de venta en la web" icono={<MapPin className="h-5 w-5" />} valor={numero(datos.puntos.filter((p) => p.activo).length)} detalle={`${datos.puntos.length} registrados`} />
      </div>

      <ClicsWhatsapp className="mb-6" />

      <div className="grid gap-6 xl:grid-cols-2">
        <Tarjeta titulo="Videos de TikTok" sinPadding accion={<VerTodo href="/admin/videos/tiktok" />}>
          {datos.tiktok.length === 0 ? <div className="p-5"><Vacio>Aún no hay videos. Empieza con “Nuevo TikTok”.</Vacio></div> : (
            <ul className="divide-y divide-slate-100">
              {datos.tiktok.slice(0, 6).map((v) => {
                const s = SITUACIONES[situacion(v)];
                return (
                  <li key={v.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                    <span className="min-w-0 truncate font-medium">{v.titulo || "Sin título"}</span>
                    <span className={clsx("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold", s.color)}>{s.texto}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Tarjeta>
        <Tarjeta titulo="Próximos eventos" sinPadding accion={<VerTodo href="/admin/eventos" />}>
          {proximos.length === 0 ? <div className="p-5"><Vacio>No hay fechas próximas. Agrega la siguiente feria o activación.</Vacio></div> : (
            <ul className="divide-y divide-slate-100">
              {proximos.slice(0, 6).map((e) => (
                <li key={e.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                  <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-niebla leading-none">
                    <span className="text-base font-extrabold">{e.fecha.slice(8, 10)}</span>
                    <span className="text-[10px] font-semibold uppercase text-slate-500">{new Date(`${e.fecha}T12:00:00`).toLocaleDateString("es-PE", { month: "short" }).replace(".", "")}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{e.nombre}</span>
                    <span className="block truncate text-xs text-slate-500">{[e.lugar, e.ciudad, e.hora].filter(Boolean).join(" · ") || "—"}</span>
                  </span>
                  {e.aprobado === false && <Insignia color="ambar">Por aprobar</Insignia>}
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>
      </div>
    </>
  );
}

// ---------- DISTRIBUIDOR: Mi negocio ----------

function MiNegocio() {
  const { perfil } = usePermissions();
  const mensajes = useMensajesDistNoLeidos(true, false);
  const { datos, cargando, error } = useDatos(async () => {
    const [pedidos, tiendas] = await Promise.all([
      sb().from("dist_pedidos").select(SELECT_PEDIDO_DIST).order("created_at", { ascending: false }),
      sb().rpc("tiendas_distribuidor"),
    ]);
    return {
      pedidos: pedidos.error ? [] : (pedidos.data as unknown as PedidoDist[]),
      tiendas: (tiendas.error ? [] : tiendas.data) as { id: string; nombre_negocio: string; por_cobrar: number }[],
    };
  });
  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudo cargar tu negocio: {error}</p>;

  const activos = datos.pedidos.filter((p) => p.estado !== "CANCELADO");
  const enCurso = activos.filter((p) => p.estado !== "ENTREGADO");
  const mes = hoyPeru().slice(0, 7);
  const delMes = activos.filter((p) => p.created_at.slice(0, 7) === mes);
  const total = (ps: PedidoDist[]) => ps.reduce((a, p) => a + Number(p.total) + Number(p.costo_envio ?? 0), 0);
  const nombre = new Map(datos.tiendas.map((t) => [t.id, t.nombre_negocio]));

  return (
    <>
      <Bienvenida titulo="Mi negocio" texto="Tus pedidos, tus tiendas y los mensajes de FYP CORP."
        acciones={<BotonPdf nombre="Mis_pedidos" etiqueta="Historial en PDF" generar={() => reportePedidosDist(pedidosParaPdf(datos.pedidos, datos.tiendas), { distribuidor: perfil?.nombre_completo })} />} />

      <AvisosDistribuidor />

      <AccionesRapidas acciones={[
        { href: "/admin/distribuidor?tab=nuevo", txt: "Nuevo pedido", detalle: "Pack distribuidor o por cajas", icono: PackagePlus, color: "from-indigo-400 to-indigo-600" },
        { href: "/admin/distribuidor?tab=pedidos", txt: "Mis pedidos", detalle: `${enCurso.length} en curso`, icono: Truck, color: "from-sky-400 to-sky-600" },
        { href: "/admin/distribuidor?tab=mensajes", txt: "Mensajes", detalle: "Habla con FYP CORP", icono: MessageCircle, color: "from-rose-400 to-rose-600", insignia: mensajes },
        { href: "/admin/distribuidor?tab=documentos", txt: "Documentos", detalle: "Boletas, facturas y resúmenes", icono: FileText, color: "from-amber-300 to-amber-600" },
      ]} />

      <div className="mb-6 grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <KPI etiqueta="Pedidos en curso" tono={enCurso.length ? "alerta" : "normal"} icono={<Truck className="h-5 w-5" />} valor={numero(enCurso.length)} detalle={enCurso[0] ? `Último: D-${String(enCurso[0].numero).padStart(5, "0")}` : "Nada en camino"} />
        <KPI etiqueta="Comprado este mes" valor={soles(total(delMes))} detalle={`${delMes.length} pedido(s)`} />
        <KPI etiqueta="Comprado en total" tono="exito" valor={soles(total(activos))} detalle={`${numero(activos.reduce((a, p) => a + Number(p.cajas), 0))} cajas`} />
        <KPI etiqueta="Mis tiendas" icono={<Store className="h-5 w-5" />} valor={numero(datos.tiendas.length)} detalle={<Link href="/admin/distribuidor?tab=tiendas" className="underline">Ver tiendas</Link>} />
      </div>

      <Tarjeta titulo="Últimos pedidos" sinPadding accion={<VerTodo href="/admin/distribuidor?tab=pedidos" />}>
        {activos.length === 0 ? (
          <div className="p-5"><Vacio>Aún no tienes pedidos.<div className="mt-3"><Link href="/admin/distribuidor?tab=nuevo"><Boton type="button"><PackagePlus className="h-4 w-4" /> Hacer mi primer pedido</Boton></Link></div></Vacio></div>
        ) : (
          <Tabla>
            <table className="tabla">
              <thead><tr><th>N.º</th><th>Fecha</th><th>Tienda</th><th>Detalle</th><th className="num">Total</th><th>Estado</th></tr></thead>
              <tbody>{activos.slice(0, 6).map((p) => (
                <tr key={p.id}>
                  <td className="font-mono text-xs">D-{String(p.numero).padStart(5, "0")}</td>
                  <td>{fecha(p.created_at.slice(0, 10))}</td>
                  <td>{(p.crm_cliente_id && nombre.get(p.crm_cliente_id)) || "—"}</td>
                  <td className="text-xs">{detallePedido(p)}</td>
                  <td className="num font-semibold">{soles(Number(p.total) + Number(p.costo_envio ?? 0))}</td>
                  <td><Seguimiento estado={p.estado} /></td>
                </tr>
              ))}</tbody>
            </table>
          </Tabla>
        )}
      </Tarjeta>
    </>
  );
}
