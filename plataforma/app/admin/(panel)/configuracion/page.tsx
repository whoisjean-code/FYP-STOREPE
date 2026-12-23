"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Download, Save } from "lucide-react";
import { Boton, Campo, Cargando, Encabezado, Tarjeta, mensajeError, useAvisos } from "@/components/admin/ui";
import { cargarConfig, sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { exportarExcel } from "@/lib/exportar";
import { ConfigResumenEvento } from "@/components/admin/caja/ConfigResumenEvento";
import { HistorialCambios } from "@/components/admin/HistorialCambios";
import type { Configuracion } from "@/lib/tipos";

type Tab = "empresa" | "historial" | "respaldo";
const TABS: { id: Tab; txt: string }[] = [
  { id: "empresa", txt: "Empresa" },
  { id: "historial", txt: "Historial de cambios" },
  { id: "respaldo", txt: "Respaldo" },
];
// Datos de contacto fijos de la empresa (no hay columnas para ellos en configuracion_sistema)
const CONTACTO = { telefono: "+1 (267) 440-1343", correo: "fypstorepe@gmail.com", web: "www.fypstore.online" };

export default function Configuracion() {
  return <Suspense fallback={<Cargando />}><Contenido /></Suspense>;
}

function Contenido() {
  const pedida = useSearchParams().get("tab");
  const tab = TABS.find((t) => t.id === pedida)?.id ?? "empresa";
  const router = useRouter();
  // El catálogo se mudó a Productos: los enlaces guardados siguen sirviendo
  const mudado = pedida === "catalogo";
  useEffect(() => { if (mudado) router.replace("/admin/productos?tab=catalogo"); }, [mudado, router]);
  if (mudado) return <Cargando />;
  return (
    <div>
      <Encabezado titulo={TABS.find((t) => t.id === tab)!.txt} />
      {tab === "empresa" ? <Empresa /> : tab === "historial" ? <HistorialCambios /> : <Respaldo />}
    </div>
  );
}

function Empresa() {
  const avisar = useAvisos();
  const { datos, cargando, recargar } = useDatos(cargarConfig);
  const [f, setF] = useState<Configuracion | null>(null);
  const [guardando, setGuardando] = useState(false);
  useEffect(() => { if (datos) setF(datos); }, [datos]);
  if ((cargando && !datos) || !f) return <Cargando />;
  const conMeta = Boolean(datos && "meta_ventas_mes" in datos);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (!f) return;
    setGuardando(true);
    const { error } = await sb().from("configuracion_sistema").update({
      tipo_cambio_actual: Number(f.tipo_cambio_actual), unidades_por_caja: Number(f.unidades_por_caja),
      porcentaje_inversor: Number(f.porcentaje_inversor), porcentaje_gestor: 100 - Number(f.porcentaje_inversor),
      whatsapp_oficial: String(f.whatsapp_oficial).replace(/\D/g, ""), updated_at: new Date().toISOString(),
      // La meta solo se guarda si la base ya tiene la columna (migración 19).
      ...(conMeta ? { meta_ventas_mes: Number(f.meta_ventas_mes) > 0 ? Number(f.meta_ventas_mes) : null } : {}),
    }).eq("id", 1);
    setGuardando(false);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Parámetros guardados");
    recargar();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Tarjeta titulo="Parámetros del sistema">
        <form onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Tipo de cambio (S/ por US$)"><input className="campo" type="number" step="0.0001" min="0.0001" required value={f.tipo_cambio_actual} onChange={(e) => setF({ ...f, tipo_cambio_actual: Number(e.target.value) })} /></Campo>
          <Campo etiqueta="Unidades por caja"><input className="campo" type="number" min="1" required value={f.unidades_por_caja} onChange={(e) => setF({ ...f, unidades_por_caja: Number(e.target.value) })} /></Campo>
          <Campo etiqueta="% Inversor"><input className="campo" type="number" step="0.01" min="0" max="100" required value={f.porcentaje_inversor} onChange={(e) => setF({ ...f, porcentaje_inversor: Number(e.target.value), porcentaje_gestor: 100 - Number(e.target.value) })} /></Campo>
          <Campo etiqueta="% Gestor (FYP CORP)" ayuda="Se calcula solo: 100 − % inversor"><input className="campo" value={f.porcentaje_gestor} disabled /></Campo>
          <Campo etiqueta="WhatsApp de la web" ayuda="Número de los botones de WhatsApp de la web pública" className="sm:col-span-2"><input className="campo" inputMode="tel" required value={f.whatsapp_oficial} onChange={(e) => setF({ ...f, whatsapp_oficial: e.target.value })} /></Campo>
          {conMeta && (
            <Campo etiqueta="Meta de ventas del mes (S/)" ayuda="El Resumen muestra el avance y te avisa si el mes va atrasado. Vacío = sin meta" className="sm:col-span-2">
              <input className="campo" type="number" step="0.01" min="0" value={f.meta_ventas_mes ?? ""} onChange={(e) => setF({ ...f, meta_ventas_mes: e.target.value === "" ? null : Number(e.target.value) })} />
            </Campo>
          )}
          <div className="sm:col-span-2"><Boton cargando={guardando}><Save className="h-4 w-4" /> Guardar parámetros</Boton></div>
        </form>
      </Tarjeta>
      <Tarjeta titulo="Datos de la empresa">
        <dl className="space-y-3 text-sm">
          <div><dt className="etiqueta">Teléfono oficial</dt><dd className="font-semibold">{CONTACTO.telefono}</dd></div>
          <div><dt className="etiqueta">Correo</dt><dd className="font-semibold">{CONTACTO.correo}</dd></div>
          <div><dt className="etiqueta">Web</dt><dd className="font-semibold">{CONTACTO.web}</dd></div>
        </dl>
        <p className="mt-4 text-xs text-slate-500">Estos datos son fijos y no se editan desde aquí.</p>
      </Tarjeta>
      <ConfigResumenEvento />
    </div>
  );
}

function Respaldo() {
  const avisar = useAvisos();
  const [generando, setGenerando] = useState(false);

  async function descargar() {
    setGenerando(true);
    try {
      const [ventas, productos, lotes, crm] = await Promise.all([
        sb().from("ventas").select("*").order("fecha"), sb().from("productos").select("*").order("sku"),
        sb().from("lotes_compras").select("*").order("fecha"), sb().from("crm_clientes").select("*").order("nombre_negocio"),
      ]);
      exportarExcel("Respaldo_FYP_CORP", [
        { nombre: "Ventas", filas: req(ventas) as Record<string, unknown>[] },
        { nombre: "Productos", filas: req(productos) as Record<string, unknown>[] },
        { nombre: "Lotes de compra", filas: req(lotes) as Record<string, unknown>[] },
        { nombre: "CRM Clientes", filas: req(crm) as Record<string, unknown>[] },
      ]);
      avisar("ok", "Respaldo descargado");
    } catch (e) {
      avisar("error", mensajeError(e));
    }
    setGenerando(false);
  }

  return (
    <Tarjeta titulo="Respaldo en Excel">
      <p className="mb-4 text-sm text-slate-600">Descarga un archivo .xlsx con 4 hojas: Ventas, Productos, Lotes de compra y CRM Clientes. Guárdalo en un lugar seguro.</p>
      <Boton onClick={descargar} cargando={generando}><Download className="h-4 w-4" /> Descargar respaldo</Boton>
    </Tarjeta>
  );
}
