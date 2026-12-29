-- ARCHIVO GENERADO con "npm run sql:unir". Pégalo completo en Supabase → SQL Editor → Run.
-- Solo para un proyecto NUEVO (vacío).

-- >>> migrations/20261213000001_esquema.sql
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


-- >>> migrations/20261213000002_logica.sql
-- =====================================================================
-- Migración 2: lógica de negocio (funciones, triggers y vistas)
-- Todas las fórmulas del Excel viven aquí, en un solo lugar.
-- =====================================================================

-- ¿El usuario conectado es administrador?
create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_usuarios
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------------------------------------------------------------------
-- Costos por lote (Nivel A: mercadería + flete prorrateado + otros físicos)
-- ---------------------------------------------------------------------
create or replace view public.v_lote_costos
with (security_invoker = true) as
with fisicos as (
  select lote_id, sum(monto_real) as fisicos_pen
  from public.gastos_operativos
  where tipo_costo = 'FISICO' and lote_id is not null
  group by lote_id
),
base as (
  select
    d.id                                   as detalle_id,
    d.lote_id,
    l.codigo_lote,
    l.fecha,
    d.producto_id,
    p.sku,
    p.nombre                               as producto,
    p.color_hex,
    d.cajas,
    p.unidades_por_caja,
    d.cajas * p.unidades_por_caja          as latas,
    d.costo_caja_usd,
    round(d.costo_caja_usd / (1 + c.igv), 4)        as costo_caja_usd_base,
    d.cajas * d.costo_caja_usd             as total_usd,
    l.tipo_cambio,
    round(d.cajas * d.costo_caja_usd * l.tipo_cambio, 2) as mercaderia_pen,
    l.flete_total_pen + coalesce(f.fisicos_pen, 0)      as flete_lote_pen,
    sum(d.cajas * p.unidades_por_caja) over (partition by d.lote_id) as latas_lote
  from public.lote_detalles d
  join public.lotes_compras l on l.id = d.lote_id
  join public.productos p     on p.id = d.producto_id
  cross join public.configuracion_sistema c
  left join fisicos f on f.lote_id = d.lote_id
)
select
  b.*,
  round(b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0), 2)                       as flete_prorrateado_pen,
  b.mercaderia_pen + round(b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0), 2)    as costo_fisico_pen,
  (b.mercaderia_pen + b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0)) / nullif(b.cajas, 0) as costo_caja_puesto_pen,
  (b.mercaderia_pen + b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0)) / nullif(b.latas, 0) as costo_lata_puesto_pen
from base b;

-- Costo por lata de un producto: del lote indicado o promedio ponderado de todos los lotes
create or replace function public.costo_lata(p_producto uuid, p_lote uuid default null)
returns numeric
language sql stable
set search_path = public
as $$
  select coalesce(
    (select costo_lata_puesto_pen from public.v_lote_costos
      where producto_id = p_producto and lote_id = p_lote),
    (select sum(costo_fisico_pen) / nullif(sum(latas), 0) from public.v_lote_costos
      where producto_id = p_producto)
  );
$$;

-- ---------------------------------------------------------------------
-- Trigger de ventas: arma el Pack 4 Sabores, calcula total y congela el costo
-- ---------------------------------------------------------------------
create or replace function public.ventas_preparar()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  n_sabores integer;
begin
  if new.es_pack_4 then
    new.producto_id := null;
    if new.cantidad_packs is null or new.cantidad_packs <= 0 then
      raise exception 'Indica cuántos packs de 4 sabores se vendieron';
    end if;
    if new.pack_productos is null or cardinality(new.pack_productos) = 0 then
      select array_agg(id order by orden, sku) into new.pack_productos
      from public.productos where incluido_en_pack4 and activo;
    end if;
    n_sabores := coalesce(cardinality(new.pack_productos), 0);
    if n_sabores = 0 then
      raise exception 'No hay productos marcados para el Pack 4 Sabores';
    end if;
    new.cantidad_unidades := new.cantidad_packs * n_sabores;
  else
    new.cantidad_packs := null;
    new.pack_productos := null;
  end if;

  if new.total_cobrado is null then
    new.total_cobrado := round(new.cantidad_unidades * new.precio_unitario, 2);
  end if;

  if new.costo_unitario is null
     or (tg_op = 'UPDATE' and (new.producto_id is distinct from old.producto_id
                               or new.es_pack_4 is distinct from old.es_pack_4
                               or new.lote_id is distinct from old.lote_id)) then
    if new.es_pack_4 then
      select avg(public.costo_lata(pid, new.lote_id)) into new.costo_unitario
      from unnest(new.pack_productos) as pid;
    else
      new.costo_unitario := public.costo_lata(new.producto_id, new.lote_id);
    end if;
  end if;
  return new;
end;
$$;

create trigger ventas_preparar
before insert or update on public.ventas
for each row execute function public.ventas_preparar();

create or replace function public.tocar_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end; $$;

create trigger configuracion_updated
before update on public.configuracion_sistema
for each row execute function public.tocar_updated_at();

-- ---------------------------------------------------------------------
-- Inventario en vivo por producto
-- ---------------------------------------------------------------------
create or replace view public.v_stock
with (security_invoker = true) as
select
  p.id, p.sku, p.nombre, p.nombre_corto, p.marca, p.color_hex, p.imagen_url,
  p.unidades_por_caja, p.incluido_en_pack4, p.activo, p.orden,
  p.stock_inicial,
  coalesce(e.latas, 0)                 as entradas_lotes,
  coalesce(vi.latas, 0)                as salidas_individuales,
  coalesce(vp.latas, 0)                as salidas_pack,
  coalesce(a.degustaciones, 0)         as degustaciones,
  coalesce(a.mermas, 0)                as mermas,
  coalesce(a.ajustes, 0)               as ajustes,
  p.stock_inicial + coalesce(e.latas, 0) - coalesce(vi.latas, 0) - coalesce(vp.latas, 0)
    - coalesce(a.degustaciones, 0) - coalesce(a.mermas, 0) + coalesce(a.ajustes, 0) as stock_actual,
  coalesce(p.stock_minimo, c.stock_minimo_default) as stock_minimo,
  public.costo_lata(p.id) as costo_promedio_lata
from public.productos p
cross join public.configuracion_sistema c
left join (select producto_id, sum(cajas * pr.unidades_por_caja) as latas
           from public.lote_detalles d join public.productos pr on pr.id = d.producto_id
           group by producto_id) e on e.producto_id = p.id
left join (select producto_id, sum(cantidad_unidades) as latas
           from public.ventas where not es_pack_4 group by producto_id) vi on vi.producto_id = p.id
left join (select pid as producto_id, sum(cantidad_packs) as latas
           from public.ventas, unnest(pack_productos) as pid
           where es_pack_4 group by pid) vp on vp.producto_id = p.id
left join (select producto_id,
                  -sum(cantidad) filter (where tipo = 'DEGUSTACION') as degustaciones,
                  -sum(cantidad) filter (where tipo = 'MERMA')       as mermas,
                   sum(cantidad) filter (where tipo = 'AJUSTE')      as ajustes
           from public.ajustes_stock group by producto_id) a on a.producto_id = p.id;

create or replace view public.v_stock_estado
with (security_invoker = true) as
select s.*,
  round(s.stock_actual::numeric / s.unidades_por_caja, 2)  as cajas_equivalentes,
  round(s.stock_actual * coalesce(s.costo_promedio_lata, 0), 2) as valor_stock_costo,
  case when s.stock_actual <= 0 then 'AGOTADO'
       when s.stock_actual <= s.stock_minimo then 'STOCK BAJO'
       else 'OK' end as estado
from public.v_stock s;

-- ---------------------------------------------------------------------
-- Ventas con cálculo por fila (total, costo, ganancia, reparto)
-- ---------------------------------------------------------------------
create or replace view public.v_ventas_detalle
with (security_invoker = true) as
select
  v.*,
  case when v.es_pack_4 then 'Pack 4 Sabores (1 de c/u)' else p.nombre end as producto,
  p.sku,
  p.color_hex,
  l.codigo_lote,
  round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2) as costo_aplicado,
  v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2) as ganancia,
  round((v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
        * c.porcentaje_inversor / 100, 2) as parte_inversor,
  (v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
    - round((v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
        * c.porcentaje_inversor / 100, 2) as parte_gestor,
  case when v.medio_pago in ('Yape','Plin') then 'Yape / Plin' else v.medio_pago end as grupo_pago
from public.ventas v
cross join public.configuracion_sistema c
left join public.productos p on p.id = v.producto_id
left join public.lotes_compras l on l.id = v.lote_id;

-- ---------------------------------------------------------------------
-- Resumen por lote: niveles A / B / C + auditoría contra el lote anterior
-- ---------------------------------------------------------------------
create or replace view public.v_lotes_resumen
with (security_invoker = true) as
with det as (
  select lote_id,
         sum(cajas) as cajas, sum(latas) as latas,
         sum(total_usd) as total_usd,
         sum(mercaderia_pen) as mercaderia_pen,
         sum(costo_fisico_pen) as nivel_a_pen
  from public.v_lote_costos group by lote_id
),
g as (
  select lote_id,
    sum(monto_real) filter (where tipo_costo = 'FISICO')          as fisicos_real,
    sum(monto_real) filter (where tipo_costo = 'RECURRENTE')      as recurrente_real,
    sum(monto_presupuestado) filter (where tipo_costo = 'RECURRENTE') as recurrente_ppto,
    sum(monto_real) filter (where tipo_costo = 'UNICO')           as unico_real,
    sum(monto_presupuestado) filter (where tipo_costo = 'UNICO')  as unico_ppto
  from public.gastos_operativos where lote_id is not null group by lote_id
),
r as (
  select
    l.id, l.codigo_lote, l.fecha, l.proveedor, l.factura_ref, l.tipo_cambio,
    l.flete_total_pen, l.transportista, l.guia_ref, l.notas,
    coalesce(det.cajas, 0) as cajas,
    coalesce(det.latas, 0) as latas,
    coalesce(det.total_usd, 0) as total_usd,
    coalesce(det.mercaderia_pen, 0) as mercaderia_pen,
    coalesce(g.fisicos_real, 0) as otros_fisicos_pen,
    coalesce(det.nivel_a_pen, 0) as nivel_a_pen,
    coalesce(g.recurrente_real, 0) as nivel_b_pen,
    coalesce(g.recurrente_ppto, 0) as nivel_b_ppto,
    coalesce(g.unico_real, 0) as nivel_c_pen,
    coalesce(g.unico_ppto, 0) as nivel_c_ppto,
    coalesce(det.nivel_a_pen, 0) + coalesce(g.recurrente_real, 0) + coalesce(g.unico_real, 0) as inversion_integral_pen,
    det.total_usd / nullif(det.cajas, 0) as precio_caja_usd_prom,
    (l.flete_total_pen + coalesce(g.fisicos_real, 0)) / nullif(det.cajas, 0) as flete_por_caja_pen,
    det.nivel_a_pen / nullif(det.latas, 0) as costo_lata_fisico,
    (coalesce(det.nivel_a_pen, 0) + coalesce(g.recurrente_real, 0) + coalesce(g.unico_real, 0))
      / nullif(det.latas, 0) as costo_lata_integral
  from public.lotes_compras l
  left join det on det.lote_id = l.id
  left join g   on g.lote_id = l.id
)
select r.*,
  lag(r.codigo_lote) over w as lote_anterior,
  lag(r.precio_caja_usd_prom) over w as precio_caja_usd_anterior,
  round(100 * (r.precio_caja_usd_prom / nullif(lag(r.precio_caja_usd_prom) over w, 0) - 1), 2) as var_precio_caja_pct,
  lag(r.flete_por_caja_pen) over w as flete_por_caja_anterior,
  round(100 * (r.flete_por_caja_pen / nullif(lag(r.flete_por_caja_pen) over w, 0) - 1), 2) as var_flete_pct
from r
window w as (order by r.fecha, r.codigo_lote);

-- ---------------------------------------------------------------------
-- Dashboard ejecutivo (una sola fila)
-- ---------------------------------------------------------------------
create or replace view public.v_dashboard
with (security_invoker = true) as
with st as (
  select
    coalesce(sum(stock_actual) filter (where activo), 0) as stock_total_latas,
    coalesce(sum(stock_actual::numeric / unidades_por_caja) filter (where activo), 0) as stock_total_cajas,
    coalesce(sum(valor_stock_costo) filter (where activo), 0) as valor_stock_costo,
    greatest(0, coalesce(min(stock_actual) filter (where activo and incluido_en_pack4), 0)) as packs_armables,
    count(*) filter (where activo and estado <> 'OK') as sabores_alerta
  from public.v_stock_estado
),
cuello as (
  select string_agg(coalesce(nombre_corto, nombre), ', ' order by nombre) as cuello_botella
  from public.v_stock_estado
  where activo and incluido_en_pack4
    and stock_actual = (select min(stock_actual) from public.v_stock_estado where activo and incluido_en_pack4)
),
ve as (
  select
    coalesce(sum(total_cobrado), 0) as ventas_total,
    coalesce(sum(total_cobrado) filter (where estado_pago = 'Pagado'), 0) as cobrado,
    coalesce(sum(total_cobrado) filter (where estado_pago = 'Pendiente'), 0) as por_cobrar,
    coalesce(sum(costo_aplicado), 0) as costo_vendido,
    coalesce(sum(cantidad_unidades), 0) as latas_vendidas,
    count(*) as num_ventas
  from public.v_ventas_detalle
),
ga as (
  select coalesce(sum(monto_real) filter (
           where tipo_costo <> 'FISICO' or lote_id is null), 0) as gastos_operativos
  from public.gastos_operativos
),
inv as (
  select coalesce(sum(nivel_a_pen), 0) as inversion_mercaderia from public.v_lotes_resumen
)
select
  st.stock_total_latas, round(st.stock_total_cajas, 2) as stock_total_cajas,
  st.valor_stock_costo, st.packs_armables, st.sabores_alerta, cuello.cuello_botella,
  ve.ventas_total, ve.cobrado, ve.por_cobrar, ve.costo_vendido, ve.latas_vendidas, ve.num_ventas,
  ga.gastos_operativos,
  inv.inversion_mercaderia,
  inv.inversion_mercaderia + ga.gastos_operativos as inversion_total,
  greatest(0, inv.inversion_mercaderia + ga.gastos_operativos - ve.cobrado) as saldo_por_recuperar,
  round(100 * ve.cobrado / nullif(inv.inversion_mercaderia + ga.gastos_operativos, 0), 2) as pct_recuperado,
  ve.ventas_total - ve.costo_vendido - ga.gastos_operativos as utilidad_neta,
  round(greatest(0, ve.ventas_total - ve.costo_vendido - ga.gastos_operativos) * c.porcentaje_inversor / 100, 2) as utilidad_inversor,
  greatest(0, ve.ventas_total - ve.costo_vendido - ga.gastos_operativos)
    - round(greatest(0, ve.ventas_total - ve.costo_vendido - ga.gastos_operativos) * c.porcentaje_inversor / 100, 2) as utilidad_gestor
from st, cuello, ve, ga, inv, public.configuracion_sistema c;

-- Arqueo de caja por medio de pago (solo lo cobrado)
create or replace view public.v_arqueo
with (security_invoker = true) as
select g.grupo_pago,
       coalesce(sum(v.total_cobrado), 0) as monto,
       count(v.id) as operaciones
from (values ('Yape / Plin', 1), ('Efectivo', 2), ('Transferencia BCP', 3)) as g(grupo_pago, orden)
left join public.v_ventas_detalle v on v.grupo_pago = g.grupo_pago and v.estado_pago = 'Pagado'
group by g.grupo_pago, g.orden
order by g.orden;

-- Reporte mensual (como la hoja Panel)
create or replace view public.v_reporte_mensual
with (security_invoker = true) as
with meses as (
  select date_trunc('month', fecha)::date as mes from public.ventas
  union select date_trunc('month', fecha)::date from public.gastos_operativos
  union select date_trunc('month', fecha)::date from public.lotes_compras
)
select m.mes,
  coalesce((select sum(total_cobrado) from public.ventas v where date_trunc('month', v.fecha) = m.mes), 0) as ventas,
  coalesce((select sum(costo_aplicado) from public.v_ventas_detalle v where date_trunc('month', v.fecha) = m.mes), 0) as costo_vendido,
  coalesce((select sum(monto_real) from public.gastos_operativos g
            where date_trunc('month', g.fecha) = m.mes and (g.tipo_costo <> 'FISICO' or g.lote_id is null)), 0) as gastos,
  coalesce((select sum(nivel_a_pen) from public.v_lotes_resumen l where date_trunc('month', l.fecha) = m.mes), 0) as compras,
  coalesce((select sum(cantidad_unidades) from public.ventas v where date_trunc('month', v.fecha) = m.mes), 0) as latas
from meses m
order by m.mes;

-- CRM con historial de compras
create or replace view public.v_crm_resumen
with (security_invoker = true) as
select c.*,
  coalesce(s.total_comprado, 0) as total_comprado,
  coalesce(s.latas, 0) as latas_compradas,
  round(coalesce(s.latas, 0)::numeric / cfg.unidades_por_caja, 2) as cajas_compradas,
  coalesce(s.por_cobrar, 0) as por_cobrar,
  s.ultima_compra,
  coalesce(s.num_compras, 0) as num_compras,
  pv.id as punto_venta_id,
  pv.activo as punto_venta_activo
from public.crm_clientes c
cross join public.configuracion_sistema cfg
left join lateral (
  select sum(v.total_cobrado) as total_comprado,
         sum(v.cantidad_unidades) as latas,
         sum(v.total_cobrado) filter (where v.estado_pago = 'Pendiente') as por_cobrar,
         max(v.fecha) as ultima_compra,
         count(*) as num_compras
  from public.ventas v
  where v.crm_cliente_id = c.id
     or (v.crm_cliente_id is null and lower(trim(v.cliente_nombre)) = lower(trim(c.nombre_negocio)))
) s on true
left join public.puntos_venta_web pv on pv.crm_cliente_id = c.id;

-- Configuración visible para la web pública (solo el WhatsApp)
create or replace view public.v_config_publica as
select whatsapp_oficial from public.configuracion_sistema;

-- ---------------------------------------------------------------------
-- Sincronizar un cliente del CRM con "¿Dónde encontrarnos?"
-- ---------------------------------------------------------------------
create or replace function public.sincronizar_punto_venta(p_crm uuid)
returns uuid
language plpgsql
set search_path = public
as $$
declare
  v_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Solo administradores';
  end if;
  insert into public.puntos_venta_web (crm_cliente_id, nombre_publico, rubro, zona, direccion, orden, activo)
  select c.id, c.nombre_negocio, c.rubro,
         case when c.distrito ilike '%tambo%'   then 'El Tambo'
              when c.distrito ilike '%chupaca%' then 'Chupaca'
              when c.distrito ilike '%huancayo%' then 'Huancayo Centro'
              else 'Provincias de Junín' end,
         c.direccion,
         coalesce((select max(orden) + 1 from public.puntos_venta_web), 1),
         true
  from public.crm_clientes c where c.id = p_crm
  on conflict (crm_cliente_id) do update
    set nombre_publico = excluded.nombre_publico,
        rubro          = coalesce(excluded.rubro, puntos_venta_web.rubro),
        direccion      = coalesce(excluded.direccion, puntos_venta_web.direccion)
  returning id into v_id;
  return v_id;
end;
$$;


-- >>> migrations/20261213000003_seguridad_storage.sql
-- =====================================================================
-- Migración 3: seguridad (RLS) y Storage
--   · La web pública (anon) solo lee registros ACTIVOS de productos,
--     escalas de precio, videos y puntos de venta.
--   · Todo lo demás (lectura y escritura) es solo para administradores.
-- =====================================================================

do $$
declare t text;
begin
  foreach t in array array[
    'admin_usuarios','configuracion_sistema','productos','escalas_precio',
    'lotes_compras','lote_detalles','gastos_operativos','crm_clientes',
    'ventas','ajustes_stock','puntos_venta_web','videos_web']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy "admin_total" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Lectura pública solo de lo activo
create policy "publico_lee_activos" on public.productos
  for select to anon, authenticated using (activo);
create policy "publico_lee_activos" on public.escalas_precio
  for select to anon, authenticated using (activo);
create policy "publico_lee_activos" on public.puntos_venta_web
  for select to anon, authenticated using (activo);
create policy "publico_lee_activos" on public.videos_web
  for select to anon, authenticated using (activo);

-- Cada usuario puede comprobar si él mismo es administrador
create policy "ver_mi_registro" on public.admin_usuarios
  for select to authenticated
  using (email = lower(coalesce(auth.jwt() ->> 'email', '')));

-- Permisos de tabla (RLS decide qué filas)
revoke all on all tables in schema public from anon;
grant select on public.productos, public.escalas_precio, public.puntos_venta_web,
                public.videos_web, public.v_config_publica to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage on schema public to anon, authenticated;
revoke execute on function public.sincronizar_punto_venta(uuid) from anon, public;
grant execute on function public.sincronizar_punto_venta(uuid) to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------
-- Storage: bucket público "media" para videos, miniaturas y fotos
-- (lectura pública por URL; subir/editar/borrar solo administradores)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800,
        array['video/mp4','video/webm','image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "media_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media_admin_select" on storage.objects
  for select to authenticated using (bucket_id = 'media' and public.is_admin());


-- >>> migrations/20261213000004_ubicacion_puntos_venta.sql
-- =====================================================================
-- Puntos de venta: ubicación igual que la web (departamento / provincia /
-- distrito del Perú) y etiqueta dorada. "zona" se mantiene por compatibilidad.
-- =====================================================================
alter table public.puntos_venta_web
  add column if not exists departamento text not null default 'Junín',
  add column if not exists provincia    text,
  add column if not exists distrito     text,
  add column if not exists etiqueta     text;

-- Pasa las zonas antiguas a la nueva ubicación.
update public.puntos_venta_web set
  provincia = case zona when 'El Tambo' then 'Huancayo' when 'Huancayo Centro' then 'Huancayo' when 'Chupaca' then 'Chupaca' end,
  distrito  = case zona when 'El Tambo' then 'El Tambo' when 'Huancayo Centro' then 'Huancayo' when 'Chupaca' then 'Chupaca' end
where provincia is null and distrito is null;

-- Publicar desde el CRM también llena departamento / provincia / distrito.
create or replace function public.sincronizar_punto_venta(p_crm uuid)
returns uuid
language plpgsql
set search_path = public
as $$
declare
  v_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Solo administradores';
  end if;
  insert into public.puntos_venta_web (crm_cliente_id, nombre_publico, rubro, zona, departamento, provincia, distrito, direccion, orden, activo)
  select c.id, c.nombre_negocio, c.rubro,
         coalesce(nullif(trim(c.distrito), ''), 'Junín'),
         'Junín',
         case when c.distrito ilike '%tambo%' or c.distrito ilike '%huancayo%' or c.distrito ilike '%chilca%' then 'Huancayo'
              when c.distrito ilike '%chupaca%' then 'Chupaca' end,
         case when c.distrito ilike '%tambo%'    then 'El Tambo'
              when c.distrito ilike '%chilca%'   then 'Chilca'
              when c.distrito ilike '%chupaca%'  then 'Chupaca'
              when c.distrito ilike '%huancayo%' then 'Huancayo'
              else nullif(trim(c.distrito), '') end,
         c.direccion,
         coalesce((select max(orden) + 1 from public.puntos_venta_web), 1),
         true
  from public.crm_clientes c where c.id = p_crm
  on conflict (crm_cliente_id) do update
    set nombre_publico = excluded.nombre_publico,
        rubro          = coalesce(excluded.rubro, puntos_venta_web.rubro),
        direccion      = coalesce(excluded.direccion, puntos_venta_web.direccion)
  returning id into v_id;
  return v_id;
end;
$$;
revoke execute on function public.sincronizar_punto_venta(uuid) from anon, public;
grant execute on function public.sincronizar_punto_venta(uuid) to authenticated;


-- >>> migrations/20261213000005_eventos_web.sql
-- =====================================================================
-- Migración 5: calendario de eventos de la web (sección "¿Dónde encontrarnos?")
--   Antes se editaba a mano en eventos-calendario.js; ahora desde /admin/eventos.
-- =====================================================================
create table if not exists public.eventos_web (
  id          uuid primary key default gen_random_uuid(),
  fecha       date not null,
  fecha_fin   date,
  hora        text,
  nombre      text not null,
  tipo        text,
  lugar       text,
  ciudad      text,
  mapa        text,
  nota        text,
  activo      boolean not null default true,
  created_at  timestamptz not null default now(),
  constraint eventos_web_rango check (fecha_fin is null or fecha_fin >= fecha)
);
create index if not exists eventos_web_fecha_idx on public.eventos_web (fecha);

alter table public.eventos_web enable row level security;
drop policy if exists "admin_total" on public.eventos_web;
create policy "admin_total" on public.eventos_web for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "publico_lee_activos" on public.eventos_web;
create policy "publico_lee_activos" on public.eventos_web
  for select to anon, authenticated using (activo);

grant select on public.eventos_web to anon;
grant select, insert, update, delete on public.eventos_web to authenticated;


-- >>> migrations/20261213000006_roles_permisos.sql
-- =====================================================================
-- Migración 6: Roles y permisos (RBAC)
--   Roles: ADMIN · VENDEDOR · INVERSOR · EDITOR_WEB
--   · public.perfiles_usuarios  → rol y estado de cada correo de auth.users
--   · public.inversor_lotes     → lotes que ve cada INVERSOR
--   · Funciones mi_rol(), tiene_rol(), is_admin(), puede_ver_lote()
--   · Políticas RLS por rol + vistas "seguras" sin costos para VENDEDOR
--     y filtradas por lote para INVERSOR.
--   · Columna registrado_por en ventas y ajustes_stock (auditoría).
-- Se puede ejecutar más de una vez sin romper nada.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Tablas
-- ---------------------------------------------------------------------
create table if not exists public.perfiles_usuarios (
  id               uuid primary key references auth.users(id) on delete cascade,
  email            text not null,
  nombre_completo  text not null,
  rol              text not null default 'VENDEDOR'
                    check (rol in ('ADMIN','VENDEDOR','INVERSOR','EDITOR_WEB')),
  activo           boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create unique index if not exists perfiles_usuarios_email_idx on public.perfiles_usuarios (lower(email));

drop trigger if exists perfiles_updated on public.perfiles_usuarios;
create trigger perfiles_updated
before update on public.perfiles_usuarios
for each row execute function public.tocar_updated_at();

create table if not exists public.inversor_lotes (
  usuario_id  uuid not null references public.perfiles_usuarios(id) on delete cascade,
  lote_id     uuid not null references public.lotes_compras(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (usuario_id, lote_id)
);
create index if not exists inversor_lotes_lote_idx on public.inversor_lotes (lote_id);

-- Los administradores que ya existían (admin_usuarios) pasan a ser ADMIN.
insert into public.perfiles_usuarios (id, email, nombre_completo, rol, activo)
select u.id, lower(u.email), coalesce(nullif(a.nombre, ''), split_part(u.email, '@', 1)), 'ADMIN', true
from auth.users u
join public.admin_usuarios a on a.email = lower(u.email)
on conflict (id) do update set rol = 'ADMIN', activo = true;

-- ---------------------------------------------------------------------
-- 2. Funciones de permisos (security definer: no dependen de RLS)
-- ---------------------------------------------------------------------
create or replace function public.mi_rol()
returns text
language sql stable security definer
set search_path = public
as $$
  select rol from public.perfiles_usuarios where id = auth.uid() and activo;
$$;

create or replace function public.tiene_rol(variadic roles text[])
returns boolean
language sql stable security definer
set search_path = public
as $$
  select coalesce(public.mi_rol() = any(roles), false);
$$;

-- is_admin() ahora sale de perfiles_usuarios (rol ADMIN y cuenta activa).
-- Todas las políticas "admin_total" existentes la siguen usando.
create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select coalesce(public.mi_rol() = 'ADMIN', false);
$$;

create or replace function public.puede_ver_lote(p_lote uuid)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select public.is_admin()
      or (public.mi_rol() = 'INVERSOR'
          and exists (select 1 from public.inversor_lotes
                      where usuario_id = auth.uid() and lote_id = p_lote));
$$;

revoke execute on function public.mi_rol(), public.tiene_rol(text[]), public.puede_ver_lote(uuid) from public, anon;
grant execute on function public.mi_rol(), public.tiene_rol(text[]), public.puede_ver_lote(uuid) to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------
-- 3. Auditoría: quién registró cada venta / movimiento de stock
-- ---------------------------------------------------------------------
alter table public.ventas
  add column if not exists registrado_por uuid default auth.uid()
    references public.perfiles_usuarios(id) on delete set null;
alter table public.ajustes_stock
  add column if not exists registrado_por uuid default auth.uid()
    references public.perfiles_usuarios(id) on delete set null;
create index if not exists ventas_registrado_por_idx on public.ventas (registrado_por);

-- El trigger de ventas calcula el costo leyendo los lotes; corre como dueño
-- para que también funcione cuando registra un VENDEDOR (que no ve costos).
alter function public.ventas_preparar() security definer;

-- v_ventas_detalle: mismas columnas + quién la registró (al final).
create or replace view public.v_ventas_detalle
with (security_invoker = true) as
select
  v.id, v.fecha, v.cliente_nombre, v.crm_cliente_id, v.canal, v.es_pack_4, v.producto_id,
  v.cantidad_packs, v.pack_productos, v.cantidad_unidades, v.precio_unitario, v.total_cobrado,
  v.costo_unitario, v.medio_pago, v.estado_pago, v.lote_id, v.vendedor, v.notas, v.created_at,
  case when v.es_pack_4 then 'Pack 4 Sabores (1 de c/u)' else p.nombre end as producto,
  p.sku,
  p.color_hex,
  l.codigo_lote,
  round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2) as costo_aplicado,
  v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2) as ganancia,
  round((v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
        * c.porcentaje_inversor / 100, 2) as parte_inversor,
  (v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
    - round((v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
        * c.porcentaje_inversor / 100, 2) as parte_gestor,
  case when v.medio_pago in ('Yape','Plin') then 'Yape / Plin' else v.medio_pago end as grupo_pago,
  v.registrado_por,
  pu.nombre_completo as registrado_por_nombre
from public.ventas v
cross join public.configuracion_sistema c
left join public.productos p on p.id = v.producto_id
left join public.lotes_compras l on l.id = v.lote_id
left join public.perfiles_usuarios pu on pu.id = v.registrado_por;

-- ---------------------------------------------------------------------
-- 4. RLS de las tablas nuevas
-- ---------------------------------------------------------------------
alter table public.perfiles_usuarios enable row level security;
alter table public.inversor_lotes   enable row level security;

drop policy if exists "admin_total" on public.perfiles_usuarios;
create policy "admin_total" on public.perfiles_usuarios for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "ver_mi_perfil" on public.perfiles_usuarios;
create policy "ver_mi_perfil" on public.perfiles_usuarios for select to authenticated
  using (id = auth.uid());

drop policy if exists "admin_total" on public.inversor_lotes;
create policy "admin_total" on public.inversor_lotes for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "ver_mis_lotes" on public.inversor_lotes;
create policy "ver_mis_lotes" on public.inversor_lotes for select to authenticated
  using (usuario_id = auth.uid());

revoke all on public.perfiles_usuarios, public.inversor_lotes from anon;
grant select, insert, update, delete on public.perfiles_usuarios, public.inversor_lotes to authenticated;

-- ---------------------------------------------------------------------
-- 5. RLS por rol en las tablas existentes
--    (las políticas "admin_total" ya dan CRUD completo a ADMIN)
-- ---------------------------------------------------------------------
-- Parámetros globales: cualquier usuario activo del panel los puede leer.
drop policy if exists "panel_lee_config" on public.configuracion_sistema;
create policy "panel_lee_config" on public.configuracion_sistema for select to authenticated
  using (public.mi_rol() is not null);

-- CRM: VENDEDOR ve, crea y edita (no borra). EDITOR_WEB solo lee.
drop policy if exists "vendedor_editor_leen" on public.crm_clientes;
create policy "vendedor_editor_leen" on public.crm_clientes for select to authenticated
  using (public.tiene_rol('VENDEDOR','EDITOR_WEB'));
drop policy if exists "vendedor_crea" on public.crm_clientes;
create policy "vendedor_crea" on public.crm_clientes for insert to authenticated
  with check (public.tiene_rol('VENDEDOR'));
drop policy if exists "vendedor_edita" on public.crm_clientes;
create policy "vendedor_edita" on public.crm_clientes for update to authenticated
  using (public.tiene_rol('VENDEDOR')) with check (public.tiene_rol('VENDEDOR'));

-- Ventas: VENDEDOR solo registra a su nombre (las lee por v_ventas_vendedor,
-- sin costos). No puede editar ni eliminar.
drop policy if exists "vendedor_registra" on public.ventas;
create policy "vendedor_registra" on public.ventas for insert to authenticated
  with check (public.tiene_rol('VENDEDOR') and registrado_por = auth.uid());

-- Stock: VENDEDOR lee movimientos y registra degustaciones / entregas.
drop policy if exists "vendedor_lee" on public.ajustes_stock;
create policy "vendedor_lee" on public.ajustes_stock for select to authenticated
  using (public.tiene_rol('VENDEDOR'));
drop policy if exists "vendedor_degustacion" on public.ajustes_stock;
create policy "vendedor_degustacion" on public.ajustes_stock for insert to authenticated
  with check (public.tiene_rol('VENDEDOR') and tipo = 'DEGUSTACION' and registrado_por = auth.uid());

-- CMS web: EDITOR_WEB con CRUD completo; VENDEDOR lee los puntos de venta.
drop policy if exists "editor_total" on public.puntos_venta_web;
create policy "editor_total" on public.puntos_venta_web for all to authenticated
  using (public.tiene_rol('EDITOR_WEB')) with check (public.tiene_rol('EDITOR_WEB'));
drop policy if exists "vendedor_lee" on public.puntos_venta_web;
create policy "vendedor_lee" on public.puntos_venta_web for select to authenticated
  using (public.tiene_rol('VENDEDOR'));
drop policy if exists "editor_total" on public.videos_web;
create policy "editor_total" on public.videos_web for all to authenticated
  using (public.tiene_rol('EDITOR_WEB')) with check (public.tiene_rol('EDITOR_WEB'));
drop policy if exists "editor_total" on public.eventos_web;
create policy "editor_total" on public.eventos_web for all to authenticated
  using (public.tiene_rol('EDITOR_WEB')) with check (public.tiene_rol('EDITOR_WEB'));

-- Storage "media": ADMIN y EDITOR_WEB suben / cambian / borran archivos.
drop policy if exists "media_admin_insert" on storage.objects;
drop policy if exists "media_admin_update" on storage.objects;
drop policy if exists "media_admin_delete" on storage.objects;
drop policy if exists "media_admin_select" on storage.objects;
create policy "media_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.tiene_rol('ADMIN','EDITOR_WEB'));
create policy "media_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.tiene_rol('ADMIN','EDITOR_WEB'));
create policy "media_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.tiene_rol('ADMIN','EDITOR_WEB'));
create policy "media_admin_select" on storage.objects for select to authenticated
  using (bucket_id = 'media' and public.tiene_rol('ADMIN','EDITOR_WEB'));

-- (INVERSOR no tiene acceso directo a ninguna tabla: solo a las vistas
--  v_liquidacion_lotes, v_cobros_lote y v_mis_lotes, filtradas por sus lotes.
--  Cualquier escritura suya la rechaza RLS.)

-- ---------------------------------------------------------------------
-- 6. Vistas seguras
--    Las vistas de cálculo (v_stock_estado, v_ventas_detalle, v_lotes_resumen)
--    son security_invoker: con RLS un VENDEDOR o INVERSOR no vería los lotes
--    ni las ventas que necesitan los cálculos. Estas funciones las leen como
--    dueño, pero SOLO devuelven filas si el rol del usuario lo permite.
-- ---------------------------------------------------------------------
create or replace function public.stock_estado_seguro()
returns setof public.v_stock_estado
language sql stable security definer
set search_path = public
as $$
  select * from public.v_stock_estado where public.tiene_rol('ADMIN','VENDEDOR');
$$;

create or replace function public.ventas_propias()
returns setof public.v_ventas_detalle
language sql stable security definer
set search_path = public
as $$
  select * from public.v_ventas_detalle
  where registrado_por = auth.uid() and public.tiene_rol('ADMIN','VENDEDOR');
$$;

create or replace function public.lotes_resumen_permitidos()
returns setof public.v_lotes_resumen
language sql stable security definer
set search_path = public
as $$
  select * from public.v_lotes_resumen where public.puede_ver_lote(id);
$$;

revoke execute on function public.stock_estado_seguro(), public.ventas_propias(),
  public.lotes_resumen_permitidos() from public, anon;
grant execute on function public.stock_estado_seguro(), public.ventas_propias(),
  public.lotes_resumen_permitidos() to authenticated;

-- Stock sin costos para VENDEDOR (y ADMIN)
create or replace view public.v_stock_operativo as
select id, sku, nombre, nombre_corto, marca, color_hex, imagen_url, unidades_por_caja,
       incluido_en_pack4, activo, orden, stock_inicial, entradas_lotes, salidas_individuales,
       salidas_pack, degustaciones, mermas, ajustes, stock_actual, stock_minimo,
       cajas_equivalentes, estado
from public.stock_estado_seguro();

-- Ventas del propio VENDEDOR, sin costo, ganancia ni reparto
create or replace view public.v_ventas_vendedor as
select id, fecha, cliente_nombre, crm_cliente_id, canal, es_pack_4, producto_id, cantidad_packs,
       cantidad_unidades, precio_unitario, total_cobrado, medio_pago, estado_pago, vendedor, notas,
       created_at, producto, sku, color_hex, grupo_pago, registrado_por
from public.ventas_propias();

-- CRM con historial: lo leen ADMIN, VENDEDOR y EDITOR_WEB (con totales de venta,
-- sin costos). Se recrea como vista segura para que los totales salgan completos.
create or replace view public.v_crm_resumen
with (security_invoker = false) as
select c.*,
  coalesce(s.total_comprado, 0) as total_comprado,
  coalesce(s.latas, 0) as latas_compradas,
  round(coalesce(s.latas, 0)::numeric / cfg.unidades_por_caja, 2) as cajas_compradas,
  coalesce(s.por_cobrar, 0) as por_cobrar,
  s.ultima_compra,
  coalesce(s.num_compras, 0) as num_compras,
  pv.id as punto_venta_id,
  pv.activo as punto_venta_activo
from public.crm_clientes c
cross join public.configuracion_sistema cfg
left join lateral (
  select sum(v.total_cobrado) as total_comprado,
         sum(v.cantidad_unidades) as latas,
         sum(v.total_cobrado) filter (where v.estado_pago = 'Pendiente') as por_cobrar,
         max(v.fecha) as ultima_compra,
         count(*) as num_compras
  from public.ventas v
  where v.crm_cliente_id = c.id
     or (v.crm_cliente_id is null and lower(trim(v.cliente_nombre)) = lower(trim(c.nombre_negocio)))
) s on true
left join public.puntos_venta_web pv on pv.crm_cliente_id = c.id
where public.tiene_rol('ADMIN','VENDEDOR','EDITOR_WEB');

-- Liquidación por lote (INVERSOR ve solo sus lotes; ADMIN ve todos)
create or replace view public.v_liquidacion_lotes as
with ve as (
  select lote_id,
    coalesce(sum(total_cobrado), 0) as ventas_total,
    coalesce(sum(total_cobrado) filter (where estado_pago = 'Pagado'), 0) as cobrado,
    coalesce(sum(total_cobrado) filter (where estado_pago = 'Pendiente'), 0) as por_cobrar,
    coalesce(sum(round(cantidad_unidades * coalesce(costo_unitario, 0), 2)), 0) as costo_vendido,
    coalesce(sum(cantidad_unidades), 0) as latas_vendidas,
    count(*) as num_ventas
  from public.ventas where lote_id is not null group by lote_id
),
base as (
  select r.id, r.codigo_lote, r.fecha, r.cajas, r.latas,
    r.nivel_a_pen, r.nivel_b_pen, r.nivel_c_pen, r.inversion_integral_pen,
    coalesce(ve.ventas_total, 0) as ventas_total,
    coalesce(ve.cobrado, 0) as cobrado,
    coalesce(ve.por_cobrar, 0) as por_cobrar,
    coalesce(ve.costo_vendido, 0) as costo_vendido,
    coalesce(ve.latas_vendidas, 0) as latas_vendidas,
    coalesce(ve.num_ventas, 0) as num_ventas,
    coalesce(ve.ventas_total, 0) - coalesce(ve.costo_vendido, 0) - r.nivel_b_pen - r.nivel_c_pen as utilidad_neta
  from public.lotes_resumen_permitidos() r
  left join ve on ve.lote_id = r.id
)
select b.*,
  greatest(0, b.inversion_integral_pen - b.cobrado) as saldo_por_recuperar,
  round(100 * b.cobrado / nullif(b.inversion_integral_pen, 0), 2) as pct_recuperado,
  round(greatest(0, b.utilidad_neta) * c.porcentaje_inversor / 100, 2) as utilidad_inversor,
  greatest(0, b.utilidad_neta) - round(greatest(0, b.utilidad_neta) * c.porcentaje_inversor / 100, 2) as utilidad_gestor
from base b cross join public.configuracion_sistema c;

-- Cobros diarios por lote (para la curva de recuperación del INVERSOR)
create or replace view public.v_cobros_lote as
select v.lote_id, v.fecha, sum(v.total_cobrado) as cobrado, sum(v.cantidad_unidades) as latas
from public.ventas v
where v.lote_id is not null and v.estado_pago = 'Pagado' and public.puede_ver_lote(v.lote_id)
group by v.lote_id, v.fecha;

-- Lotes asignados al usuario conectado
create or replace view public.v_mis_lotes as
select l.id, l.codigo_lote, l.fecha
from public.inversor_lotes il
join public.lotes_compras l on l.id = il.lote_id
where il.usuario_id = auth.uid();

revoke all on public.v_stock_operativo, public.v_ventas_vendedor, public.v_crm_resumen,
              public.v_liquidacion_lotes, public.v_cobros_lote, public.v_mis_lotes from anon;
grant select on public.v_stock_operativo, public.v_ventas_vendedor, public.v_crm_resumen,
                public.v_liquidacion_lotes, public.v_cobros_lote, public.v_mis_lotes to authenticated;

-- El registro público de usuarios ya no da acceso: sin fila en
-- perfiles_usuarios (activa) no hay rol y RLS no devuelve nada.


-- >>> migrations/20261214000007_kapso_chats.sql
-- =====================================================================
-- Migración 7: bandeja de chats de WhatsApp (Kapso) en Clientes → Chats WhatsApp
--   kapso_conversaciones: un chat por número de teléfono (solo dígitos).
--   kapso_mensajes: mensajes del cliente (webhook), del bot de Kapso y del panel.
--   El webhook escribe con la llave service_role (salta RLS).
--   En el panel solo ADMIN y VENDEDOR ven y responden chats.
--   Idempotente: se puede correr sobre una base que ya tenga estas tablas.
-- =====================================================================
create table if not exists public.kapso_conversaciones (
  id                     uuid primary key default gen_random_uuid(),
  kapso_conversation_id  text unique,
  telefono               text not null unique,          -- solo dígitos, p. ej. 51987654321
  nombre_contacto        text,
  crm_cliente_id         uuid references public.crm_clientes(id) on delete set null,
  estado_kapso           text not null default 'Active',
  ultimo_mensaje         text,
  ultimo_mensaje_at      timestamptz not null default now(),
  no_leidos              integer not null default 0,
  created_at             timestamptz not null default now()
);
-- Número de WhatsApp Business que recibió el chat (para responder por la API de Kapso)
alter table public.kapso_conversaciones add column if not exists phone_number_id text;
create index if not exists idx_kapso_conv_ultimo on public.kapso_conversaciones (ultimo_mensaje_at desc);

create table if not exists public.kapso_mensajes (
  id                   uuid primary key default gen_random_uuid(),
  conversacion_id      uuid not null references public.kapso_conversaciones(id) on delete cascade,
  external_message_id  text unique,
  direccion            text not null check (direccion in ('ENTRANTE','SALIENTE')),
  origen               text not null default 'CLIENTE' check (origen in ('CLIENTE','BOT_KAPSO','ASESOR_ERP')),
  contenido            text not null,
  enviado_por          text,                            -- nombre del asesor que respondió desde el panel
  created_at           timestamptz not null default now()
);
create index if not exists idx_kapso_msg_conv on public.kapso_mensajes (conversacion_id, created_at);

-- ---------------------------------------------------------------------
-- RLS: ADMIN y VENDEDOR activos gestionan conversaciones y mensajes.
-- ---------------------------------------------------------------------
alter table public.kapso_conversaciones enable row level security;
alter table public.kapso_mensajes enable row level security;

drop policy if exists "Equipo gestiona conversaciones Kapso" on public.kapso_conversaciones;
create policy "Equipo gestiona conversaciones Kapso" on public.kapso_conversaciones for all to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));

drop policy if exists "Equipo gestiona mensajes Kapso" on public.kapso_mensajes;
create policy "Equipo gestiona mensajes Kapso" on public.kapso_mensajes for all to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));

grant select, insert, update, delete on public.kapso_conversaciones, public.kapso_mensajes to authenticated;

-- ---------------------------------------------------------------------
-- Realtime: el panel recibe mensajes y contadores al instante.
-- ---------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime'
                 and schemaname = 'public' and tablename = 'kapso_conversaciones') then
    alter publication supabase_realtime add table public.kapso_conversaciones;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime'
                 and schemaname = 'public' and tablename = 'kapso_mensajes') then
    alter publication supabase_realtime add table public.kapso_mensajes;
  end if;
end $$;


-- >>> migrations/20261214000008_mejoras_roles.sql
-- =====================================================================
-- Migración 8: mejoras por rol
--   1. VENDEDOR: solicitar corrección de una venta (ventas_correcciones).
--   2. INVERSOR: ventas de sus lotes, sin costos ni clientes (ventas_de_mis_lotes()).
--   3. EDITOR_WEB: lo que crea o edita en videos, puntos de venta y eventos
--      queda pendiente (aprobado = false) hasta que un ADMIN lo apruebe.
--   Idempotente.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Solicitudes de corrección de ventas
-- ---------------------------------------------------------------------
create table if not exists public.ventas_correcciones (
  id                     uuid primary key default gen_random_uuid(),
  venta_id               uuid not null references public.ventas(id) on delete cascade,
  solicitado_por         uuid not null default auth.uid() references auth.users(id) on delete cascade,
  solicitado_por_nombre  text,
  motivo                 text not null check (char_length(btrim(motivo)) between 3 and 500),
  estado                 text not null default 'Pendiente' check (estado in ('Pendiente','Resuelta','Rechazada')),
  respuesta              text,
  resuelto_por_nombre    text,
  resuelto_at            timestamptz,
  created_at             timestamptz not null default now()
);
create index if not exists ventas_correcciones_estado_idx on public.ventas_correcciones (estado, created_at desc);
create index if not exists ventas_correcciones_venta_idx on public.ventas_correcciones (venta_id);

create or replace function public.ventas_correcciones_preparar()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_nombre text;
begin
  select nombre_completo into v_nombre from public.perfiles_usuarios where id = auth.uid();
  if tg_op = 'INSERT' then
    new.solicitado_por_nombre := coalesce(v_nombre, new.solicitado_por_nombre);
  elsif new.estado is distinct from old.estado and new.estado <> 'Pendiente' then
    new.resuelto_por_nombre := coalesce(v_nombre, new.resuelto_por_nombre);
    new.resuelto_at := now();
  end if;
  return new;
end $$;

drop trigger if exists ventas_correcciones_preparar on public.ventas_correcciones;
create trigger ventas_correcciones_preparar
before insert or update on public.ventas_correcciones
for each row execute function public.ventas_correcciones_preparar();

alter table public.ventas_correcciones enable row level security;
drop policy if exists "admin_total" on public.ventas_correcciones;
create policy "admin_total" on public.ventas_correcciones for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
-- El VENDEDOR solo pide correcciones de sus propias ventas y solo ve las suyas.
drop policy if exists "vendedor_solicita" on public.ventas_correcciones;
create policy "vendedor_solicita" on public.ventas_correcciones for insert to authenticated
  with check (public.tiene_rol('VENDEDOR') and solicitado_por = auth.uid() and estado = 'Pendiente'
              and exists (select 1 from public.ventas_propias() vp where vp.id = venta_id));
drop policy if exists "vendedor_lee_suyas" on public.ventas_correcciones;
create policy "vendedor_lee_suyas" on public.ventas_correcciones for select to authenticated
  using (solicitado_por = auth.uid());

revoke all on public.ventas_correcciones from anon;
grant select, insert, update, delete on public.ventas_correcciones to authenticated;

-- Aviso en la campana del ADMIN (si la función de notificaciones existe en esta base)
do $$
begin
  if exists (select 1 from pg_proc where proname = 'fn_notificar_cualquier_cambio' and pronamespace = 'public'::regnamespace) then
    drop trigger if exists trg_global_notif_ventas_correcciones on public.ventas_correcciones;
    create trigger trg_global_notif_ventas_correcciones
    after insert or update or delete on public.ventas_correcciones
    for each row execute function public.fn_notificar_cualquier_cambio();
  end if;
end $$;

-- ---------------------------------------------------------------------
-- 2. INVERSOR: ventas de sus lotes (sin costos, sin cliente)
-- ---------------------------------------------------------------------
create or replace function public.ventas_de_mis_lotes()
returns table (id uuid, fecha date, lote_id uuid, codigo_lote text, producto text, canal text,
               latas integer, total_cobrado numeric, estado_pago text)
language sql stable security definer set search_path = public as $$
  select v.id, v.fecha, v.lote_id, l.codigo_lote,
         case when v.es_pack_4 then 'Pack 4 Sabores' else coalesce(p.nombre_corto, p.nombre) end,
         v.canal, v.cantidad_unidades, v.total_cobrado, v.estado_pago
  from public.ventas v
  join public.lotes_compras l on l.id = v.lote_id
  left join public.productos p on p.id = v.producto_id
  where v.lote_id is not null and public.puede_ver_lote(v.lote_id)
  order by v.fecha desc, v.created_at desc
  limit 1000;
$$;
revoke execute on function public.ventas_de_mis_lotes() from public, anon;
grant execute on function public.ventas_de_mis_lotes() to authenticated;

-- ---------------------------------------------------------------------
-- 3. Web: aprobación del ADMIN para lo que crea o edita el EDITOR_WEB
--    Reordenar o activar/desactivar no requiere aprobación.
-- ---------------------------------------------------------------------
create or replace function public.web_requiere_aprobacion()
returns trigger language plpgsql set search_path = public as $$
begin
  if public.mi_rol() = 'EDITOR_WEB' then
    if tg_op = 'INSERT' then
      new.aprobado := false;
    elsif (to_jsonb(new) - array['orden','activo','aprobado']) is distinct from
          (to_jsonb(old) - array['orden','activo','aprobado']) then
      new.aprobado := false;
    else
      new.aprobado := old.aprobado;  -- el editor no puede aprobarse a sí mismo
    end if;
  end if;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['videos_web','puntos_venta_web','eventos_web'] loop
    execute format('alter table public.%I add column if not exists aprobado boolean not null default true', t);
    execute format('drop trigger if exists web_requiere_aprobacion on public.%I', t);
    execute format('create trigger web_requiere_aprobacion before insert or update on public.%I
                    for each row execute function public.web_requiere_aprobacion()', t);
    execute format('drop policy if exists "publico_lee_activos" on public.%I', t);
    execute format('create policy "publico_lee_activos" on public.%I for select to anon, authenticated
                    using (activo and aprobado)', t);
  end loop;
end $$;


-- >>> migrations/20261214000009_marketing_distribuidor.sql
-- =====================================================================
-- Migración 9: rol MARKETING (antes EDITOR_WEB) y nuevo rol DISTRIBUIDOR
--   1. EDITOR_WEB pasa a llamarse MARKETING (mismos permisos: CMS web con
--      aprobación del ADMIN, CRM en lectura, sin costos ni ventas).
--   2. DISTRIBUIDOR: ve solo las tiendas del CRM que el ADMIN le asigna
--      (distribuidor_clientes) y los pedidos de esas tiendas, sin costos.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Roles permitidos
-- ---------------------------------------------------------------------
alter table public.perfiles_usuarios drop constraint if exists perfiles_usuarios_rol_check;
update public.perfiles_usuarios set rol = 'MARKETING' where rol = 'EDITOR_WEB';
alter table public.perfiles_usuarios add constraint perfiles_usuarios_rol_check
  check (rol in ('ADMIN','VENDEDOR','INVERSOR','MARKETING','DISTRIBUIDOR'));

-- ---------------------------------------------------------------------
-- 2. Políticas que nombraban a EDITOR_WEB → MARKETING
-- ---------------------------------------------------------------------
drop policy if exists "vendedor_editor_leen" on public.crm_clientes;
create policy "vendedor_editor_leen" on public.crm_clientes for select to authenticated
  using (public.tiene_rol('VENDEDOR','MARKETING'));

drop policy if exists "editor_total" on public.puntos_venta_web;
create policy "editor_total" on public.puntos_venta_web for all to authenticated
  using (public.tiene_rol('MARKETING')) with check (public.tiene_rol('MARKETING'));
drop policy if exists "editor_total" on public.videos_web;
create policy "editor_total" on public.videos_web for all to authenticated
  using (public.tiene_rol('MARKETING')) with check (public.tiene_rol('MARKETING'));
drop policy if exists "editor_total" on public.eventos_web;
create policy "editor_total" on public.eventos_web for all to authenticated
  using (public.tiene_rol('MARKETING')) with check (public.tiene_rol('MARKETING'));

drop policy if exists "media_admin_insert" on storage.objects;
drop policy if exists "media_admin_update" on storage.objects;
drop policy if exists "media_admin_delete" on storage.objects;
drop policy if exists "media_admin_select" on storage.objects;
create policy "media_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.tiene_rol('ADMIN','MARKETING'));
create policy "media_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.tiene_rol('ADMIN','MARKETING'));
create policy "media_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.tiene_rol('ADMIN','MARKETING'));
create policy "media_admin_select" on storage.objects for select to authenticated
  using (bucket_id = 'media' and public.tiene_rol('ADMIN','MARKETING'));

-- Aprobación del ADMIN para lo que crea o edita MARKETING
create or replace function public.web_requiere_aprobacion()
returns trigger language plpgsql set search_path = public as $$
begin
  if public.mi_rol() = 'MARKETING' then
    if tg_op = 'INSERT' then
      new.aprobado := false;
    elsif (to_jsonb(new) - array['orden','activo','aprobado']) is distinct from
          (to_jsonb(old) - array['orden','activo','aprobado']) then
      new.aprobado := false;
    else
      new.aprobado := old.aprobado;  -- no puede aprobarse a sí mismo
    end if;
  end if;
  return new;
end $$;

-- CRM con historial: ADMIN, VENDEDOR y MARKETING (misma vista, otro filtro de rol)
create or replace view public.v_crm_resumen
with (security_invoker = false) as
select c.*,
  coalesce(s.total_comprado, 0) as total_comprado,
  coalesce(s.latas, 0) as latas_compradas,
  round(coalesce(s.latas, 0)::numeric / cfg.unidades_por_caja, 2) as cajas_compradas,
  coalesce(s.por_cobrar, 0) as por_cobrar,
  s.ultima_compra,
  coalesce(s.num_compras, 0) as num_compras,
  pv.id as punto_venta_id,
  pv.activo as punto_venta_activo
from public.crm_clientes c
cross join public.configuracion_sistema cfg
left join lateral (
  select sum(v.total_cobrado) as total_comprado,
         sum(v.cantidad_unidades) as latas,
         sum(v.total_cobrado) filter (where v.estado_pago = 'Pendiente') as por_cobrar,
         max(v.fecha) as ultima_compra,
         count(*) as num_compras
  from public.ventas v
  where v.crm_cliente_id = c.id
     or (v.crm_cliente_id is null and lower(trim(v.cliente_nombre)) = lower(trim(c.nombre_negocio)))
) s on true
left join public.puntos_venta_web pv on pv.crm_cliente_id = c.id
where public.tiene_rol('ADMIN','VENDEDOR','MARKETING');

-- ---------------------------------------------------------------------
-- 3. DISTRIBUIDOR: tiendas asignadas
-- ---------------------------------------------------------------------
create table if not exists public.distribuidor_clientes (
  usuario_id      uuid not null references public.perfiles_usuarios(id) on delete cascade,
  crm_cliente_id  uuid not null references public.crm_clientes(id) on delete cascade,
  created_at      timestamptz not null default now(),
  primary key (usuario_id, crm_cliente_id)
);
create index if not exists distribuidor_clientes_cliente_idx on public.distribuidor_clientes (crm_cliente_id);

alter table public.distribuidor_clientes enable row level security;
drop policy if exists "admin_total" on public.distribuidor_clientes;
create policy "admin_total" on public.distribuidor_clientes for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "ver_mis_tiendas" on public.distribuidor_clientes;
create policy "ver_mis_tiendas" on public.distribuidor_clientes for select to authenticated
  using (usuario_id = auth.uid());
revoke all on public.distribuidor_clientes from anon;
grant select, insert, update, delete on public.distribuidor_clientes to authenticated;

-- ¿La tienda es del distribuidor conectado? (ADMIN: todas)
create or replace function public.es_mi_tienda(p_cliente uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin()
      or (public.mi_rol() = 'DISTRIBUIDOR'
          and exists (select 1 from public.distribuidor_clientes
                      where usuario_id = auth.uid() and crm_cliente_id = p_cliente));
$$;

-- Tiendas del distribuidor con sus totales (sin costos)
create or replace function public.tiendas_distribuidor()
returns table (id uuid, nombre_negocio text, contacto_nombre text, distrito text, direccion text,
               whatsapp text, estado text, tiene_roll_screen boolean, total_comprado numeric,
               latas_compradas bigint, por_cobrar numeric, ultima_compra date, num_compras bigint)
language sql stable security definer set search_path = public as $$
  select c.id, c.nombre_negocio, c.contacto_nombre, c.distrito, c.direccion, c.whatsapp, c.estado,
         c.tiene_roll_screen,
         coalesce(sum(v.total_cobrado), 0),
         coalesce(sum(v.cantidad_unidades), 0),
         coalesce(sum(v.total_cobrado) filter (where v.estado_pago = 'Pendiente'), 0),
         max(v.fecha),
         count(v.id)
  from public.crm_clientes c
  left join public.ventas v on v.crm_cliente_id = c.id
  where public.mi_rol() = 'DISTRIBUIDOR' and public.es_mi_tienda(c.id)
  group by c.id
  order by c.nombre_negocio;
$$;

-- Pedidos (ventas) de las tiendas del distribuidor, sin costo, ganancia ni reparto
create or replace function public.pedidos_distribuidor()
returns table (id uuid, fecha date, crm_cliente_id uuid, tienda text, producto text, canal text,
               es_pack_4 boolean, cantidad_packs integer, latas integer, precio_unitario numeric,
               total_cobrado numeric, medio_pago text, estado_pago text)
language sql stable security definer set search_path = public as $$
  select v.id, v.fecha, v.crm_cliente_id, c.nombre_negocio,
         case when v.es_pack_4 then 'Pack 4 Sabores' else coalesce(p.nombre_corto, p.nombre) end,
         v.canal, v.es_pack_4, v.cantidad_packs, v.cantidad_unidades, v.precio_unitario,
         v.total_cobrado, v.medio_pago, v.estado_pago
  from public.ventas v
  join public.crm_clientes c on c.id = v.crm_cliente_id
  left join public.productos p on p.id = v.producto_id
  where public.mi_rol() = 'DISTRIBUIDOR' and public.es_mi_tienda(v.crm_cliente_id)
  order by v.fecha desc, v.created_at desc
  limit 1000;
$$;

revoke execute on function public.es_mi_tienda(uuid), public.tiendas_distribuidor(),
  public.pedidos_distribuidor() from public, anon;
grant execute on function public.es_mi_tienda(uuid), public.tiendas_distribuidor(),
  public.pedidos_distribuidor() to authenticated;


-- >>> migrations/20261214000010_distribuidor_funciones.sql
-- =====================================================================
-- Migración 10: funciones para el DISTRIBUIDOR
--   1. dist_pedidos   → pedidos hechos desde el panel, con estado y envío,
--                       boleta o factura y comprobante en PDF.
--   2. dist_mensajes  → mensajería interna distribuidor ↔ administrador.
--   3. dist_avisos    → avisos del administrador (promos, precios, lotes).
--   4. dist_material  → material de venta (fotos, videos, flyers, textos).
--   5. Bucket privado "documentos" para boletas / facturas.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Pedidos del distribuidor
-- ---------------------------------------------------------------------
create table if not exists public.dist_pedidos (
  id                  uuid primary key default gen_random_uuid(),
  numero              bigint generated always as identity,
  usuario_id          uuid not null default auth.uid() references public.perfiles_usuarios(id) on delete cascade,
  crm_cliente_id      uuid references public.crm_clientes(id) on delete set null,
  packs               integer not null check (packs > 0),
  cajas               integer not null check (cajas > 0),
  precio_caja         numeric(10,2) not null check (precio_caja >= 0),
  total               numeric(12,2) not null check (total >= 0),
  comprobante_tipo    text not null default 'BOLETA' check (comprobante_tipo in ('BOLETA','FACTURA')),
  documento           text,          -- DNI (boleta) o RUC 10 / RUC 20 (factura)
  razon_social        text,
  entrega             text,          -- Agencia Shalom, Marvisur, delivery…
  destino             text,          -- ciudad / dirección
  notas               text,
  estado              text not null default 'RECIBIDO'
                       check (estado in ('RECIBIDO','PREPARACION','ENVIADO','ENTREGADO','CANCELADO')),
  agencia             text,
  codigo_seguimiento  text,
  costo_envio         numeric(10,2),
  comprobante_path    text,          -- archivo en el bucket privado "documentos"
  venta_id            uuid references public.ventas(id) on delete set null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index if not exists dist_pedidos_usuario_idx on public.dist_pedidos (usuario_id, created_at desc);

-- El precio lo pone la base (escala DISTRIBUIDOR), no el navegador.
create or replace function public.dist_pedidos_preparar()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_precio_lata numeric;
  v_latas_caja  integer;
  v_cajas_pack  integer;
begin
  if tg_op = 'INSERT' and not public.is_admin() then
    if public.mi_rol() is distinct from 'DISTRIBUIDOR' then
      raise exception 'Solo un distribuidor puede registrar pedidos';
    end if;
    new.usuario_id := auth.uid();
    new.estado := 'RECIBIDO';
    new.agencia := null; new.codigo_seguimiento := null; new.costo_envio := null;
    new.comprobante_path := null; new.venta_id := null;
    if new.crm_cliente_id is not null and not public.es_mi_tienda(new.crm_cliente_id) then
      raise exception 'Esa tienda no está asignada a tu cuenta';
    end if;
  end if;
  if tg_op = 'INSERT' or new.packs is distinct from old.packs then
    select coalesce(c.unidades_por_caja, 24) into v_latas_caja from public.configuracion_sistema c where c.id = 1;
    select e.precio_lata, greatest(1, e.latas_por_venta / coalesce(v_latas_caja, 24))
      into v_precio_lata, v_cajas_pack
      from public.escalas_precio e where e.codigo = 'DISTRIBUIDOR';
    v_latas_caja := coalesce(v_latas_caja, 24);
    v_cajas_pack := coalesce(v_cajas_pack, 4);
    new.cajas := new.packs * v_cajas_pack;
    new.precio_caja := round(coalesce(v_precio_lata, 5.00) * v_latas_caja, 2);
    new.total := round(new.cajas * new.precio_caja, 2);
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists dist_pedidos_preparar on public.dist_pedidos;
create trigger dist_pedidos_preparar before insert or update on public.dist_pedidos
for each row execute function public.dist_pedidos_preparar();

alter table public.dist_pedidos enable row level security;
drop policy if exists "admin_total" on public.dist_pedidos;
create policy "admin_total" on public.dist_pedidos for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "dist_ve_suyos" on public.dist_pedidos;
create policy "dist_ve_suyos" on public.dist_pedidos for select to authenticated
  using (usuario_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');
drop policy if exists "dist_crea" on public.dist_pedidos;
create policy "dist_crea" on public.dist_pedidos for insert to authenticated
  with check (usuario_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');

-- El distribuidor puede cancelar su pedido mientras siga en RECIBIDO.
create or replace function public.dist_cancelar_pedido(p_pedido uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update public.dist_pedidos set estado = 'CANCELADO'
  where id = p_pedido and usuario_id = auth.uid() and estado = 'RECIBIDO'
    and public.mi_rol() = 'DISTRIBUIDOR';
  if not found then raise exception 'Ese pedido ya no se puede cancelar'; end if;
end $$;

-- ---------------------------------------------------------------------
-- 2. Mensajes distribuidor ↔ administrador
-- ---------------------------------------------------------------------
create table if not exists public.dist_mensajes (
  id               uuid primary key default gen_random_uuid(),
  distribuidor_id  uuid not null references public.perfiles_usuarios(id) on delete cascade,
  autor_id         uuid default auth.uid() references public.perfiles_usuarios(id) on delete set null,
  de_admin         boolean not null default false,
  texto            text not null check (length(trim(texto)) between 1 and 4000),
  leido            boolean not null default false,
  created_at       timestamptz not null default now()
);
create index if not exists dist_mensajes_hilo_idx on public.dist_mensajes (distribuidor_id, created_at);

create or replace function public.dist_mensajes_preparar()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.autor_id := auth.uid();
  new.de_admin := public.is_admin();
  new.leido := false;
  if not new.de_admin then
    new.distribuidor_id := auth.uid();
  end if;
  return new;
end $$;
drop trigger if exists dist_mensajes_preparar on public.dist_mensajes;
create trigger dist_mensajes_preparar before insert on public.dist_mensajes
for each row execute function public.dist_mensajes_preparar();

alter table public.dist_mensajes enable row level security;
drop policy if exists "admin_total" on public.dist_mensajes;
create policy "admin_total" on public.dist_mensajes for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "dist_ve_su_hilo" on public.dist_mensajes;
create policy "dist_ve_su_hilo" on public.dist_mensajes for select to authenticated
  using (distribuidor_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');
drop policy if exists "dist_escribe" on public.dist_mensajes;
create policy "dist_escribe" on public.dist_mensajes for insert to authenticated
  with check (distribuidor_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');

-- Marca como leídos los mensajes que la otra parte escribió en un hilo.
create or replace function public.dist_marcar_leidos(p_distribuidor uuid default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then
    update public.dist_mensajes set leido = true
    where distribuidor_id = p_distribuidor and not de_admin and not leido;
  elsif public.mi_rol() = 'DISTRIBUIDOR' then
    update public.dist_mensajes set leido = true
    where distribuidor_id = auth.uid() and de_admin and not leido;
  end if;
end $$;

-- ---------------------------------------------------------------------
-- 3. Avisos y 4. material de venta
-- ---------------------------------------------------------------------
create table if not exists public.dist_avisos (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  texto       text,
  activo      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.dist_material (
  id               uuid primary key default gen_random_uuid(),
  titulo           text not null,
  tipo             text not null default 'IMAGEN' check (tipo in ('IMAGEN','VIDEO','PDF','OTRO')),
  url              text not null,
  path             text,           -- archivo en el bucket "media" (para borrarlo)
  texto_sugerido   text,           -- texto listo para compartir con la tienda
  orden            integer not null default 0,
  activo           boolean not null default true,
  created_at       timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['dist_avisos','dist_material'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "admin_total" on public.%I', t);
    execute format('create policy "admin_total" on public.%I for all to authenticated
                    using (public.is_admin()) with check (public.is_admin())', t);
    execute format('drop policy if exists "dist_lee_activos" on public.%I', t);
    execute format('create policy "dist_lee_activos" on public.%I for select to authenticated
                    using (activo and public.mi_rol() = ''DISTRIBUIDOR'')', t);
  end loop;
end $$;

revoke all on public.dist_pedidos, public.dist_mensajes, public.dist_avisos, public.dist_material from anon;
grant select, insert, update, delete on public.dist_pedidos, public.dist_mensajes,
  public.dist_avisos, public.dist_material to authenticated;

revoke execute on function public.dist_cancelar_pedido(uuid), public.dist_marcar_leidos(uuid) from public, anon;
grant execute on function public.dist_cancelar_pedido(uuid), public.dist_marcar_leidos(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- 5. Bucket privado "documentos": <usuario_id>/<archivo>.pdf
--    ADMIN sube y borra; cada distribuidor solo descarga su carpeta.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documentos', 'documentos', false, 10485760, array['application/pdf','image/jpeg','image/png'])
on conflict (id) do nothing;

drop policy if exists "documentos_admin" on storage.objects;
create policy "documentos_admin" on storage.objects for all to authenticated
  using (bucket_id = 'documentos' and public.is_admin())
  with check (bucket_id = 'documentos' and public.is_admin());
drop policy if exists "documentos_dist_lee" on storage.objects;
create policy "documentos_dist_lee" on storage.objects for select to authenticated
  using (bucket_id = 'documentos' and public.mi_rol() = 'DISTRIBUIDOR'
         and (storage.foldername(name))[1] = auth.uid()::text);

-- Aviso en la campana del ADMIN (si la función de notificaciones existe en esta base)
do $$
declare t text;
begin
  if exists (select 1 from pg_proc where proname = 'fn_notificar_cualquier_cambio' and pronamespace = 'public'::regnamespace) then
    foreach t in array array['dist_pedidos','dist_mensajes'] loop
      execute format('drop trigger if exists trg_global_notif_%s on public.%I', t, t);
      execute format('create trigger trg_global_notif_%s after insert or update or delete on public.%I
                      for each row execute function public.fn_notificar_cualquier_cambio()', t, t);
    end loop;
  end if;
end $$;


-- >>> migrations/20261215000011_tiktok_videos.sql
-- =====================================================================
-- Migración 11: videos de TikTok preparados por MARKETING y aprobados
-- por el ADMIN antes de programarse o publicarse.
--   * Sin tablas nuevas: reutiliza public.videos_web con ubicacion = 'TIKTOK'
--     y una columna jsonb "tiktok" (audio, hashtags, fecha propuesta,
--     chequeo de reglas, estado y nota del administrador).
--   * El trigger web_requiere_aprobacion (migración 9) ya deja en
--     aprobado = false todo lo que MARKETING crea o edita.
--   * Los videos de TikTok nunca se leen desde la web pública.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================

-- 1. Nueva ubicación TIKTOK
do $$
declare c text;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.videos_web'::regclass and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%ubicacion%'
  loop
    execute format('alter table public.videos_web drop constraint %I', c);
  end loop;
end $$;
alter table public.videos_web add constraint videos_web_ubicacion_check
  check (ubicacion in ('PORTADA_HERO','GALERIA_SABORES','FERIAS_EVENTOS','TIKTOK'));

-- 2. Datos propios de TikTok
alter table public.videos_web add column if not exists tiktok jsonb;
comment on column public.videos_web.tiktok is
  'Solo para ubicacion TIKTOK: {audio_tipo, audio_detalle, hashtags, fecha_propuesta, checklist{audio,marca_agua,contacto,precios}, estado BORRADOR|PROGRAMADO|PUBLICADO, enlace_publicado, nota_admin}';

-- 3. La web pública no ve los videos de TikTok
drop policy if exists "publico_lee_activos" on public.videos_web;
create policy "publico_lee_activos" on public.videos_web for select to anon, authenticated
  using (activo and aprobado and ubicacion <> 'TIKTOK');

-- 4. MARKETING no puede marcar un video de TikTok como programado o publicado;
--    eso lo hace el ADMIN. Si MARKETING lo vuelve a guardar, la nota de
--    "cambios pedidos" se borra porque el video vuelve a revisión.
create or replace function public.tiktok_estado_solo_admin()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.ubicacion = 'TIKTOK' and public.mi_rol() = 'MARKETING' then
    new.tiktok := coalesce(new.tiktok, '{}'::jsonb)
      || jsonb_build_object(
           'estado', coalesce(case when tg_op = 'UPDATE' then old.tiktok->>'estado' end, 'BORRADOR'),
           'enlace_publicado', case when tg_op = 'UPDATE' then old.tiktok->'enlace_publicado' end,
           'nota_admin', null);
  end if;
  return new;
end $$;

drop trigger if exists tiktok_estado_solo_admin on public.videos_web;
create trigger tiktok_estado_solo_admin before insert or update on public.videos_web
  for each row execute function public.tiktok_estado_solo_admin();


-- >>> migrations/20261215000012_pedidos_clientes.sql
-- =====================================================================
-- Migración 12: pedidos de clientes de WhatsApp (boleta/factura y estado)
--   pedidos_clientes: se guarda un pedido cada vez que el equipo envía el
--   "Resumen PDF" desde Chats WhatsApp. El equipo cambia el estado en el panel
--   y el asistente de Kapso lo consulta en /api/bot/pedidos (solo lectura,
--   con token, y solo los pedidos del número que escribe).
-- =====================================================================

create table if not exists public.pedidos_clientes (
  id                  uuid primary key default gen_random_uuid(),
  numero              text not null unique,            -- FYP-261215-1035
  conversacion_id     uuid references public.kapso_conversaciones(id) on delete set null,
  telefono            text not null,                   -- solo dígitos, como en kapso_conversaciones
  cliente             text not null,
  comprobante_tipo    text not null default 'BOLETA' check (comprobante_tipo in ('BOLETA','FACTURA')),
  documento           text,                            -- DNI (boleta) o RUC 10 / RUC 20 (factura)
  razon_social        text,                            -- solo factura
  direccion_fiscal    text,                            -- solo factura (opcional)
  items               jsonb not null default '[]'::jsonb,
  subtotal            numeric(12,2) not null default 0 check (subtotal >= 0),
  costo_envio         numeric(10,2) not null default 0 check (costo_envio >= 0),
  total               numeric(12,2) not null default 0 check (total >= 0),
  entrega             text,
  destino             text,
  codigo_seguimiento  text,
  clave_recojo        text,                            -- nunca sale por el asistente
  medio_pago          text,
  estado_pago         text not null default 'Pendiente' check (estado_pago in ('Pagado','Pendiente')),
  estado              text not null default 'RECIBIDO'
                       check (estado in ('RECIBIDO','PREPARACION','ENVIADO','EN_AGENCIA','ENTREGADO','CANCELADO')),
  notas               text,
  atendido_por        text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint pedido_factura_completa check (
    comprobante_tipo = 'BOLETA'
    or (documento ~ '^(10|20)[0-9]{9}$' and coalesce(razon_social, '') <> '')),
  constraint pedido_boleta_dni check (
    comprobante_tipo = 'FACTURA' or documento is null or documento ~ '^[0-9]{8}$')
);
create index if not exists pedidos_clientes_tel_idx on public.pedidos_clientes (telefono, created_at desc);
create index if not exists pedidos_clientes_conv_idx on public.pedidos_clientes (conversacion_id, created_at desc);

create or replace function public.pedidos_clientes_tocar()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists trg_pedidos_clientes_tocar on public.pedidos_clientes;
create trigger trg_pedidos_clientes_tocar before update on public.pedidos_clientes
  for each row execute function public.pedidos_clientes_tocar();

-- RLS: los mismos que atienden los chats (ADMIN y VENDEDOR).
alter table public.pedidos_clientes enable row level security;
drop policy if exists "Equipo gestiona pedidos de clientes" on public.pedidos_clientes;
create policy "Equipo gestiona pedidos de clientes" on public.pedidos_clientes for all to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));
grant select, insert, update, delete on public.pedidos_clientes to authenticated;
revoke all on public.pedidos_clientes from anon;


-- >>> migrations/20261215000013_tarifas_envio.sql
-- =====================================================================
-- Migración 13: tarifas de envío por agencia (calculadora de la web)
--   Una fila por departamento + ciudad + agencia. Se editan en /admin/envios y
--   la web pública las lee en /tarifas-envio.js para la calculadora "¿Cuánto cuesta
--   el envío?". Los montos son REFERENCIALES: siempre los confirma un asesor.
--
--   Supuesto de tamaño (pedido típico de POPPING JACKY, latas de 240 ml):
--     · precio_caja  = 1 caja x24 latas ≈ 7 kg, ~33 × 22 × 14 cm → Caja L de Shalom (máx. 10 kg)
--     · precio_media = hasta 12 latas   ≈ 3.5 kg               → Caja M de Shalom (máx. 5 kg)
--   Cada caja adicional se cobra a precio_caja_adicional (si está vacío, igual que precio_caja).
-- =====================================================================
create table if not exists public.tarifas_envio (
  id                     uuid primary key default gen_random_uuid(),
  departamento           text not null,
  ciudad                 text not null,
  agencia                text not null check (agencia in ('SHALOM', 'MARVISUR')),
  precio_media           numeric(10,2) check (precio_media is null or precio_media >= 0),
  precio_caja            numeric(10,2) check (precio_caja is null or precio_caja >= 0),
  precio_caja_adicional  numeric(10,2) check (precio_caja_adicional is null or precio_caja_adicional >= 0),
  tiempo                 text,
  nota                   text,
  referencial            boolean not null default true,
  activo                 boolean not null default true,
  orden                  integer not null default 0,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now(),
  constraint tarifas_envio_unica unique (departamento, ciudad, agencia)
);
create index if not exists tarifas_envio_dep_idx on public.tarifas_envio (departamento, ciudad);

drop trigger if exists tarifas_envio_updated on public.tarifas_envio;
create trigger tarifas_envio_updated before update on public.tarifas_envio
for each row execute function public.tocar_updated_at();

alter table public.tarifas_envio enable row level security;
drop policy if exists "admin_total" on public.tarifas_envio;
create policy "admin_total" on public.tarifas_envio for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "publico_lee_activos" on public.tarifas_envio;
create policy "publico_lee_activos" on public.tarifas_envio
  for select to anon, authenticated using (activo);

grant select on public.tarifas_envio to anon;
grant select, insert, update, delete on public.tarifas_envio to authenticated;

-- Datos iniciales: calculadora oficial de Shalom (13-oct-2026, agencia a agencia,
-- origen Lima). FYP Store despacha desde Huancayo, así que son solo referencia.
-- Lima/Callao usan la tarifa de la ruta Lima–Huancayo. Arequipa no tenía Caja L en
-- la fuente: queda vacía (la web dice "te lo cotiza un asesor").
-- Marvisur no publica tabla por caja: sus filas quedan ocultas y vacías para llenarlas.
insert into public.tarifas_envio (departamento, ciudad, agencia, precio_media, precio_caja, tiempo, nota, activo, orden) values
  ('Lima',        'Lima Metropolitana', 'SHALOM', 14, 18, '1 día',     null, true, 10),
  ('Callao',      'Callao',             'SHALOM', 14, 18, '1 día',     null, true, 20),
  ('Ayacucho',    'Ayacucho',           'SHALOM', 13, 18, '1 día',     null, true, 30),
  ('La Libertad', 'Trujillo',           'SHALOM', 14, 19, '1 día',     null, true, 40),
  ('Arequipa',    'Arequipa',           'SHALOM', 15, null, '2 días',  'Caja de 24 latas: te la cotiza un asesor', true, 50),
  ('Cajamarca',   'Cajamarca',          'SHALOM', 15, 20, '2 días',    null, true, 60),
  ('Ucayali',     'Pucallpa',           'SHALOM', 15, 20, '2 días',    null, true, 70),
  ('Lambayeque',  'Chiclayo',           'SHALOM', 16, 22, '2 días',    null, true, 80),
  ('Piura',       'Piura',              'SHALOM', 16, 22, '2 días',    null, true, 90),
  ('Tacna',       'Tacna',              'SHALOM', 16, 22, '2 días',    null, true, 100),
  ('Cusco',       'Cusco',              'SHALOM', 18, 24, '2 días',    null, true, 110),
  ('Puno',        'Puno',               'SHALOM', 18, 24, '2 días',    null, true, 120),
  ('Loreto',      'Iquitos',            'SHALOM', 23, 46, '~10 días (terrestre y fluvial)', null, true, 130),
  ('Lima',        'Lima Metropolitana', 'MARVISUR', null, null, null, null, false, 10),
  ('Callao',      'Callao',             'MARVISUR', null, null, null, null, false, 20),
  ('Ayacucho',    'Ayacucho',           'MARVISUR', null, null, null, null, false, 30),
  ('La Libertad', 'Trujillo',           'MARVISUR', null, null, null, null, false, 40),
  ('Arequipa',    'Arequipa',           'MARVISUR', null, null, null, null, false, 50),
  ('Cajamarca',   'Cajamarca',          'MARVISUR', null, null, null, null, false, 60),
  ('Ucayali',     'Pucallpa',           'MARVISUR', null, null, null, null, false, 70),
  ('Lambayeque',  'Chiclayo',           'MARVISUR', null, null, null, null, false, 80),
  ('Piura',       'Piura',              'MARVISUR', null, null, null, null, false, 90),
  ('Tacna',       'Tacna',              'MARVISUR', null, null, null, null, false, 100),
  ('Cusco',       'Cusco',              'MARVISUR', null, null, null, null, false, 110),
  ('Puno',        'Puno',               'MARVISUR', null, null, null, null, false, 120)
on conflict (departamento, ciudad, agencia) do nothing;


-- >>> migrations/20261215000014_marcas_cobranzas.sql
-- =====================================================================
-- Migración 14: multimarca para distribuidores, cobranzas y material
--   1. productos: precio de distribuidor por caja y precio sugerido de
--      reventa por unidad (para marcas distintas a Popping Jacky).
--   2. dist_pedido_items: productos sueltos (cualquier marca) dentro de un
--      pedido del distribuidor; dist_crear_pedido() crea todo junto.
--   3. Cobranzas: ventas pendientes con contacto (ADMIN y VENDEDOR) y
--      registro de recordatorios enviados.
--   4. dist_material: MARKETING también lo gestiona, con aprobación del ADMIN.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Precios por producto
-- ---------------------------------------------------------------------
alter table public.productos
  add column if not exists precio_distribuidor_caja numeric(10,2) check (precio_distribuidor_caja is null or precio_distribuidor_caja >= 0),
  add column if not exists precio_sugerido_unidad   numeric(10,2) check (precio_sugerido_unidad is null or precio_sugerido_unidad >= 0),
  add column if not exists minimo_cajas_distribuidor integer not null default 1 check (minimo_cajas_distribuidor > 0);

-- ---------------------------------------------------------------------
-- 2. Pedidos con productos de cualquier marca
-- ---------------------------------------------------------------------
alter table public.dist_pedidos drop constraint if exists dist_pedidos_packs_check;
alter table public.dist_pedidos add constraint dist_pedidos_packs_check check (packs >= 0);
alter table public.dist_pedidos drop constraint if exists dist_pedidos_cajas_check;
alter table public.dist_pedidos add constraint dist_pedidos_cajas_check check (cajas >= 0);

create table if not exists public.dist_pedido_items (
  id           uuid primary key default gen_random_uuid(),
  pedido_id    uuid not null references public.dist_pedidos(id) on delete cascade,
  producto_id  uuid not null references public.productos(id) on delete restrict,
  cajas        integer not null check (cajas > 0),
  precio_caja  numeric(10,2) not null check (precio_caja >= 0),
  subtotal     numeric(12,2) not null check (subtotal >= 0),
  venta_id     uuid references public.ventas(id) on delete set null,
  created_at   timestamptz not null default now()
);
create index if not exists dist_pedido_items_pedido_idx on public.dist_pedido_items (pedido_id);

-- Precio de distribuidor de un producto: el suyo, o la escala DISTRIBUIDOR.
create or replace function public.precio_caja_distribuidor(p_producto uuid)
returns numeric language sql stable security definer set search_path = public as $$
  select round(coalesce(p.precio_distribuidor_caja,
                        (select e.precio_lata from public.escalas_precio e where e.codigo = 'DISTRIBUIDOR') * p.unidades_por_caja,
                        5.00 * p.unidades_por_caja), 2)
  from public.productos p where p.id = p_producto;
$$;

-- Totales del pedido = Pack Distribuidor (packs) + productos sueltos.
create or replace function public.dist_pedidos_preparar()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_precio_lata numeric;
  v_latas_caja  integer;
  v_cajas_pack  integer;
  v_items_cajas integer;
  v_items_total numeric;
begin
  if tg_op = 'INSERT' and not public.is_admin() then
    if public.mi_rol() is distinct from 'DISTRIBUIDOR' then
      raise exception 'Solo un distribuidor puede registrar pedidos';
    end if;
    new.usuario_id := auth.uid();
    new.estado := 'RECIBIDO';
    new.agencia := null; new.codigo_seguimiento := null; new.costo_envio := null;
    new.comprobante_path := null; new.venta_id := null;
    if new.crm_cliente_id is not null and not public.es_mi_tienda(new.crm_cliente_id) then
      raise exception 'Esa tienda no está asignada a tu cuenta';
    end if;
  end if;
  select coalesce(c.unidades_por_caja, 24) into v_latas_caja from public.configuracion_sistema c where c.id = 1;
  v_latas_caja := coalesce(v_latas_caja, 24);
  select e.precio_lata, greatest(1, e.latas_por_venta / v_latas_caja)
    into v_precio_lata, v_cajas_pack
    from public.escalas_precio e where e.codigo = 'DISTRIBUIDOR';
  v_cajas_pack := coalesce(v_cajas_pack, 4);
  if tg_op = 'INSERT' or new.packs is distinct from old.packs or new.precio_caja is null then
    new.precio_caja := round(coalesce(v_precio_lata, 5.00) * v_latas_caja, 2);
  end if;
  select coalesce(sum(i.cajas), 0), coalesce(sum(i.subtotal), 0) into v_items_cajas, v_items_total
    from public.dist_pedido_items i where i.pedido_id = new.id;
  new.cajas := new.packs * v_cajas_pack + v_items_cajas;
  new.total := round(new.packs * v_cajas_pack * new.precio_caja + v_items_total, 2);
  new.updated_at := now();
  return new;
end $$;

-- Precio de cada línea lo pone la base; solo ADMIN o dist_crear_pedido() insertan líneas.
create or replace function public.dist_pedido_items_preparar()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and coalesce(current_setting('fyp.creando_pedido', true), '') <> 'si' then
    raise exception 'Usa dist_crear_pedido() para registrar productos';
  end if;
  new.precio_caja := coalesce(public.precio_caja_distribuidor(new.producto_id), 0);
  new.subtotal := round(new.cajas * new.precio_caja, 2);
  return new;
end $$;
drop trigger if exists dist_pedido_items_preparar on public.dist_pedido_items;
create trigger dist_pedido_items_preparar before insert or update of producto_id, cajas on public.dist_pedido_items
for each row execute function public.dist_pedido_items_preparar();

create or replace function public.dist_pedido_items_recalcular()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.dist_pedidos set updated_at = now()
  where id = coalesce(new.pedido_id, old.pedido_id);
  return null;
end $$;
drop trigger if exists dist_pedido_items_recalcular on public.dist_pedido_items;
create trigger dist_pedido_items_recalcular after insert or update or delete on public.dist_pedido_items
for each row execute function public.dist_pedido_items_recalcular();

alter table public.dist_pedido_items enable row level security;
drop policy if exists "admin_total" on public.dist_pedido_items;
create policy "admin_total" on public.dist_pedido_items for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "dist_ve_suyos" on public.dist_pedido_items;
create policy "dist_ve_suyos" on public.dist_pedido_items for select to authenticated
  using (public.mi_rol() = 'DISTRIBUIDOR'
         and exists (select 1 from public.dist_pedidos d where d.id = pedido_id and d.usuario_id = auth.uid()));
revoke all on public.dist_pedido_items from anon;
grant select, insert, update, delete on public.dist_pedido_items to authenticated;

-- Crea el pedido completo: packs de Popping Jacky + productos sueltos.
-- p_items: [{"producto_id": "...", "cajas": 2}, ...]
create or replace function public.dist_crear_pedido(
  p_packs integer, p_items jsonb, p_crm_cliente uuid, p_comprobante text, p_documento text,
  p_razon_social text, p_entrega text, p_destino text, p_notas text)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_id uuid;
  v_item jsonb;
  v_prod public.productos%rowtype;
  v_cajas integer;
  v_precio numeric;
begin
  if public.mi_rol() is distinct from 'DISTRIBUIDOR' then
    raise exception 'Solo un distribuidor puede registrar pedidos';
  end if;
  if coalesce(p_packs, 0) < 0 then raise exception 'Cantidad de packs no válida'; end if;
  if coalesce(p_packs, 0) = 0 and coalesce(jsonb_array_length(p_items), 0) = 0 then
    raise exception 'Agrega al menos un pack o un producto';
  end if;
  insert into public.dist_pedidos (packs, cajas, precio_caja, total, crm_cliente_id, comprobante_tipo,
                                   documento, razon_social, entrega, destino, notas)
  values (coalesce(p_packs, 0), 0, 0, 0, p_crm_cliente, coalesce(p_comprobante, 'BOLETA'),
          nullif(trim(p_documento), ''), nullif(trim(p_razon_social), ''), p_entrega,
          nullif(trim(p_destino), ''), nullif(trim(p_notas), ''))
  returning id into v_id;

  for v_item in select * from jsonb_array_elements(coalesce(p_items, '[]'::jsonb)) loop
    select * into v_prod from public.productos where id = (v_item->>'producto_id')::uuid and activo;
    if not found then raise exception 'Producto no disponible'; end if;
    v_cajas := (v_item->>'cajas')::integer;
    if v_cajas is null or v_cajas < v_prod.minimo_cajas_distribuidor then
      raise exception 'Pide al menos % caja(s) de %', v_prod.minimo_cajas_distribuidor, v_prod.nombre;
    end if;
    v_precio := coalesce(public.precio_caja_distribuidor(v_prod.id), 0);
    -- El trigger de líneas solo acepta inserciones de ADMIN o de esta función.
    perform set_config('fyp.creando_pedido', 'si', true);
    insert into public.dist_pedido_items (pedido_id, producto_id, cajas, precio_caja, subtotal)
    values (v_id, v_prod.id, v_cajas, v_precio, round(v_cajas * v_precio, 2));
  end loop;
  update public.dist_pedidos set updated_at = now() where id = v_id;
  return v_id;
end $$;

revoke execute on function public.dist_crear_pedido(integer, jsonb, uuid, text, text, text, text, text, text),
  public.precio_caja_distribuidor(uuid) from public, anon;
grant execute on function public.dist_crear_pedido(integer, jsonb, uuid, text, text, text, text, text, text),
  public.precio_caja_distribuidor(uuid) to authenticated;

-- Catálogo para el distribuidor (sin costos): productos activos con su precio.
create or replace function public.catalogo_distribuidor()
returns table (id uuid, sku text, nombre text, marca text, presentacion text, imagen_url text, color_hex text,
               unidades_por_caja integer, precio_caja numeric, precio_unidad numeric,
               precio_sugerido_unidad numeric, minimo_cajas integer, incluido_en_pack4 boolean)
language sql stable security definer set search_path = public as $$
  select p.id, p.sku, p.nombre, p.marca, p.presentacion, p.imagen_url, p.color_hex, p.unidades_por_caja,
         public.precio_caja_distribuidor(p.id),
         round(public.precio_caja_distribuidor(p.id) / p.unidades_por_caja, 2),
         coalesce(p.precio_sugerido_unidad, (select e.precio_lata from public.escalas_precio e where e.codigo = 'UNIDAD')),
         p.minimo_cajas_distribuidor, p.incluido_en_pack4
  from public.productos p
  where p.activo and public.tiene_rol('ADMIN','DISTRIBUIDOR')
  order by p.marca, p.orden, p.sku;
$$;
revoke execute on function public.catalogo_distribuidor() from public, anon;
grant execute on function public.catalogo_distribuidor() to authenticated;

-- ---------------------------------------------------------------------
-- 3. Cobranzas
-- ---------------------------------------------------------------------
create table if not exists public.cobranza_recordatorios (
  id              uuid primary key default gen_random_uuid(),
  crm_cliente_id  uuid references public.crm_clientes(id) on delete cascade,
  cliente_nombre  text not null,
  telefono        text,
  monto           numeric(12,2) not null default 0,
  canal           text not null default 'WHATSAPP_LINK' check (canal in ('WHATSAPP_LINK','KAPSO')),
  enviado_por     uuid default auth.uid() references public.perfiles_usuarios(id) on delete set null,
  created_at      timestamptz not null default now()
);
create index if not exists cobranza_recordatorios_cliente_idx on public.cobranza_recordatorios (lower(cliente_nombre), created_at desc);

alter table public.cobranza_recordatorios enable row level security;
drop policy if exists "equipo_cobranzas" on public.cobranza_recordatorios;
create policy "equipo_cobranzas" on public.cobranza_recordatorios for all to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));
revoke all on public.cobranza_recordatorios from anon;
grant select, insert, update, delete on public.cobranza_recordatorios to authenticated;

-- Ventas pendientes de pago con el contacto del cliente (sin costos).
create or replace function public.cobranzas_pendientes()
returns table (venta_id uuid, fecha date, cliente text, crm_cliente_id uuid, whatsapp text, producto text,
               latas integer, total numeric, dias integer, vendedor text)
language sql stable security definer set search_path = public as $$
  select v.id, v.fecha,
         coalesce(c.nombre_negocio, nullif(trim(v.cliente_nombre), ''), 'Sin nombre'),
         coalesce(v.crm_cliente_id, c.id),
         c.whatsapp,
         case when v.es_pack_4 then 'Pack 4 Sabores' else coalesce(p.nombre_corto, p.nombre) end,
         v.cantidad_unidades, v.total_cobrado, (current_date - v.fecha)::integer, v.vendedor
  from public.ventas v
  left join public.crm_clientes c
    on c.id = v.crm_cliente_id
    or (v.crm_cliente_id is null and lower(trim(c.nombre_negocio)) = lower(trim(v.cliente_nombre)))
  left join public.productos p on p.id = v.producto_id
  where v.estado_pago = 'Pendiente' and public.tiene_rol('ADMIN','VENDEDOR')
  order by v.fecha;
$$;
revoke execute on function public.cobranzas_pendientes() from public, anon;
grant execute on function public.cobranzas_pendientes() to authenticated;

-- ---------------------------------------------------------------------
-- 4. Material de venta: MARKETING lo gestiona, con aprobación del ADMIN
-- ---------------------------------------------------------------------
alter table public.dist_material add column if not exists aprobado boolean not null default true;
drop trigger if exists web_requiere_aprobacion on public.dist_material;
create trigger web_requiere_aprobacion before insert or update on public.dist_material
for each row execute function public.web_requiere_aprobacion();

drop policy if exists "marketing_total" on public.dist_material;
create policy "marketing_total" on public.dist_material for all to authenticated
  using (public.tiene_rol('MARKETING')) with check (public.tiene_rol('MARKETING'));
drop policy if exists "dist_lee_activos" on public.dist_material;
create policy "dist_lee_activos" on public.dist_material for select to authenticated
  using (activo and aprobado and public.mi_rol() = 'DISTRIBUIDOR');


-- >>> migrations/20261215000015_endurecer_funciones.sql
-- =====================================================================
-- Migración 15: endurecer funciones (avisos del Security Advisor de Supabase)
--   · Las funciones de TRIGGER con SECURITY DEFINER no deben poder llamarse
--     como RPC (/rest/v1/rpc/...) por anon ni por usuarios conectados.
--     Los triggers siguen funcionando: Postgres no revisa EXECUTE al dispararlos.
--   · tocar_updated_at() con search_path fijo.
-- No cambia datos ni políticas. Se puede correr más de una vez.
-- =====================================================================

do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as firma
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.prosecdef
      and p.prorettype in ('trigger'::regtype, 'event_trigger'::regtype)
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.firma);
  end loop;
end $$;

alter function public.tocar_updated_at() set search_path = public;


-- >>> migrations/20261215000016_anuncio_web.sql
-- =====================================================================
-- Migración 16: anuncio emergente de la web (pedido de FARID 2026-12-15)
--   Una imagen promocional que sale una vez cuando el visitante baja por la
--   web. Se edita en /admin/anuncios. La web muestra el anuncio visible más
--   reciente cuya fecha esté dentro de "desde" / "hasta".
-- =====================================================================
create table if not exists public.anuncios_web (
  id           uuid primary key default gen_random_uuid(),
  titulo       text not null,                 -- nombre interno y texto alternativo de la imagen
  imagen_url   text not null,
  imagen_path  text,                          -- ruta en el bucket media (para borrarla)
  enlace       text,                          -- al tocar la imagen (WhatsApp, sección de la web...)
  desde        date,
  hasta        date,
  frecuencia   text not null default 'VISITA', -- VISITA: una vez por visita · UNA_VEZ: una sola vez por persona
  activo       boolean not null default true,
  aprobado     boolean not null default true,
  created_at   timestamptz not null default now(),
  constraint anuncios_web_rango check (hasta is null or desde is null or hasta >= desde),
  constraint anuncios_web_frecuencia check (frecuencia in ('VISITA','UNA_VEZ'))
);
create index if not exists anuncios_web_created_idx on public.anuncios_web (created_at desc);

alter table public.anuncios_web enable row level security;

drop policy if exists "admin_total" on public.anuncios_web;
create policy "admin_total" on public.anuncios_web for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "editor_total" on public.anuncios_web;
create policy "editor_total" on public.anuncios_web for all to authenticated
  using (public.tiene_rol('MARKETING')) with check (public.tiene_rol('MARKETING'));
drop policy if exists "publico_lee_activos" on public.anuncios_web;
create policy "publico_lee_activos" on public.anuncios_web for select to anon, authenticated
  using (activo and aprobado);

-- Lo que crea o edita MARKETING queda pendiente hasta que un ADMIN lo apruebe.
drop trigger if exists web_requiere_aprobacion on public.anuncios_web;
create trigger web_requiere_aprobacion before insert or update on public.anuncios_web
  for each row execute function public.web_requiere_aprobacion();

grant select on public.anuncios_web to anon;
grant select, insert, update, delete on public.anuncios_web to authenticated;


-- >>> migrations/20261218000017_notificaciones_legibles.sql
-- Notificaciones más claras en la campana del ADMIN
-- * El nombre del registro también sale para puntos de venta (nombre_publico) y pedidos (N.º)
-- * No se anotan columnas técnicas (ids, rutas de archivos, updated_at)
-- * El detalle guarda hasta 1000 letras (antes 240) y termina en "…" si se corta
create or replace function public.fn_notificar_cualquier_cambio()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_uid uuid := auth.uid();
  v_nombre text;
  v_rol text;
  v_modulo text;
  v_accion text;
  v_ref text;
  v_cambios text := '';
  v_old jsonb;
  v_new jsonb;
  v_fila jsonb;
  k text;
begin
  if v_uid is not null then
    select coalesce(nombre_completo, email, 'Usuario'), coalesce(rol, 'USUARIO')
      into v_nombre, v_rol
      from public.perfiles_usuarios where id = v_uid;
  end if;
  v_nombre := coalesce(v_nombre, 'Web / Automatización');
  v_rol := coalesce(v_rol, 'SISTEMA');

  v_modulo := case tg_table_name
    when 'ventas' then 'Ventas & Caja'
    when 'productos' then 'Inventario & Stock'
    when 'ajustes_stock' then 'Inventario & Stock'
    when 'lotes_compras' then 'Compras & Costos'
    when 'lote_detalles' then 'Compras & Costos'
    when 'gastos_operativos' then 'Compras & Costos'
    when 'crm_clientes' then 'CRM Tiendas'
    when 'pedidos_web' then 'Pedidos Web'
    when 'videos_web' then 'Web / CMS (Videos)'
    when 'puntos_venta_web' then 'Web / CMS (Puntos)'
    when 'eventos_web' then 'Web / CMS (Eventos)'
    when 'perfiles_usuarios' then 'Usuarios & Permisos'
    when 'inversor_lotes' then 'Usuarios & Permisos'
    when 'configuracion_sistema' then 'Configuración'
    else initcap(replace(tg_table_name, '_', ' '))
  end;

  if tg_op = 'INSERT' then v_accion := 'CREÓ'; v_new := to_jsonb(new); v_fila := v_new;
  elsif tg_op = 'UPDATE' then v_accion := 'EDITÓ'; v_old := to_jsonb(old); v_new := to_jsonb(new); v_fila := v_new;
  else v_accion := 'ELIMINÓ'; v_old := to_jsonb(old); v_fila := v_old;
  end if;

  v_ref := coalesce(
    v_fila->>'nombre_negocio', v_fila->>'nombre_publico', v_fila->>'cliente_nombre', v_fila->>'titulo',
    v_fila->>'nombre', v_fila->>'nombre_completo', v_fila->>'sabor', v_fila->>'codigo_lote',
    'Pedido N.º ' || (v_fila->>'numero'), v_fila->>'concepto', v_fila->>'email', ''
  );

  if tg_op = 'UPDATE' then
    for k in select jsonb_object_keys(v_new) loop
      if k not in ('updated_at', 'created_at', 'id', 'resuelto_at')
         and k !~ '(_id|_path)$'
         and (v_old->>k is distinct from v_new->>k) then
        v_cambios := v_cambios || k || ': ' || coalesce(v_old->>k, 'vacío') || ' → ' || coalesce(v_new->>k, 'vacío') || ' | ';
      end if;
    end loop;
    if v_cambios = '' then
      return new; -- solo cambiaron columnas técnicas
    end if;
    v_cambios := rtrim(v_cambios, ' | ');
    if length(v_cambios) > 1000 then
      v_cambios := left(v_cambios, 999) || '…';
    end if;
  end if;

  insert into public.notificaciones_admin (usuario_id, usuario_nombre, usuario_rol, modulo, accion, mensaje, detalle_cambios)
  values (
    v_uid, v_nombre, v_rol, v_modulo, v_accion,
    v_nombre || ' ' || lower(v_accion) || ' un registro en ' || v_modulo ||
      case when v_ref <> '' then ' (' || v_ref || ')' else '' end,
    nullif(v_cambios, '')
  );
  return coalesce(new, old);
end;
$$;


-- >>> migrations/20261219000018_vencimientos_clics_wa.sql
-- =====================================================================
-- Migración 18: vencimiento por lote y clics a WhatsApp desde la web
--   1. lote_detalles.fecha_vencimiento: fecha que trae la lata de ese lote.
--      El Centro de alertas avisa lo que vence en 30 días o ya venció.
--   2. web_clics_wa: cada clic en un botón de WhatsApp de la web pública
--      (página, sección y tipo de mensaje). Solo lo escribe /api/clic-wa con
--      la llave de servicio; ADMIN y MARKETING lo leen en el panel.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Vencimiento por lote
-- ---------------------------------------------------------------------
alter table public.lote_detalles
  add column if not exists fecha_vencimiento date;

create index if not exists lote_detalles_vencimiento_idx
  on public.lote_detalles (fecha_vencimiento) where fecha_vencimiento is not null;

-- Lotes con fecha de vencimiento y el stock actual del producto (sin costos).
create or replace function public.lotes_por_vencer(p_dias integer default 30)
returns table (codigo_lote text, producto text, fecha_vencimiento date, dias integer, stock_actual integer)
language sql stable security definer set search_path = public as $$
  select l.codigo_lote,
         coalesce(p.nombre_corto, p.nombre),
         d.fecha_vencimiento,
         (d.fecha_vencimiento - current_date)::integer,
         coalesce(s.stock_actual, 0)::integer
  from public.lote_detalles d
  join public.lotes_compras l on l.id = d.lote_id
  join public.productos p on p.id = d.producto_id
  left join public.v_stock_operativo s on s.id = p.id
  where d.fecha_vencimiento is not null
    and d.fecha_vencimiento <= current_date + greatest(coalesce(p_dias, 30), 0)
    and p.activo
    and public.tiene_rol('ADMIN','VENDEDOR')
  order by d.fecha_vencimiento;
$$;
revoke execute on function public.lotes_por_vencer(integer) from public, anon;
grant execute on function public.lotes_por_vencer(integer) to authenticated;

-- ---------------------------------------------------------------------
-- 2. Clics a WhatsApp desde la web pública
-- ---------------------------------------------------------------------
create table if not exists public.web_clics_wa (
  id          bigint generated always as identity primary key,
  pagina      text not null check (char_length(pagina) <= 60),
  seccion     text not null default 'otra' check (char_length(seccion) <= 60),
  tipo        text not null default 'general' check (char_length(tipo) <= 40),
  created_at  timestamptz not null default now()
);
create index if not exists web_clics_wa_fecha_idx on public.web_clics_wa (created_at desc);

alter table public.web_clics_wa enable row level security;
drop policy if exists "leer_clics_wa" on public.web_clics_wa;
create policy "leer_clics_wa" on public.web_clics_wa for select to authenticated
  using (public.tiene_rol('ADMIN','MARKETING'));
revoke all on public.web_clics_wa from anon;
revoke insert, update, delete on public.web_clics_wa from authenticated;
grant select on public.web_clics_wa to authenticated;


-- >>> migrations/20261219000019_meta_ventas.sql
-- =====================================================================
-- Migración 19: meta de ventas del mes
--   configuracion_sistema.meta_ventas_mes: monto en soles que FYP CORP quiere
--   vender cada mes. El Resumen muestra el avance y el Centro de alertas avisa
--   si el ritmo del mes va por debajo. Vacío = sin meta.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
alter table public.configuracion_sistema
  add column if not exists meta_ventas_mes numeric(12,2)
  check (meta_ventas_mes is null or meta_ventas_mes > 0);


-- >>> migrations/20261221000020_anuncio_video_formato.sql
-- =====================================================================
-- Migración 20: el anuncio emergente acepta video y formato (pedido de FARID 2026-12-21)
--   tipo     IMAGEN | VIDEO (con VIDEO, imagen_url guarda la miniatura del video)
--   formato  AUTO (tamaño original) | 9:16 | 4:3 | 1:1
-- =====================================================================
alter table public.anuncios_web add column if not exists tipo text not null default 'IMAGEN';
alter table public.anuncios_web add column if not exists video_url text;
alter table public.anuncios_web add column if not exists video_path text;
alter table public.anuncios_web add column if not exists formato text not null default 'AUTO';

alter table public.anuncios_web drop constraint if exists anuncios_web_tipo;
alter table public.anuncios_web add constraint anuncios_web_tipo
  check (tipo in ('IMAGEN','VIDEO') and (tipo = 'IMAGEN' or video_url is not null));
alter table public.anuncios_web drop constraint if exists anuncios_web_formato;
alter table public.anuncios_web add constraint anuncios_web_formato
  check (formato in ('AUTO','9:16','4:3','1:1'));


-- >>> migrations/20261223000021_marca_contenido.sql
-- =====================================================================
-- Migración 21: marca del contenido y de los gastos
--   Agrega `marca` a videos, eventos, anuncios, material de venta y gastos para
--   clasificarlos en el panel cuando FYP CORP vende varias marcas.
--   Vacío = general (sirve para todas las marcas).
--   Los videos, anuncios y material que ya existen son de Popping Jacky, así que
--   quedan en POSSMEI. Se hace con un valor por defecto que luego se quita: así no
--   se dispara la aprobación de contenido ni se crean notificaciones.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
alter table public.videos_web        add column if not exists marca text default 'POSSMEI';
alter table public.anuncios_web      add column if not exists marca text default 'POSSMEI';
alter table public.dist_material     add column if not exists marca text default 'POSSMEI';
alter table public.eventos_web       add column if not exists marca text;
alter table public.gastos_operativos add column if not exists marca text;

alter table public.videos_web    alter column marca drop default;
alter table public.anuncios_web  alter column marca drop default;
alter table public.dist_material alter column marca drop default;

-- La API de Supabase reconoce las columnas nuevas de inmediato
notify pgrst, 'reload schema';


-- >>> migrations/20261223000022_productos_proveedores.sql
-- =====================================================================
-- Migración 22: sección Productos (marcas, proveedores y pedidos a proveedores)
--   proveedores         → a quién se le compra y su WhatsApp
--   marcas              → cada marca con su proveedor (una marca puede existir sin productos)
--   pedidos_proveedores → lo que FYP CORP le pide a cada proveedor y en qué va
--   renombrar_marca()   → cambia el nombre de una marca en todo el sistema de una sola vez
-- La marca de un producto sigue siendo `productos.fabricante` ("POSSMEI (Taiwán)"); la tabla
-- marcas guarda el nombre y el país por separado. Solo el ADMIN entra a estas tablas.
-- Carga inicial: las marcas que ya tienen productos y los proveedores de las compras registradas.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.proveedores (
  id            uuid primary key default gen_random_uuid(),
  nombre        text not null check (trim(nombre) <> ''),
  contacto      text,                                   -- persona que recibe el pedido
  whatsapp      text,                                   -- solo dígitos, con código de país
  ruc           text,
  dias_entrega  integer not null default 7 check (dias_entrega between 0 and 365),
  notas         text,
  activo        boolean not null default true,
  created_at    timestamptz not null default now()
);
create unique index if not exists proveedores_nombre_idx on public.proveedores (lower(trim(nombre)));

create table if not exists public.marcas (
  id            uuid primary key default gen_random_uuid(),
  nombre        text not null check (trim(nombre) <> '' and nombre !~ '[()]'),
  pais          text check (pais !~ '[()]'),
  proveedor_id  uuid references public.proveedores(id) on delete set null,
  notas         text,
  created_at    timestamptz not null default now()
);
create unique index if not exists marcas_nombre_idx on public.marcas (lower(trim(nombre)));
create index if not exists marcas_proveedor_idx on public.marcas (proveedor_id);

create table if not exists public.pedidos_proveedores (
  id            uuid primary key default gen_random_uuid(),
  numero        text not null unique,                   -- PED-261222-2048
  proveedor_id  uuid references public.proveedores(id) on delete set null,
  proveedor     text not null,                          -- nombre al momento de pedir
  items         jsonb not null default '[]'::jsonb,     -- [{producto_id, sku, nombre, marca, cajas, unidades}]
  cajas         integer not null check (cajas > 0),
  notas         text,
  estado        text not null default 'POR_ENVIAR'
                 check (estado in ('POR_ENVIAR','ENVIADO','CONFIRMADO','RECIBIDO','CANCELADO')),
  enviado_at    timestamptz,
  created_at    timestamptz not null default now()
);
create index if not exists pedidos_proveedores_fecha_idx on public.pedidos_proveedores (created_at desc);
create index if not exists pedidos_proveedores_prov_idx on public.pedidos_proveedores (proveedor_id);

-- RLS: solo ADMIN
do $$
declare t text;
begin
  foreach t in array array['proveedores','marcas','pedidos_proveedores'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "Admin gestiona %s" on public.%I', t, t);
    execute format('create policy "Admin gestiona %s" on public.%I for all to authenticated
      using (public.tiene_rol(''ADMIN'')) with check (public.tiene_rol(''ADMIN''))', t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('revoke all on public.%I from anon', t);
  end loop;
end $$;

-- Cambia el nombre (y el país) de una marca en sus productos y en el contenido de la migración 21.
-- security invoker: RLS decide; quien no es ADMIN no encuentra la marca.
create or replace function public.renombrar_marca(p_id uuid, p_nombre text, p_pais text)
returns void language plpgsql security invoker set search_path = public as $$
declare
  v_antes text;
  v_nombre text := trim(p_nombre);
  v_pais text := nullif(trim(coalesce(p_pais, '')), '');
  t text;
begin
  select nombre into v_antes from public.marcas where id = p_id for update;
  if v_antes is null then raise exception 'No se encontró la marca'; end if;

  update public.marcas set nombre = v_nombre, pais = v_pais where id = p_id;

  update public.productos p set
    fabricante = v_nombre || coalesce(' (' || v_pais || ')', ''),
    -- Si la línea solo repetía el nombre de la marca, también cambia
    marca = case when lower(trim(p.marca)) = lower(trim(v_antes)) then v_nombre else p.marca end
  where lower(coalesce(nullif(trim(regexp_replace(p.fabricante, '\s*\(.*$', '')), ''), trim(p.marca))) = lower(trim(v_antes));

  if v_antes is distinct from v_nombre then
    foreach t in array array['videos_web','eventos_web','anuncios_web','dist_material','gastos_operativos'] loop
      if exists (select 1 from information_schema.columns
                 where table_schema = 'public' and table_name = t and column_name = 'marca') then
        execute format('update public.%I set marca = $1 where lower(trim(marca)) = lower(trim($2))', t) using v_nombre, v_antes;
      end if;
    end loop;
  end if;
end $$;
revoke execute on function public.renombrar_marca(uuid, text, text) from public, anon;
grant execute on function public.renombrar_marca(uuid, text, text) to authenticated;

-- Carga inicial -------------------------------------------------------
insert into public.proveedores (nombre)
select distinct on (lower(trim(proveedor))) trim(proveedor)
from public.lotes_compras where trim(proveedor) <> ''
order by lower(trim(proveedor)), fecha desc
on conflict do nothing;

-- Cada marca queda con el proveedor de su compra más reciente
insert into public.marcas (nombre, pais, proveedor_id)
select distinct on (lower(m.nombre)) m.nombre, m.pais, pr.id
from (
  select p.id,
    regexp_replace(coalesce(nullif(trim(regexp_replace(p.fabricante, '\s*\(.*$', '')), ''), trim(p.marca)), '[()]', '', 'g') as nombre,
    nullif(trim(substring(p.fabricante from '\(([^()]*)\)')), '') as pais
  from public.productos p
) m
left join public.lote_detalles d on d.producto_id = m.id
left join public.lotes_compras l on l.id = d.lote_id
left join public.proveedores pr on lower(trim(pr.nombre)) = lower(trim(l.proveedor))
where m.nombre <> ''
order by lower(m.nombre), l.fecha desc nulls last, m.pais nulls last
on conflict do nothing;

-- La API de Supabase reconoce las tablas nuevas de inmediato
notify pgrst, 'reload schema';


-- >>> migrations/20261223000023_medios_pago.sql
-- =====================================================================
-- Migración 23: sección Medios de pago
--   medios_pago          → Yape, Plin (celular y QR) y cuentas bancarias donde se recibe el dinero
--   bucket "medios-pago" → imágenes de los QR. Es privado y solo el ADMIN sube o cambia archivos:
--                          en "media" también escribe MARKETING y un QR cambiado desvía los pagos.
-- ADMIN gestiona todo; VENDEDOR y DISTRIBUIDOR solo ven los que están activos.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.medios_pago (
  id           uuid primary key default gen_random_uuid(),
  tipo         text not null check (tipo in ('YAPE','PLIN','BANCO')),
  titular      text not null check (trim(titular) <> ''),
  celular      text check (celular ~ '^9[0-9]{8}$'),          -- Yape y Plin
  qr_path      text,                                          -- archivo en el bucket medios-pago
  qr_fecha     timestamptz,                                   -- cuándo se cambió el QR (sale en el historial)
  banco        text,
  tipo_cuenta  text check (tipo_cuenta in ('AHORROS','CORRIENTE')),
  moneda       text not null default 'PEN' check (moneda in ('PEN','USD')),
  cuenta       text check (cuenta ~ '^[0-9]{8,20}$'),
  cci          text check (cci ~ '^[0-9]{20}$'),
  activo       boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  -- Cómo se nombra en la campana y en el historial de cambios
  nombre       text generated always as
                 (case tipo when 'YAPE' then 'Yape' when 'PLIN' then 'Plin' else coalesce(banco, 'Banco') end || ' de ' || titular) stored,
  constraint medios_pago_completo check (
    case when tipo = 'BANCO' then coalesce(trim(banco), '') <> '' and tipo_cuenta is not null and coalesce(cuenta, cci) is not null
         else coalesce(celular, qr_path) is not null end)
);

drop trigger if exists medios_pago_updated on public.medios_pago;
create trigger medios_pago_updated before update on public.medios_pago
for each row execute function public.tocar_updated_at();

alter table public.medios_pago enable row level security;
drop policy if exists "Admin gestiona medios_pago" on public.medios_pago;
create policy "Admin gestiona medios_pago" on public.medios_pago for all to authenticated
  using (public.tiene_rol('ADMIN')) with check (public.tiene_rol('ADMIN'));
drop policy if exists "Equipo ve medios_pago activos" on public.medios_pago;
create policy "Equipo ve medios_pago activos" on public.medios_pago for select to authenticated
  using (activo and public.tiene_rol('VENDEDOR','DISTRIBUIDOR'));
revoke all on public.medios_pago from anon;
grant select, insert, update, delete on public.medios_pago to authenticated;

-- QR: bucket privado
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('medios-pago', 'medios-pago', false, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;

drop policy if exists "medios_pago_admin" on storage.objects;
create policy "medios_pago_admin" on storage.objects for all to authenticated
  using (bucket_id = 'medios-pago' and public.tiene_rol('ADMIN'))
  with check (bucket_id = 'medios-pago' and public.tiene_rol('ADMIN'));
-- El equipo solo descarga los QR de medios activos (la subconsulta pasa por la RLS de medios_pago)
drop policy if exists "medios_pago_equipo_lee" on storage.objects;
create policy "medios_pago_equipo_lee" on storage.objects for select to authenticated
  using (bucket_id = 'medios-pago' and public.tiene_rol('VENDEDOR','DISTRIBUIDOR')
         and exists (select 1 from public.medios_pago m where m.qr_path = storage.objects.name));

-- Todo cambio queda en la campana y el historial (si esta base los tiene)
do $$
begin
  if exists (select 1 from pg_proc where proname = 'fn_notificar_cualquier_cambio' and pronamespace = 'public'::regnamespace)
     and to_regclass('public.notificaciones_admin') is not null then
    drop trigger if exists trg_global_notif_medios_pago on public.medios_pago;
    create trigger trg_global_notif_medios_pago after insert or update or delete on public.medios_pago
    for each row execute function public.fn_notificar_cualquier_cambio();
  end if;
end $$;

-- La API de Supabase reconoce la tabla nueva de inmediato
notify pgrst, 'reload schema';


-- >>> migrations/20261223000024_cierres_caja.sql
-- =====================================================================
-- Migración 24: cierre de caja en Venta rápida
--   cierres_caja      → un registro por cada caja cerrada: qué ventas entraron, cuánto por medio de
--                       pago y si el efectivo contado cuadró
--   cerrar_caja()     → cierra las ventas indicadas; los montos los calcula la base, no el celular
--   ventas_cerradas() → ventas de eventos que ya están en un cierre (para no volver a contarlas)
-- ADMIN cierra y ve todo, y puede reabrir (borra el cierre, nunca las ventas).
-- VENDEDOR solo cierra sus propias ventas y solo ve sus cierres.
-- No cambia la tabla ventas. Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.cierres_caja (
  id                uuid primary key,
  evento            text,
  desde             timestamptz not null,           -- primera venta
  hasta             timestamptz not null,           -- última venta
  ventas            uuid[] not null check (cardinality(ventas) > 0),
  operaciones       integer not null,
  unidades          integer not null,
  total             numeric(12,2) not null,         -- solo lo cobrado
  por_medio         jsonb not null,                 -- [{medio, monto, operaciones}]
  fondo             numeric(10,2) not null default 0 check (fondo >= 0),       -- sencillo con que se empezó
  efectivo_contado  numeric(10,2) check (efectivo_contado >= 0),               -- null: no se contó
  cerrado_por       uuid not null,
  cerrado_nombre    text,
  cerrado_at        timestamptz not null default now()
);
create index if not exists cierres_caja_fecha_idx on public.cierres_caja (cerrado_at desc);
create index if not exists cierres_caja_ventas_idx on public.cierres_caja using gin (ventas);

alter table public.cierres_caja enable row level security;
drop policy if exists "cierres_lee" on public.cierres_caja;
create policy "cierres_lee" on public.cierres_caja for select to authenticated
  using (public.tiene_rol('ADMIN') or (public.tiene_rol('VENDEDOR') and cerrado_por = auth.uid()));
drop policy if exists "cierres_reabre_admin" on public.cierres_caja;
create policy "cierres_reabre_admin" on public.cierres_caja for delete to authenticated
  using (public.tiene_rol('ADMIN'));
-- Se crean solo con cerrar_caja() y no se editan
revoke all on public.cierres_caja from anon, authenticated;
grant select, delete on public.cierres_caja to authenticated;

create or replace function public.cerrar_caja(p_id uuid, p_evento text, p_ventas uuid[], p_fondo numeric, p_contado numeric)
returns public.cierres_caja
language plpgsql security definer set search_path = public as $$
declare
  v_admin boolean := public.tiene_rol('ADMIN');
  v_pedidas integer;
  c public.cierres_caja;
begin
  if not public.tiene_rol('ADMIN', 'VENDEDOR') then
    raise exception 'No tienes permiso para cerrar la caja.' using errcode = '42501';
  end if;
  -- De a uno: dos celulares no pueden cerrar las mismas ventas
  perform pg_advisory_xact_lock(hashtext('cierres_caja'));
  -- Reintento después de perder la respuesta: ya estaba cerrada
  select * into c from public.cierres_caja where id = p_id and cerrado_por = auth.uid();
  if found then return c; end if;

  select count(distinct x) into v_pedidas from unnest(p_ventas) x;
  if v_pedidas = 0 then raise exception 'No hay ventas por cerrar.'; end if;

  with v as (
    select t.* from public.ventas t
    where t.id = any (p_ventas) and t.canal = 'Feria / Evento'
      and (v_admin or t.registrado_por = auth.uid())
      and not exists (select 1 from public.cierres_caja x where x.ventas @> array[t.id])
  ), cobros as (
    -- Los productos de una misma venta se guardan juntos: comparten created_at
    select medio_pago, sum(total_cobrado) as monto, count(distinct (created_at, registrado_por)) as operaciones
    from v where estado_pago = 'Pagado' group by medio_pago
  )
  insert into public.cierres_caja (id, evento, desde, hasta, ventas, operaciones, unidades, total, por_medio, fondo, efectivo_contado, cerrado_por, cerrado_nombre)
  select p_id, nullif(left(trim(p_evento), 80), ''), min(v.created_at), max(v.created_at), array_agg(v.id),
    count(distinct (v.created_at, v.registrado_por)), sum(v.cantidad_unidades),
    coalesce((select sum(monto) from cobros), 0),
    coalesce((select jsonb_agg(jsonb_build_object('medio', medio_pago, 'monto', monto, 'operaciones', operaciones) order by monto desc) from cobros), '[]'::jsonb),
    coalesce(p_fondo, 0), p_contado, auth.uid(),
    (select nombre_completo from public.perfiles_usuarios where id = auth.uid())
  from v having count(*) = v_pedidas
  returning * into c;
  -- Alguien borró o cerró una de esas ventas mientras se contaba
  if c.id is null then
    raise exception 'La caja cambió mientras la cerrabas. Revisa los montos y vuelve a intentar.' using errcode = 'P0001';
  end if;
  return c;
end $$;

create or replace function public.ventas_cerradas(p_desde timestamptz)
returns uuid[] language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(v.id), '{}') from public.ventas v
  where v.canal = 'Feria / Evento' and v.created_at >= p_desde
    and (public.tiene_rol('ADMIN') or (public.tiene_rol('VENDEDOR') and v.registrado_por = auth.uid()))
    and exists (select 1 from public.cierres_caja x where x.ventas @> array[v.id]);
$$;

revoke all on function public.cerrar_caja(uuid, text, uuid[], numeric, numeric) from public, anon;
revoke all on function public.ventas_cerradas(timestamptz) from public, anon;
grant execute on function public.cerrar_caja(uuid, text, uuid[], numeric, numeric) to authenticated;
grant execute on function public.ventas_cerradas(timestamptz) to authenticated;

-- La API de Supabase reconoce la tabla y las funciones nuevas de inmediato
notify pgrst, 'reload schema';


-- >>> migrations/20261223000025_pedidos_automaticos.sql
-- =====================================================================
-- Migración 25: pedido a proveedor que se prepara solo cuando baja el stock
--   preparar_pedidos_proveedores() → revisa el stock y deja el pedido en "Por enviar", con aviso en la campana
--   trg_stock_pide_*               → la llaman después de cada venta o ajuste de stock
-- No envía nada: el ADMIN abre el pedido y lo manda por su WhatsApp.
-- Usa las mismas reglas que cajasSugeridas() en lib/pedidosProveedor.ts: si cambias una, cambia la otra.
-- Un producto de un pedido automático cancelado no se vuelve a pedir solo durante 7 días.
-- Idempotente: se puede correr más de una vez. Necesita la migración 22.
-- =====================================================================
alter table public.pedidos_proveedores add column if not exists automatico boolean not null default false;
alter table public.pedidos_proveedores add column if not exists cancelado_at timestamptz;

create or replace function public.fn_pedido_proveedor_cancelado()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.estado = 'CANCELADO' and old.estado <> 'CANCELADO' then new.cancelado_at := now(); end if;
  return new;
end $$;
drop trigger if exists trg_pedido_proveedor_cancelado on public.pedidos_proveedores;
create trigger trg_pedido_proveedor_cancelado before update of estado on public.pedidos_proveedores
for each row execute function public.fn_pedido_proveedor_cancelado();

/* Devuelve cuántos pedidos creó o completó */
create or replace function public.preparar_pedidos_proveedores()
returns integer language plpgsql security definer set search_path = public as $$
declare
  c_dias_ventas constant integer := 30;     -- DIAS_VENTAS
  c_dias_cobertura constant integer := 30;  -- DIAS_COBERTURA
  v_hoy date := (now() at time zone 'America/Lima')::date;
  v_prov record;
  v_pedido public.pedidos_proveedores;
  v_hora timestamp;
  v_mensaje text;
  v_detalle text;
  v_total integer := 0;
begin
  -- De a uno: dos ventas al mismo tiempo no crean dos pedidos iguales
  perform pg_advisory_xact_lock(hashtext('preparar_pedidos_proveedores'));

  for v_prov in
    with vendido as (
      select x.pid, sum(x.n) as n from (
        select producto_id as pid, cantidad_unidades as n from public.ventas where not es_pack_4 and fecha >= v_hoy - c_dias_ventas
        union all
        select unnest(pack_productos), cantidad_packs from public.ventas where es_pack_4 and fecha >= v_hoy - c_dias_ventas
      ) x group by x.pid
    ), viene as (
      select i->>'producto_id' as pid, sum((i->>'cajas')::integer) as cajas
      from public.pedidos_proveedores p, jsonb_array_elements(p.items) i
      where p.estado in ('POR_ENVIAR','ENVIADO','CONFIRMADO') group by 1
    ), en_pausa as (
      select distinct i->>'producto_id' as pid
      from public.pedidos_proveedores p, jsonb_array_elements(p.items) i
      where p.automatico and p.estado = 'CANCELADO' and p.cancelado_at > now() - interval '7 days'
    ), datos as (
      select pr.id as proveedor_id, pr.nombre as proveedor, p.id, p.sku, p.nombre, p.orden, m.nombre as marca,
        greatest(1, p.unidades_por_caja) as caja,
        greatest(0, s.stock_actual) + coalesce(vi.cajas, 0) * greatest(1, p.unidades_por_caja) as hay,
        s.stock_minimo + coalesce(ve.n, 0)::numeric * pr.dias_entrega / c_dias_ventas as punto_pedido,
        s.stock_minimo + coalesce(ve.n, 0)::numeric * (pr.dias_entrega + c_dias_cobertura) / c_dias_ventas as meta
      from public.productos p
      join public.v_stock s on s.id = p.id
      join public.marcas m on lower(trim(m.nombre)) =
        lower(coalesce(nullif(trim(regexp_replace(p.fabricante, '\s*\(.*$', '')), ''), trim(p.marca)))
      join public.proveedores pr on pr.id = m.proveedor_id and pr.activo
      left join vendido ve on ve.pid = p.id
      left join viene vi on vi.pid = p.id::text
      where p.activo and not exists (select 1 from en_pausa e where e.pid = p.id::text)
    ), falta as (
      select *, greatest(1, ceil((meta - hay) / caja))::integer as cajas from datos where hay <= punto_pedido
    )
    select proveedor_id, proveedor, sum(cajas)::integer as cajas,
      jsonb_agg(jsonb_build_object('producto_id', id, 'sku', sku, 'nombre', nombre, 'marca', marca,
        'cajas', cajas, 'unidades', cajas * caja) order by orden, nombre) as items
    from falta group by proveedor_id, proveedor
  loop
    select * into v_pedido from public.pedidos_proveedores
    where proveedor_id = v_prov.proveedor_id and automatico and estado = 'POR_ENVIAR'
    order by created_at desc limit 1 for update;

    if found then
      -- Ya había uno sin enviar: se le suma lo nuevo en lugar de crear otro
      update public.pedidos_proveedores set
        cajas = cajas + v_prov.cajas,
        items = (
          select jsonb_agg(x.fila || jsonb_build_object('cajas', x.cajas, 'unidades', x.unidades) order by x.pos)
          from (
            select (array_agg(i order by n))[1] as fila, sum((i->>'cajas')::integer) as cajas,
              sum((i->>'unidades')::integer) as unidades, min(n) as pos
            from jsonb_array_elements(v_pedido.items || v_prov.items) with ordinality as t(i, n)
            group by i->>'producto_id'
          ) x)
      where id = v_pedido.id returning * into v_pedido;
    else
      -- Mismo formato que numeroPedido(): PED-261222-204815
      v_hora := date_trunc('second', clock_timestamp() at time zone 'America/Lima');
      while exists (select 1 from public.pedidos_proveedores where numero = 'PED-' || to_char(v_hora, 'YYMMDD-HH24MISS')) loop
        v_hora := v_hora + interval '1 second';
      end loop;
      insert into public.pedidos_proveedores (numero, proveedor_id, proveedor, items, cajas, automatico)
      values ('PED-' || to_char(v_hora, 'YYMMDD-HH24MISS'), v_prov.proveedor_id, v_prov.proveedor, v_prov.items, v_prov.cajas, true)
      returning * into v_pedido;
    end if;
    v_total := v_total + 1;

    if to_regclass('public.notificaciones_admin') is not null then
      v_mensaje := 'dejó listo el pedido ' || v_pedido.numero || ' para ' || v_pedido.proveedor;
      select string_agg((i->>'cajas') || case when i->>'cajas' = '1' then ' caja de ' else ' cajas de ' end || (i->>'nombre'), E'\n' order by n)
        into v_detalle from jsonb_array_elements(v_pedido.items) with ordinality as t(i, n);
      v_detalle := left(v_detalle, 1000);
      -- Si el aviso anterior de este pedido sigue sin leer, se actualiza en lugar de repetirlo
      update public.notificaciones_admin set detalle_cambios = v_detalle
      where modulo = 'Pedidos a proveedores' and accion = 'AVISO' and mensaje = v_mensaje and not leido;
      if not found then
        insert into public.notificaciones_admin (usuario_id, usuario_nombre, usuario_rol, modulo, accion, mensaje, detalle_cambios)
        values (null, 'Asistente FYP', 'SISTEMA', 'Pedidos a proveedores', 'AVISO', v_mensaje, v_detalle);
      end if;
    end if;
  end loop;
  return v_total;
end $$;

create or replace function public.fn_stock_pide()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform public.preparar_pedidos_proveedores();
  return null;
exception when others then
  -- Una venta nunca se pierde porque falle el pedido automático
  raise warning 'Pedido automático: %', sqlerrm;
  return null;
end $$;

drop trigger if exists trg_stock_pide_ventas on public.ventas;
create trigger trg_stock_pide_ventas after insert or update on public.ventas
for each statement execute function public.fn_stock_pide();
drop trigger if exists trg_stock_pide_ajustes on public.ajustes_stock;
create trigger trg_stock_pide_ajustes after insert or update on public.ajustes_stock
for each statement execute function public.fn_stock_pide();

revoke all on function public.preparar_pedidos_proveedores() from public, anon, authenticated;
revoke all on function public.fn_stock_pide() from public, anon, authenticated;
revoke all on function public.fn_pedido_proveedor_cancelado() from public, anon, authenticated;
grant execute on function public.preparar_pedidos_proveedores() to service_role;

-- Primera revisión con el stock de hoy
select public.preparar_pedidos_proveedores();

-- La API de Supabase reconoce las columnas nuevas de inmediato
notify pgrst, 'reload schema';


-- >>> migrations/20261223000026_cobranza_automatica.sql
-- =====================================================================
-- Migración 26: recordatorios de cobranza automáticos por WhatsApp
--   cobranza_auto          → una sola fila con las reglas (empieza APAGADO: aplicar esta
--                            migración no envía nada)
--   cobranza_recordatorios → distingue los automáticos y guarda si salieron o por qué no
-- Los envíos los hace /api/cron/cobranzas con la llave service_role.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.cobranza_auto (
  id            integer primary key default 1 check (id = 1),
  activo        boolean not null default false,
  dias_primero  integer not null default 7 check (dias_primero between 1 and 90),   -- días desde la venta
  cada_dias     integer not null default 7 check (cada_dias between 1 and 60),      -- separación entre recordatorios
  maximo        integer not null default 3 check (maximo between 1 and 10),         -- por deuda
  pausados      uuid[] not null default '{}',                                       -- clientes que no reciben automáticos
  updated_at    timestamptz not null default now()
);
insert into public.cobranza_auto (id) values (1) on conflict (id) do nothing;

alter table public.cobranza_auto enable row level security;
drop policy if exists "admin_total" on public.cobranza_auto;
create policy "admin_total" on public.cobranza_auto for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
revoke all on public.cobranza_auto from anon, authenticated;
grant select, update on public.cobranza_auto to authenticated;
grant select, insert, update, delete on public.cobranza_auto to service_role;

alter table public.cobranza_recordatorios
  add column if not exists automatico boolean not null default false,
  add column if not exists estado text not null default 'ENVIADO' check (estado in ('ENVIANDO','ENVIADO','FALLIDO')),
  add column if not exists detalle text,                                            -- motivo del fallo
  add column if not exists dia date not null default (now() at time zone 'America/Lima')::date;

-- Un solo automático por cliente y día, aunque el cron se dispare dos veces
create unique index if not exists cobranza_recordatorios_auto_dia_idx
  on public.cobranza_recordatorios (crm_cliente_id, dia) where automatico;
grant select, insert, update, delete on public.cobranza_recordatorios to service_role;

notify pgrst, 'reload schema';


-- >>> migrations/20261223000027_resumen_evento.sql
-- =====================================================================
-- Migración 27: resumen de cada evento por WhatsApp al cerrar la caja
--   resumen_evento_config → a qué número llega y si está encendido (solo ADMIN)
--   cierres_caja_avisos   → si el resumen de cada cierre salió; evita mandarlo dos veces
-- El resumen lleva la ganancia: ni el número ni el estado los ve el VENDEDOR.
-- Necesita la migración 24. Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.resumen_evento_config (
  id          smallint primary key default 1 check (id = 1),
  activo      boolean not null default false,
  telefono    text check (telefono ~ '^[0-9]{9,15}$'),
  updated_at  timestamptz not null default now(),
  constraint resumen_evento_con_numero check (not activo or telefono is not null)
);
insert into public.resumen_evento_config (id) values (1) on conflict (id) do nothing;

-- Al reabrir una caja se borra su cierre y, con él, su aviso: el nuevo cierre manda otro resumen
create table if not exists public.cierres_caja_avisos (
  cierre_id       uuid primary key references public.cierres_caja(id) on delete cascade,
  estado          text not null check (estado in ('ENVIANDO', 'ENVIADO', 'FALLIDO')),
  motivo          text,
  actualizado_at  timestamptz not null default now()
);

alter table public.resumen_evento_config enable row level security;
alter table public.cierres_caja_avisos enable row level security;
drop policy if exists "resumen_evento_admin_lee" on public.resumen_evento_config;
create policy "resumen_evento_admin_lee" on public.resumen_evento_config for select to authenticated
  using (public.tiene_rol('ADMIN'));
drop policy if exists "resumen_evento_admin_edita" on public.resumen_evento_config;
create policy "resumen_evento_admin_edita" on public.resumen_evento_config for update to authenticated
  using (public.tiene_rol('ADMIN')) with check (public.tiene_rol('ADMIN'));
drop policy if exists "cierres_avisos_admin_lee" on public.cierres_caja_avisos;
create policy "cierres_avisos_admin_lee" on public.cierres_caja_avisos for select to authenticated
  using (public.tiene_rol('ADMIN'));

revoke all on public.resumen_evento_config, public.cierres_caja_avisos from anon, authenticated;
grant select, update on public.resumen_evento_config to authenticated;
grant select on public.cierres_caja_avisos to authenticated;
-- El servidor es el único que escribe los avisos
grant select on public.resumen_evento_config to service_role;
grant select, insert, update on public.cierres_caja_avisos to service_role;

-- La API de Supabase reconoce las tablas nuevas de inmediato
notify pgrst, 'reload schema';


-- >>> migrations/20261223000028_eliminar_negocio.sql
-- =====================================================================
-- Migración 28: eliminar negocios desde Clientes › Tiendas
--   VENDEDOR también puede eliminar (antes solo el ADMIN).
--   Nadie elimina un negocio con ventas, cobranzas o pedidos: se pasa a Inactivo.
-- Aplicarla no borra ni cambia ningún dato.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
drop policy if exists "vendedor_elimina" on public.crm_clientes;
create policy "vendedor_elimina" on public.crm_clientes for delete to authenticated
  using (public.tiene_rol('VENDEDOR'));

-- security definer: el VENDEDOR no lee todas las ventas, pero la regla debe contarlas todas
create or replace function public.crm_proteger_historial()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Igual que v_crm_resumen: ventas vinculadas o, si no tienen cliente, con el mismo nombre
  if exists (select 1 from public.ventas v
             where v.crm_cliente_id = old.id
                or (v.crm_cliente_id is null and lower(trim(v.cliente_nombre)) = lower(trim(old.nombre_negocio)))) then
    raise exception 'No se puede eliminar %: tiene ventas o cobranzas registradas. Pásalo a Inactivo.', old.nombre_negocio;
  end if;
  if exists (select 1 from public.dist_pedidos p where p.crm_cliente_id = old.id) then
    raise exception 'No se puede eliminar %: tiene pedidos de distribuidor. Pásalo a Inactivo.', old.nombre_negocio;
  end if;
  return old;
end;
$$;
revoke execute on function public.crm_proteger_historial() from public, anon, authenticated;

drop trigger if exists crm_proteger_historial on public.crm_clientes;
create trigger crm_proteger_historial before delete on public.crm_clientes
for each row execute function public.crm_proteger_historial();

notify pgrst, 'reload schema';


-- >>> migrations/20261224000029_ruleta_eventos.sql
-- =====================================================================
-- Migración 29: ruleta de premios (Eventos › Ruleta de premios)
--   ruletas        → cada ruleta con sus premios, opciones y forma de jugar (config, en JSON)
--   ruleta_giros   → un registro por giro: quién ganó, qué premio, su código y si ya se entregó
-- ADMIN y MARKETING, los mismos roles del calendario de eventos.
-- Sin esta migración la ruleta funciona igual, pero guarda todo solo en el equipo donde se usa;
-- al aplicarla, cada equipo sube lo que tenía guardado.
-- No cambia ninguna tabla existente. Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.ruletas (
  id          uuid primary key,
  nombre      text not null check (char_length(trim(nombre)) between 1 and 80),
  evento_id   uuid references public.eventos_web (id) on delete set null,
  config      jsonb not null check (jsonb_typeof(config) = 'object'),
  created_at  timestamptz not null default now()
);

create table if not exists public.ruleta_giros (
  id              uuid primary key,
  ruleta_id       uuid not null references public.ruletas (id) on delete cascade,
  opcion_id       text not null,
  premio          text not null,
  tipo            text not null check (tipo in ('PREMIO', 'OTRA', 'NADA')),
  color           text not null,
  participante    text,
  grupo           text[] not null default '{}',
  codigo          text,
  girado_at       timestamptz not null default now(),
  entregado_at    timestamptz,
  registrado_por  uuid default auth.uid()
);
create index if not exists ruleta_giros_ruleta_idx on public.ruleta_giros (ruleta_id, girado_at desc);

alter table public.ruletas enable row level security;
alter table public.ruleta_giros enable row level security;
drop policy if exists "ruletas_gestiona" on public.ruletas;
create policy "ruletas_gestiona" on public.ruletas for all to authenticated
  using (public.tiene_rol('ADMIN', 'MARKETING')) with check (public.tiene_rol('ADMIN', 'MARKETING'));
drop policy if exists "ruleta_giros_gestiona" on public.ruleta_giros;
create policy "ruleta_giros_gestiona" on public.ruleta_giros for all to authenticated
  using (public.tiene_rol('ADMIN', 'MARKETING')) with check (public.tiene_rol('ADMIN', 'MARKETING'));

-- Tienen nombres de participantes: nunca públicas
revoke all on public.ruletas, public.ruleta_giros from anon, authenticated;
grant select, insert, update, delete on public.ruletas, public.ruleta_giros to authenticated;

-- La API de Supabase reconoce las tablas nuevas de inmediato
notify pgrst, 'reload schema';


-- >>> migrations/20261229000030_videos_mov.sql
-- =====================================================================
-- Migración 30: videos .mov de iPhone en el bucket "media"
-- Los formularios de TikTok y Anuncios dejan elegir .mov (video/quicktime), pero el bucket
-- los rechazaba con "mime type video/quicktime is not supported".
-- Solo agrega ese tipo a los permitidos. Idempotente: se puede correr más de una vez.
-- =====================================================================
update storage.buckets
set allowed_mime_types = array['video/mp4','video/webm','video/quicktime','image/jpeg','image/png','image/webp','image/gif']
where id = 'media';


-- >>> migrations/20261229000031_caja_pos.sql
-- =====================================================================
-- Migración 31: Venta rápida en dos modos, POS y Eventos, cada uno con su caja
--   cierres_caja.canal → de qué modo es el cierre: 'Feria / Evento' (Eventos) o
--                        'Público Directo El Tambo' (POS). Los cierres que ya existen son de Eventos.
--   cerrar_caja() y ventas_cerradas() → ahora también aceptan las ventas del POS
-- Necesita la migración 24. No cambia ventas ni cierres. Idempotente: se puede correr más de una vez.
-- =====================================================================
alter table public.cierres_caja add column if not exists canal text not null default 'Feria / Evento'
  check (canal in ('Feria / Evento', 'Público Directo El Tambo'));

create or replace function public.cerrar_caja(p_id uuid, p_evento text, p_ventas uuid[], p_fondo numeric, p_contado numeric)
returns public.cierres_caja
language plpgsql security definer set search_path = public as $$
declare
  v_admin boolean := public.tiene_rol('ADMIN');
  v_pedidas integer;
  c public.cierres_caja;
begin
  if not public.tiene_rol('ADMIN', 'VENDEDOR') then
    raise exception 'No tienes permiso para cerrar la caja.' using errcode = '42501';
  end if;
  -- De a uno: dos celulares no pueden cerrar las mismas ventas
  perform pg_advisory_xact_lock(hashtext('cierres_caja'));
  -- Reintento después de perder la respuesta: ya estaba cerrada
  select * into c from public.cierres_caja where id = p_id and cerrado_por = auth.uid();
  if found then return c; end if;

  select count(distinct x) into v_pedidas from unnest(p_ventas) x;
  if v_pedidas = 0 then raise exception 'No hay ventas por cerrar.'; end if;

  with v as (
    select t.* from public.ventas t
    where t.id = any (p_ventas) and t.canal in ('Feria / Evento', 'Público Directo El Tambo')
      and (v_admin or t.registrado_por = auth.uid())
      and not exists (select 1 from public.cierres_caja x where x.ventas @> array[t.id])
  ), cobros as (
    -- Los productos de una misma venta se guardan juntos: comparten created_at
    select medio_pago, sum(total_cobrado) as monto, count(distinct (created_at, registrado_por)) as operaciones
    from v where estado_pago = 'Pagado' group by medio_pago
  )
  insert into public.cierres_caja (id, canal, evento, desde, hasta, ventas, operaciones, unidades, total, por_medio, fondo, efectivo_contado, cerrado_por, cerrado_nombre)
  select p_id, min(v.canal), nullif(left(trim(p_evento), 80), ''), min(v.created_at), max(v.created_at), array_agg(v.id),
    count(distinct (v.created_at, v.registrado_por)), sum(v.cantidad_unidades),
    coalesce((select sum(monto) from cobros), 0),
    coalesce((select jsonb_agg(jsonb_build_object('medio', medio_pago, 'monto', monto, 'operaciones', operaciones) order by monto desc) from cobros), '[]'::jsonb),
    coalesce(p_fondo, 0), p_contado, auth.uid(),
    (select nombre_completo from public.perfiles_usuarios where id = auth.uid())
  -- Una caja es de un solo modo: nunca mezcla POS con un evento
  from v having count(*) = v_pedidas and min(v.canal) = max(v.canal)
  returning * into c;
  -- Alguien borró o cerró una de esas ventas mientras se contaba
  if c.id is null then
    raise exception 'La caja cambió mientras la cerrabas. Revisa los montos y vuelve a intentar.' using errcode = 'P0001';
  end if;
  return c;
end $$;

create or replace function public.ventas_cerradas(p_desde timestamptz)
returns uuid[] language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(v.id), '{}') from public.ventas v
  where v.canal in ('Feria / Evento', 'Público Directo El Tambo') and v.created_at >= p_desde
    and (public.tiene_rol('ADMIN') or (public.tiene_rol('VENDEDOR') and v.registrado_por = auth.uid()))
    and exists (select 1 from public.cierres_caja x where x.ventas @> array[v.id]);
$$;

-- La API de Supabase reconoce la columna nueva de inmediato
notify pgrst, 'reload schema';


-- >>> seed.sql
-- =====================================================================
-- DATOS INICIALES · tomados de "POPPING JACKY.xlsm" (dic-2026)
-- Ejecuta este archivo UNA vez, después de las 3 migraciones.
-- =====================================================================

insert into public.configuracion_sistema
  (id, tipo_cambio_actual, porcentaje_inversor, porcentaje_gestor, whatsapp_oficial,
   unidades_por_caja, precio_simulado, igv, stock_minimo_default)
values (1, 3.45, 20, 80, '51989072351', 24, 7.00, 0.18, 12)
on conflict (id) do nothing;

-- Productos (los 4 sabores POPPING JACKY de POSSMEI, lata 240 ml, caja x24)
insert into public.productos
  (sku, nombre, nombre_corto, marca, fabricante, categoria, presentacion, descripcion,
   color_hex, unidades_por_caja, imagen_url, stock_inicial, stock_minimo, incluido_en_pack4, orden)
values
  ('C-A14004', 'Mango, Maracuyá y Té Verde', 'Mango', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té verde con mango y maracuyá y perlas explosivas (popping boba).',
   '#F97316', 24, '/media/img/lata-mango.png', 0, 12, true, 1),
  ('C-A14003', 'Durazno y Té Oolong', 'Durazno', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té oolong con durazno y perlas explosivas (popping boba).',
   '#16A34A', 24, '/media/img/lata-durazno.png', 0, 12, true, 2),
  ('C-A14002', 'Lychee (Lichi) y Té Oolong', 'Lychee', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té oolong con lichi y perlas explosivas (popping boba).',
   '#0284C7', 24, '/media/img/lata-lychee.png', 0, 12, true, 3),
  ('C-A14001', 'Fresa, Pitahaya y Té Oolong', 'Fresa', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té oolong con fresa y pitahaya y perlas explosivas (popping boba).',
   '#E11D48', 24, '/media/img/lata-fresa.png', 0, 12, true, 4)
on conflict (sku) do nothing;

-- Matriz de precios (escalas comerciales)
insert into public.escalas_precio
  (codigo, nombre, descripcion, precio_lata, latas_por_venta, es_b2b, incluye_parante, nota, orden)
values
  ('UNIDAD',      'Unidad',                    'Precio por lata suelta',            8.00,  1, false, false, 'Envío gratis solo en El Tambo', 1),
  ('PACK_MAS4',   'Pack +4 unidades',          'Desde 4 latas, sabores a elección', 7.50,  4, false, false, null, 2),
  ('PACK_4SAB',   'Pack 4 Sabores',            '1 lata de cada sabor',              7.00,  4, false, false, 'S/ 28.00 el pack', 3),
  ('CAJA',        'Caja cerrada tienda',       'Caja x24 latas',                    6.50, 24, true,  false, 'S/ 156.00 la caja', 4),
  ('VOLUMEN',     'Volumen +3 cajas',          'Desde 3 cajas',                     6.00, 72, true,  false, 'S/ 144.00 por caja', 5),
  ('DISTRIBUIDOR','Pack Distribuidor 4 cajas', '4 cajas (96 latas)',                5.00, 96, true,  true,  'S/ 480.00 + parante publicitario en préstamo', 6)
on conflict (codigo) do nothing;

-- Compra base: factura F001-0008680 de BOBA CORPORATION S.A.C. (29/10/2026)
-- 12 cajas x USD 26.00 (con IGV), T.C. 3.45, flete S/ 90.00 → S/ 4.05 por lata
insert into public.lotes_compras
  (codigo_lote, fecha, proveedor, factura_ref, tipo_cambio, flete_total_pen, transportista, notas)
values
  ('LOTE-2', '2026-10-29', 'BOBA CORPORATION S.A.C. (Boba Market+)', 'F001-0008680', 3.45, 90.00,
   'Expreso Marvisur', 'Importado de tu Excel (hoja Compras).')
on conflict (codigo_lote) do nothing;

insert into public.lote_detalles (lote_id, producto_id, cajas, costo_caja_usd)
select l.id, p.id, x.cajas, 26.00
from (values ('C-A14004', 4), ('C-A14003', 4), ('C-A14002', 1), ('C-A14001', 3)) as x(sku, cajas)
join public.productos p on p.sku = x.sku
cross join public.lotes_compras l
where l.codigo_lote = 'LOTE-2'
on conflict (lote_id, producto_id) do nothing;

-- Cliente real del Excel
insert into public.crm_clientes
  (nombre_negocio, contacto_nombre, rubro, distrito, direccion, whatsapp, estado, notas)
values
  ('ARES FREQUENCIE', 'Evento electro', 'Evento', 'Huancayo', null, '904233277', 'Cliente Activo',
   'Importado del Excel. Tarifa S/ 6.50 por lata, ~4 cajas al mes.')
on conflict (nombre_negocio) do nothing;

-- Prospectos B2B en Junín (completa dirección y WhatsApp desde el panel)
insert into public.crm_clientes (nombre_negocio, rubro, distrito, estado, notas)
values
  ('Tienda de Johnny',  'Tienda Temática', 'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.'),
  ('K-Dog Urban',       'Comida Asiática', 'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.'),
  ('Sweet Sakura',      'Cafetería',       'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.'),
  ('Monadas Skincare',  'Skincare',        'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.')
on conflict (nombre_negocio) do nothing;

-- Venta real del Excel: 30/11/2026, ARES FREQUENCIE, 64 latas de Mango a S/ 6.50 (costo congelado S/ 4.05)
insert into public.ventas
  (fecha, cliente_nombre, crm_cliente_id, canal, es_pack_4, producto_id, cantidad_unidades,
   precio_unitario, total_cobrado, costo_unitario, medio_pago, estado_pago, lote_id, vendedor, notas)
select '2026-11-30', 'ARES FREQUENCIE', c.id, 'Feria / Evento', false, p.id, 64,
       6.50, 416.00, 4.05, 'Yape', 'Pagado', l.id, 'Farid', 'Importada del Excel (evento electro).'
from public.productos p, public.crm_clientes c, public.lotes_compras l
where p.sku = 'C-A14004' and c.nombre_negocio = 'ARES FREQUENCIE' and l.codigo_lote = 'LOTE-2'
  and not exists (select 1 from public.ventas);

-- Movimientos manuales del Excel (12/12/2026)
insert into public.ajustes_stock (fecha, producto_id, tipo, cantidad, motivo)
select '2026-12-12', p.id, 'AJUSTE', x.cantidad, x.motivo
from (values ('C-A14004',  28, 'Reposición / Ingreso extra'),
             ('C-A14003', -22, 'Corrección de conteo'),
             ('C-A14002',  -4, 'Corrección de conteo'),
             ('C-A14001', -26, 'Corrección de conteo')) as x(sku, cantidad, motivo)
join public.productos p on p.sku = x.sku
where not exists (select 1 from public.ajustes_stock);

-- Gastos de implementación y operativos (montos en 0: llénalos con tus comprobantes)
insert into public.gastos_operativos (lote_id, fecha, concepto, categoria, tipo_costo, monto_presupuestado, monto_real, notas)
select l.id, '2026-11-01', x.concepto, x.categoria, x.tipo, 0, 0, 'Completa el monto real desde el panel.'
from (values ('Publicidad en redes (mensual)',      'Marketing Digital',       'RECURRENTE'),
             ('Sistema de boleta electrónica',      'Software y Contabilidad', 'RECURRENTE'),
             ('Banner Roll Screen',                 'Publicidad Física BTL',   'UNICO'),
             ('Millar de volantes',                 'Publicidad Física BTL',   'UNICO')) as x(concepto, categoria, tipo)
cross join public.lotes_compras l
where l.codigo_lote = 'LOTE-2'
  and not exists (select 1 from public.gastos_operativos);

-- Punto de venta oficial que ya estaba en la web
insert into public.puntos_venta_web
  (nombre_publico, rubro, zona, departamento, provincia, distrito, etiqueta, direccion, google_maps_url, imagen_url, sabores_disponibles, orden, activo)
select 'Fureba', 'Distribuidor', 'Huancayo', 'Junín', 'Huancayo', 'Huancayo', 'Distribuidor de Huancayo', 'Jr. San Miguel 580, Huancayo 12001',
       'https://maps.app.goo.gl/pxX38SA63piDsNcr6', '/media/img/logo-fureba.png',
       array['C-A14004','C-A14003','C-A14002','C-A14001'], 1, true
where not exists (select 1 from public.puntos_venta_web);

-- Videos que ya estaban en la web
insert into public.videos_web (titulo, descripcion, etiqueta, tipo_fuente, video_url, thumbnail_url, ubicacion, orden, activo)
select x.titulo, x.descripcion, x.etiqueta, 'ARCHIVO_MP4', x.video, x.thumb, x.ubicacion, x.orden, true
from (values
  ('POPPING JACKY',                           'Intro de la marca',                     'Corporativo', '/media/intro-pj/intro-16x9.mp4', '/media/redes/pj-video-6.jpg', 'PORTADA_HERO',    1),
  ('Próxima parada: Japón',                   'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-1.mp4', '/media/redes/pj-video-1.jpg', 'GALERIA_SABORES', 1),
  ('Lo que nadie te dice',                    'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-2.mp4', '/media/redes/pj-video-2.jpg', 'GALERIA_SABORES', 2),
  ('Shhh… ¿lo escuchas?',                     'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-3.mp4', '/media/redes/pj-video-3.jpg', 'GALERIA_SABORES', 3),
  ('¿Bebida taiwanesa con música electrónica?','Reel de POPPING JACKY',                'Reel',        '/media/redes/pj-video-4.mp4', '/media/redes/pj-video-4.jpg', 'GALERIA_SABORES', 4),
  ('POPPING JACKY × UTP',                     'Activación en la feria de la UTP',      'Reel',        '/media/redes/pj-video-5.mp4', '/media/redes/pj-video-5.jpg', 'GALERIA_SABORES', 5),
  ('POPPING JACKY',                           'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-6.mp4', '/media/redes/pj-video-6.jpg', 'GALERIA_SABORES', 6),
  ('POPPING JACKY',                           'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-7.mp4', '/media/redes/pj-video-7.jpg', 'GALERIA_SABORES', 7),
  ('En evento',                               'POPPING JACKY en un evento',            'Evento',      '/media/eventos/evento-video-1.mp4', '/media/eventos/evento-video-1.jpg', 'FERIAS_EVENTOS', 1),
  ('En fiesta',                               'POPPING JACKY en una fiesta',           'Evento',      '/media/eventos/evento-video-2.mp4', '/media/eventos/evento-video-2.jpg', 'FERIAS_EVENTOS', 2),
  ('Activación con mascota',                  'Activación de POPPING JACKY',           'Evento',      '/media/eventos/evento-video-3.mp4', '/media/eventos/evento-video-3.jpg', 'FERIAS_EVENTOS', 3)
) as x(titulo, descripcion, etiqueta, video, thumb, ubicacion, orden)
where not exists (select 1 from public.videos_web);

-- ---------------------------------------------------------------------
-- ADMINISTRADOR: después de crear tu usuario en Supabase → Authentication,
-- ejecuta (con tu correo, en minúsculas):
--   insert into public.admin_usuarios (email, nombre) values ('tu-correo@ejemplo.com', 'FARID');
-- o usa:  npm run crear-admin -- tu-correo@ejemplo.com TuClaveSegura
-- ---------------------------------------------------------------------
