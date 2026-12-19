"use client";
// Clics a WhatsApp desde la web pública en los últimos 30 días, por página y sección.
// Lo ven ADMIN (Resumen) y MARKETING (Mi tablero). Si la tabla aún no existe
// (migración 18 pendiente), la tarjeta no se muestra.
import { MessageCircle } from "lucide-react";
import { Tarjeta, Vacio } from "@/components/admin/ui";
import { sb } from "@/lib/consultas";
import { useDatos } from "@/lib/useDatos";
import { numero } from "@/lib/formato";
import { nombrePagina, nombreSeccion, resumirClics, type FilaClic } from "@/lib/clicsWa";

export function ClicsWhatsapp({ className = "" }: { className?: string }) {
  const { datos } = useDatos(async () => {
    const desde = new Date(Date.now() - 30 * 86_400_000).toISOString();
    const r = await sb().from("web_clics_wa").select("pagina,seccion,tipo,created_at").gte("created_at", desde)
      .order("created_at", { ascending: false }).limit(5000);
    return r.error ? null : resumirClics((r.data ?? []) as FilaClic[]);
  });
  if (!datos) return null;
  const max = datos.porSeccion[0]?.n ?? 1;

  return (
    <Tarjeta titulo="Clics a WhatsApp desde la web (30 días)" className={className}
      accion={<span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"><MessageCircle className="h-4 w-4" /> {numero(datos.total)}</span>}>
      {datos.total === 0 ? <Vacio>Aún no hay clics registrados. Aparecerán aquí apenas alguien toque un botón de WhatsApp en la web</Vacio> : (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            {numero(datos.ultimos7)} en los últimos 7 días · {datos.porPagina.map((p) => `${nombrePagina(p.pagina)}: ${numero(p.n)}`).join(" · ")}
          </p>
          <ul className="space-y-2">
            {datos.porSeccion.slice(0, 8).map((s) => (
              <li key={`${s.pagina}|${s.seccion}`}>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">{nombreSeccion(s.seccion)} <span className="font-normal text-slate-500">· {nombrePagina(s.pagina)}</span></span>
                  <span className="num">{numero(s.n)}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.max(4, (100 * s.n) / max)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Tarjeta>
  );
}
