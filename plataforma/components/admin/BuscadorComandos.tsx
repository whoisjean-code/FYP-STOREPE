"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, Search, Sparkles } from "lucide-react";
import clsx from "clsx";
import { usePermissions } from "./Permisos";
import { MODULOS, NOMBRES_MODULO, RUTAS, type Modulo } from "@/lib/permisos";
import { menuDeRol } from "@/lib/menu";
import { abrirAsistente } from "@/lib/ia/cliente";

type Item = { titulo: string; grupo: string; href: string; claves?: string };

const EXTRA: { titulo: string; href: string; modulo: Modulo; claves?: string; soloAdmin?: boolean }[] = [
  { titulo: "Registrar una venta", href: "/admin/ventas", modulo: "ventas", claves: "nueva venta caja cobrar" },
  { titulo: "Cobranzas pendientes", href: "/admin/crm?tab=cobranzas", modulo: "crm", claves: "deudas pagos recordatorio" },
  { titulo: "Clientes directos (B2C)", href: "/admin/crm?tab=directos", modulo: "crm" },
  { titulo: "Cotizador rápido B2B", href: "/admin/crm?tab=cotizador", modulo: "crm", claves: "precio cotizacion" },
  { titulo: "Videos de TikTok", href: "/admin/videos/tiktok", modulo: "videos", claves: "reels redes" },
  { titulo: "Flujo de caja", href: "/admin/finanzas?tab=caja", modulo: "simulador", soloAdmin: true },
  { titulo: "Rentabilidad", href: "/admin/finanzas?tab=rentabilidad", modulo: "simulador" },
  { titulo: "Liquidación de lotes", href: "/admin/finanzas?tab=liquidacion", modulo: "simulador" },
  { titulo: "Historial de cambios", href: "/admin/configuracion?tab=historial", modulo: "usuarios", claves: "notificaciones auditoria" },
  { titulo: "Marcas", href: "/admin/productos?tab=marcas", modulo: "productos", claves: "productos fabricante linea" },
  { titulo: "Catálogo de productos", href: "/admin/productos?tab=catalogo", modulo: "productos", claves: "sabores precios" },
  { titulo: "Proveedores", href: "/admin/productos?tab=proveedores", modulo: "productos", claves: "comprar whatsapp" },
  { titulo: "Pedidos a proveedores", href: "/admin/productos?tab=pedidos", modulo: "productos", claves: "reponer stock compra whatsapp" },
  { titulo: "Respaldo en Excel", href: "/admin/configuracion?tab=respaldo", modulo: "usuarios", claves: "exportar backup" },
  { titulo: "Pedidos de distribuidores", href: "/admin/distribuidor?tab=pedidos", modulo: "distribuidor" },
  { titulo: "Nuevo pedido", href: "/admin/distribuidor?tab=nuevo", modulo: "distribuidor" },
];

const normal = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Abre el buscador desde cualquier botón */
export const abrirBuscador = () => window.dispatchEvent(new Event("fyp:buscador"));

export function BuscadorComandos() {
  const router = useRouter();
  const { can, rol } = usePermissions();
  const [abierto, setAbierto] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setAbierto((v) => !v); }
    };
    const abrir = () => setAbierto(true);
    window.addEventListener("keydown", tecla);
    window.addEventListener("fyp:buscador", abrir);
    return () => { window.removeEventListener("keydown", tecla); window.removeEventListener("fyp:buscador", abrir); };
  }, []);
  useEffect(() => { if (abierto) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 30); } }, [abierto]);

  const items = useMemo<Item[]>(() => {
    // Primero el menú propio del rol (con sus nombres), luego los accesos directos
    const menu = rol ? menuDeRol(rol).flatMap((g) => g.items.map((i) => ({ titulo: i.txt, grupo: g.directo ? "Ir a" : g.titulo, href: i.href, claves: `${g.directo ? "" : g.titulo} ${i.claves ?? ""}` }))) : [];
    const vistos = new Set(menu.map((i) => i.href));
    const mods = MODULOS.filter((m) => can(m, "ver") && !vistos.has(RUTAS[m])).map((m) => ({ titulo: NOMBRES_MODULO[m], grupo: "Ir a", href: RUTAS[m] }));
    const extra = EXTRA.filter((e) => can(e.modulo, "ver") && (!e.soloAdmin || rol === "ADMIN") && !vistos.has(e.href))
      .map((e) => ({ titulo: e.titulo, grupo: "Accesos", href: e.href, claves: e.claves }));
    return [...menu, ...mods, ...extra];
  }, [can, rol]);

  const filtrados = useMemo(() => {
    const t = normal(q.trim());
    if (!t) return items;
    return items.filter((i) => t.split(/\s+/).every((p) => normal(`${i.titulo} ${i.claves ?? ""}`).includes(p)));
  }, [items, q]);

  const total = filtrados.length + (q.trim() ? 1 : 0);
  const ir = (i: number) => {
    if (i < filtrados.length) router.push(filtrados[i].href);
    else abrirAsistente(q.trim());
    setAbierto(false);
  };

  if (!abierto) return null;
  return (
    <div className="fixed inset-0 z-[55] flex items-start justify-center bg-slate-950/40 p-4 pt-[12vh] backdrop-blur-sm" onMouseDown={() => setAbierto(false)}>
      <div role="dialog" aria-label="Buscar en el panel" onMouseDown={(e) => e.stopPropagation()}
        className="entrar-arriba w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
        <div className="flex items-center gap-3 border-b border-slate-100 px-4">
          <Search className="h-5 w-5 text-slate-400" />
          <input ref={input} value={q} placeholder="Busca una sección o pregunta a la IA…"
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(total - 1, s + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === "Enter" && total) { e.preventDefault(); ir(sel); }
              if (e.key === "Escape") setAbierto(false);
            }}
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-slate-400" />
          <kbd className="hidden rounded-md border border-slate-200 px-1.5 py-0.5 text-[11px] font-semibold text-slate-400 sm:block">Esc</kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {filtrados.map((i, n) => (
            <li key={i.href + i.titulo}>
              <button type="button" onMouseEnter={() => setSel(n)} onClick={() => ir(n)}
                className={clsx("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm", sel === n ? "bg-slate-900 text-white" : "text-slate-700")}>
                <ArrowRight className={clsx("h-4 w-4", sel === n ? "text-amber-300" : "text-slate-300")} />
                <span className="flex-1 font-medium">{i.titulo}</span>
                <span className={clsx("text-[11px]", sel === n ? "text-slate-400" : "text-slate-400")}>{i.grupo}</span>
              </button>
            </li>
          ))}
          {q.trim() && (
            <li>
              <button type="button" onMouseEnter={() => setSel(filtrados.length)} onClick={() => ir(filtrados.length)}
                className={clsx("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm", sel === filtrados.length ? "bg-slate-900 text-white" : "text-slate-700")}>
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span className="flex-1 truncate">Preguntar a la IA: <b>{q.trim()}</b></span>
                <CornerDownLeft className="h-4 w-4 text-slate-400" />
              </button>
            </li>
          )}
          {!total && <li className="px-3 py-6 text-center text-sm text-slate-400">Escribe algo para buscar</li>}
        </ul>
        <div className="flex items-center gap-3 border-t border-slate-100 px-4 py-2 text-[11px] text-slate-400">
          <span><kbd className="font-semibold">↑↓</kbd> moverse</span><span><kbd className="font-semibold">Enter</kbd> abrir</span>
          <span className="ml-auto"><kbd className="font-semibold">Ctrl J</kbd> asistente</span>
        </div>
      </div>
    </div>
  );
}
