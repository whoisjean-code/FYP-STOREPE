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
