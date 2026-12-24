// Conexión con APIs de IA gratuitas, solo en el servidor.
//
// Las dos tienen capa gratuita sin tarjeta y hablan el formato de OpenAI
// (chat/completions), así que se usan igual:
//   1. Google Gemini (Google AI Studio)  → GEMINI_API_KEY  (opcional GEMINI_MODEL)
//   2. Groq (Llama)                       → GROQ_API_KEY    (opcional GROQ_MODEL)
// Se prueba en ese orden: si una falla o llegó a su límite, responde la otra.
// Basta con poner UNA de las llaves en Vercel. Nunca las pongas con NEXT_PUBLIC_.

export type MensajeIA = { role: "system" | "user" | "assistant"; content: string };

export type Proveedor = {
  id: "gemini" | "groq";
  nombre: string;
  url: string;
  llave: () => string | undefined;
  modelo: () => string;
};

export const PROVEEDORES: Proveedor[] = [
  {
    id: "gemini",
    nombre: "Google Gemini",
    url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    llave: () => process.env.GEMINI_API_KEY?.trim() || undefined,
    // Alias que Google mueve al Flash más reciente; cámbialo con GEMINI_MODEL si hace falta
    modelo: () => process.env.GEMINI_MODEL?.trim() || "gemini-flash-latest",
  },
  {
    id: "groq",
    nombre: "Groq (Llama)",
    url: "https://api.groq.com/openai/v1/chat/completions",
    llave: () => process.env.GROQ_API_KEY?.trim() || undefined,
    // llama-3.3-70b-versatile se retiró de Groq (ago 2026); gpt-oss-120b es el reemplazo recomendado
    modelo: () => process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-120b",
  },
];

export function proveedoresActivos(lista: Proveedor[] = PROVEEDORES) {
  return lista.filter((p) => Boolean(p.llave()));
}

export function iaConfigurada() {
  if (typeof window !== "undefined") return false;
  return proveedoresActivos().length > 0;
}

export class ErrorIA extends Error {
  readonly status: number;
  constructor(mensaje: string, status = 502) {
    super(mensaje);
    this.status = status;
  }
}

type Opciones = { temperatura?: number; maxTokens?: number; timeoutMs?: number; /** La respuesta debe ser un objeto JSON */ json?: boolean; fetcher?: typeof fetch; lista?: Proveedor[] };

/** Pide una respuesta de texto. Prueba cada proveedor configurado hasta que uno responda. */
export async function generarTexto(mensajes: MensajeIA[], opciones: Opciones = {}): Promise<{ texto: string; proveedor: string }> {
  if (typeof window !== "undefined") throw new Error("generarTexto() solo puede usarse en el servidor.");
  const activos = proveedoresActivos(opciones.lista);
  if (!activos.length) {
    throw new ErrorIA("La IA aún no está activada. Agrega GEMINI_API_KEY o GROQ_API_KEY en Vercel (son gratis).", 503);
  }
  const f = opciones.fetcher ?? fetch;
  const fallos: string[] = [];
  for (const p of activos) {
    const control = new AbortController();
    const reloj = setTimeout(() => control.abort(), opciones.timeoutMs ?? 25_000);
    try {
      const pedir = () => f(p.url, {
        method: "POST",
        signal: control.signal,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.llave()}` },
        body: JSON.stringify({
          model: p.modelo(),
          messages: mensajes,
          temperature: opciones.temperatura ?? 0.6,
          max_tokens: opciones.maxTokens ?? 900,
          ...(opciones.json ? { response_format: { type: "json_object" } } : {}),
        }),
      });
      let r = await pedir();
      // 503 / 500 suelen ser saturación momentánea: un reintento corto antes de cambiar de proveedor
      if (r.status === 503 || r.status === 500) {
        await new Promise((res) => setTimeout(res, 1200));
        r = await pedir();
      }
      if (!r.ok) {
        fallos.push(`${p.nombre}: ${r.status === 429 ? "límite gratuito alcanzado" : `error ${r.status}`}`);
        continue;
      }
      const j = (await r.json()) as { choices?: { message?: { content?: string | null } }[] };
      const texto = j.choices?.[0]?.message?.content?.trim();
      if (!texto) {
        fallos.push(`${p.nombre}: respuesta vacía`);
        continue;
      }
      return { texto, proveedor: p.nombre };
    } catch (e) {
      fallos.push(`${p.nombre}: ${(e as Error).name === "AbortError" ? "tardó demasiado" : "sin conexión"}`);
    } finally {
      clearTimeout(reloj);
    }
  }
  throw new ErrorIA(`La IA no respondió (${fallos.join(" · ")}). Inténtalo en un minuto.`);
}
