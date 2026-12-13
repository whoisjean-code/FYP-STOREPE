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
