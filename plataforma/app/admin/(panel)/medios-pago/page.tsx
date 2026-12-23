"use client";
import { useState } from "react";
import { Landmark, Plus, QrCode, Send } from "lucide-react";
import { Boton, Cargando, Encabezado, Seccion, Vacio, useAvisos } from "@/components/admin/ui";
import { usePermissions } from "@/components/admin/Permisos";
import { BUCKET_QR, ModalMedio } from "@/components/admin/pagos/ModalMedio";
import { TarjetaBanco, TarjetaQr } from "@/components/admin/pagos/Tarjetas";
import { VistaCliente } from "@/components/admin/pagos/VistaCliente";
import { enviar, type MedioConQr } from "@/components/admin/pagos/piezas";
import { sb } from "@/lib/consultas";
import { COLOR_TIPO, NOMBRE_TIPO, ordenar, textoTodos, type MedioPago, type TipoMedio } from "@/lib/mediosPago";
import { req, useDatos } from "@/lib/useDatos";

/** Los QR se bajan de una vez: así "Enviar" y "Guardar" responden al primer toque (el iPhone lo exige) */
async function conQr(m: MedioPago): Promise<MedioConQr> {
  if (!m.qr_path) return { ...m, qr: null, qrFallo: false };
  const { data } = await sb().storage.from(BUCKET_QR).download(m.qr_path);
  return { ...m, qr: data ? new File([data], `QR ${NOMBRE_TIPO[m.tipo]} ${m.titular}.png`, { type: "image/png" }) : null, qrFallo: !data };
}

async function cargar() {
  const r = await sb().from("medios_pago").select("*");
  // La tabla todavía no existe: falta la migración 23
  if (r.error?.code === "PGRST205" || r.error?.code === "42P01") return { activado: false, medios: [] as MedioConQr[] };
  return { activado: true, medios: await Promise.all(ordenar(req(r) as MedioPago[]).map(conQr)) };
}

const TEXTO_ROL: Record<string, string> = {
  ADMIN: "Lo que agregues aquí lo ven tus vendedores y distribuidores",
  VENDEDOR: "Toca un QR para mostrárselo al cliente",
  DISTRIBUIDOR: "Paga tus pedidos por cualquiera de estos medios",
};

export default function MediosPago() {
  const { can, rol } = usePermissions();
  const avisar = useAvisos();
  const { datos, error, recargar } = useDatos(cargar);
  const [modal, setModal] = useState<{ medio: MedioConQr | null; tipo: TipoMedio } | null>(null);
  const [mostrar, setMostrar] = useState<MedioConQr | null>(null);
  const editable = can("medios_pago", "editar");
  const puedeEnviar = rol !== "DISTRIBUIDOR"; // el distribuidor paga, no cobra con estas cuentas
  const descripcion = rol ? TEXTO_ROL[rol] : undefined;

  if (!datos) return <><Encabezado titulo="Medios de pago" />{error ? <Vacio>No se pudo cargar: {error}</Vacio> : <Cargando />}</>;
  const { activado, medios } = datos;
  if (!activado) return (
    <>
      <Encabezado titulo="Medios de pago" />
      {editable
        ? <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"><b>Falta un paso para activar esta sección.</b> Pega el archivo de la migración 23 en Supabase, en SQL Editor, y presiona Run.</p>
        : <Vacio>El administrador todavía no activa los medios de pago.</Vacio>}
    </>
  );

  const billeteras = medios.filter((m) => m.tipo !== "BANCO"), bancos = medios.filter((m) => m.tipo === "BANCO");
  const activos = medios.filter((m) => m.activo);
  const nuevo = (tipo: TipoMedio) => setModal({ medio: null, tipo });
  const faltan = editable ? (["YAPE", "PLIN"] as const).filter((t) => !billeteras.some((m) => m.tipo === t)) : [];

  return (
    <>
      <Encabezado titulo="Medios de pago" descripcion={descripcion} acciones={<>
        {puedeEnviar && activos.length > 1 && <Boton variante="secundario" onClick={() => enviar(textoTodos(activos)).catch(() => avisar("error", "No se pudo abrir el menú para compartir."))}><Send className="h-4 w-4" /> Enviar todos</Boton>}
        {editable && <Boton onClick={() => nuevo("YAPE")}><Plus className="h-4 w-4" /> Agregar</Boton>}
      </>} />

      {!editable && !medios.length && <Vacio>El administrador todavía no agrega medios de pago. Aparecerán aquí apenas lo haga.</Vacio>}

      {(billeteras.length > 0 || editable) && (
        <Seccion titulo="Yape y Plin" className="!mt-0">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {billeteras.map((m) => <TarjetaQr key={m.id} medio={m} puedeEnviar={puedeEnviar} onMostrar={() => setMostrar(m)} onEditar={editable ? () => setModal({ medio: m, tipo: m.tipo }) : undefined} />)}
            {faltan.map((t) => <Agregar key={t} onClick={() => nuevo(t)} color={COLOR_TIPO[t]} icono={<QrCode className="h-5 w-5" />} titulo={`Agregar ${NOMBRE_TIPO[t]}`} detalle="QR, celular o los dos" />)}
          </div>
        </Seccion>
      )}
      {(bancos.length > 0 || editable) && (
        <Seccion titulo="Cuentas bancarias" className={!editable && !billeteras.length ? "!mt-0" : ""}>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {bancos.map((m) => <TarjetaBanco key={m.id} medio={m} puedeEnviar={puedeEnviar} onEditar={editable ? () => setModal({ medio: m, tipo: "BANCO" }) : undefined} />)}
            {editable && !bancos.length && <Agregar onClick={() => nuevo("BANCO")} color="#334155" icono={<Landmark className="h-5 w-5" />} titulo="Agregar cuenta bancaria" detalle="Número de cuenta y CCI" />}
          </div>
        </Seccion>
      )}

      {modal && <ModalMedio medio={modal.medio} tipoInicial={modal.tipo} onCerrar={() => setModal(null)} onGuardado={recargar} />}
      {mostrar && <VistaCliente medios={billeteras.filter((m) => m.activo && m.qr || m.id === mostrar.id)} medio={mostrar} onCambiar={setMostrar} onCerrar={() => setMostrar(null)} />}
    </>
  );
}

function Agregar({ onClick, color, icono, titulo, detalle }: { onClick: () => void; color: string; icono: React.ReactNode; titulo: string; detalle: string }) {
  return (
    <button type="button" onClick={onClick} className="flex min-h-20 items-center gap-3 self-start rounded-2xl border-2 border-dashed border-slate-300 bg-white/60 p-4 text-left transition hover:border-slate-500 hover:bg-white">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: color }}>{icono}</span>
      <span><span className="block font-semibold text-slate-950">{titulo}</span><span className="block text-sm text-slate-500">{detalle}</span></span>
    </button>
  );
}
