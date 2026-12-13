"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { linkWhatsApp } from "@/lib/formato";

const enlaces = [
  ["#sabores", "Sabores"],
  ["#videos", "Videos"],
  ["#planes", "Planes"],
  ["#donde", "¿Dónde encontrarnos?"],
] as const;

export function Encabezado({ whatsapp }: { whatsapp: string }) {
  const [abierto, setAbierto] = useState(false);
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    const f = () => setScroll(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition ${scroll ? "border-b border-slate-200 bg-white/90 backdrop-blur" : "bg-white"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#" className="flex items-center gap-2">
          <img src="/media/img/logo-fyp-icono.png" alt="" className="h-9 w-9 rounded-full object-cover" />
          <span className="font-display text-lg font-extrabold tracking-tight">FYP STORE</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          {enlaces.map(([href, txt]) => (
            <a key={href} href={href} className="transition hover:text-marino">{txt}</a>
          ))}
        </nav>
        <a
          href={linkWhatsApp(whatsapp, "Hola FYP STORE, quiero hacer un pedido de POPPING JACKY 🧋")}
          target="_blank" rel="noopener"
          className="hidden rounded-full bg-marino px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 md:inline-block"
        >
          Pedir por WhatsApp
        </a>
        <button className="md:hidden" onClick={() => setAbierto(!abierto)} aria-label="Menú">
          {abierto ? <X /> : <Menu />}
        </button>
      </div>
      {abierto && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {enlaces.map(([href, txt]) => (
            <a key={href} href={href} onClick={() => setAbierto(false)} className="block py-2 font-medium">{txt}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
