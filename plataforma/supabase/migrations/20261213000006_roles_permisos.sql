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
