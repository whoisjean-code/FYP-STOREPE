"use client";
import { useEffect, useState } from "react";
import { tematicaLista, type Tematica } from "@/lib/tematica";

export type RespuestaIA = { texto: string; proveedor: string; alertas?: number };

/** Llama a /api/ia desde el navegador. Lanza un Error con el mensaje para mostrar. */
export async function pedirIA(cuerpo: Record<string, unknown>): Promise<RespuestaIA> {
  const r = await fetch("/api/ia", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
  const j = (await r.json().catch(() => ({}))) as Partial<RespuestaIA> & { error?: string };
  if (!r.ok || !j.texto) throw new Error(j.error ?? "La IA no respondió. Inténtalo otra vez.");
  return j as RespuestaIA;
}

/** Temática de la ruleta para un evento. Si la IA no responde a tiempo, usa una lista para siempre tener una; `motivo` dice por qué. */
export async function pedirTematica(tematica: string, opciones: string[]): Promise<{ lista: Tematica; motivo: string | null }> {
  try {
    const r = await fetch("/api/ia", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tarea: "tematica", tematica, opciones }), signal: AbortSignal.timeout(40_000) });
    const j = (await r.json().catch(() => ({}))) as { tematica?: Tematica; error?: string };
    if (r.ok && j.tematica) return { lista: j.tematica, motivo: null };
    return { lista: tematicaLista(tematica, opciones.length), motivo: j.error ?? "La IA no respondió." };
  } catch (e) {
    return { lista: tematicaLista(tematica, opciones.length), motivo: (e as Error).name === "TimeoutError" ? "La IA tardó demasiado." : "No hay conexión con la IA." };
  }
}

let estado: Promise<{ configurada: boolean; proveedores: string[] }> | null = null;

/** ¿Hay alguna llave de IA puesta en Vercel? (se pregunta una vez por visita) */
export function useIAEstado() {
  const [v, setV] = useState<{ configurada: boolean; proveedores: string[] } | null>(null);
  useEffect(() => {
    estado ??= fetch("/api/ia").then((r) => r.json()).then((j) => ({ configurada: !!j.configurada, proveedores: j.proveedores ?? [] })).catch(() => ({ configurada: false, proveedores: [] }));
    estado.then(setV);
  }, []);
  return v;
}

/** Abre el Asistente IA desde cualquier parte del panel, opcionalmente con una pregunta. */
export function abrirAsistente(pregunta?: string) {
  window.dispatchEvent(new CustomEvent("fyp:asistente", { detail: { pregunta } }));
}
