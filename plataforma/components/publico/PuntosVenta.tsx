"use client";
import { useMemo, useState } from "react";
import { Clock, MapPin, Navigation, Store } from "lucide-react";
import type { Producto, PuntoVenta } from "@/lib/tipos";
import { ZONAS } from "@/lib/tipos";
import { linkWhatsApp } from "@/lib/formato";

function mapa(p: PuntoVenta) {
  if (p.google_maps_url) return p.google_maps_url;
  if (p.latitud != null && p.longitud != null) return `https://www.google.com/maps/search/?api=1&query=${p.latitud},${p.longitud}`;
  if (p.direccion) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.direccion)}`;
  return null;
}

export function PuntosVenta({ puntos, productos, whatsapp }: { puntos: PuntoVenta[]; productos: Producto[]; whatsapp: string }) {
  const [zona, setZona] = useState<string>("Todos");
  const zonas = useMemo(() => {
    const usadas = new Set(puntos.map((p) => p.zona));
    return ["Todos", ...ZONAS.filter((z) => usadas.has(z)), ...[...usadas].filter((z) => !(ZONAS as readonly string[]).includes(z))];
  }, [puntos]);
  const lista = zona === "Todos" ? puntos : puntos.filter((p) => p.zona === zona);
  const porSku = new Map(productos.map((p) => [p.sku, p]));

  return (
    <section id="donde" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Puntos de venta oficiales</p>
        <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">¿Dónde encontrarnos?</h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {zonas.map((z) => (
            <button
              key={z}
              onClick={() => setZona(z)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                z === zona ? "bg-marino text-white" : "border border-slate-200 bg-white hover:border-marino"}`}
            >
              {z}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => {
            const url = mapa(p);
            return (
              <article key={p.id} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
                <div className="flex h-40 items-center justify-center bg-niebla">
                  {p.imagen_url
                    ? <img src={p.imagen_url} alt={p.nombre_publico} loading="lazy" className="h-full w-full object-contain p-4" />
                    : <Store className="h-12 w-12 text-slate-300" />}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span>{p.rubro ?? "Punto de venta"}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 normal-case tracking-normal">{p.zona}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold">{p.nombre_publico}</h3>
                  {p.direccion && <p className="mt-2 flex gap-2 text-sm text-slate-600"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{p.direccion}</p>}
                  {p.referencia && <p className="ml-6 text-xs text-slate-500">{p.referencia}</p>}
                  {p.horario && <p className="mt-1 flex gap-2 text-sm text-slate-600"><Clock className="mt-0.5 h-4 w-4 shrink-0" />{p.horario}</p>}
                  {p.sabores_disponibles.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.sabores_disponibles.map((sku) => {
                        const pr = porSku.get(sku);
                        if (!pr) return null;
                        return (
                          <span key={sku} className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
                            style={{ background: `${pr.color_hex}1a`, color: pr.color_hex }}>
                            <span className="h-2 w-2 rounded-full" style={{ background: pr.color_hex }} />
                            {pr.nombre_corto ?? pr.nombre}
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <div className="flex-1" />
                  {url && (
                    <a href={url} target="_blank" rel="noopener"
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 py-2 text-sm font-semibold transition hover:border-marino">
                      <Navigation className="h-4 w-4" /> Cómo llegar
                    </a>
                  )}
                </div>
              </article>
            );
          })}

          <article className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-slate-300 p-6 text-center">
            <Store className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-3 font-display text-xl font-bold">¿Tienes un negocio?</h3>
            <p className="mt-2 text-sm text-slate-600">Vende POPPING JACKY en tu tienda, cafetería o minimarket y aparece aquí.</p>
            <a href={linkWhatsApp(whatsapp, "Hola FYP STORE, tengo un negocio y quiero ser punto de venta de POPPING JACKY.")}
              target="_blank" rel="noopener"
              className="mx-auto mt-5 rounded-full bg-marino px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">
              Quiero ser punto de venta
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
