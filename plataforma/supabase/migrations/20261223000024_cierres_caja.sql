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
