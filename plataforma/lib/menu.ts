// Menú principal del panel, armado para cada rol. Cada rol ve sus propios grupos con
// nombres de su día a día; los permisos reales siguen en lib/permisos.ts y en RLS.
import { puede, type Accion, type Modulo, type Rol } from "./permisos.ts";

export type IconoMenu =
  | "inicio" | "resumen" | "operaciones" | "finanzas" | "clientes" | "distribucion" | "productos" | "eventos" | "web" | "config"
  | "rapida" | "vender" | "inversion" | "contenido" | "pedidos" | "mensajes" | "negocio" | "pagos";

export type ItemMenu = { txt: string; href: string; modulo: Modulo | null; accion?: Accion; insignia?: "chats" | "dist"; soloEditar?: boolean; claves?: string };
export type GrupoMenu = { id: string; titulo: string; icono: IconoMenu; color: string; items: ItemMenu[]; directo?: boolean; zona?: string };

const INICIO_ROL: ItemMenu = { txt: "Mi inicio", href: "/admin/inicio", modulo: null };

const RULETA: ItemMenu = { txt: "Ruleta de premios", href: "/admin/eventos/ruleta", modulo: "eventos", claves: "sorteo ganador regalo girar juego" };

const VENTA_RAPIDA: GrupoMenu = {
  id: "rapida", titulo: "Venta rápida", icono: "rapida", color: "from-yellow-300 to-orange-500", directo: true,
  items: [{ txt: "Venta rápida", href: "/admin/ventas/rapida", modulo: "ventas", accion: "crear" }],
};

const MEDIOS_PAGO: GrupoMenu = {
  id: "pagos", titulo: "Medios de pago", icono: "pagos", color: "from-cyan-400 to-cyan-700", directo: true,
  items: [{ txt: "Medios de pago", href: "/admin/medios-pago", modulo: "medios_pago", claves: "yape plin qr banco cuenta cci deposito transferencia cobrar" }],
};

const MENUS: Record<Rol, GrupoMenu[]> = {
  ADMIN: [
    { id: "inicio", titulo: "Resumen", icono: "resumen", color: "from-amber-300 to-amber-600", directo: true, items: [{ txt: "Resumen", href: "/admin", modulo: "resumen" }] },
    VENTA_RAPIDA,
    { id: "operaciones", titulo: "Operaciones", icono: "operaciones", color: "from-sky-400 to-sky-600", zona: "Día a día", items: [
      { txt: "Nueva venta", href: "/admin/ventas", modulo: "ventas", claves: "registrar caja arqueo cobrar" },
      { txt: "Historial de ventas", href: "/admin/ventas?tab=historial", modulo: "ventas", claves: "ventas y caja lista editar eliminar por cobrar excel pdf" },
      { txt: "Inventario", href: "/admin/inventario", modulo: "inventario" },
      { txt: "Compras y costos", href: "/admin/compras", modulo: "compras" },
    ] },
    { id: "productos", titulo: "Productos", icono: "productos", color: "from-teal-400 to-teal-600", items: [
      { txt: "Marcas", href: "/admin/productos?tab=marcas", modulo: "productos" },
      { txt: "Catálogo", href: "/admin/productos?tab=catalogo", modulo: "productos" },
      { txt: "Proveedores", href: "/admin/productos?tab=proveedores", modulo: "productos" },
      { txt: "Pedidos a proveedores", href: "/admin/productos?tab=pedidos", modulo: "productos" },
    ] },
    { id: "clientes", titulo: "Clientes", icono: "clientes", color: "from-rose-400 to-rose-600", items: [
      { txt: "Tiendas", href: "/admin/crm?tab=tiendas", modulo: "crm" },
      { txt: "Clientes directos", href: "/admin/crm?tab=directos", modulo: "crm" },
      { txt: "Chats de WhatsApp", href: "/admin/chats", modulo: "chats", insignia: "chats" },
      { txt: "Cotizador", href: "/admin/crm?tab=cotizador", modulo: "crm" },
      { txt: "Cobranzas", href: "/admin/crm?tab=cobranzas", modulo: "crm", accion: "crear" },
    ] },
    { id: "distribuidores", titulo: "Distribuidores", icono: "distribucion", color: "from-indigo-400 to-indigo-600", items: [
      { txt: "Pedidos", href: "/admin/distribuidor?tab=pedidos", modulo: "distribuidor" },
      { txt: "Mensajes", href: "/admin/distribuidor?tab=mensajes", modulo: "distribuidor", insignia: "dist" },
      { txt: "Avisos", href: "/admin/distribuidor?tab=avisos", modulo: "distribuidor" },
      { txt: "Material de venta", href: "/admin/material", modulo: "material" },
    ] },
    { id: "eventos", titulo: "Eventos", icono: "eventos", color: "from-fuchsia-400 to-pink-600", items: [
      { txt: "Calendario", href: "/admin/eventos", modulo: "eventos" },
      RULETA,
      { txt: "Videos de eventos", href: "/admin/videos?tab=eventos", modulo: "videos" },
    ] },
    { id: "finanzas", titulo: "Finanzas", icono: "finanzas", color: "from-emerald-400 to-emerald-600", zona: "Administrar", items: [
      { txt: "Flujo de caja", href: "/admin/finanzas?tab=caja", modulo: "simulador", soloEditar: true },
      { txt: "Rentabilidad", href: "/admin/finanzas?tab=rentabilidad", modulo: "simulador" },
      { txt: "Liquidación", href: "/admin/finanzas?tab=liquidacion", modulo: "simulador" },
      { txt: "Precios y simulador", href: "/admin/finanzas?tab=simulador", modulo: "simulador" },
    ] },
    MEDIOS_PAGO,
    { id: "web", titulo: "Página web", icono: "web", color: "from-violet-400 to-violet-600", items: [
      { txt: "Videos de la web", href: "/admin/videos", modulo: "videos" },
      { txt: "TikTok", href: "/admin/videos/tiktok", modulo: "videos" },
      { txt: "Puntos de venta", href: "/admin/puntos-venta", modulo: "puntos_venta" },
      { txt: "Anuncio", href: "/admin/anuncios", modulo: "anuncios" },
      { txt: "Tarifas de envío", href: "/admin/envios", modulo: "envios" },
    ] },
    { id: "config", titulo: "Configuración", icono: "config", color: "from-amber-400 to-orange-500", items: [
      { txt: "Empresa", href: "/admin/configuracion?tab=empresa", modulo: "usuarios" },
      { txt: "Usuarios y permisos", href: "/admin/usuarios", modulo: "usuarios" },
      { txt: "Historial de cambios", href: "/admin/configuracion?tab=historial", modulo: "usuarios" },
      { txt: "Respaldo", href: "/admin/configuracion?tab=respaldo", modulo: "usuarios" },
    ] },
  ],
  VENDEDOR: [
    { id: "inicio", titulo: "Mi día", icono: "inicio", color: "from-amber-300 to-amber-600", directo: true, items: [{ ...INICIO_ROL, txt: "Mi día" }] },
    VENTA_RAPIDA,
    { id: "vender", titulo: "Vender", icono: "vender", color: "from-emerald-400 to-emerald-600", items: [
      { txt: "Nueva venta", href: "/admin/ventas", modulo: "ventas", claves: "registrar caja arqueo cobrar" },
      { txt: "Historial de ventas", href: "/admin/ventas?tab=historial", modulo: "ventas", claves: "ventas y caja lista editar eliminar por cobrar excel pdf" },
      { txt: "Cotizador", href: "/admin/crm?tab=cotizador", modulo: "crm" },
      { txt: "Stock disponible", href: "/admin/inventario", modulo: "inventario" },
    ] },
    MEDIOS_PAGO,
    { id: "clientes", titulo: "Mis clientes", icono: "clientes", color: "from-rose-400 to-rose-600", items: [
      { txt: "Chats de WhatsApp", href: "/admin/chats", modulo: "chats", insignia: "chats" },
      { txt: "Tiendas", href: "/admin/crm?tab=tiendas", modulo: "crm" },
      { txt: "Cobranzas", href: "/admin/crm?tab=cobranzas", modulo: "crm", accion: "crear" },
      { txt: "Clientes directos", href: "/admin/crm?tab=directos", modulo: "crm" },
    ] },
    { id: "web", titulo: "Consultas", icono: "web", color: "from-violet-400 to-violet-600", items: [
      { txt: "Puntos de venta", href: "/admin/puntos-venta", modulo: "puntos_venta" },
    ] },
  ],
  INVERSOR: [
    { id: "inicio", titulo: "Mi inversión", icono: "inversion", color: "from-amber-300 to-amber-600", directo: true, items: [{ txt: "Mi inversión", href: "/admin", modulo: "resumen" }] },
    { id: "finanzas", titulo: "Reportes", icono: "finanzas", color: "from-emerald-400 to-emerald-600", items: [
      { txt: "Rentabilidad", href: "/admin/finanzas?tab=rentabilidad", modulo: "simulador" },
      { txt: "Simulador", href: "/admin/finanzas?tab=simulador", modulo: "simulador" },
      { txt: "Liquidación", href: "/admin/finanzas?tab=liquidacion", modulo: "simulador" },
    ] },
  ],
  MARKETING: [
    { id: "inicio", titulo: "Mi tablero", icono: "inicio", color: "from-amber-300 to-amber-600", directo: true, items: [{ ...INICIO_ROL, txt: "Mi tablero" }] },
    { id: "contenido", titulo: "Contenido", icono: "contenido", color: "from-fuchsia-400 to-violet-600", items: [
      { txt: "TikTok", href: "/admin/videos/tiktok", modulo: "videos" },
      { txt: "Videos de la web", href: "/admin/videos", modulo: "videos" },
      { txt: "Anuncio", href: "/admin/anuncios", modulo: "anuncios" },
    ] },
    { id: "web", titulo: "Web y eventos", icono: "web", color: "from-sky-400 to-sky-600", items: [
      { txt: "Eventos", href: "/admin/eventos", modulo: "eventos" },
      RULETA,
      { txt: "Puntos de venta", href: "/admin/puntos-venta", modulo: "puntos_venta" },
    ] },
    { id: "distribucion", titulo: "Ventas y marca", icono: "negocio", color: "from-rose-400 to-rose-600", items: [
      { txt: "Material para distribuidores", href: "/admin/material", modulo: "material" },
      { txt: "Tiendas", href: "/admin/crm?tab=tiendas", modulo: "crm" },
    ] },
  ],
  DISTRIBUIDOR: [
    { id: "inicio", titulo: "Mi negocio", icono: "inicio", color: "from-amber-300 to-amber-600", directo: true, items: [{ ...INICIO_ROL, txt: "Mi negocio" }] },
    { id: "pedidos", titulo: "Pedidos", icono: "pedidos", color: "from-indigo-400 to-indigo-600", items: [
      { txt: "Nuevo pedido", href: "/admin/distribuidor?tab=nuevo", modulo: "distribuidor" },
      { txt: "Mis pedidos", href: "/admin/distribuidor?tab=pedidos", modulo: "distribuidor" },
      { txt: "Documentos", href: "/admin/distribuidor?tab=documentos", modulo: "distribuidor" },
    ] },
    MEDIOS_PAGO,
    { id: "ventas", titulo: "Vender más", icono: "vender", color: "from-emerald-400 to-emerald-600", items: [
      { txt: "Mis tiendas", href: "/admin/distribuidor?tab=tiendas", modulo: "distribuidor" },
      { txt: "Mi margen", href: "/admin/distribuidor?tab=margen", modulo: "distribuidor" },
      { txt: "Material de venta", href: "/admin/distribuidor?tab=material", modulo: "distribuidor" },
    ] },
    { id: "mensajes", titulo: "Mensajes", icono: "mensajes", color: "from-rose-400 to-rose-600", directo: true, items: [
      { txt: "Mensajes", href: "/admin/distribuidor?tab=mensajes", modulo: "distribuidor", insignia: "dist" },
    ] },
  ],
};

/** Menú del rol, sin los enlaces que su matriz de permisos no deja abrir. */
export function menuDeRol(rol: Rol): GrupoMenu[] {
  return MENUS[rol]
    .map((g) => ({ ...g, items: g.items.filter((i) => !i.modulo || (puede(rol, i.modulo, i.accion ?? "ver") && (!i.soloEditar || puede(rol, i.modulo, "editar")))) }))
    .filter((g) => g.items.length > 0);
}

export type AccesoMovil = { txt: string; href: string; icono: IconoMenu };
// Lo que cada rol más usa, para la barra de abajo en celular. El resto se abre desde "Menú".
const ACCESOS: Record<Rol, AccesoMovil[]> = {
  ADMIN: [
    { txt: "Resumen", href: "/admin", icono: "resumen" }, { txt: "Ventas", href: "/admin/ventas", icono: "vender" },
    { txt: "Rápida", href: "/admin/ventas/rapida", icono: "rapida" }, { txt: "Tiendas", href: "/admin/crm?tab=tiendas", icono: "negocio" },
  ],
  VENDEDOR: [
    { txt: "Mi día", href: "/admin/inicio", icono: "inicio" }, { txt: "Ventas", href: "/admin/ventas", icono: "vender" },
    { txt: "Rápida", href: "/admin/ventas/rapida", icono: "rapida" }, { txt: "Chats", href: "/admin/chats", icono: "mensajes" },
  ],
  INVERSOR: [
    { txt: "Inversión", href: "/admin", icono: "inversion" }, { txt: "Rentabilidad", href: "/admin/finanzas?tab=rentabilidad", icono: "resumen" },
    { txt: "Liquidación", href: "/admin/finanzas?tab=liquidacion", icono: "finanzas" },
  ],
  MARKETING: [
    { txt: "Tablero", href: "/admin/inicio", icono: "inicio" }, { txt: "TikTok", href: "/admin/videos/tiktok", icono: "contenido" },
    { txt: "Eventos", href: "/admin/eventos", icono: "eventos" },
  ],
  DISTRIBUIDOR: [
    { txt: "Inicio", href: "/admin/inicio", icono: "inicio" }, { txt: "Pedir", href: "/admin/distribuidor?tab=nuevo", icono: "vender" },
    { txt: "Pedidos", href: "/admin/distribuidor?tab=pedidos", icono: "pedidos" }, { txt: "Mensajes", href: "/admin/distribuidor?tab=mensajes", icono: "mensajes" },
  ],
};
export const accesosMovil = (rol: Rol): AccesoMovil[] => ACCESOS[rol];

// Pestaña que abre cada página cuando la URL no trae ?tab=
const TAB_POR_DEFECTO: Record<string, (rol: Rol) => string> = {
  "/admin/crm": () => "tiendas",
  "/admin/productos": () => "marcas",
  "/admin/distribuidor": () => "pedidos",
  "/admin/configuracion": () => "empresa",
  "/admin/finanzas": (rol) => (puede(rol, "simulador", "editar") ? "caja" : "rentabilidad"),
};

/** href del menú que corresponde a la página actual (el más específico). */
export function enlaceActivo(grupos: GrupoMenu[], ruta: string, tab: string | null, rol: Rol): string | null {
  const limpia = ruta.replace(/\/+$/, "") || "/";
  let mejor: { href: string; largo: number } | null = null;
  for (const g of grupos) for (const i of g.items) {
    const [base, query] = i.href.split("?");
    const coincide = base === "/admin" || base === "/admin/inicio" ? limpia === base : limpia === base || limpia.startsWith(base + "/");
    if (!coincide) continue;
    if (query) {
      const quiere = new URLSearchParams(query).get("tab");
      const actual = tab ?? TAB_POR_DEFECTO[base]?.(rol) ?? null;
      if (quiere !== actual) continue;
    }
    const largo = base.length + (query ? 1 : 0);
    if (!mejor || largo > mejor.largo) mejor = { href: i.href, largo };
  }
  // El simulador antiguo vive en /admin/simulador: se marca como "Simulador"
  if (!mejor && limpia.startsWith("/admin/simulador")) {
    const sim = grupos.flatMap((g) => g.items).find((i) => i.href.includes("tab=simulador"));
    if (sim) return sim.href;
  }
  return mejor?.href ?? null;
}
