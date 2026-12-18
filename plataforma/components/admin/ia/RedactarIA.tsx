"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { RefreshCw, Sparkles, Wand2 } from "lucide-react";
import { Boton, Modal, useAvisos } from "@/components/admin/ui";
import { pedirIA, useIAEstado } from "@/lib/ia/cliente";
import type { TipoRedaccion } from "@/lib/ia/prompts";

const IDEAS: Record<TipoRedaccion, string[]> = {
  anuncio: ["Promo de fin de semana del pack de 4 cajas", "Llegó un sabor nuevo", "Estaremos en una feria este sábado"],
  evento: ["Feria con degustación gratis de POPPING JACKY", "Evento electrónico con barra de bebidas"],
  tiktok: ["Video probando los 4 sabores", "Reacción a las perlas explosivas", "Cómo ganar revendiendo POPPING JACKY"],
  whatsapp: ["Recordar un pago pendiente con amabilidad", "Ofrecer la caja x 24 a una bodega", "Avisar que su pedido ya salió por Shalom"],
  producto: ["Describe POPPING JACKY Mango", "Presenta una marca nueva en tendencia"],
  libre: [],
};

/** Botón "Redactar con IA": abre un cuadro, pide la idea y devuelve el texto listo con onUsar. */
export function RedactarIA({ tipo, onUsar, contexto, etiqueta = "Redactar con IA", pedidoInicial = "", compacto }: {
  tipo: TipoRedaccion; onUsar: (texto: string) => void; contexto?: string; etiqueta?: string; pedidoInicial?: string; compacto?: boolean;
}) {
  const avisar = useAvisos();
  const estado = useIAEstado();
  const [abierto, setAbierto] = useState(false);
  const [pedido, setPedido] = useState(pedidoInicial);
  const [resultado, setResultado] = useState("");
  const [cargando, setCargando] = useState(false);

  async function generar() {
    if (!pedido.trim()) return avisar("error", "Cuenta en una frase qué quieres escribir");
    setCargando(true);
    try {
      const r = await pedirIA({ tarea: "redactar", tipo, pedido, contexto });
      setResultado(r.texto);
    } catch (e) {
      avisar("error", (e as Error).message);
    } finally {
      setCargando(false);
    }
  }

  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  if (estado && !estado.configurada) return null;
  return (
    <>
      <button type="button" onClick={(ev) => { ev.preventDefault(); setAbierto(true); setResultado(""); if (pedidoInicial) setPedido(pedidoInicial); }}
        className="borde-ia inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold shadow-sm transition hover:shadow-md" title={etiqueta}>
        <Sparkles className="h-3.5 w-3.5 text-amber-500" />{!compacto && <span className="texto-ia">{etiqueta}</span>}
      </button>
      {montado && createPortal(<Modal abierto={abierto} onCerrar={() => setAbierto(false)} titulo={etiqueta} ancho="max-w-lg"
        pie={resultado ? <>
          <Boton type="button" variante="secundario" onClick={generar} cargando={cargando}><RefreshCw className="h-4 w-4" /> Otra versión</Boton>
          <Boton type="button" onClick={() => { onUsar(resultado); setAbierto(false); avisar("ok", "Texto listo, revísalo antes de guardar"); }}>Usar este texto</Boton>
        </> : <Boton type="button" variante="ia" onClick={generar} cargando={cargando}><Wand2 className="h-4 w-4" /> Generar</Boton>}>
        <label className="block">
          <span className="etiqueta">¿Qué quieres decir?</span>
          <textarea className="campo min-h-20" value={pedido} onChange={(e) => setPedido(e.target.value)} maxLength={1500}
            placeholder="Ej.: promo del pack de 4 cajas por fiestas" autoFocus />
        </label>
        {!resultado && IDEAS[tipo].length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {IDEAS[tipo].map((i) => (
              <button key={i} type="button" onClick={() => setPedido(i)} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-amber-100 hover:text-amber-900">{i}</button>
            ))}
          </div>
        )}
        {resultado && (
          <label className="mt-4 block">
            <span className="etiqueta">Propuesta (puedes editarla)</span>
            <textarea className="campo min-h-32 border-amber-300 bg-amber-50/40" value={resultado} onChange={(e) => setResultado(e.target.value)} />
          </label>
        )}
      </Modal>, document.body)}
    </>
  );
}
