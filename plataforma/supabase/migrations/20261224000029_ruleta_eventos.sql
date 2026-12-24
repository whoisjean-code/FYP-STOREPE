-- =====================================================================
-- Migración 29: ruleta de premios (Eventos › Ruleta de premios)
--   ruletas        → cada ruleta con sus premios, opciones y forma de jugar (config, en JSON)
--   ruleta_giros   → un registro por giro: quién ganó, qué premio, su código y si ya se entregó
-- ADMIN y MARKETING, los mismos roles del calendario de eventos.
-- Sin esta migración la ruleta funciona igual, pero guarda todo solo en el equipo donde se usa;
-- al aplicarla, cada equipo sube lo que tenía guardado.
-- No cambia ninguna tabla existente. Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.ruletas (
  id          uuid primary key,
  nombre      text not null check (char_length(trim(nombre)) between 1 and 80),
  evento_id   uuid references public.eventos_web (id) on delete set null,
  config      jsonb not null check (jsonb_typeof(config) = 'object'),
  created_at  timestamptz not null default now()
);

create table if not exists public.ruleta_giros (
  id              uuid primary key,
  ruleta_id       uuid not null references public.ruletas (id) on delete cascade,
  opcion_id       text not null,
  premio          text not null,
  tipo            text not null check (tipo in ('PREMIO', 'OTRA', 'NADA')),
  color           text not null,
  participante    text,
  grupo           text[] not null default '{}',
  codigo          text,
  girado_at       timestamptz not null default now(),
  entregado_at    timestamptz,
  registrado_por  uuid default auth.uid()
);
create index if not exists ruleta_giros_ruleta_idx on public.ruleta_giros (ruleta_id, girado_at desc);

alter table public.ruletas enable row level security;
alter table public.ruleta_giros enable row level security;
drop policy if exists "ruletas_gestiona" on public.ruletas;
create policy "ruletas_gestiona" on public.ruletas for all to authenticated
  using (public.tiene_rol('ADMIN', 'MARKETING')) with check (public.tiene_rol('ADMIN', 'MARKETING'));
drop policy if exists "ruleta_giros_gestiona" on public.ruleta_giros;
create policy "ruleta_giros_gestiona" on public.ruleta_giros for all to authenticated
  using (public.tiene_rol('ADMIN', 'MARKETING')) with check (public.tiene_rol('ADMIN', 'MARKETING'));

-- Tienen nombres de participantes: nunca públicas
revoke all on public.ruletas, public.ruleta_giros from anon, authenticated;
grant select, insert, update, delete on public.ruletas, public.ruleta_giros to authenticated;

-- La API de Supabase reconoce las tablas nuevas de inmediato
notify pgrst, 'reload schema';
