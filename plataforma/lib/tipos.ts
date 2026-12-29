export type Producto = {
  id: string; sku: string; nombre: string; nombre_corto: string | null; marca: string;
  fabricante: string | null; categoria: string; presentacion: string | null; descripcion: string | null;
  color_hex: string; unidades_por_caja: number; imagen_url: string | null; stock_inicial: number;
  stock_minimo: number | null; incluido_en_pack4: boolean; orden: number; activo: boolean;
  /** Migración 14: precios para distribuidores (null → escala DISTRIBUIDOR / UNIDAD) */
  precio_distribuidor_caja?: number | null; precio_sugerido_unidad?: number | null; minimo_cajas_distribuidor?: number;
};

export type StockFila = {
  id: string; sku: string; nombre: string; nombre_corto: string | null; marca: string; color_hex: string;
  imagen_url: string | null; unidades_por_caja: number; incluido_en_pack4: boolean; activo: boolean; orden: number;
  stock_inicial: number; entradas_lotes: number; salidas_individuales: number; salidas_pack: number;
  degustaciones: number; mermas: number; ajustes: number; stock_actual: number; stock_minimo: number;
  costo_promedio_lata: number | null; cajas_equivalentes: number; valor_stock_costo: number;
  estado: "OK" | "STOCK BAJO" | "AGOTADO";
  /** Vienen de productos (ver lib/consultas.ts) */
  fabricante?: string | null; precio_sugerido_unidad?: number | null; precio_distribuidor_caja?: number | null;
};

export type Escala = {
  id: string; codigo: string; nombre: string; descripcion: string | null; precio_lata: number;
  latas_por_venta: number; es_b2b: boolean; incluye_parante: boolean; nota: string | null; orden: number; activo: boolean;
};

export type Configuracion = {
  id: number; tipo_cambio_actual: number; porcentaje_inversor: number; porcentaje_gestor: number;
  whatsapp_oficial: string; unidades_por_caja: number; precio_simulado: number; igv: number;
  stock_minimo_default: number;
  /** Migración 19. Solo existe la clave si la columna ya está en la base. */
  meta_ventas_mes?: number | null;
};

export type Dashboard = {
  stock_total_latas: number; stock_total_cajas: number; valor_stock_costo: number; packs_armables: number;
  sabores_alerta: number; cuello_botella: string | null; ventas_total: number; cobrado: number; por_cobrar: number;
  costo_vendido: number; latas_vendidas: number; num_ventas: number; gastos_operativos: number;
  inversion_mercaderia: number; inversion_total: number; saldo_por_recuperar: number; pct_recuperado: number | null;
  utilidad_neta: number; utilidad_inversor: number; utilidad_gestor: number;
};

export type VentaDetalle = {
  id: string; fecha: string; cliente_nombre: string | null; crm_cliente_id: string | null; canal: string;
  es_pack_4: boolean; producto_id: string | null; cantidad_packs: number | null; cantidad_unidades: number;
  precio_unitario: number; total_cobrado: number; costo_unitario: number | null; medio_pago: string;
  estado_pago: "Pagado" | "Pendiente"; lote_id: string | null; vendedor: string | null; notas: string | null;
  producto: string; sku: string | null; color_hex: string | null; codigo_lote: string | null;
  costo_aplicado: number; ganancia: number; parte_inversor: number; parte_gestor: number; grupo_pago: string;
  registrado_por?: string | null; registrado_por_nombre?: string | null;
};

export type Lote = {
  id: string; codigo_lote: string; fecha: string; proveedor: string; factura_ref: string | null;
  tipo_cambio: number; flete_total_pen: number; transportista: string | null; guia_ref: string | null; notas: string | null;
};

export type LoteResumen = Lote & {
  cajas: number; latas: number; total_usd: number; mercaderia_pen: number; otros_fisicos_pen: number;
  nivel_a_pen: number; nivel_b_pen: number; nivel_b_ppto: number; nivel_c_pen: number; nivel_c_ppto: number;
  inversion_integral_pen: number; precio_caja_usd_prom: number | null; flete_por_caja_pen: number | null;
  costo_lata_fisico: number | null; costo_lata_integral: number | null; lote_anterior: string | null;
  precio_caja_usd_anterior: number | null; var_precio_caja_pct: number | null;
  flete_por_caja_anterior: number | null; var_flete_pct: number | null;
};

export type LoteCosto = {
  detalle_id: string; lote_id: string; codigo_lote: string; producto_id: string; sku: string; producto: string;
  color_hex: string; cajas: number; latas: number; costo_caja_usd: number; costo_caja_usd_base: number;
  total_usd: number; tipo_cambio: number; mercaderia_pen: number; flete_prorrateado_pen: number;
  costo_fisico_pen: number; costo_caja_puesto_pen: number; costo_lata_puesto_pen: number;
};

export type Gasto = {
  id: string; lote_id: string | null; fecha: string; concepto: string; categoria: string;
  tipo_costo: "FISICO" | "RECURRENTE" | "UNICO"; monto_presupuestado: number; monto_real: number;
  medio_pago: string | null; comprobante: string | null; notas: string | null;
  /** Migración 21: marca del contenido (POSSMEI…). null = general */
  marca?: string | null;
};

export type AjusteStock = {
  id: string; fecha: string; producto_id: string; tipo: "DEGUSTACION" | "MERMA" | "AJUSTE"; cantidad: number; motivo: string | null;
  registrado_por?: string | null; registrado?: { nombre_completo: string } | null;
};

/** Liquidación de un lote (vista v_liquidacion_lotes; el INVERSOR solo ve sus lotes) */
export type LiquidacionLote = {
  id: string; codigo_lote: string; fecha: string; cajas: number; latas: number;
  nivel_a_pen: number; nivel_b_pen: number; nivel_c_pen: number; inversion_integral_pen: number;
  ventas_total: number; cobrado: number; por_cobrar: number; costo_vendido: number; latas_vendidas: number; num_ventas: number;
  utilidad_neta: number; saldo_por_recuperar: number; pct_recuperado: number | null;
  utilidad_inversor: number; utilidad_gestor: number;
};

export type CrmCliente = {
  id: string; nombre_negocio: string; contacto_nombre: string | null; rubro: string | null; distrito: string | null;
  direccion: string | null; whatsapp: string | null; estado: string; tiene_roll_screen: boolean;
  cantidad_volantes: number; proximo_seguimiento: string | null; notas: string | null;
};

export type CrmResumen = CrmCliente & {
  total_comprado: number; latas_compradas: number; cajas_compradas: number; por_cobrar: number;
  ultima_compra: string | null; num_compras: number; punto_venta_id: string | null; punto_venta_activo: boolean | null;
};

export type PuntoVenta = {
  id: string; crm_cliente_id: string | null; nombre_publico: string; rubro: string | null; zona: string;
  departamento: string; provincia: string | null; distrito: string | null; etiqueta: string | null;
  direccion: string | null; referencia: string | null; horario: string | null; google_maps_url: string | null;
  latitud: number | null; longitud: number | null; imagen_url: string | null; imagen_path: string | null;
  sabores_disponibles: string[]; orden: number; activo: boolean; aprobado?: boolean;
};

export type Video = {
  id: string; titulo: string; descripcion: string | null; etiqueta: string | null;
  tipo_fuente: "ARCHIVO_MP4" | "URL_EXTERNA"; video_url: string; video_path: string | null;
  thumbnail_url: string | null; thumbnail_path: string | null;
  ubicacion: "PORTADA_HERO" | "GALERIA_SABORES" | "FERIAS_EVENTOS" | "TIKTOK"; orden: number; activo: boolean; aprobado?: boolean;
  /** Solo para ubicacion TIKTOK (ver lib/tiktok.ts). */
  tiktok?: import("./tiktok.ts").DatosTikTok | null;
  /** Migración 21: marca del contenido (POSSMEI…). null = general */
  marca?: string | null;
};

export type EventoWeb = {
  id: string; fecha: string; fecha_fin: string | null; hora: string | null; nombre: string; tipo: string | null;
  lugar: string | null; ciudad: string | null; mapa: string | null; nota: string | null; activo: boolean; aprobado?: boolean;
  /** Migración 21: marca del contenido (POSSMEI…). null = general */
  marca?: string | null;
};
export type AnuncioWeb = {
  id: string; titulo: string; imagen_url: string; imagen_path: string | null; enlace: string | null;
  desde: string | null; hasta: string | null; frecuencia: "VISITA" | "UNA_VEZ"; activo: boolean; aprobado?: boolean; created_at: string;
  tipo?: "IMAGEN" | "VIDEO"; video_url?: string | null; video_path?: string | null; formato?: FormatoAnuncio;
  /** Migración 21: marca del contenido (POSSMEI…). null = general */
  marca?: string | null;
};
export const FORMATOS_ANUNCIO = ["AUTO", "9:16", "4:3", "1:1"] as const;
export type FormatoAnuncio = (typeof FORMATOS_ANUNCIO)[number];
export const TIPOS_EVENTO = ["Feria", "Activación", "Degustación", "Fiesta", "Evento universitario", "Evento corporativo"] as const;

export const CANALES = ["Público Directo El Tambo", "Pack 4 Sabores", "Tienda Aliada / Mayorista", "Feria / Evento"] as const;
export const ENTREGAS = ["Agencia Shalom", "Agencia Marvisur", "Delivery local", "Recojo en tienda", "Otra agencia"] as const;
export const MEDIOS_PAGO = ["Yape", "Plin", "Efectivo", "Transferencia BCP"] as const;
export const ESTADOS_CRM = ["Prospecto", "Muestra Entregada", "Cliente Activo", "Inactivo"] as const;
export const RUBROS = ["Cafetería", "Minimarket", "Comida Asiática", "Skincare", "Restobar", "Tienda Temática", "Distribuidor", "Evento", "Otro"] as const;
export const ZONAS = ["El Tambo", "Huancayo Centro", "Chupaca", "Provincias de Junín"] as const;
export const UBICACIONES: Record<Video["ubicacion"], string> = {
  PORTADA_HERO: "Portada Hero (no se muestra en la web actual)",
  GALERIA_SABORES: "página Popping Jacky",
  FERIAS_EVENTOS: "portada",
  TIKTOK: "TikTok (no se muestra en la web)",
};
export const TIPOS_COSTO: Record<Gasto["tipo_costo"], string> = {
  FISICO: "Productos y flete (nivel A)",
  RECURRENTE: "Gastos de operación (nivel B)",
  UNICO: "Gastos únicos (nivel C)",
};
export const CATEGORIAS_GASTO = [
  "Marketing Digital", "Publicidad Física BTL", "Software y Contabilidad", "Logística y Flete",
  "Ferias y Eventos", "Movilidad y Reparto", "Alquiler", "Servicios (luz, agua, internet)",
  "Útiles y Empaques", "Personal", "Otros Gastos",
] as const;
