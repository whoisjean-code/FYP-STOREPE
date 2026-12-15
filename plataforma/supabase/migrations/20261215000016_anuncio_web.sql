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
