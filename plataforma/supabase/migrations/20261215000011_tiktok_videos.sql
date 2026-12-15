-- =====================================================================
-- Migración 11: videos de TikTok preparados por MARKETING y aprobados
-- por el ADMIN antes de programarse o publicarse.
--   * Sin tablas nuevas: reutiliza public.videos_web con ubicacion = 'TIKTOK'
--     y una columna jsonb "tiktok" (audio, hashtags, fecha propuesta,
--     chequeo de reglas, estado y nota del administrador).
--   * El trigger web_requiere_aprobacion (migración 9) ya deja en
--     aprobado = false todo lo que MARKETING crea o edita.
--   * Los videos de TikTok nunca se leen desde la web pública.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================

-- 1. Nueva ubicación TIKTOK
do $$
declare c text;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.videos_web'::regclass and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%ubicacion%'
  loop
    execute format('alter table public.videos_web drop constraint %I', c);
  end loop;
end $$;
alter table public.videos_web add constraint videos_web_ubicacion_check
  check (ubicacion in ('PORTADA_HERO','GALERIA_SABORES','FERIAS_EVENTOS','TIKTOK'));

-- 2. Datos propios de TikTok
alter table public.videos_web add column if not exists tiktok jsonb;
comment on column public.videos_web.tiktok is
  'Solo para ubicacion TIKTOK: {audio_tipo, audio_detalle, hashtags, fecha_propuesta, checklist{audio,marca_agua,contacto,precios}, estado BORRADOR|PROGRAMADO|PUBLICADO, enlace_publicado, nota_admin}';

-- 3. La web pública no ve los videos de TikTok
drop policy if exists "publico_lee_activos" on public.videos_web;
create policy "publico_lee_activos" on public.videos_web for select to anon, authenticated
  using (activo and aprobado and ubicacion <> 'TIKTOK');

-- 4. MARKETING no puede marcar un video de TikTok como programado o publicado;
--    eso lo hace el ADMIN. Si MARKETING lo vuelve a guardar, la nota de
--    "cambios pedidos" se borra porque el video vuelve a revisión.
create or replace function public.tiktok_estado_solo_admin()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.ubicacion = 'TIKTOK' and public.mi_rol() = 'MARKETING' then
    new.tiktok := coalesce(new.tiktok, '{}'::jsonb)
      || jsonb_build_object(
           'estado', coalesce(case when tg_op = 'UPDATE' then old.tiktok->>'estado' end, 'BORRADOR'),
           'enlace_publicado', case when tg_op = 'UPDATE' then old.tiktok->'enlace_publicado' end,
           'nota_admin', null);
  end if;
  return new;
end $$;

drop trigger if exists tiktok_estado_solo_admin on public.videos_web;
create trigger tiktok_estado_solo_admin before insert or update on public.videos_web
  for each row execute function public.tiktok_estado_solo_admin();
