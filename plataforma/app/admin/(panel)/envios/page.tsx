"use client";
import { useEffect, useState } from "react";
import { Info, Pencil, Plus, Trash2, Truck } from "lucide-react";
import { Boton, Campo, Cargando, Confirmar, Encabezado, Insignia, Interruptor, Modal, Tarjeta, Vacio, mensajeError, useAvisos } from "@/components/admin/ui";
import { Tabla } from "@/components/admin/Tabla";
import { sb } from "@/lib/consultas";
import { req, useDatos } from "@/lib/useDatos";
import { soles } from "@/lib/formato";
import { AGENCIAS, KG_POR_CAJA, NOMBRE_AGENCIA, cotizarEnvio, type Agencia, type TarifaEnvio } from "@/lib/envios";

type Ubigeo = Record<string, Record<string, string[]>>;

/** Lista oficial de departamentos y provincias (la misma que usa la web). */
function useUbigeo() {
  const [u, setU] = useState<Ubigeo>({});
  useEffect(() => {
    fetch("/ubigeo-peru.js").then((r) => r.text()).then((t) => {
      try { setU(JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1))); } catch { /* sin lista: se escribe a mano */ }
    }).catch(() => {});
  }, []);
  return u;
}

type Form = {
  departamento: string; ciudad: string; agencia: Agencia; precio_media: string; precio_caja: string; precio_caja_adicional: string;
  tiempo: string; nota: string; referencial: boolean; activo: boolean; orden: string;
};
const vacio: Form = { departamento: "", ciudad: "", agencia: "SHALOM", precio_media: "", precio_caja: "", precio_caja_adicional: "",
  tiempo: "", nota: "", referencial: true, activo: true, orden: "0" };

const precio = (n: number | string | null) => (n === null || n === "" ? "—" : soles(Number(n)));
const aNumero = (s: string) => (s.trim() === "" ? null : Number(s.replace(",", ".")));

export default function EnviosAdmin() {
  const avisar = useAvisos();
  const ubigeo = useUbigeo();
  const { datos, cargando, error, recargar } = useDatos(async () =>
    req(await sb().from("tarifas_envio").select("*").order("orden").order("departamento").order("ciudad").order("agencia")) as TarifaEnvio[]);
  const [modal, setModal] = useState<{ abierto: boolean; t: TarifaEnvio | null }>({ abierto: false, t: null });
  const [f, setF] = useState<Form>(vacio);
  const [guardando, setGuardando] = useState(false);
  const [borrar, setBorrar] = useState<TarifaEnvio | null>(null);
  const [filtro, setFiltro] = useState<"" | Agencia>("");

  useEffect(() => {
    if (!modal.abierto) return;
    const t = modal.t;
    const txt = (n: number | null) => (n === null || n === undefined ? "" : String(n));
    setF(t ? { departamento: t.departamento, ciudad: t.ciudad, agencia: t.agencia, precio_media: txt(t.precio_media), precio_caja: txt(t.precio_caja),
      precio_caja_adicional: txt(t.precio_caja_adicional), tiempo: t.tiempo ?? "", nota: t.nota ?? "", referencial: t.referencial, activo: t.activo,
      orden: String(t.orden ?? 0) } : vacio);
  }, [modal]);

  if (cargando && !datos) return <Cargando />;

  if (!datos) {
    const falta = /tarifas_envio|does not exist|schema cache/i.test(String(error ?? ""));
    return (
      <>
        <Encabezado titulo="Tarifas de envío" />
        <Tarjeta>
          <Vacio>
            <Truck className="mx-auto mb-2 h-8 w-8 text-slate-300" />
            {falta ? "Falta crear la tabla de tarifas en Supabase (migración 13). Mientras tanto, la web usa las tarifas referenciales de Shalom."
              : "No se pudieron cargar las tarifas."}
          </Vacio>
        </Tarjeta>
      </>
    );
  }

  const lista = filtro ? datos.filter((t) => t.agencia === filtro) : datos;
  const provincias = Object.keys(ubigeo[f.departamento] ?? {});

  async function guardar(ev: React.FormEvent) {
    ev.preventDefault();
    const nums = { precio_media: aNumero(f.precio_media), precio_caja: aNumero(f.precio_caja), precio_caja_adicional: aNumero(f.precio_caja_adicional) };
    if (Object.values(nums).some((n) => n !== null && (!Number.isFinite(n) || n < 0))) return avisar("error", "Revisa los precios: deben ser números de 0 a más.");
    setGuardando(true);
    const t = (s: string) => s.trim() || null;
    const fila = { departamento: f.departamento.trim(), ciudad: f.ciudad.trim(), agencia: f.agencia, ...nums, tiempo: t(f.tiempo), nota: t(f.nota),
      referencial: f.referencial, activo: f.activo, orden: Number(f.orden) || 0 };
    const r = modal.t ? await sb().from("tarifas_envio").update(fila).eq("id", modal.t.id) : await sb().from("tarifas_envio").insert(fila);
    setGuardando(false);
    if (r.error) {
      const repetida = /tarifas_envio_unica|duplicate/i.test(r.error.message);
      return avisar("error", repetida ? `Ya existe una tarifa de ${NOMBRE_AGENCIA[f.agencia]} para ${f.ciudad}. Edítala en la lista.` : mensajeError(r.error));
    }
    avisar("ok", f.activo ? "Tarifa guardada; ya sale en la calculadora de la web" : "Tarifa guardada (oculta en la web)");
    setModal({ abierto: false, t: null });
    recargar();
  }

  async function alternar(t: TarifaEnvio, activo: boolean) {
    const { error } = await sb().from("tarifas_envio").update({ activo }).eq("id", t.id);
    if (error) avisar("error", mensajeError(error));
    recargar();
  }

  async function eliminar() {
    if (!borrar) return;
    const { error } = await sb().from("tarifas_envio").delete().eq("id", borrar.id);
    setBorrar(null);
    if (error) return avisar("error", mensajeError(error));
    avisar("ok", "Tarifa eliminada");
    recargar();
  }

  const pack = (t: TarifaEnvio) => {
    const c = cotizarEnvio(t, { tipo: "cajas", cajas: 4 });
    return c.ok ? soles(c.total) : "—";
  };

  return (
    <>
      <Encabezado titulo="Tarifas de envío"
        descripcion="Lo que cobras por agencia a cada ciudad. La calculadora “¿Cuánto cuesta el envío?” de la web usa solo las tarifas visibles."
        acciones={<Boton onClick={() => setModal({ abierto: true, t: null })}><Plus className="h-4 w-4" /> Nueva tarifa</Boton>} />

      <div className="mb-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <div className="space-y-1">
          <p>Las tarifas iniciales salen de la calculadora de Shalom (13-oct-2026) con <b>origen Lima</b>. Como despachas desde Huancayo, en la web salen como <b>costo referencial que confirma un asesor</b>. Ajusta cada monto con lo que te cobra la agencia y desmarca “Referencial” cuando ya sea tu precio real.</p>
          <p>Tamaños: <b>hasta 12 latas</b> ≈ 3.5 kg (Caja M de Shalom) · <b>1 caja x24</b> ≈ {KG_POR_CAJA} kg, ~33 × 22 × 14 cm (Caja L, máx. 10 kg). Cada caja va como un bulto; si dejas “Caja adicional” vacío, se cobra igual que la primera.</p>
          <p>Marvisur no publica una tabla por caja: sus filas están ocultas y sin precio hasta que las llenes.</p>
        </div>
      </div>

      <Tarjeta sinPadding titulo={<h2 className="font-display text-base font-bold">Tarifas <span className="font-normal text-slate-400">· {lista.length}</span></h2>}
        accion={
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">
            {(["", ...AGENCIAS] as const).map((a) => (
              <button key={a || "todas"} onClick={() => setFiltro(a)}
                className={`rounded-md px-3 py-1 font-semibold ${filtro === a ? "bg-white shadow-sm" : "text-slate-500"}`}>{a ? NOMBRE_AGENCIA[a] : "Todas"}</button>
            ))}
          </div>
        }>
        {lista.length === 0 ? <Vacio>No hay tarifas todavía.</Vacio> : (
          <Tabla id="envios">
            <table className="tabla">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Destino</th><th className="px-3 py-2.5">Agencia</th>
                  <th className="px-3 py-2.5 text-right">Hasta 12 latas</th><th className="px-3 py-2.5 text-right">1 caja x24</th>
                  <th className="px-3 py-2.5 text-right" data-detalle>Caja adicional</th><th className="px-3 py-2.5 text-right">Pack 4 cajas</th>
                  <th className="px-3 py-2.5" data-detalle>Tiempo</th><th className="px-3 py-2.5">En la web</th><th className="px-3 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lista.map((t) => (
                  <tr key={t.id} className={t.activo ? "" : "opacity-60"}>
                    <td className="px-4 py-2.5">
                      <p className="font-semibold">{t.ciudad}</p>
                      <p className="text-xs text-slate-500">{t.departamento}{t.nota ? ` · ${t.nota}` : ""}</p>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap gap-1">
                        <Insignia color={t.agencia === "SHALOM" ? "azul" : "morado"}>{NOMBRE_AGENCIA[t.agencia]}</Insignia>
                        {t.referencial && <Insignia color="ambar">Referencial</Insignia>}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{precio(t.precio_media)}</td>
                    <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{precio(t.precio_caja)}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-slate-500">{t.precio_caja_adicional === null ? "igual" : precio(t.precio_caja_adicional)}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{pack(t)}</td>
                    <td className="px-3 py-2.5 text-slate-600">{t.tiempo || "—"}</td>
                    <td className="px-3 py-2.5"><Interruptor activo={t.activo} onChange={(a) => alternar(t, a)} etiqueta={t.activo ? "Visible" : "Oculta"} /></td>
                    <td className="px-3 py-2.5">
                      <div className="flex justify-end">
                        <button onClick={() => setModal({ abierto: true, t })} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Editar"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => setBorrar(t)} className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Eliminar"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tabla>
        )}
      </Tarjeta>

      <Modal abierto={modal.abierto} onCerrar={() => !guardando && setModal({ abierto: false, t: null })} titulo={modal.t ? "Editar tarifa" : "Nueva tarifa"}
        pie={<><Boton variante="secundario" disabled={guardando} onClick={() => setModal({ abierto: false, t: null })}>Cancelar</Boton>
          <Boton type="submit" form="form-tarifa" cargando={guardando}>Guardar</Boton></>}>
        <form id="form-tarifa" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Departamento *">
            <input required className="campo" list="tarifa-deps" value={f.departamento} onChange={(e) => setF({ ...f, departamento: e.target.value })} placeholder="Ej. Cusco" />
            <datalist id="tarifa-deps">{Object.keys(ubigeo).map((d) => <option key={d} value={d} />)}</datalist>
          </Campo>
          <Campo etiqueta="Ciudad *" ayuda="Como la buscará el cliente en la web.">
            <input required className="campo" list="tarifa-ciudades" value={f.ciudad} onChange={(e) => setF({ ...f, ciudad: e.target.value })} placeholder="Ej. Cusco" />
            <datalist id="tarifa-ciudades">{provincias.map((p) => <option key={p} value={p} />)}</datalist>
          </Campo>
          <Campo etiqueta="Agencia *">
            <select className="campo" value={f.agencia} onChange={(e) => setF({ ...f, agencia: e.target.value as Agencia })}>
              {AGENCIAS.map((a) => <option key={a} value={a}>{NOMBRE_AGENCIA[a]}</option>)}
            </select>
          </Campo>
          <Campo etiqueta="Tiempo estimado"><input className="campo" value={f.tiempo} onChange={(e) => setF({ ...f, tiempo: e.target.value })} placeholder="Ej. 1 a 2 días" /></Campo>
          <Campo etiqueta="Hasta 12 latas (S/)" ayuda="Vacío = lo cotiza un asesor.">
            <input className="campo" inputMode="decimal" value={f.precio_media} onChange={(e) => setF({ ...f, precio_media: e.target.value })} placeholder="14.00" />
          </Campo>
          <Campo etiqueta="1 caja x24 (S/)" ayuda="Vacío = lo cotiza un asesor.">
            <input className="campo" inputMode="decimal" value={f.precio_caja} onChange={(e) => setF({ ...f, precio_caja: e.target.value })} placeholder="18.00" />
          </Campo>
          <Campo etiqueta="Cada caja adicional (S/)" ayuda="Vacío = igual que la primera caja.">
            <input className="campo" inputMode="decimal" value={f.precio_caja_adicional} onChange={(e) => setF({ ...f, precio_caja_adicional: e.target.value })} placeholder="igual" />
          </Campo>
          <Campo etiqueta="Orden" ayuda="Menor sale primero."><input className="campo" inputMode="numeric" value={f.orden} onChange={(e) => setF({ ...f, orden: e.target.value })} /></Campo>
          <Campo etiqueta="Nota para el cliente" className="sm:col-span-2">
            <input className="campo" maxLength={140} value={f.nota} onChange={(e) => setF({ ...f, nota: e.target.value })} placeholder="Ej. Recojo en agencia Shalom de Av. Ejército" />
          </Campo>
          <div className="flex flex-wrap gap-6 sm:col-span-2">
            <Interruptor activo={f.referencial} onChange={(a) => setF({ ...f, referencial: a })} etiqueta={f.referencial ? "Referencial (lo confirma un asesor)" : "Precio confirmado"} />
            <Interruptor activo={f.activo} onChange={(a) => setF({ ...f, activo: a })} etiqueta={f.activo ? "Visible en la web" : "Oculta"} />
          </div>
        </form>
      </Modal>

      <Confirmar abierto={!!borrar} titulo="Eliminar tarifa" onCancelar={() => setBorrar(null)} onConfirmar={eliminar}
        mensaje={<>Se quitará la tarifa de <b>{borrar && NOMBRE_AGENCIA[borrar.agencia]}</b> a <b>{borrar?.ciudad}</b>. Si solo quieres pausarla, usa el interruptor <b>Oculta</b>.</>} />
    </>
  );
}
