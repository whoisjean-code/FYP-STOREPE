"use client";
// Ruletas y giros de este equipo, sincronizados con Supabase cuando hay señal (ver lib/ruletaGuardado.ts).
import { useCallback, useEffect, useRef, useState } from "react";
import { faltaMigracion } from "@/lib/cierreCaja";
import { sb } from "@/lib/consultas";
import { ID_INICIAL, ruletaInicial, type Giro, type Ruleta } from "@/lib/ruleta";
import {
  aFila, cambiarGuardado, clave, conGiro, conInicial, conRuleta, deFila, EVENTO_RULETAS, leerGuardado, mezclar, sinGiros, sinRuleta,
  type FilaRuleta, type Guardado, type Tarea,
} from "@/lib/ruletaGuardado";

/** equipo: falta la migración 29, todo queda en este equipo · sin-senal: se sube al volver la señal */
export type EstadoSync = "leyendo" | "al-dia" | "equipo" | "sin-senal" | "error";
type Fallo = { code?: string; message: string };
const PAGINA = 1000;
const CAMPOS_GIRO = "id,ruleta_id,opcion_id,premio,tipo,color,participante,grupo,codigo,girado_at,entregado_at";
const REINTENTO = 20_000;

async function leerGiros(): Promise<{ giros: Giro[]; error: Fallo | null }> {
  const giros: Giro[] = [];
  for (let de = 0; ; de += PAGINA) {
    const { data, error } = await sb().from("ruleta_giros").select(CAMPOS_GIRO).order("girado_at", { ascending: false }).order("id").range(de, de + PAGINA - 1);
    if (error) return { giros, error };
    giros.push(...(data as Giro[]));
    if (data.length < PAGINA) return { giros, error: null };
  }
}

/** Sube una tarea. Devuelve el error si hay que parar; null si quedó hecha o ya no aplica. */
async function subir(usuario: string, t: Tarea): Promise<Fallo | null> {
  const g = leerGuardado(usuario);
  const tipo = t[0], id = t.slice(2);
  if (tipo === "x") return (await sb().from("ruletas").delete().eq("id", id)).error;
  if (tipo === "b") return (await sb().from("ruleta_giros").delete().eq("id", id)).error;
  if (tipo === "g") {
    const giro = g?.giros.find((x) => x.id === id);
    const error = giro ? (await sb().from("ruleta_giros").upsert(giro)).error : null;
    // La ruleta se eliminó en otro equipo: su historial se fue con ella
    if (error?.code !== "23503") return error;
    cambiarGuardado(usuario, (x) => ({ ...x, giros: x.giros.filter((y) => y.id !== id) }));
    return null;
  }
  const r = g?.ruletas.find((x) => x.id === id);
  if (!r) return null;
  // La inicial sin cambios nunca pisa la que otro equipo ya personalizó
  const intacta = id === ID_INICIAL && JSON.stringify(aFila(r)) === JSON.stringify(aFila(ruletaInicial()));
  const { error } = await sb().from("ruletas").upsert(aFila(r), { ignoreDuplicates: intacta });
  if (error?.code !== "23503") return error;
  // El evento del calendario ya no existe
  cambiarGuardado(usuario, (x) => ({ ...x, ruletas: x.ruletas.map((y) => (y.id === id ? { ...y, evento_id: null } : y)) }));
  return (await sb().from("ruletas").upsert(aFila({ ...r, evento_id: null }))).error;
}

const copia = (g: Guardado | null, t: Tarea) => JSON.stringify(t[0] === "g" ? g?.giros.find((x) => x.id === t.slice(2)) : g?.ruletas.find((x) => x.id === t.slice(2)));

export function useRuletas(usuario: string) {
  const [guardado, setGuardado] = useState<Guardado | null>(null);
  const [estado, setEstado] = useState<EstadoSync>("leyendo");
  const [detalle, setDetalle] = useState("");
  const ocupado = useRef(false), otraVez = useRef(false);

  const sincronizar = useCallback(async () => {
    if (!usuario) return;
    if (ocupado.current) { otraVez.current = true; return; }
    ocupado.current = true;
    const parar = (e: Fallo) => {
      setDetalle(e.message);
      setEstado(faltaMigracion(e) ? "equipo" : /fetch|network|load failed/i.test(e.message) ? "sin-senal" : "error");
    };
    try {
      let fallo: Fallo | null = null;
      for (const t of leerGuardado(usuario)?.porSubir ?? []) {
        const antes = copia(leerGuardado(usuario), t);
        fallo = await subir(usuario, t);
        if (fallo) break;
        // Si cambió mientras subía, la tarea sigue pendiente
        cambiarGuardado(usuario, (g) => (t[0] !== "x" && copia(g, t) !== antes && copia(g, t) ? g : { ...g, porSubir: g.porSubir.filter((x) => x !== t) }));
      }
      if (!fallo) {
        const [ruletas, giros] = await Promise.all([sb().from("ruletas").select("id,nombre,evento_id,config").order("created_at"), leerGiros()]);
        fallo = ruletas.error ?? giros.error;
        if (!fallo) cambiarGuardado(usuario, (g) => conInicial(mezclar(g, (ruletas.data as FilaRuleta[]).map(deFila), giros.giros)));
      }
      if (fallo) {
        cambiarGuardado(usuario, conInicial);
        parar(fallo);
      } else {
        setEstado("al-dia");
        // La ruleta inicial recién creada, o algo guardado mientras se leía
        if (leerGuardado(usuario)?.porSubir.length) otraVez.current = true;
      }
    } catch (e) {
      parar({ message: (e as Error).message });
    } finally {
      ocupado.current = false;
      if (otraVez.current) { otraVez.current = false; void sincronizar(); }
    }
  }, [usuario]);

  useEffect(() => {
    if (!usuario) return;
    const leer = () => setGuardado(leerGuardado(usuario));
    const deOtra = (e: StorageEvent) => { if (e.key === clave(usuario)) leer(); };
    const volver = () => { if (document.visibilityState === "visible") void sincronizar(); };
    leer();
    void sincronizar();
    window.addEventListener(EVENTO_RULETAS, leer);
    window.addEventListener("storage", deOtra);
    window.addEventListener("online", volver);
    document.addEventListener("visibilitychange", volver);
    return () => {
      window.removeEventListener(EVENTO_RULETAS, leer);
      window.removeEventListener("storage", deOtra);
      window.removeEventListener("online", volver);
      document.removeEventListener("visibilitychange", volver);
    };
  }, [usuario, sincronizar]);

  const pendientes = guardado?.porSubir.length ?? 0;
  useEffect(() => {
    if (!pendientes || estado === "al-dia" || estado === "equipo") return;
    const t = setInterval(sincronizar, REINTENTO);
    return () => clearInterval(t);
  }, [pendientes, estado, sincronizar]);

  const cambiar = useCallback((f: (g: Guardado) => Guardado) => { cambiarGuardado(usuario, f); void sincronizar(); }, [usuario, sincronizar]);
  return {
    ruletas: guardado?.ruletas.length ? guardado.ruletas : null, giros: guardado?.giros ?? [], pendientes, estado, detalle,
    guardarRuleta: useCallback((r: Ruleta) => cambiar((g) => conRuleta(g, r)), [cambiar]),
    guardarGiro: useCallback((x: Giro) => cambiar((g) => conGiro(g, x)), [cambiar]),
    borrarGiros: useCallback((ids: string[]) => cambiar((g) => sinGiros(g, ids)), [cambiar]),
    eliminarRuleta: useCallback((id: string) => cambiar((g) => conInicial(sinRuleta(g, id))), [cambiar]),
  };
}
