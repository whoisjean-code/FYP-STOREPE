"use client";
// Cobranzas: ventas pendientes de pago agrupadas por cliente, con recordatorio
// por WhatsApp (por el chat de Kapso si se puede, si no con un enlace wa.me).
import { useMemo, useState } from "react";
import { BellRing, Check, MessageCircle } from "lucide-react";
import { Boton, Cargando, Confirmar, Encabezado, KPI, Tarjeta, Vacio, mensajeError, useAvisos } from "./ui";
import { Tabla } from "./Tabla";
import { usePermissions } from "./Permisos";
import { FiltroMarca, useFiltroMarca } from "./Marcas";
import { SIN_MARCA, indiceMarcas, sumarPorMarca, type ProductoConMarca } from "@/lib/marcas";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { fecha, numero, soles } from "@/lib/formato";
import { mensajeCobranza, telefonoPeru } from "@/lib/cobranzas";
import { reporteCobranzas } from "@/lib/pdf/reportes";
import { BotonPdf } from "./BotonPdf";
import { CobranzaAutomatica } from "./CobranzaAutomatica";

type Pendiente = {
  venta_id: string; fecha: string; cliente: string; crm_cliente_id: string | null; whatsapp: string | null;
  producto: string | null; latas: number; total: number; dias: number; vendedor: string | null; marca: string;
};
type Recordatorio = { cliente_nombre: string; created_at: string; estado?: string }; // estado: desde la migración 26
type Grupo = {
  clave: string; cliente: string; crm_cliente_id: string | null; whatsapp: string | null; ventas: Pendiente[];
  total: number; dias: number; ultimo: string | null;
};

export function Cobranzas() {
  const avisar = useAvisos();
  const { rol } = usePermissions();
  const { datos, cargando, error, recargar } = useDatos(async () => {
    const [pend, rec, prod, ventas] = await Promise.all([
      sb().rpc("cobranzas_pendientes"),
      sb().from("cobranza_recordatorios").select("*").order("created_at", { ascending: false }).limit(1000),
      sb().from("productos").select("id,nombre,nombre_corto,marca,fabricante").order("orden"),
      sb().from("ventas").select("id,producto_id,es_pack_4").eq("estado_pago", "Pendiente"),
    ]);
    const productos = (prod.data ?? []) as ProductoConMarca[];
    const { deVenta, deNombre } = indiceMarcas(productos);
    // La función de cobranzas trae el nombre del producto; la venta, cuál es (si el rol puede leerla)
    const porVenta = new Map(((ventas.data ?? []) as { id: string; producto_id: string | null; es_pack_4: boolean }[]).map((v) => [v.id, deVenta(v)]));
    const pendientes = (req(pend) as Omit<Pendiente, "marca">[]).map((p) => ({ ...p, marca: porVenta.get(p.venta_id) ?? deNombre(p.producto) }));
    return { pendientes, productos, recordatorios: ((rec.error ? [] : rec.data) as Recordatorio[]).filter((r) => r.estado !== "FALLIDO") };
  });
  const { marcas, varias, marca, setMarca, pasa } = useFiltroMarca(datos?.productos);
  const [enviando, setEnviando] = useState<string | null>(null);
  const [pagar, setPagar] = useState<Grupo | null>(null);
  const [orden, setOrden] = useState<"dias" | "monto">("dias");

  const grupos = useMemo(() => {
    const m = new Map<string, Grupo>();
    for (const p of datos?.pendientes ?? []) {
      const clave = p.crm_cliente_id ?? p.cliente.trim().toLowerCase();
      const g = m.get(clave) ?? { clave, cliente: p.cliente, crm_cliente_id: p.crm_cliente_id, whatsapp: p.whatsapp, ventas: [], total: 0, dias: 0, ultimo: null };
      g.ventas.push(p); g.total += Number(p.total); g.dias = Math.max(g.dias, p.dias);
      g.whatsapp = g.whatsapp ?? p.whatsapp;
      m.set(clave, g);
    }
    for (const g of m.values()) {
      g.ultimo = datos?.recordatorios.find((r) => r.cliente_nombre.trim().toLowerCase() === g.cliente.trim().toLowerCase())?.created_at ?? null;
    }
    return [...m.values()].sort((a, b) => orden === "dias" ? b.dias - a.dias : b.total - a.total);
  }, [datos, orden]);

  if (cargando && !datos) return <Cargando />;
  if (error || !datos) return <p className="text-rose-600">No se pudieron cargar las cobranzas: {error}. ¿Ya se aplicó la migración 14?</p>;

  // Con una marca elegida se ven los clientes que deben algo de ella, con su saldo completo
  const visibles = grupos.filter((g) => g.ventas.some((v) => pasa(v.marca)));
  const montos = Object.fromEntries(sumarPorMarca(datos.pendientes, (p) => p.marca, (p) => p.total).map((m) => [m.clave, soles(m.total)]));
  const total = grupos.reduce((a, g) => a + g.total, 0);
  const vencidos = grupos.filter((g) => g.dias > 7);

  async function recordar(g: Grupo) {
    const tel = telefonoPeru(g.whatsapp);
    if (!tel) return avisar("error", "Este cliente no tiene WhatsApp registrado en el CRM.");
    setEnviando(g.clave);
    const texto = mensajeCobranza(g.cliente, g.total, g.ventas.map((v) => fecha(v.fecha)));
    let canal: "KAPSO" | "WHATSAPP_LINK" = "WHATSAPP_LINK";
    try {
      // Si ya hay un chat de WhatsApp con este número, se envía por ahí (queda en el historial).
      const { data: conv } = await sb().from("kapso_conversaciones").select("id").eq("telefono", tel).maybeSingle();
      if (conv?.id) {
        const r = await fetch("/api/kapso/reply", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversacion_id: conv.id, texto }),
        });
        if (r.ok) canal = "KAPSO";
      }
      if (canal === "WHATSAPP_LINK") window.open(`https://wa.me/${tel}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
      await sb().from("cobranza_recordatorios").insert({
        crm_cliente_id: g.crm_cliente_id, cliente_nombre: g.cliente, telefono: tel, monto: g.total, canal,
      });
      avisar("ok", canal === "KAPSO" ? "Recordatorio enviado por el chat de WhatsApp" : "Se abrió WhatsApp con el mensaje listo");
      recargar();
    } catch (e) { avisar("error", mensajeError(e)); }
    finally { setEnviando(null); }
  }

  async function marcarPagado() {
    if (!pagar) return;
    const { error } = await sb().from("ventas").update({ estado_pago: "Pagado" }).in("id", pagar.ventas.map((v) => v.venta_id));
    setPagar(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Marcado como pagado");
    recargar();
  }

  return (
    <>
      <Encabezado titulo="Cobranzas" descripcion="Ventas pendientes de pago por cliente. Envía un recordatorio por WhatsApp con un clic."
        acciones={<BotonPdf nombre="Cobranzas" generar={() => reporteCobranzas(visibles)} />} />
      <div className="kpis sm:grid-cols-3">
        <KPI etiqueta="Por cobrar" valor={soles(total)} tono={total > 0 ? "alerta" : "exito"} detalle={`${numero(datos.pendientes.length)} venta(s) pendientes`} />
        <KPI etiqueta="Clientes con saldo" valor={grupos.length} />
        <KPI etiqueta="Con más de 7 días" valor={vencidos.length} tono={vencidos.length ? "peligro" : "exito"}
          detalle={vencidos.length ? soles(vencidos.reduce((a, g) => a + g.total, 0)) : "Todo al día"} />
      </div>
      <Tarjeta className="mt-6" titulo={`Clientes con saldo (${visibles.length})`} sinPadding
        accion={<select className="campo sm:!w-44 sm:!py-1.5" value={orden} onChange={(e) => setOrden(e.target.value as typeof orden)}>
          <option value="dias">Más antiguos primero</option><option value="monto">Mayor monto primero</option></select>}>
        <FiltroMarca marcas={marcas} valor={marca} onChange={setMarca} detalles={montos} className="px-5 py-3" />
        {visibles.length === 0 ? <div className="p-5"><Vacio>{marca ? "No hay cobranzas pendientes de esta marca." : "No hay cobranzas pendientes. 🎉"}</Vacio></div> : (
          <Tabla>
            <table className="tabla">
              <thead><tr><th>Cliente</th><th className="num">Ventas</th><th className="num">Saldo</th><th className="num">Días</th><th>Último recordatorio</th><th /></tr></thead>
              <tbody>{visibles.map((g) => (
                <tr key={g.clave}>
                  <td>
                    <p className="font-semibold">{g.cliente}</p>
                    <p className="text-xs text-slate-500">{g.ventas.map((v) => `${fecha(v.fecha)} · ${soles(v.total)}${varias && v.marca !== SIN_MARCA ? ` · ${v.marca}` : ""}`).join(" | ")}</p>
                  </td>
                  <td className="num">{g.ventas.length}</td>
                  <td className="num font-semibold">{soles(g.total)}</td>
                  <td className={`num font-semibold ${g.dias > 15 ? "text-rose-600" : g.dias > 7 ? "text-amber-600" : ""}`}>{g.dias}</td>
                  <td className="text-xs">{g.ultimo ? new Date(g.ultimo).toLocaleString("es-PE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : <span className="text-slate-400">Nunca</span>}</td>
                  <td className="space-x-1 whitespace-nowrap">
                    {telefonoPeru(g.whatsapp)
                      ? <Boton variante="exito" className="!px-2 !py-1 text-xs" cargando={enviando === g.clave} onClick={() => recordar(g)}><MessageCircle className="h-3.5 w-3.5" /> Recordar</Boton>
                      : <span className="text-xs text-slate-400">Sin WhatsApp</span>}
                    {rol === "ADMIN" && <Boton variante="secundario" className="!px-2 !py-1 text-xs" onClick={() => setPagar(g)}><Check className="h-3.5 w-3.5" /> Pagado</Boton>}
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </Tabla>
        )}
      </Tarjeta>
      <p className="mt-3 flex items-center gap-2 text-xs text-slate-500"><BellRing className="h-3.5 w-3.5" />
        Si el cliente ya tiene chat abierto en Chats de WhatsApp, el recordatorio se envía por ahí; si no, se abre WhatsApp con el mensaje listo.</p>
      {rol === "ADMIN" && <CobranzaAutomatica />}
      <Confirmar abierto={!!pagar} titulo="Marcar como pagado" textoConfirmar="Marcar pagado"
        mensaje={`¿Marcar como pagadas las ${pagar?.ventas.length ?? 0} venta(s) de ${pagar?.cliente} por ${soles(pagar?.total ?? 0)}?`}
        onCancelar={() => setPagar(null)} onConfirmar={marcarPagado} />
    </>
  );
}
