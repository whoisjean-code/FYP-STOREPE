"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3, Boxes, Calculator, CalendarDays, ChevronDown, ExternalLink, Film, Globe, Images, LayoutDashboard, MapPin, Megaphone, MessageCircle, PackageCheck,
  ReceiptText, Settings, ShieldCheck, ShoppingCart, Sparkles, Truck, Users, Wallet, X,
} from "lucide-react";
import clsx from "clsx";
import { BotonSalir } from "./BotonSalir";
import { useChatsNoLeidos } from "./ChatsWhatsApp";
import { useMensajesDistNoLeidos } from "./Distribucion";
import { usePermissions } from "./Permisos";
import { NOMBRES_MODULO, RUTAS, type Modulo, type Rol } from "@/lib/permisos";

const ICONOS: Record<Modulo, typeof BarChart3> = {
  resumen: BarChart3, inventario: Boxes, ventas: ShoppingCart, compras: ReceiptText, simulador: Calculator,
  crm: Users, chats: MessageCircle, videos: Film, puntos_venta: MapPin, eventos: CalendarDays, anuncios: Megaphone, material: Images, envios: Truck, distribuidor: PackageCheck, usuarios: ShieldCheck,
};

type Grupo = { id: string; titulo: string; icono: typeof BarChart3; color: string; modulos: Modulo[] };

const ENLACES_CLIENTES: { tab: string | null; txt: string; modulo: Modulo; accion?: "crear" }[] = [
  { tab: "tiendas", txt: "CRM Tiendas", modulo: "crm" },
  { tab: "cobranzas", txt: "Cobranzas", modulo: "crm", accion: "crear" },
  { tab: "directos", txt: "Clientes Directos (B2C)", modulo: "crm" },
  { tab: "cotizador", txt: "Cotizador Rápido B2B", modulo: "crm" },
  { tab: null, txt: "Chats WhatsApp", modulo: "chats" },
];

const ENLACES_DISTRIBUIDOR = [
  { tab: "pedidos", txt: "Mis pedidos" },
  { tab: "nuevo", txt: "Nuevo pedido" },
  { tab: "mensajes", txt: "Mensajes" },
  { tab: "documentos", txt: "Documentos" },
  { tab: "material", txt: "Material de venta" },
  { tab: "margen", txt: "Mi margen" },
  { tab: "tiendas", txt: "Mis tiendas" },
];

const ENLACES_DISTRIBUCION_ADMIN = [
  { tab: "pedidos", txt: "Pedidos de distribuidores" },
  { tab: "mensajes", txt: "Mensajes" },
  { tab: "avisos", txt: "Avisos" },
];

const ENLACES_CONFIG = [
  { tab: "empresa", txt: "Empresa & Parámetros" },
  { tab: "catalogo", txt: "Catálogo & Marcas" },
  { tab: "historial", txt: "Historial de cambios" },
  { tab: "respaldo", txt: "Respaldo Excel" },
];

const ENLACES_FINANZAS = [
  { tab: "caja", txt: "Flujo de Caja", soloAdmin: true },
  { tab: "rentabilidad", txt: "Rentabilidad" },
  { tab: "simulador", txt: "Simulador Inversor" },
  { tab: "liquidacion", txt: "Liquidación" },
];

const GRUPOS: Grupo[] = [
  { id: "inicio", titulo: "Inicio", icono: LayoutDashboard, color: "bg-gradient-to-br from-amber-300 to-amber-600", modulos: ["resumen"] },
  { id: "operaciones", titulo: "Operaciones", icono: Truck, color: "bg-sky-500", modulos: ["inventario", "ventas", "compras"] },
  { id: "finanzas", titulo: "Finanzas", icono: Wallet, color: "bg-emerald-500", modulos: ["simulador"] },
  { id: "clientes", titulo: "Clientes", icono: Users, color: "bg-rose-500", modulos: ["crm", "chats"] },
  { id: "distribucion", titulo: "Distribución", icono: PackageCheck, color: "bg-indigo-500", modulos: ["distribuidor"] },
  { id: "web", titulo: "Web / CMS", icono: Globe, color: "bg-violet-500", modulos: ["videos", "puntos_venta", "eventos", "anuncios", "material", "envios"] },
  { id: "config", titulo: "Configuración", icono: Settings, color: "bg-amber-500", modulos: ["usuarios"] },
];

export const COLOR_ROL: Record<Rol, string> = {
  ADMIN: "bg-marino text-white",
  VENDEDOR: "bg-emerald-100 text-emerald-800",
  INVERSOR: "bg-amber-100 text-amber-800",
  MARKETING: "bg-sky-100 text-sky-800",
  DISTRIBUIDOR: "bg-violet-100 text-violet-800",
};

export function BarraLateral() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const { perfil, rol, etiqueta, can, isReadOnly } = usePermissions();
  const tabActual = useSearchParams().get("tab");
  const chatsNoLeidos = useChatsNoLeidos(can("chats", "ver"));
  const distNoLeidos = useMensajesDistNoLeidos(can("distribuidor", "ver"), rol === "ADMIN");
  const activo = (href: string) => (href === "/admin" ? ruta === "/admin" : ruta.startsWith(href) || (href === RUTAS.simulador && ruta.startsWith("/admin/finanzas")));
  const abreGrupo = (href: string) => activo(href) || (href === RUTAS.usuarios && ruta.startsWith("/admin/configuracion"));

  const grupos = GRUPOS.map((g) => ({ ...g, modulos: g.modulos.filter((m) => can(m, "ver")) })).filter((g) => g.modulos.length > 0);
  const grupoActivo = grupos.find((g) => g.modulos.some((m) => abreGrupo(RUTAS[m])))?.id;
  const [expandidos, setExpandidos] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (grupoActivo) setExpandidos((e) => ({ ...e, [grupoActivo]: true }));
  }, [grupoActivo]);
  const alternar = (id: string) => setExpandidos((e) => ({ ...e, [id]: !e[id] }));
  // La barra superior abre el menú en celular
  useEffect(() => {
    const abrir = () => setAbierto(true);
    window.addEventListener("fyp:abrir-menu", abrir);
    return () => window.removeEventListener("fyp:abrir-menu", abrir);
  }, []);

  const enlace = (m: Modulo, sub: boolean) => {
    const href = RUTAS[m];
    const Icono = ICONOS[m];
    const lectura = isReadOnly(m);
    return (
      <Link key={m} href={href} onClick={() => setAbierto(false)}
        className={clsx("flex items-center gap-3 rounded-lg py-2 text-sm font-medium transition",
          sub ? "pl-11 pr-3" : "px-3",
          activo(href) ? "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-400/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
        {!sub && <Icono className="h-4 w-4" />}
        <span className="flex-1">{NOMBRES_MODULO[m]}</span>
        {lectura && rol !== "INVERSOR" && <span className={clsx("text-[10px] font-semibold uppercase", activo(href) ? "text-slate-300" : "text-slate-400")}>lectura</span>}
      </Link>
    );
  };

  const contenido = (
    <>
      <div className="flex items-center gap-3 px-5 py-5">
        <img src="/media/img/logo-fyp-icono.png" alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-oro/40" />
        <div>
          <p className="font-display text-lg leading-none font-extrabold tracking-tight text-white">FYP <span className="text-oro">CORP</span></p>
          <p className="mt-1 flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-slate-500"><Sparkles className="h-3 w-3 text-oro" /> Panel inteligente</p>
        </div>
      </div>
      {perfil && rol && (
        <div className="mx-3 mb-3 rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5">
          <p className="truncate text-sm font-semibold text-white" title={perfil.nombre_completo}>{perfil.nombre_completo}</p>
          <p className="truncate text-xs text-slate-400" title={perfil.email}>{perfil.email}</p>
          <span className={clsx("mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold", rol === "ADMIN" ? "bg-amber-400 text-tinta" : COLOR_ROL[rol])}>{etiqueta}</span>
        </div>
      )}
      <p className="px-6 pb-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Menú principal</p>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-3">
        {grupos.map((g) => {
          const Icono = g.icono;
          if (g.id === "inicio") {
            const m = g.modulos[0];
            return (
              <Link key={g.id} href={RUTAS[m]} onClick={() => setAbierto(false)}
                className={clsx("flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold transition",
                  activo(RUTAS[m]) ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white")}>
                <span className={clsx("flex h-7 w-7 items-center justify-center rounded-lg text-white", g.color)}><Icono className="h-4 w-4" /></span>
                <span className="flex-1">{NOMBRES_MODULO[m]}</span>
              </Link>
            );
          }
          const abiertoG = !!expandidos[g.id];
          return (
            <div key={g.id}>
              <button type="button" onClick={() => alternar(g.id)} aria-expanded={abiertoG}
                className={clsx("flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm font-semibold transition hover:bg-white/5",
                  grupoActivo === g.id ? "text-white" : "text-slate-300")}>
                <span className={clsx("flex h-7 w-7 items-center justify-center rounded-lg text-white", g.color)}><Icono className="h-4 w-4" /></span>
                <span className="flex-1">{g.titulo}</span>
                <ChevronDown className={clsx("h-4 w-4 text-slate-400 transition-transform", abiertoG && "rotate-180")} />
              </button>
              {abiertoG && <div className="mt-0.5 space-y-0.5">
                {g.id === "config" && ENLACES_CONFIG.map((e) => {
                  const on = ruta.startsWith("/admin/configuracion") && (tabActual ?? "empresa") === e.tab;
                  return (
                    <Link key={e.tab} href={`/admin/configuracion?tab=${e.tab}`} onClick={() => setAbierto(false)}
                      className={clsx("flex items-center rounded-lg py-2 pl-11 pr-3 text-sm font-medium transition", on ? "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-400/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
                      {e.txt}
                    </Link>
                  );
                })}
                {g.id === "clientes" ? ENLACES_CLIENTES.filter((e) => can(e.modulo, e.accion ?? "ver")).map((e) => {
                  const on = e.tab ? ruta.startsWith(RUTAS.crm) && (tabActual ?? "tiendas") === e.tab : ruta.startsWith(RUTAS[e.modulo]);
                  return (
                    <Link key={e.txt} href={e.tab ? `${RUTAS.crm}?tab=${e.tab}` : RUTAS[e.modulo]} onClick={() => setAbierto(false)}
                      className={clsx("flex items-center rounded-lg py-2 pl-11 pr-3 text-sm font-medium transition", on ? "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-400/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
                      <span className="flex-1">{e.txt}</span>
                      {e.modulo === "chats" && chatsNoLeidos > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[11px] font-bold text-white">
                          {chatsNoLeidos > 99 ? "99+" : chatsNoLeidos}
                        </span>
                      )}
                    </Link>
                  );
                }) : g.id === "distribucion"
                  ? (rol === "ADMIN" ? ENLACES_DISTRIBUCION_ADMIN : ENLACES_DISTRIBUIDOR).map((e) => {
                      const on = ruta.startsWith(RUTAS.distribuidor) && (tabActual ?? "pedidos") === e.tab;
                      return (
                        <Link key={e.tab} href={`${RUTAS.distribuidor}?tab=${e.tab}`} onClick={() => setAbierto(false)}
                          className={clsx("flex items-center rounded-lg py-2 pl-11 pr-3 text-sm font-medium transition", on ? "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-400/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
                          <span className="flex-1">{e.txt}</span>
                          {e.tab === "mensajes" && distNoLeidos > 0 && (
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[11px] font-bold text-white">
                              {distNoLeidos > 99 ? "99+" : distNoLeidos}
                            </span>
                          )}
                        </Link>
                      );
                    })
                  : g.id === "finanzas"
                  ? ENLACES_FINANZAS.filter((e) => !e.soloAdmin || can("simulador", "editar")).map((e) => {
                      const on = ruta.startsWith("/admin/finanzas") ? (tabActual ?? (can("simulador", "editar") ? "caja" : "rentabilidad")) === e.tab : e.tab === "simulador" && ruta.startsWith(RUTAS.simulador);
                      return (
                        <Link key={e.tab} href={`/admin/finanzas?tab=${e.tab}`} onClick={() => setAbierto(false)}
                          className={clsx("flex items-center rounded-lg py-2 pl-11 pr-3 text-sm font-medium transition", on ? "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-400/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
                          {e.txt}
                        </Link>
                      );
                    })
                  : g.modulos.map((m) => enlace(m, true))}
              </div>}
            </div>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-4 w-4" /> Ver web pública
        </a>
        <BotonSalir oscuro />
      </div>
    </>
  );

  return (
    <>
      {abierto && (
        <div className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden" onClick={() => setAbierto(false)}>
          <aside className="relative flex h-full w-72 flex-col bg-tinta text-slate-300 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button className="absolute right-3 top-4 rounded p-1 text-slate-400 hover:text-white" onClick={() => setAbierto(false)} aria-label="Cerrar menú"><X /></button>
            {contenido}
          </aside>
        </div>
      )}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/5 bg-tinta text-slate-300 lg:flex">
        {contenido}
      </aside>
    </>
  );
}
