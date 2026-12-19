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
