// Matriz de roles y permisos del panel /admin (RBAC).
// Se usa en el servidor (proxy, API) y en el cliente (PermissionsProvider).
// La seguridad real la pone RLS en Supabase; esto decide qué se muestra y a dónde se navega.

export const ROLES = ["ADMIN", "VENDEDOR", "INVERSOR", "MARKETING", "DISTRIBUIDOR"] as const;
export type Rol = (typeof ROLES)[number];

export const MODULOS = [
  "resumen", "inventario", "ventas", "compras", "productos", "simulador", "crm", "chats", "videos", "puntos_venta", "eventos", "anuncios", "material", "envios", "distribuidor", "medios_pago", "usuarios",
] as const;
export type Modulo = (typeof MODULOS)[number];

/** ver · crear · editar · eliminar + permisos especiales:
 *  costos    → ver costos, ganancias y reparto inversor
 *  auditoria → ver "Registrado por" */
export type Accion = "ver" | "crear" | "editar" | "eliminar" | "costos" | "auditoria";

export const RUTAS: Record<Modulo, string> = {
  resumen: "/admin",
  inventario: "/admin/inventario",
  ventas: "/admin/ventas",
  compras: "/admin/compras",
  productos: "/admin/productos",
  simulador: "/admin/simulador",
  crm: "/admin/crm",
  chats: "/admin/chats",
  videos: "/admin/videos",
  puntos_venta: "/admin/puntos-venta",
  eventos: "/admin/eventos",
  anuncios: "/admin/anuncios",
  material: "/admin/material",
  envios: "/admin/envios",
  distribuidor: "/admin/distribuidor",
  medios_pago: "/admin/medios-pago",
  usuarios: "/admin/usuarios",
};

export const NOMBRES_MODULO: Record<Modulo, string> = {
  resumen: "Resumen",
  inventario: "Inventario",
  ventas: "Ventas y caja",
  compras: "Compras y costos",
  productos: "Productos",
  simulador: "Finanzas",
  crm: "Clientes y tiendas",
  chats: "Chats de WhatsApp",
  videos: "Videos",
  puntos_venta: "Puntos de venta",
  eventos: "Eventos",
  anuncios: "Anuncio",
  material: "Material de venta",
  envios: "Tarifas de envío",
  distribuidor: "Distribuidores",
  medios_pago: "Medios de pago",
  usuarios: "Configuración y usuarios",
};

export const NOMBRES_ROL: Record<Rol, string> = {
  ADMIN: "Administrador",
  VENDEDOR: "Vendedor",
  INVERSOR: "Inversor",
  MARKETING: "Marketing",
  DISTRIBUIDOR: "Distribuidor",
};

export const DESCRIPCION_ROL: Record<Rol, string> = {
  ADMIN: "Gerencia / dueño. Acceso total, precios, liquidación de lotes y usuarios.",
  VENDEDOR: "Ventas y reparto en Huancayo / Junín. Registra ventas y degustaciones, responde chats de WhatsApp, ve los medios de pago y pide correcciones, sin ver costos.",
  INVERSOR: "Socio inversionista. Solo lectura de sus lotes asignados.",
  MARKETING: "Marketing / CMS. Gestiona videos, puntos de venta, eventos y el anuncio de la web; sus cambios salen tras la aprobación del administrador. Sin costos ni ventas.",
  DISTRIBUIDOR: "Distribuidor B2B. Hace pedidos del Pack Distribuidor y sigue su estado, escribe al administrador, descarga boletas, facturas y material de venta, y ve dónde pagar. Solo ve sus tiendas asignadas, sin costos internos.",
};

const TODO: Accion[] = ["ver", "crear", "editar", "eliminar", "costos", "auditoria"];
const CRUD: Accion[] = ["ver", "crear", "editar", "eliminar"];

export const MATRIZ: Record<Rol, Partial<Record<Modulo, Accion[]>>> = {
  ADMIN: Object.fromEntries(MODULOS.map((m) => [m, TODO])) as Record<Modulo, Accion[]>,
  VENDEDOR: {
    inventario: ["ver", "crear"], // solo lectura del stock + registrar degustaciones / entregas
    ventas: ["ver", "crear"],     // sus ventas y su arqueo; sin editar ni borrar
    crm: CRUD, // elimina solo negocios sin ventas ni pedidos (lo controla la base, migración 28)
    chats: ["ver", "crear"],    // ver y responder chats de WhatsApp (Kapso)
    puntos_venta: ["ver"],
    medios_pago: ["ver"],       // QR, celulares y cuentas para cobrar
  },
  INVERSOR: {
    resumen: ["ver"],
    simulador: ["ver"],
  },
  MARKETING: {
    videos: CRUD,
    puntos_venta: CRUD,
    eventos: CRUD,
    anuncios: CRUD, // anuncio emergente de la web, con aprobación del ADMIN
    material: CRUD, // material de venta para distribuidores, con aprobación del ADMIN
    crm: ["ver"],
  },
  DISTRIBUIDOR: {
    distribuidor: ["ver"], // sus pedidos, sus tiendas y el cotizador del pack distribuidor
    medios_pago: ["ver"],  // dónde depositar sus pedidos
  },
};

/** Página de inicio propia de cada rol (Mi día, Mi tablero, Mi negocio). La abre cualquier rol. */
export const RUTA_INICIO_ROL = "/admin/inicio";

export const RUTA_INICIAL: Record<Rol, string> = {
  ADMIN: "/admin",
  VENDEDOR: RUTA_INICIO_ROL,
  INVERSOR: "/admin",
  MARKETING: RUTA_INICIO_ROL,
  DISTRIBUIDOR: RUTA_INICIO_ROL,
};

/** Nombres antiguos guardados en la base → rol actual (EDITOR_WEB pasó a llamarse MARKETING). */
const ALIAS_ROL: Record<string, Rol> = { EDITOR_WEB: "MARKETING" };

export function esRol(x: unknown): x is Rol {
  return typeof x === "string" && (ROLES as readonly string[]).includes(x);
}

/** Lee el rol tal como viene de la base, aceptando nombres antiguos. null si no es válido. */
export function normalizarRol(x: unknown): Rol | null {
  if (typeof x !== "string") return null;
  if (esRol(x)) return x;
  return ALIAS_ROL[x] ?? null;
}

export function puede(rol: Rol | null | undefined, modulo: Modulo, accion: Accion = "ver"): boolean {
  if (!rol) return false;
  return MATRIZ[rol]?.[modulo]?.includes(accion) ?? false;
}

export function soloLectura(rol: Rol | null | undefined, modulo: Modulo): boolean {
  return puede(rol, modulo, "ver") && !(["crear", "editar", "eliminar"] as Accion[]).some((a) => puede(rol, modulo, a));
}

export function modulosPermitidos(rol: Rol | null | undefined): Modulo[] {
  return MODULOS.filter((m) => puede(rol, m, "ver"));
}

/** Módulo al que pertenece una ruta de /admin (null si no es del panel) */
export function moduloDeRuta(ruta: string): Modulo | null {
  const limpia = ruta.replace(/\/+$/, "") || "/";
  if (limpia === "/admin") return "resumen";
  if (limpia === "/admin/configuracion" || limpia.startsWith("/admin/configuracion/")) return "usuarios";
  if (limpia === "/admin/finanzas" || limpia.startsWith("/admin/finanzas/")) return "simulador";
  for (const m of MODULOS) {
    const base = RUTAS[m];
    if (m !== "resumen" && (limpia === base || limpia.startsWith(base + "/"))) return m;
  }
  return null;
}

/** ¿Puede el rol abrir esta ruta de /admin? Rutas desconocidas: solo ADMIN. */
export function puedeVerRuta(rol: Rol | null | undefined, ruta: string): boolean {
  if ((ruta.replace(/\/+$/, "") || "/") === RUTA_INICIO_ROL) return Boolean(rol);
  const m = moduloDeRuta(ruta);
  return m ? puede(rol, m, "ver") : rol === "ADMIN";
}

export type PerfilUsuario = {
  id: string; email: string; nombre_completo: string; rol: Rol; activo: boolean;
};

export type LoteAsignado = { id: string; codigo_lote: string };

/** Texto del badge del sidebar, p. ej. "Inversor · LOTE-2 (Solo Lectura)" */
export function etiquetaRol(rol: Rol, lotes: LoteAsignado[] = []): string {
  if (rol === "INVERSOR") {
    const cod = lotes.map((l) => l.codigo_lote).join(", ");
    return `Inversor${cod ? ` · ${cod}` : " · sin lotes"} (Solo Lectura)`;
  }
  return NOMBRES_ROL[rol];
}
