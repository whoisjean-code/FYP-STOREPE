"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { Boton, Cargando, Encabezado, Vacio } from "@/components/admin/ui";
import { ModalProducto } from "@/components/admin/ModalProducto";
import { useProductos } from "@/components/admin/productos/datos";
import { ModalPedido } from "@/components/admin/productos/ModalPedido";
import { PanelCatalogo } from "@/components/admin/productos/PanelCatalogo";
import { PanelMarcas } from "@/components/admin/productos/PanelMarcas";
import { PanelPedidos } from "@/components/admin/productos/PanelPedidos";
import { PanelProveedores } from "@/components/admin/productos/PanelProveedores";
import { fabricanteDe, type MarcaPanel, type PedidoProveedor, type Proveedor } from "@/lib/pedidosProveedor";
import type { Producto } from "@/lib/tipos";

const TITULOS = { marcas: "Marcas", catalogo: "Catálogo", proveedores: "Proveedores", pedidos: "Pedidos a proveedores" };
type Tab = keyof typeof TITULOS;

export default function Productos() {
  return <Suspense fallback={<Cargando />}><Contenido /></Suspense>;
}

function Contenido() {
  const params = useSearchParams();
  const router = useRouter();
  const pedida = params.get("tab");
  const tab: Tab = pedida && pedida in TITULOS ? (pedida as Tab) : "marcas";
  const { datos, error, recargar } = useProductos();
  const [marca, setMarca] = useState<MarcaPanel<Producto> | "nueva" | null>(null);
  const [proveedor, setProveedor] = useState<Proveedor | "nuevo" | null>(null);
  const [producto, setProducto] = useState<{ producto: Producto | null; inicial?: Partial<Producto> } | null>(null);
  const [pedir, setPedir] = useState<{ proveedor: Proveedor; pedido: PedidoProveedor | null } | null>(null);

  if (!datos) return <><Encabezado titulo={TITULOS[tab]} />{error ? <Vacio>No se pudo cargar: {error}</Vacio> : <Cargando />}</>;
  const { activado } = datos;
  // Desde un aviso (?pedido=PED-…): abre el mensaje listo. Si ya se envió, solo se ve la lista
  const avisado = tab === "pedidos" && activado ? datos.pedidos.find((p) => p.numero === params.get("pedido") && p.estado === "POR_ENVIAR") : undefined;
  const provAvisado = datos.proveedores.find((p) => p.id === avisado?.proveedor_id);
  const abrirPedido = (p: Proveedor, pedido: PedidoProveedor | null = null) => setPedir({ proveedor: p, pedido });

  return (
    <>
      <Encabezado titulo={TITULOS[tab]} acciones={
        tab === "catalogo" ? <Boton onClick={() => setProducto({ producto: null })}><Plus className="h-4 w-4" /> Nuevo producto</Boton>
          : !activado ? undefined
            : tab === "marcas" ? <Boton onClick={() => setMarca("nueva")}><Plus className="h-4 w-4" /> Nueva marca</Boton>
              : tab === "proveedores" ? <Boton onClick={() => setProveedor("nuevo")}><Plus className="h-4 w-4" /> Nuevo proveedor</Boton> : undefined} />
      {!activado && tab !== "catalogo" && (
        <p className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <b>Falta un paso para activar esta parte.</b> Pega el archivo de la migración 22 en Supabase, en SQL Editor, y presiona Run.
        </p>
      )}
      {tab === "marcas" && <PanelMarcas datos={datos} editar={marca} onEditar={setMarca} recargar={recargar}
        onNuevoProducto={(m) => setProducto({ producto: null, inicial: { fabricante: fabricanteDe(m), marca: m.productos[0]?.marca ?? "" } })} />}
      {tab === "catalogo" && <PanelCatalogo datos={datos} marcaInicial={params.get("marca") ?? ""} onEditar={(p) => setProducto({ producto: p })} recargar={recargar} />}
      {tab === "proveedores" && activado && <PanelProveedores datos={datos} editar={proveedor} onEditar={setProveedor} onPedir={abrirPedido} recargar={recargar} />}
      {tab === "pedidos" && activado && <PanelPedidos datos={datos} onPedir={abrirPedido} recargar={recargar} />}

      <ModalProducto abierto={!!producto} producto={producto?.producto ?? null} inicial={producto?.inicial} productos={datos.productos}
        onCerrar={() => setProducto(null)} onGuardado={recargar} />
      {pedir && <ModalPedido proveedor={pedir.proveedor} pedido={pedir.pedido} datos={datos} onCerrar={() => setPedir(null)} recargar={recargar} />}
      {!pedir && avisado && provAvisado && <ModalPedido key={avisado.id} proveedor={provAvisado} pedido={avisado} datos={datos}
        onCerrar={() => router.replace("/admin/productos?tab=pedidos")} recargar={recargar} />}
    </>
  );
}
