"use client";
import { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { RedactarIA } from "@/components/admin/ia/RedactarIA";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Insignia, Interruptor, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { usePermissions } from "@/components/admin/Permisos";
import { AvisoAprobacion, PendienteAprobacion } from "@/components/admin/AprobacionWeb";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { TIPOS_EVENTO, type EventoWeb } from "@/lib/tipos";
import { BotonPdf } from "@/components/admin/BotonPdf";
import { CampoMarca, EtiquetaMarca, FiltroMarca, useMarcaContenido } from "@/components/admin/Marcas";
import { reporteEventos } from "@/lib/pdf/reportes";

type Form = Omit<EventoWeb, "id" | "fecha_fin" | "hora" | "tipo" | "lugar" | "ciudad" | "mapa" | "nota" | "marca"> &
  { fecha_fin: string; hora: string; tipo: string; lugar: string; ciudad: string; mapa: string; nota: string; marca: string };
const vacio: Form = { fecha: "", fecha_fin: "", hora: "", nombre: "", tipo: "Feria", lugar: "", ciudad: "Huancayo, Junín", mapa: "", nota: "", marca: "", activo: true };

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const aFecha = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const textoFecha = (e: Pick<EventoWeb, "fecha" | "fecha_fin">) => {
  const f = (s: string) => { const d = aFecha(s); return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
  return e.fecha_fin && e.fecha_fin !== e.fecha ? `Del ${f(e.fecha)} al ${f(e.fecha_fin)}` : f(e.fecha);
};
const hoyISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export default function EventosAdmin() {
  const avisar = useAvisos();
  const editor = usePermissions().rol === "MARKETING";
  const { datos, cargando, recargar } = useDatos(async () => req(await sb().from("eventos_web").select("*").order("fecha")) as EventoWeb[]);
  const marca = useMarcaContenido("eventos_web");
  const [modal, setModal] = useState<{ abierto: boolean; e: EventoWeb | null }>({ abierto: false, e: null });
  const [f, setF] = useState<Form>(vacio);
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<EventoWeb | null>(null);

  useEffect(() => {
    if (!modal.abierto) return;
    const e = modal.e;
    setF(e ? { fecha: e.fecha, fecha_fin: e.fecha_fin ?? "", hora: e.hora ?? "", nombre: e.nombre, tipo: e.tipo ?? "", lugar: e.lugar ?? "",
      ciudad: e.ciudad ?? "", mapa: e.mapa ?? "", nota: e.nota ?? "", marca: e.marca ?? "", activo: e.activo } : { ...vacio, fecha: hoyISO(), marca: marca.inicial });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal]);

  if (cargando && !datos) return <Cargando />;
  if (!datos) return null;
  const hoy = hoyISO();
  const visibles = datos.filter(marca.pasa);
  const proximos = visibles.filter((e) => (e.fecha_fin || e.fecha) >= hoy);
  const pasados = visibles.filter((e) => (e.fecha_fin || e.fecha) < hoy).reverse();

  async function guardar(ev: React.FormEvent) {
    ev.preventDefault();
    if (f.fecha_fin && f.fecha_fin < f.fecha) return avisar("error", "La fecha final no puede ser antes que la fecha de inicio.");
    if (f.mapa && !/^https?:\/\//.test(f.mapa)) return avisar("error", "El enlace de Google Maps debe empezar con https://");
    setGuardando(true);
    const t = (s: string) => s.trim() || null;
    const fila = { fecha: f.fecha, fecha_fin: f.fecha_fin && f.fecha_fin !== f.fecha ? f.fecha_fin : null, hora: t(f.hora), nombre: f.nombre.trim(),
      tipo: t(f.tipo), lugar: t(f.lugar), ciudad: t(f.ciudad), mapa: t(f.mapa), nota: t(f.nota), activo: f.activo, ...marca.fila(f.marca) };
    const r = modal.e ? await sb().from("eventos_web").update(fila).eq("id", modal.e.id) : await sb().from("eventos_web").insert(fila);
    setGuardando(false);
    if (r.error) return avisar("error", mensajeError(r.error));
    avisar("ok", editor ? "Evento guardado; queda pendiente de aprobación" : "Evento guardado; ya está en el calendario de la web" + (f.activo ? "" : " (oculto)"));
    setModal({ abierto: false, e: null });
    recargar();
  }

  async function alternar(e: EventoWeb, activo: boolean) {
    const { error } = await sb().from("eventos_web").update({ activo }).eq("id", e.id);
    if (error) avisar("error", mensajeError(error));
    recargar();
  }

  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("eventos_web").delete().eq("id", borrar.id);
    setBorrar(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Evento eliminado");
    recargar();
  }

  const fila = (e: EventoWeb, pasado: boolean) => {
    const d = aFecha(e.fecha);
    return (
      <li key={e.id} className={`flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 ${e.activo ? "" : "opacity-60"}`}>
        <div className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl ${pasado ? "bg-slate-100 text-slate-400" : "bg-amber-50 text-amber-700"}`}>
          <span className="text-2xl font-extrabold leading-none">{d.getDate()}</span>
          <span className="text-[11px] font-bold uppercase">{MESES[d.getMonth()].slice(0, 3)}</span>
        </div>
        <div className="min-w-[200px] flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <p className="font-semibold">{e.nombre}</p>
            {e.tipo && <Insignia>{e.tipo}</Insignia>}
            <EtiquetaMarca control={marca} fila={e} />
            {pasado && <Insignia color="gris">Ya pasó</Insignia>}
            <PendienteAprobacion fila={e} tabla="eventos_web" onCambio={recargar} />
          </div>
          <p className="text-sm text-slate-600">{textoFecha(e)}</p>
          <div className="mt-0.5 flex flex-wrap gap-x-4 text-xs text-slate-500">
            {e.hora && <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{e.hora}</span>}
            {(e.lugar || e.ciudad) && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{[e.lugar, e.ciudad].filter(Boolean).join(" · ")}</span>}
          </div>
        </div>
        <Interruptor activo={e.activo} onChange={(a) => alternar(e, a)} etiqueta={e.activo ? "Visible" : "Oculto"} />
        <div className="flex">
          <button onClick={() => setModal({ abierto: true, e })} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>
          <button onClick={() => setBorrar(e)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
        </div>
      </li>
    );
  };

  return (
    <>
      <Encabezado titulo="Calendario de eventos" descripcion="Las fechas que agregues aquí salen en el calendario “¿Dónde encontrarnos?” de la sección Eventos de tu web. Los eventos que ya pasaron se quedan en el calendario, pero ya no salen en “Próximos eventos”."
        acciones={<>
          <BotonPdf nombre="Calendario_eventos" generar={() => reporteEventos(visibles, hoy)} />
          <Boton onClick={() => setModal({ abierto: true, e: null })}><Plus className="h-4 w-4" /> Nuevo evento</Boton>
        </>} />
      <AvisoAprobacion filas={datos ?? []} tabla="eventos_web" onCambio={recargar} />
      <FiltroMarca marcas={marca.marcas} valor={marca.marca} onChange={marca.setMarca} />

      <div className="space-y-6">
        <Tarjeta titulo={<h2 className="font-display text-base font-bold">Próximos eventos <span className="font-normal text-slate-400">· {proximos.length}</span></h2>}>
          {proximos.length === 0
            ? <Vacio><CalendarDays className="mx-auto mb-2 h-8 w-8 text-slate-300" />No hay fechas próximas. La web muestra “Pronto anunciaremos nuevas fechas”.</Vacio>
            : <ul className="space-y-2">{proximos.map((e) => fila(e, false))}</ul>}
        </Tarjeta>
        {pasados.length > 0 && (
          <Tarjeta titulo={<h2 className="font-display text-base font-bold">Eventos pasados <span className="font-normal text-slate-400">· {pasados.length}</span></h2>}>
            <ul className="space-y-2">{pasados.map((e) => fila(e, true))}</ul>
          </Tarjeta>
        )}
      </div>

      <Modal abierto={modal.abierto} onCerrar={() => !guardando && setModal({ abierto: false, e: null })} titulo={modal.e ? "Editar evento" : "Nuevo evento"}
        pie={<><Boton variante="secundario" disabled={guardando} onClick={() => setModal({ abierto: false, e: null })}>Cancelar</Boton>
          <Boton type="submit" form="form-evento" cargando={guardando}>Guardar</Boton></>}>
        <form id="form-evento" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre del evento *" className="sm:col-span-2">
            <input required className="campo" value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} placeholder="Ej. Feria Navideña UTP" />
          </Campo>
          <Campo etiqueta="Fecha *"><input required type="date" className="campo" value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} /></Campo>
          <Campo etiqueta="Fecha final" ayuda="Solo si dura varios días."><input type="date" min={f.fecha} className="campo" value={f.fecha_fin} onChange={(e) => setF({ ...f, fecha_fin: e.target.value })} /></Campo>
          <Campo etiqueta="Horario"><input className="campo" value={f.hora} onChange={(e) => setF({ ...f, hora: e.target.value })} placeholder="10:00 a. m. – 6:00 p. m." /></Campo>
          <Campo etiqueta="Tipo">
            <input className="campo" list="tipos-evento" value={f.tipo} onChange={(e) => setF({ ...f, tipo: e.target.value })} />
            <datalist id="tipos-evento">{TIPOS_EVENTO.map((t) => <option key={t} value={t} />)}</datalist>
          </Campo>
          <CampoMarca control={marca} valor={f.marca} onChange={(v) => setF({ ...f, marca: v })} className="sm:col-span-2" />
          <Campo etiqueta="Lugar"><input className="campo" value={f.lugar} onChange={(e) => setF({ ...f, lugar: e.target.value })} placeholder="Universidad Tecnológica del Perú" /></Campo>
          <Campo etiqueta="Ciudad"><input className="campo" value={f.ciudad} onChange={(e) => setF({ ...f, ciudad: e.target.value })} placeholder="Huancayo, Junín" /></Campo>
          <Campo etiqueta="Enlace de Google Maps" className="sm:col-span-2" ayuda="En Google Maps: Compartir, Copiar vínculo. Si lo dejas vacío no sale el botón “Cómo llegar”.">
            <input className="campo" value={f.mapa} onChange={(e) => setF({ ...f, mapa: e.target.value })} placeholder="https://maps.app.goo.gl/…" />
          </Campo>
          <Campo etiqueta="Nota" className="sm:col-span-2" accion={<RedactarIA tipo="evento" etiqueta="Escribir con IA" contexto={[f.nombre, f.tipo, f.lugar, f.ciudad, f.fecha].filter(Boolean).join(" · ")} pedidoInicial={f.nombre ? `Nota corta para el evento ${f.nombre}` : ""} onUsar={(t) => setF((x) => ({ ...x, nota: t.replace(/\s+/g, " ").slice(0, 160) }))} />}>
            <input className="campo" maxLength={160} value={f.nota} onChange={(e) => setF({ ...f, nota: e.target.value })} placeholder="Ej. Degustación gratis de POPPING JACKY" />
          </Campo>
          <div className="sm:col-span-2"><Interruptor activo={f.activo} onChange={(a) => setF({ ...f, activo: a })} etiqueta={f.activo ? "Visible en la web" : "Oculto"} /></div>
        </form>
      </Modal>

      <Confirmar abierto={!!borrar} titulo="Eliminar evento" onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se quitará <b>{borrar?.nombre}</b> del calendario de la web. Si solo quieres pausarlo, usa el interruptor <b>Oculto</b>.</>} />
    </>
  );
}
