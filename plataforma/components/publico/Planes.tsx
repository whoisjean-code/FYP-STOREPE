import { Check, Gift, Store, User } from "lucide-react";
import type { Escala } from "@/lib/tipos";
import { linkWhatsApp, soles } from "@/lib/formato";

function Tarjeta({ e, whatsapp, destacado }: { e: Escala; whatsapp: string; destacado: boolean }) {
  const total = e.precio_lata * e.latas_por_venta;
  return (
    <div className={`relative flex flex-col rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-xl ${
      destacado ? "border-marino bg-marino text-white" : "border-slate-200 bg-white"}`}>
      {e.incluye_parante && (
        <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-mango px-3 py-1 text-xs font-bold text-white">
          <Gift className="h-3 w-3" /> + Parante en préstamo
        </span>
      )}
      <p className={`text-sm font-semibold ${destacado ? "text-white/70" : "text-slate-500"}`}>{e.nombre}</p>
      <p className="mt-2 font-display text-4xl font-extrabold tracking-tight">
        {soles(e.precio_lata)}<span className={`text-base font-medium ${destacado ? "text-white/60" : "text-slate-400"}`}> /lata</span>
      </p>
      {e.latas_por_venta > 1 && (
        <p className={`mt-1 text-sm ${destacado ? "text-white/80" : "text-slate-600"}`}>
          {e.codigo === "PACK_MAS4" || e.codigo === "VOLUMEN" ? "Desde " : ""}{e.latas_por_venta} latas · {soles(total)}
        </p>
      )}
      <ul className={`mt-5 flex-1 space-y-2 text-sm ${destacado ? "text-white/85" : "text-slate-600"}`}>
        {[e.descripcion, e.nota].filter(Boolean).map((t) => (
          <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" />{t}</li>
        ))}
      </ul>
      <a
        href={linkWhatsApp(whatsapp, `Hola FYP STORE, me interesa: ${e.nombre} (${soles(e.precio_lata)} por lata).`)}
        target="_blank" rel="noopener"
        className={`mt-6 rounded-full py-2.5 text-center text-sm font-semibold transition ${
          destacado ? "bg-white text-marino hover:bg-slate-100" : "bg-marino text-white hover:bg-slate-700"}`}
      >
        Lo quiero
      </a>
    </div>
  );
}

export function Planes({ escalas, whatsapp }: { escalas: Escala[]; whatsapp: string }) {
  if (escalas.length === 0) return null;
  const b2c = escalas.filter((e) => !e.es_b2b);
  const b2b = escalas.filter((e) => e.es_b2b);
  return (
    <section id="planes" className="scroll-mt-16 bg-niebla py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">Planes y precios</h2>
        <p className="mt-3 max-w-xl text-slate-600">Para disfrutar en casa o para vender en tu negocio.</p>

        <h3 className="mt-12 flex items-center gap-2 font-display text-xl font-bold"><User className="h-5 w-5" /> Para ti (B2C)</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {b2c.map((e) => <Tarjeta key={e.id} e={e} whatsapp={whatsapp} destacado={e.codigo === "PACK_4SAB"} />)}
        </div>

        <h3 className="mt-14 flex items-center gap-2 font-display text-xl font-bold"><Store className="h-5 w-5" /> Para tu negocio (B2B)</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {b2b.map((e) => <Tarjeta key={e.id} e={e} whatsapp={whatsapp} destacado={e.incluye_parante} />)}
        </div>
        <p className="mt-6 text-xs text-slate-500">
          El parante publicitario se entrega en calidad de préstamo, solo con la compra del Pack Distribuidor de 4 cajas.
        </p>
      </div>
    </section>
  );
}
