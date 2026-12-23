// Convierte las filas de notificaciones_admin (que arma fn_notificar_cualquier_cambio en la BD)
// en textos que se entienden de un vistazo: quién, qué hizo, sobre qué y qué cambió.

import { rutaPedido } from "./pedidosProveedor.ts";

export type NotificacionBD = {
  usuario_nombre: string | null; usuario_rol: string | null; modulo: string | null;
  accion: string | null; mensaje: string | null; detalle_cambios: string | null;
};

export type TipoAccion = "crear" | "editar" | "eliminar" | "otro";

export type Cambio = { campo: string; antes: string; despues: string; cortado?: boolean };

export type NotificacionLegible = {
  tipo: TipoAccion;
  esSistema: boolean;
  actor: string;          // "Elvis" o "El sistema"
  rol: string;            // "Distribuidor", "Automático"
  frase: string;          // "cambió un pedido de distribuidor"
  referencia: string | null; // nombre del registro, si la BD lo guardó
  seccion: string;        // etiqueta corta del módulo
  cambios: Cambio[];
  /** Texto libre de los avisos automáticos (resumen diario del Asistente FYP) */
  texto?: string;
  /** Botón del aviso: a dónde lleva */
  enlace?: { href: string; txt: string };
};

// modulo (tal como lo escribe la BD) → [etiqueta corta, cómo se nombra un registro]
const MODULOS: Record<string, [string, string]> = {
  "Ventas & Caja": ["Ventas", "una venta"],
  "Inventario & Stock": ["Inventario", "el inventario"],
  "Compras & Costos": ["Compras y gastos", "una compra o gasto"],
  "CRM Tiendas": ["CRM", "una tienda del CRM"],
  "Pedidos Web": ["Pedidos web", "un pedido web"],
  "Web / CMS (Videos)": ["Web · Videos", "un video de la web"],
  "Web / CMS (Puntos)": ["Web · Puntos de venta", "un punto de venta de la web"],
  "Web / CMS (Eventos)": ["Web · Eventos", "un evento de la web"],
  "Usuarios & Permisos": ["Usuarios", "un usuario"],
  "Configuración": ["Configuración", "la configuración"],
  "Dist Pedidos": ["Pedidos de distribuidores", "un pedido de distribuidor"],
  "Dist Mensajes": ["Mensajes de distribuidores", "un mensaje de distribuidor"],
  "Medios Pago": ["Medios de pago", "un medio de pago"],
  "Escalas Precio": ["Precios", "una escala de precio"],
  "Ventas Correcciones": ["Correcciones de ventas", "una corrección de venta"],
  "Admin Usuarios": ["Usuarios", "un administrador"],
  "Resumen de evento": ["Eventos", "el resumen de un evento"],
  "Pedidos a proveedores": ["Pedidos a proveedores", "un pedido a proveedor"],
  "Resumen diario": ["Resumen diario", "el resumen del día"],
  "Cobranza automática": ["Cobranzas", "los recordatorios de cobranza"],
};

const VERBOS: Record<TipoAccion, string> = { crear: "agregó", editar: "cambió", eliminar: "borró", otro: "modificó" };

const ROLES: Record<string, string> = {
  ADMIN: "Administrador", VENDEDOR: "Vendedor", INVERSOR: "Inversor", EDITOR_WEB: "Editor web",
  DISTRIBUIDOR: "Distribuidor", SISTEMA: "Automático", USUARIO: "Usuario",
};

// Nombre visible de cada columna que vigila el trigger
const CAMPOS: Record<string, string> = {
  titular: "Titular", celular: "Celular", qr_fecha: "QR cambiado", banco: "Banco", tipo_cuenta: "Tipo de cuenta", moneda: "Moneda", cuenta: "N.º de cuenta", cci: "CCI",
  nombre: "Nombre", nombre_publico: "Nombre", nombre_negocio: "Negocio", nombre_corto: "Nombre corto", nombre_completo: "Nombre",
  contacto_nombre: "Contacto", cliente_nombre: "Cliente", titulo: "Título", descripcion: "Descripción", etiqueta: "Etiqueta",
  email: "Correo", rol: "Rol", activo: "Visible / activo", aprobado: "Aprobado", estado: "Estado", estado_pago: "Estado de pago",
  rubro: "Rubro", zona: "Zona", departamento: "Departamento", provincia: "Provincia", distrito: "Distrito", direccion: "Dirección",
  referencia: "Referencia", horario: "Horario", google_maps_url: "Google Maps", latitud: "Latitud", longitud: "Longitud",
  imagen_url: "Imagen", video_url: "Video", thumbnail_url: "Miniatura", sabores_disponibles: "Sabores", orden: "Orden",
  whatsapp: "WhatsApp", tiene_roll_screen: "Tiene roll screen", cantidad_volantes: "Volantes", proximo_seguimiento: "Próximo seguimiento",
  notas: "Notas", nota: "Nota", fecha: "Fecha", fecha_fin: "Fecha fin", hora: "Hora", tipo: "Tipo", lugar: "Lugar", ciudad: "Ciudad", mapa: "Mapa",
  numero: "N.º", packs: "Packs", cajas: "Cajas", precio_caja: "Precio por caja", total: "Total", comprobante_tipo: "Comprobante",
  documento: "Documento", razon_social: "Razón social", entrega: "Entrega", destino: "Destino", agencia: "Agencia",
  codigo_seguimiento: "Código de seguimiento", costo_envio: "Costo de envío", texto: "Mensaje", leido: "Leído",
  sku: "SKU", marca: "Marca", fabricante: "Fabricante", categoria: "Categoría", presentacion: "Presentación", color_hex: "Color",
  unidades_por_caja: "Unidades por caja", stock_inicial: "Stock inicial", stock_minimo: "Stock mínimo", incluido_en_pack4: "En pack de 4",
  precio_distribuidor_caja: "Precio distribuidor (caja)", precio_sugerido_unidad: "Precio sugerido (unidad)", minimo_cajas_distribuidor: "Mínimo de cajas",
  canal: "Canal", es_pack_4: "Pack de 4", cantidad_packs: "Packs", pack_productos: "Sabores del pack", cantidad_unidades: "Unidades",
  precio_unitario: "Precio unitario", total_cobrado: "Total cobrado", costo_unitario: "Costo unitario", medio_pago: "Medio de pago",
  vendedor: "Vendedor", motivo: "Motivo", cantidad: "Cantidad", respuesta: "Respuesta", codigo_lote: "Lote", proveedor: "Proveedor",
  factura_ref: "Factura", tipo_cambio: "Tipo de cambio", flete_total_pen: "Flete (S/)", transportista: "Transportista", guia_ref: "Guía",
  concepto: "Concepto", tipo_costo: "Tipo de costo", monto_presupuestado: "Presupuestado", monto_real: "Monto real", comprobante: "Comprobante",
  codigo: "Código", precio_lata: "Precio por lata", latas_por_venta: "Latas por venta", es_b2b: "Para negocios", incluye_parante: "Incluye parante",
  tipo_cambio_actual: "Tipo de cambio", porcentaje_inversor: "% inversor", porcentaje_gestor: "% gestor", whatsapp_oficial: "WhatsApp oficial",
  precio_simulado: "Precio simulado", igv: "IGV", stock_minimo_default: "Stock mínimo", ubicacion: "Ubicación", tipo_fuente: "Fuente del video",
};

// Columnas técnicas que no le dicen nada a una persona
const OCULTOS = /(^|_)id$|_path$|^updated_at$|^created_at$|^resuelto_at$|^de_admin$/;
const CAMPOS_ENUM = /^(estado|estado_pago|rol|tipo|canal|medio_pago|comprobante_tipo|entrega|tipo_costo|categoria|tipo_fuente|ubicacion)$/;

export function tipoAccion(accion: string | null): TipoAccion {
  const a = (accion ?? "").toUpperCase();
  if (a.startsWith("CRE") || a === "INSERT") return "crear";
  if (a.startsWith("ELI") || a === "DELETE") return "eliminar";
  if (a.startsWith("EDI") || a === "UPDATE") return "editar";
  return "otro";
}

function nombreCampo(k: string) {
  if (CAMPOS[k]) return CAMPOS[k];
  const t = k.replace(/_/g, " ");
  return t.charAt(0).toUpperCase() + t.slice(1);
}

const capitalizar = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

/** Valor tal como lo verá una persona: Sí/No, fechas cortas, estados sin mayúsculas, imágenes sin URL larga */
export function valorLegible(campo: string, v: string): string {
  if (v === "vacío" || v === "") return "vacío";
  if (v === "true") return "Sí";
  if (v === "false") return "No";
  if (/^https?:\/\//.test(v)) return /maps|goo\.gl/.test(v) ? "enlace de mapa" : /_url$/.test(campo) && campo !== "google_maps_url" ? "archivo" : "enlace";
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) {
    const [a, m, d] = v.split("-").map(Number);
    return new Date(a, m - 1, d).toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric" });
  }
  if (/^\d{4}-\d{2}-\d{2}T/.test(v)) {
    const f = new Date(v);
    if (!isNaN(f.getTime())) return f.toLocaleString("es-PE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }
  if (CAMPOS_ENUM.test(campo) && /^[A-Z0-9_ ]+$/.test(v)) {
    return ROLES[v] && campo === "rol" ? ROLES[v] : capitalizar(v.replace(/_/g, " "));
  }
  if (v.startsWith("[") || v.startsWith("{")) {
    try {
      const j = JSON.parse(v);
      if (Array.isArray(j)) return j.length ? j.map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x))).join(", ") : "ninguno";
    } catch { /* se deja como texto */ }
  }
  return v;
}

/** "estado: RECIBIDO → CANCELADO | notas: vacío → hola" → lista de cambios legibles */
export function parsearCambios(detalle: string | null): Cambio[] {
  if (!detalle) return [];
  // Las filas antiguas se cortaban en 240 letras sin aviso; las nuevas terminan en "…" si se cortan
  const recortado = detalle.endsWith("…") || (detalle.length >= 238 && detalle.length <= 240);
  if (detalle.endsWith("…")) detalle = detalle.slice(0, -1);
  const partes: { k: string; v: string }[] = [];
  for (const trozo of detalle.split(" | ")) {
    const m = /^([a-z][a-z0-9_]*): ([\s\S]*)$/.exec(trozo);
    if (m) partes.push({ k: m[1], v: m[2] });
    else if (partes.length) partes[partes.length - 1].v += " | " + trozo; // el valor traía " | "
  }
  const cambios: Cambio[] = [];
  partes.forEach(({ k, v }, i) => {
    if (OCULTOS.test(k)) return;
    const flecha = v.indexOf(" → ");
    const antes = flecha >= 0 ? v.slice(0, flecha) : v;
    const despues = flecha >= 0 ? v.slice(flecha + 3) : "";
    const cortado = recortado && i === partes.length - 1;
    cambios.push({
      campo: nombreCampo(k),
      antes: valorLegible(k, antes),
      despues: flecha >= 0 ? valorLegible(k, despues) : "…",
      ...(cortado ? { cortado: true } : {}),
    });
  });
  return cambios;
}

/** Nombre del registro que la BD pone entre paréntesis al final del mensaje */
export function referencia(mensaje: string | null, modulo: string | null): string | null {
  if (!mensaje) return null;
  let resto = mensaje;
  if (modulo) {
    const i = mensaje.indexOf(modulo);
    if (i >= 0) resto = mensaje.slice(i + modulo.length);
  }
  const m = /^\s*\((.+)\)\s*$/.exec(resto);
  return m ? m[1].trim() : null;
}

export function legible(n: NotificacionBD): NotificacionLegible {
  if ((n.accion ?? "").toUpperCase() === "AVISO") {
    // Avisos que escribe la automatización: la frase viene lista en "mensaje"
    const [seccion] = MODULOS[n.modulo ?? ""] ?? [n.modulo ?? "Panel"];
    const pedido = n.modulo === "Pedidos a proveedores" ? n.mensaje?.match(/PED-\d{6}-\d{6}/)?.[0] : undefined;
    return {
      tipo: "otro", esSistema: true, actor: n.usuario_nombre || "El sistema", rol: "Automático",
      frase: n.mensaje ?? "dejó un aviso", referencia: null, seccion, cambios: [],
      texto: n.detalle_cambios ?? undefined,
      ...(pedido ? { enlace: { href: rutaPedido(pedido), txt: "Ver y enviar por WhatsApp" } } : {}),
    };
  }
  const tipo = tipoAccion(n.accion);
  const esSistema = (n.usuario_rol ?? "").toUpperCase() === "SISTEMA" || !n.usuario_nombre;
  const [seccion, objeto] = MODULOS[n.modulo ?? ""] ?? [n.modulo ?? "Panel", `un registro en ${n.modulo ?? "el panel"}`];
  const rolBD = (n.usuario_rol ?? "").toUpperCase();
  return {
    tipo,
    esSistema,
    actor: esSistema ? "El sistema" : n.usuario_nombre!,
    rol: ROLES[rolBD] ?? (rolBD ? capitalizar(rolBD.replace(/_/g, " ")) : ""),
    frase: `${VERBOS[tipo]} ${objeto}`,
    referencia: referencia(n.mensaje, n.modulo),
    seccion,
    cambios: tipo === "editar" ? parsearCambios(n.detalle_cambios) : [],
  };
}

/** Encabezado del grupo por día: Hoy, Ayer o la fecha */
export function grupoDia(iso: string, ahora = new Date()): string {
  const f = new Date(iso);
  const dia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const dif = Math.round((dia(ahora) - dia(f)) / 86400000);
  if (dif <= 0) return "Hoy";
  if (dif === 1) return "Ayer";
  if (dif < 7) return capitalizar(f.toLocaleDateString("es-PE", { weekday: "long" }));
  return f.toLocaleDateString("es-PE", { day: "numeric", month: "long" });
}

/** Hora corta: "hace 5 min" si es reciente, si no la hora del día */
export function horaCorta(iso: string, ahora = new Date()): string {
  const s = Math.max(0, (ahora.getTime() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "ahora";
  if (s < 3600) return `hace ${Math.floor(s / 60)} min`;
  if (s < 6 * 3600) return `hace ${Math.floor(s / 3600)} h`;
  return new Date(iso).toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
}
