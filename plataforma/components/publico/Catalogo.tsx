"use client";
import { useState } from "react";
import type { Producto } from "@/lib/tipos";
import { linkWhatsApp } from "@/lib/formato";
import { Lata } from "./Lata";

export function Catalogo({ productos, whatsapp }: { productos: Producto[]; whatsapp: string }) {
  const [sel, setSel] = useState(0);
  if (productos.length === 0) return null;
  const p = productos[Math.min(sel, productos.length - 1)];
  const marcas = Array.from(new Set(productos.map((x) => x.marca)));

  return (
    <section id="sabores" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Catálogo</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">Elige tu sabor</h2>
          </div>
          <p className="max-w-sm text-slate-600">
            {marcas.join(" · ")} — lata de 240 ml, {p.unidades_por_caja} latas por caja.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist">
          {productos.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={i === sel}
              onClick={() => setSel(i)}
              className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition"
              style={i === sel
                ? { background: x.color_hex, borderColor: x.color_hex, color: "white" }
                : { borderColor: "#e2e8f0" }}
            >
              <span className="h-3 w-3 rounded-full" style={{ background: i === sel ? "white" : x.color_hex }} />
              {x.nombre_corto ?? x.nombre}
            </button>
          ))}
        </div>

        <div
          className="relative grid items-center gap-8 overflow-hidden rounded-[2rem] p-8 md:grid-cols-[1fr_1.2fr] md:p-12"
          style={{ background: `linear-gradient(135deg, ${p.color_hex}1f, ${p.color_hex}0a 60%, #ffffff)` }}
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl" style={{ background: p.color_hex }} aria-hidden />
          <div className="relative flex justify-center">
            <div className="absolute bottom-2 h-6 w-40 rounded-full bg-black/10 blur-md" aria-hidden />
            <div key={p.id} className="flotar">
              <Lata producto={p} className="h-72 w-auto md:h-96" />
            </div>
          </div>
          <div className="relative">
            <p className="text-sm font-semibold" style={{ color: p.color_hex }}>{p.marca} · {p.sku}</p>
            <h3 className="mt-1 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{p.nombre}</h3>
            {p.descripcion && <p className="mt-4 text-lg text-slate-600">{p.descripcion}</p>}
            <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                ["Presentación", p.presentacion ?? "Lata"],
                ["Por caja", `${p.unidades_por_caja} latas`],
                ["Origen", p.fabricante ?? p.marca],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white/80 p-3 shadow-sm">
                  <dt className="text-xs uppercase tracking-wide text-slate-500">{k}</dt>
                  <dd className="mt-1 text-sm font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={linkWhatsApp(whatsapp, `Hola FYP STORE, quiero pedir POPPING JACKY sabor ${p.nombre} 🧋`)}
              target="_blank" rel="noopener"
              className="mt-8 inline-block rounded-full px-6 py-3 font-semibold text-white shadow-lg transition hover:brightness-95"
              style={{ background: p.color_hex }}
            >
              Pedir {p.nombre_corto ?? "este sabor"} por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
