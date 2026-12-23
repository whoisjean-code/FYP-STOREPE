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
