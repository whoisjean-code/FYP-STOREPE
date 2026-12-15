-- =====================================================================
-- Migración 11: multimarca para distribuidores, cobranzas y material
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
