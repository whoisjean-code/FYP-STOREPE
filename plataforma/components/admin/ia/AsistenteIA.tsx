"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, KeyRound, RotateCcw, SendHorizontal, Sparkles, X } from "lucide-react";
import clsx from "clsx";
import { usePermissions } from "@/components/admin/Permisos";
import { pedirIA, useIAEstado } from "@/lib/ia/cliente";
import type { Rol } from "@/lib/permisos";
import { RUTA_VENTA_RAPIDA } from "@/lib/ventaRapida";
import { TextoIA } from "./TextoIA";

type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const SUGERENCIAS: Record<Rol, string[]> = {
  ADMIN: ["¿Qué debo atender hoy?", "¿Cómo van las ventas esta semana?", "¿Qué producto se está acabando?", "¿Quién me debe dinero?"],
  VENDEDOR: ["¿Qué stock hay hoy?", "¿Quién tiene pagos pendientes?", "Dame un mensaje para ofrecer la caja a una bodega"],
  INVERSOR: ["¿Cómo va la recuperación de mi inversión?", "Explícame la liquidación en simple"],
  MARKETING: ["Dame 5 ideas de TikTok para esta semana", "¿Qué eventos vienen?", "Escribe un anuncio para la web"],
  DISTRIBUIDOR: ["¿Cómo van mis pedidos?", "¿Cuánto gano si vendo una caja?", "Dame un mensaje para ofrecer POPPING JACKY a una tienda"],
};

const CLAVE = "fyp-asistente";

export function AsistenteIA() {
  const { rol, perfil } = usePermissions();
  const ruta = usePathname();
  const estado = useIAEstado();
  const [abierto, setAbierto] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const [copiado, setCopiado] = useState<number | null>(null);
  const fin = useRef<HTMLDivElement>(null);
  const entrada = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try { setMsgs(JSON.parse(sessionStorage.getItem(CLAVE) ?? "[]")); } catch { /* vacío */ }
  }, []);
  useEffect(() => {
    sessionStorage.setItem(CLAVE, JSON.stringify(msgs.slice(-30)));
    fin.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, cargando]);

  const enviar = useCallback(async (pregunta: string) => {
    const q = pregunta.trim();
    if (!q || cargando) return;
    const nuevos: Msg[] = [...msgs.filter((m) => !m.error), { role: "user", content: q }];
    setMsgs(nuevos);
    setTexto("");
    setCargando(true);
    try {
      const r = await pedirIA({ tarea: "asistente", mensajes: nuevos.map(({ role, content }) => ({ role, content })) });
      setMsgs((m) => [...m, { role: "assistant", content: r.texto }]);
    } catch (e) {
      setMsgs((m) => [...m, { role: "assistant", content: (e as Error).message, error: true }]);
    } finally {
      setCargando(false);
    }
  }, [msgs, cargando]);

  useEffect(() => {
    const abrir = (e: Event) => {
      setAbierto(true);
      const q = (e as CustomEvent<{ pregunta?: string }>).detail?.pregunta;
      if (q) setTimeout(() => enviar(q), 50);
      else setTimeout(() => entrada.current?.focus(), 100);
    };
    const tecla = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "j") { e.preventDefault(); setAbierto((v) => !v); }
      if (e.key === "Escape") setAbierto(false);
    };
    window.addEventListener("fyp:asistente", abrir);
    window.addEventListener("keydown", tecla);
    return () => { window.removeEventListener("fyp:asistente", abrir); window.removeEventListener("keydown", tecla); };
  }, [enviar]);

  if (!rol || !perfil) return null;
  const nombre = perfil.nombre_completo?.split(" ")[0] ?? "";

  return (
    <>
      {/* En Venta rápida taparía los botones de cobro; ahí queda el acceso de la barra superior */}
      {ruta !== RUTA_VENTA_RAPIDA && <button type="button" onClick={() => setAbierto((v) => !v)} aria-label="Asistente IA (Ctrl + J)" title="Asistente IA (Ctrl + J)"
        className={clsx("fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-tinta text-amber-300 shadow-xl shadow-slate-900/25 ring-2 ring-amber-400/40 transition hover:scale-105",
          abierto && "pointer-events-none scale-90 opacity-0")}>
        <Sparkles className="h-6 w-6" />
      </button>}

      {abierto && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/30 backdrop-blur-[2px]" onMouseDown={() => setAbierto(false)}>
          <aside role="dialog" aria-label="Asistente IA" onMouseDown={(e) => e.stopPropagation()}
            className="entrar-derecha flex h-full w-full max-w-md flex-col bg-white shadow-2xl sm:m-3 sm:h-[calc(100%-1.5rem)] sm:rounded-3xl">
            <header className="flex items-center gap-3 rounded-t-3xl bg-tinta px-5 py-4 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 text-tinta"><Sparkles className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-extrabold leading-tight">Asistente FYP</p>
                <p className="truncate text-xs text-slate-400">{estado?.configurada ? `Con ${estado.proveedores[0]} · ve tus datos en vivo` : "IA gratuita para tu negocio"}</p>
              </div>
              {msgs.length > 0 && (
                <button type="button" onClick={() => setMsgs([])} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white" title="Nueva conversación"><RotateCcw className="h-4 w-4" /></button>
              )}
              <button type="button" onClick={() => setAbierto(false)} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white" aria-label="Cerrar"><X className="h-5 w-5" /></button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {estado && !estado.configurada ? (
                <SinConfigurar esAdmin={rol === "ADMIN"} />
              ) : msgs.length === 0 ? (
                <div className="pt-4">
                  <p className="font-display text-2xl font-extrabold leading-tight">Hola{nombre && ` ${nombre}`} 👋<br /><span className="texto-ia">¿En qué te ayudo hoy?</span></p>
                  <p className="mt-2 text-sm text-slate-500">Pregúntame por ventas, stock, cobranzas o pídeme textos para la web y WhatsApp</p>
                  <div className="mt-5 grid gap-2">
                    {SUGERENCIAS[rol].map((s) => (
                      <button key={s} type="button" onClick={() => enviar(s)}
                        className="borde-ia rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:shadow-md">{s}</button>
                    ))}
                  </div>
                </div>
              ) : (
                msgs.map((m, i) => (
                  <div key={i} className={clsx("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                    <div className={clsx("group relative max-w-[88%] rounded-2xl px-4 py-2.5",
                      m.role === "user" ? "rounded-br-md bg-tinta text-white" : m.error ? "rounded-bl-md bg-rose-50 text-rose-700" : "rounded-bl-md bg-slate-100 text-slate-800")}>
                      {m.role === "assistant" && !m.error ? <TextoIA texto={m.content} /> : <p className="whitespace-pre-line text-sm">{m.content}</p>}
                      {m.role === "assistant" && !m.error && (
                        <button type="button" title="Copiar"
                          onClick={() => { navigator.clipboard?.writeText(m.content); setCopiado(i); setTimeout(() => setCopiado(null), 1500); }}
                          className="absolute -bottom-3 right-2 hidden rounded-full border border-slate-200 bg-white p-1 text-slate-500 shadow-sm group-hover:block">
                          {copiado === i ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
              {cargando && (
                <div className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3">
                  <span className="punto-ia h-2 w-2 rounded-full bg-amber-500" /><span className="punto-ia h-2 w-2 rounded-full bg-amber-500" /><span className="punto-ia h-2 w-2 rounded-full bg-violet-500" />
                </div>
              )}
              <div ref={fin} />
            </div>

            <form className="border-t border-slate-100 p-3" onSubmit={(e) => { e.preventDefault(); enviar(texto); }}>
              <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-niebla p-1.5 focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/20">
                <textarea ref={entrada} rows={1} value={texto} disabled={estado?.configurada === false}
                  onChange={(e) => setTexto(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); enviar(texto); } }}
                  placeholder="Escribe tu pregunta…" className="max-h-32 min-h-[2.5rem] flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none" />
                <button type="submit" disabled={!texto.trim() || cargando} aria-label="Enviar"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-tinta text-amber-300 transition disabled:opacity-40"><SendHorizontal className="h-4 w-4" /></button>
              </div>
              <p className="mt-1.5 text-center text-[11px] text-slate-400">La IA puede equivocarse: revisa los montos antes de decidir</p>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}

function SinConfigurar({ esAdmin }: { esAdmin: boolean }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-700">
      <p className="flex items-center gap-2 font-semibold text-amber-900"><KeyRound className="h-4 w-4" /> Falta activar la IA</p>
      {esAdmin ? (
        <ol className="mt-2 list-decimal space-y-1.5 pl-5">
          <li>Entra a <a className="font-semibold underline" href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">Google AI Studio</a> con tu cuenta de Google y pulsa <b>Create API key</b> (es gratis, sin tarjeta)</li>
          <li>En Vercel → proyecto <b>fyp-storepe</b> → Settings → Environment Variables, agrega <code className="rounded bg-white px-1">GEMINI_API_KEY</code> con esa llave</li>
          <li>Opcional, como respaldo: una llave gratis de <a className="font-semibold underline" href="https://console.groq.com/keys" target="_blank" rel="noreferrer">Groq</a> en <code className="rounded bg-white px-1">GROQ_API_KEY</code></li>
          <li>Vuelve a desplegar (Deployments → Redeploy)</li>
        </ol>
      ) : (
        <p className="mt-2">Pide al administrador que la active en la configuración del servidor</p>
      )}
    </div>
  );
}
