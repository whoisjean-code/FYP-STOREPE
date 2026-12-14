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
