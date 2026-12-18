"use client";
import { useEffect, useState } from "react";

export type RespuestaIA = { texto: string; proveedor: string; alertas?: number };

/** Llama a /api/ia desde el navegador. Lanza un Error con el mensaje para mostrar. */
export async function pedirIA(cuerpo: Record<string, unknown>): Promise<RespuestaIA> {
  const r = await fetch("/api/ia", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
  const j = (await r.json().catch(() => ({}))) as Partial<RespuestaIA> & { error?: string };
  if (!r.ok || !j.texto) throw new Error(j.error ?? "La IA no respondió. Inténtalo otra vez.");
  return j as RespuestaIA;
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
