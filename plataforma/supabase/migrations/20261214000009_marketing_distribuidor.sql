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
