// Junta un resumen corto de los datos del negocio para la IA, con la sesión del
// usuario: Supabase (RLS) solo devuelve lo que su rol puede ver, y además se
// filtra por la matriz de permisos para no mandar costos a quien no los ve.
import type { SupabaseClient } from "@supabase/supabase-js";
import { puede, type Rol } from "@/lib/permisos";
import { alertasComoTexto, calcularAlertas, type Alerta, type DatosAlertas } from "@/lib/alertas";

const s = (n: unknown) => `S/ ${Number(n ?? 0).toFixed(2)}`;
const hoyLima = () => new Date(new Date().toLocaleString("en-US", { timeZone: "America/Lima" }));
const isoDia = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

async function seguro<T>(p: PromiseLike<{ data: T | null; error: unknown }>): Promise<T | null> {
  try {
    const r = await p;
    return r.error ? null : r.data;
  } catch {
    return null;
  }
}

type Fila = Record<string, unknown>;

/** `servicio`: llamado con la llave service_role (cron), donde las funciones que miran auth.uid() no devuelven nada. */
export async function contextoNegocio(sb: SupabaseClient, rol: Rol, opciones: { servicio?: boolean } = {}): Promise<{ texto: string; alertas: Alerta[] }> {
  const partes: string[] = [];
  const datos: DatosAlertas = {};
  const costos = puede(rol, "resumen", "costos");
  const hoy = hoyLima();
  const hace30 = new Date(hoy); hace30.setDate(hoy.getDate() - 30);
  const hace7 = new Date(hoy); hace7.setDate(hoy.getDate() - 7);

  const tareas: Promise<void>[] = [];

  if (puede(rol, "resumen") && costos) {
    tareas.push((async () => {
      const d = await seguro<Fila>(sb.from("v_dashboard").select("*").single());
      if (!d) return;
      datos.packsArmables = Number(d.packs_armables ?? 0);
      datos.cuelloBotella = (d.cuello_botella as string) ?? null;
      partes.push(`Resumen general: vendido ${s(d.ventas_total)} en ${d.num_ventas} ventas (${d.latas_vendidas} latas), cobrado ${s(d.cobrado)}, por cobrar ${s(d.por_cobrar)}, gastos ${s(d.gastos_operativos)}, utilidad neta ${s(d.utilidad_neta)}, inversión ${s(d.inversion_total)} con ${Number(d.pct_recuperado ?? 0).toFixed(1)}% recuperado, stock ${d.stock_total_latas} latas valorizado en ${s(d.valor_stock_costo)}`);
      const mensual = await seguro<Fila[]>(sb.from("v_reporte_mensual").select("*"));
      if (mensual?.length) {
        partes.push("Últimos meses: " + mensual.slice(-3).map((m) => `${m.mes}: ventas ${s(m.ventas)}, gastos ${s(m.gastos)}, ${m.latas} latas`).join(" · "));
      }
    })());
  }

  if (puede(rol, "inventario")) {
    tareas.push((async () => {
      const vista = costos ? "v_stock_estado" : "v_stock_operativo";
      const st = await seguro<Fila[]>(sb.from(vista).select("nombre,nombre_corto,marca,stock_actual,stock_minimo,activo,estado,cajas_equivalentes").order("orden"));
      if (!st) return;
      datos.stock = st.map((x) => ({ nombre: String(x.nombre_corto ?? x.nombre), stock_actual: Number(x.stock_actual), stock_minimo: Number(x.stock_minimo ?? 0), activo: Boolean(x.activo) }));
      const act = st.filter((x) => x.activo);
      partes.push("Stock por producto: " + (act.length ? act.map((x) => `${x.nombre_corto ?? x.nombre} (${x.marca}) ${x.stock_actual} latas, ${x.estado}`).join(" · ") : "sin productos activos"));
    })());
  }

  if (puede(rol, "inventario")) {
    tareas.push((async () => {
      // Si la migración 18 aún no está aplicada, la función no existe y se omite sin error.
      const v = await seguro<Fila[]>(sb.rpc("lotes_por_vencer", { p_dias: 30 }));
      if (!v) return;
      datos.vencimientos = v.map((x) => ({ codigo_lote: String(x.codigo_lote), producto: String(x.producto), dias: Number(x.dias), stock_actual: Number(x.stock_actual) }));
      const conStock = datos.vencimientos.filter((x) => x.stock_actual > 0);
      if (conStock.length) partes.push("Lotes por vencer o vencidos: " + conStock.map((x) => `${x.producto} (${x.codigo_lote}) ${x.dias < 0 ? "vencido" : `vence en ${x.dias} días`}`).join(" · "));
    })());
  }

  if (puede(rol, "resumen")) {
    tareas.push((async () => {
      // Meta de ventas del mes (migración 19). Sin la columna o sin meta, se omite.
      const cfg = await seguro<Fila>(sb.from("configuracion_sistema").select("meta_ventas_mes").eq("id", 1).single());
      const meta = Number(cfg?.meta_ventas_mes ?? 0);
      if (!(meta > 0)) return;
      const inicio = isoDia(new Date(hoy.getFullYear(), hoy.getMonth(), 1));
      const v = await seguro<Fila[]>(sb.from("ventas").select("total_cobrado").gte("fecha", inicio));
      if (!v) return;
      const vendido = v.reduce((a, x) => a + Number(x.total_cobrado ?? 0), 0);
      datos.meta = { meta, vendido };
      partes.push(`Meta de ventas del mes: ${s(meta)}, vendido ${s(vendido)} (${((100 * vendido) / meta).toFixed(0)}%)`);
    })());
  }

  if (puede(rol, "ventas")) {
    tareas.push((async () => {
      const v = await seguro<Fila[]>(sb.from("ventas").select("fecha,cantidad_unidades,total_cobrado,estado_pago,canal").gte("fecha", isoDia(hace30)));
      if (!v) return;
      const sum = (xs: Fila[]) => ({ n: xs.length, latas: xs.reduce((a, x) => a + Number(x.cantidad_unidades ?? 0), 0), total: xs.reduce((a, x) => a + Number(x.total_cobrado ?? 0), 0) });
      const m = sum(v);
      const w = sum(v.filter((x) => String(x.fecha) >= isoDia(hace7)));
      const hoyV = sum(v.filter((x) => String(x.fecha) === isoDia(hoy)));
      const canales = new Map<string, number>();
      v.forEach((x) => canales.set(String(x.canal), (canales.get(String(x.canal)) ?? 0) + Number(x.total_cobrado ?? 0)));
      partes.push(`Ventas: hoy ${hoyV.n} (${s(hoyV.total)}), últimos 7 días ${w.n} ventas ${w.latas} latas ${s(w.total)}, últimos 30 días ${m.n} ventas ${m.latas} latas ${s(m.total)}. Por canal (30 días): ${[...canales].map(([c, t]) => `${c} ${s(t)}`).join(", ") || "sin ventas"}`);
    })());
  }

  if (puede(rol, "crm")) {
    tareas.push((async () => {
      const c = opciones.servicio
        ? (await seguro<Fila[]>(sb.from("ventas").select("fecha,cliente_nombre,total_cobrado").eq("estado_pago", "Pendiente").order("fecha")))
            ?.map((v) => ({ cliente: v.cliente_nombre || "Sin nombre", total: v.total_cobrado, dias: Math.floor((Date.now() - new Date(`${v.fecha}T12:00:00-05:00`).getTime()) / 86_400_000) }))
        : await seguro<Fila[]>(sb.rpc("cobranzas_pendientes"));
      if (!c) return;
      datos.cobranzas = c.map((x) => ({ cliente: String(x.cliente), total: Number(x.total), dias: Number(x.dias) }));
      if (c.length) partes.push("Cobranzas pendientes: " + c.slice(0, 10).map((x) => `${x.cliente} ${s(x.total)} hace ${x.dias} días`).join(" · "));
    })());
  }

  if (puede(rol, "distribuidor")) {
    tareas.push((async () => {
      const p = await seguro<Fila[]>(sb.from("dist_pedidos").select("numero,estado,created_at,total").neq("estado", "CANCELADO").order("created_at", { ascending: false }).limit(30));
      if (!p) return;
      datos.pedidosDist = p.map((x) => ({ numero: x.numero as number, estado: String(x.estado), created_at: String(x.created_at) }));
      const abiertos = p.filter((x) => x.estado !== "ENTREGADO");
      partes.push(`Pedidos de distribuidores abiertos: ${abiertos.length ? abiertos.map((x) => `N.º ${x.numero} ${x.estado}${x.total != null ? ` ${s(x.total)}` : ""}`).join(" · ") : "ninguno"}`);
    })());
  }

  if (puede(rol, "chats")) {
    tareas.push((async () => {
      const c = await seguro<Fila[]>(sb.from("kapso_conversaciones").select("nombre_contacto,telefono,no_leidos,ultimo_mensaje_at").gt("no_leidos", 0).limit(20));
      if (!c) return;
      datos.chats = c.map((x) => ({ nombre: String(x.nombre_contacto || x.telefono), no_leidos: Number(x.no_leidos), ultimo_mensaje_at: (x.ultimo_mensaje_at as string) ?? null }));
      partes.push(`Chats de WhatsApp sin leer: ${c.length}`);
    })());
  }

  if (puede(rol, "eventos")) {
    tareas.push((async () => {
      const e = await seguro<Fila[]>(sb.from("eventos_web").select("nombre,fecha,ciudad,lugar").gte("fecha", isoDia(hoy)).order("fecha").limit(5));
      if (!e) return;
      datos.eventos = e.map((x) => ({ titulo: String(x.nombre), fecha: String(x.fecha) }));
      if (e.length) partes.push("Próximos eventos: " + e.map((x) => `${x.fecha} ${x.nombre} (${[x.lugar, x.ciudad].filter(Boolean).join(", ")})`).join(" · "));
    })());
  }

  if (rol === "INVERSOR") {
    tareas.push((async () => {
      const v = await seguro<Fila[]>(sb.rpc("ventas_de_mis_lotes"));
      if (!v) return;
      const porLote = new Map<string, { latas: number; cobrado: number; pendiente: number }>();
      v.forEach((x) => {
        const k = String(x.codigo_lote);
        const a = porLote.get(k) ?? { latas: 0, cobrado: 0, pendiente: 0 };
        a.latas += Number(x.latas ?? 0);
        if (x.estado_pago === "Pagado") a.cobrado += Number(x.total_cobrado ?? 0); else a.pendiente += Number(x.total_cobrado ?? 0);
        porLote.set(k, a);
      });
      partes.push("Ventas de tus lotes: " + ([...porLote].map(([k, a]) => `${k}: ${a.latas} latas, cobrado ${s(a.cobrado)}, por cobrar ${s(a.pendiente)}`).join(" · ") || "aún sin ventas") + ". Para la liquidación exacta mira Finanzas → Liquidación");
    })());
  }

  if (rol === "ADMIN") {
    tareas.push((async () => {
      const p = await seguro<Fila[]>(sb.from("pedidos_proveedores").select("numero,proveedor,cajas").eq("estado", "POR_ENVIAR").order("created_at"));
      if (p) datos.pedidosPorEnviar = p.map((x) => ({ numero: String(x.numero), proveedor: String(x.proveedor), cajas: Number(x.cajas) }));
    })());
    tareas.push((async () => {
      let total = 0;
      for (const t of ["videos_web", "puntos_venta_web", "eventos_web"]) {
        const r = await sb.from(t).select("id", { count: "exact", head: true }).eq("aprobado", false);
        total += r.count ?? 0;
      }
      datos.pendientesAprobacion = total;
    })().catch(() => {}));
  }

  await Promise.all(tareas);
  datos.ahora = new Date();
  const alertas = calcularAlertas(datos);
  partes.push("Alertas automáticas:\n" + alertasComoTexto(alertas));
  return { texto: partes.join("\n"), alertas };
}
