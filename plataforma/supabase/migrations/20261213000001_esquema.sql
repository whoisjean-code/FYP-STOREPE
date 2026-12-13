-- =====================================================================
-- FYP STORE · ERP + CMS
-- Migración 1: tablas base
-- Réplica de "POPPING JACKY.xlsm" (hojas Ventas, Compras, Gastos, Stock,
-- Clientes, Precios, Config) + CMS de videos y puntos de venta.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Usuarios con acceso al panel /admin (por correo de Supabase Auth)
-- ---------------------------------------------------------------------
create table public.admin_usuarios (
  email       text primary key check (email = lower(email)),
  nombre      text,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 10. Configuración global (una sola fila, id = 1)
-- ---------------------------------------------------------------------
create table public.configuracion_sistema (
  id                    smallint primary key default 1 check (id = 1),
  tipo_cambio_actual    numeric(8,4)  not null default 3.45 check (tipo_cambio_actual > 0),
  porcentaje_inversor   numeric(5,2)  not null default 20  check (porcentaje_inversor between 0 and 100),
  porcentaje_gestor     numeric(5,2)  not null default 80  check (porcentaje_gestor between 0 and 100),
  whatsapp_oficial      text          not null default '51989072351',
  unidades_por_caja     integer       not null default 24  check (unidades_por_caja > 0),
  precio_simulado       numeric(6,2)  not null default 7.00 check (precio_simulado between 5 and 8),
  igv                   numeric(5,4)  not null default 0.18 check (igv >= 0 and igv < 1),
  stock_minimo_default  integer       not null default 12  check (stock_minimo_default >= 0),
  updated_at            timestamptz   not null default now(),
  constraint reparto_suma_100 check (porcentaje_inversor + porcentaje_gestor = 100)
);

-- ---------------------------------------------------------------------
-- 1. Productos (multi-marca)
-- ---------------------------------------------------------------------
create table public.productos (
  id                 uuid primary key default gen_random_uuid(),
  sku                text not null unique,
  nombre             text not null,
  nombre_corto       text,
  marca              text not null default 'POPPING JACKY',
  fabricante         text,
  categoria          text not null default 'Bebidas',
  presentacion       text,
  descripcion        text,
  color_hex          text not null default '#0F172A' check (color_hex ~* '^#[0-9a-f]{6}$'),
  unidades_por_caja  integer not null default 24 check (unidades_por_caja > 0),
  imagen_url         text,
  stock_inicial      integer not null default 0 check (stock_inicial >= 0),
  stock_minimo       integer check (stock_minimo >= 0),
  incluido_en_pack4  boolean not null default false,
  orden              integer not null default 0,
  activo             boolean not null default true,
  created_at         timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Matriz de precios (escalas comerciales B2C / B2B)
-- ---------------------------------------------------------------------
create table public.escalas_precio (
  id                 uuid primary key default gen_random_uuid(),
  codigo             text not null unique,
  nombre             text not null,
  descripcion        text,
  precio_lata        numeric(8,2) not null check (precio_lata > 0),
  latas_por_venta    integer not null default 1 check (latas_por_venta > 0),
  es_b2b             boolean not null default false,
  incluye_parante    boolean not null default false,
  nota               text,
  orden              integer not null default 0,
  activo             boolean not null default true
);

-- ---------------------------------------------------------------------
-- 2 y 3. Compras / importaciones por lote
-- ---------------------------------------------------------------------
create table public.lotes_compras (
  id               uuid primary key default gen_random_uuid(),
  codigo_lote      text not null unique,
  fecha            date not null default current_date,
  proveedor        text not null,
  factura_ref      text,
  tipo_cambio      numeric(8,4) not null check (tipo_cambio > 0),
  flete_total_pen  numeric(12,2) not null default 0 check (flete_total_pen >= 0),
  transportista    text,
  guia_ref         text,
  notas            text,
  created_at       timestamptz not null default now()
);

create table public.lote_detalles (
  id              uuid primary key default gen_random_uuid(),
  lote_id         uuid not null references public.lotes_compras(id) on delete cascade,
  producto_id     uuid not null references public.productos(id) on delete restrict,
  cajas           integer not null check (cajas > 0),
  costo_caja_usd  numeric(10,4) not null check (costo_caja_usd >= 0), -- precio por caja en USD con IGV
  unique (lote_id, producto_id)
);
create index on public.lote_detalles (producto_id);

-- ---------------------------------------------------------------------
-- 4. Gastos operativos (3 niveles)
--   FISICO     → Nivel A (se prorratea en el costo de las latas del lote)
--   RECURRENTE → Nivel B (publicidad, boleta electrónica…)
--   UNICO      → Nivel C (roll screen, volantes…)
-- ---------------------------------------------------------------------
create table public.gastos_operativos (
  id                   uuid primary key default gen_random_uuid(),
  lote_id              uuid references public.lotes_compras(id) on delete set null,
  fecha                date not null default current_date,
  concepto             text not null,
  categoria            text not null default 'Otros Gastos',
  tipo_costo           text not null check (tipo_costo in ('FISICO','RECURRENTE','UNICO')),
  monto_presupuestado  numeric(12,2) not null default 0 check (monto_presupuestado >= 0),
  monto_real           numeric(12,2) not null default 0 check (monto_real >= 0),
  medio_pago           text,
  comprobante          text,
  notas                text,
  created_at           timestamptz not null default now()
);
create index on public.gastos_operativos (lote_id);
create index on public.gastos_operativos (fecha);

-- ---------------------------------------------------------------------
-- 7. CRM de tiendas aliadas (B2B)
-- ---------------------------------------------------------------------
create table public.crm_clientes (
  id                 uuid primary key default gen_random_uuid(),
  nombre_negocio     text not null unique,
  contacto_nombre    text,
  rubro              text,
  distrito           text,
  direccion          text,
  whatsapp           text,
  estado             text not null default 'Prospecto'
                      check (estado in ('Prospecto','Muestra Entregada','Cliente Activo','Inactivo')),
  tiene_roll_screen  boolean not null default false,
  cantidad_volantes  integer not null default 0 check (cantidad_volantes >= 0),
  proximo_seguimiento date,
  notas              text,
  created_at         timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 5. Ventas
--   Pack 4 Sabores: es_pack_4 = true, producto_id = null,
--   cantidad_packs = N → descuenta N latas de CADA sabor del pack.
-- ---------------------------------------------------------------------
create table public.ventas (
  id                 uuid primary key default gen_random_uuid(),
  fecha              date not null default current_date,
  cliente_nombre     text,
  crm_cliente_id     uuid references public.crm_clientes(id) on delete set null,
  canal              text not null check (canal in (
                       'Público Directo El Tambo','Pack 4 Sabores',
                       'Tienda Aliada / Mayorista','Feria / Evento')),
  es_pack_4          boolean not null default false,
  producto_id        uuid references public.productos(id) on delete restrict,
  cantidad_packs     integer check (cantidad_packs > 0),
  pack_productos     uuid[],            -- sabores que formaban el pack al momento de la venta
  cantidad_unidades  integer not null check (cantidad_unidades > 0), -- latas totales
  precio_unitario    numeric(8,2) not null check (precio_unitario >= 0), -- por lata
  total_cobrado      numeric(12,2) not null check (total_cobrado >= 0),
  costo_unitario     numeric(10,4),     -- costo por lata congelado al registrar (como el Excel)
  medio_pago         text not null check (medio_pago in ('Yape','Plin','Efectivo','Transferencia BCP')),
  estado_pago        text not null default 'Pagado' check (estado_pago in ('Pagado','Pendiente')),
  lote_id            uuid references public.lotes_compras(id) on delete set null,
  vendedor           text,
  notas              text,
  created_at         timestamptz not null default now(),
  constraint venta_producto_o_pack check (
    (es_pack_4 and producto_id is null and cantidad_packs is not null)
    or (not es_pack_4 and producto_id is not null))
);
create index on public.ventas (fecha);
create index on public.ventas (producto_id);
create index on public.ventas (crm_cliente_id);

-- ---------------------------------------------------------------------
-- 6. Ajustes de stock (cantidad con signo: + entra, − sale)
-- ---------------------------------------------------------------------
create table public.ajustes_stock (
  id           uuid primary key default gen_random_uuid(),
  fecha        date not null default current_date,
  producto_id  uuid not null references public.productos(id) on delete restrict,
  tipo         text not null check (tipo in ('DEGUSTACION','MERMA','AJUSTE')),
  cantidad     integer not null check (cantidad <> 0),
  motivo       text,
  created_at   timestamptz not null default now(),
  constraint degustacion_merma_restan check (tipo = 'AJUSTE' or cantidad < 0)
);
create index on public.ajustes_stock (producto_id);

-- ---------------------------------------------------------------------
-- 8. Puntos de venta en la web ("¿Dónde encontrarnos?")
-- ---------------------------------------------------------------------
create table public.puntos_venta_web (
  id                   uuid primary key default gen_random_uuid(),
  crm_cliente_id       uuid unique references public.crm_clientes(id) on delete set null,
  nombre_publico       text not null,
  rubro                text,
  zona                 text not null default 'El Tambo',
  direccion            text,
  referencia           text,
  horario              text,
  google_maps_url      text,
  latitud              numeric(9,6),
  longitud             numeric(9,6),
  imagen_url           text,
  imagen_path          text,            -- ruta en Storage (para borrarla al eliminar)
  sabores_disponibles  text[] not null default '{}', -- SKUs
  orden                integer not null default 0,
  activo               boolean not null default true,
  created_at           timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 9. Videos de la web
-- ---------------------------------------------------------------------
create table public.videos_web (
  id              uuid primary key default gen_random_uuid(),
  titulo          text not null,
  descripcion     text,
  etiqueta        text,                 -- sabor o categoría asociada
  tipo_fuente     text not null check (tipo_fuente in ('ARCHIVO_MP4','URL_EXTERNA')),
  video_url       text not null,
  video_path      text,                 -- ruta en Storage si se subió desde el panel
  thumbnail_url   text,
  thumbnail_path  text,
  ubicacion       text not null default 'GALERIA_SABORES'
                   check (ubicacion in ('PORTADA_HERO','GALERIA_SABORES','FERIAS_EVENTOS')),
  orden           integer not null default 0,
  activo          boolean not null default true,
  created_at      timestamptz not null default now()
);
create index on public.videos_web (ubicacion, orden);
