-- =====================================================================
-- Migración 27: resumen de cada evento por WhatsApp al cerrar la caja
--   resumen_evento_config → a qué número llega y si está encendido (solo ADMIN)
--   cierres_caja_avisos   → si el resumen de cada cierre salió; evita mandarlo dos veces
-- El resumen lleva la ganancia: ni el número ni el estado los ve el VENDEDOR.
-- Necesita la migración 24. Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.resumen_evento_config (
  id          smallint primary key default 1 check (id = 1),
  activo      boolean not null default false,
  telefono    text check (telefono ~ '^[0-9]{9,15}$'),
  updated_at  timestamptz not null default now(),
  constraint resumen_evento_con_numero check (not activo or telefono is not null)
);
insert into public.resumen_evento_config (id) values (1) on conflict (id) do nothing;

-- Al reabrir una caja se borra su cierre y, con él, su aviso: el nuevo cierre manda otro resumen
create table if not exists public.cierres_caja_avisos (
  cierre_id       uuid primary key references public.cierres_caja(id) on delete cascade,
  estado          text not null check (estado in ('ENVIANDO', 'ENVIADO', 'FALLIDO')),
  motivo          text,
  actualizado_at  timestamptz not null default now()
);

alter table public.resumen_evento_config enable row level security;
alter table public.cierres_caja_avisos enable row level security;
drop policy if exists "resumen_evento_admin_lee" on public.resumen_evento_config;
create policy "resumen_evento_admin_lee" on public.resumen_evento_config for select to authenticated
  using (public.tiene_rol('ADMIN'));
drop policy if exists "resumen_evento_admin_edita" on public.resumen_evento_config;
create policy "resumen_evento_admin_edita" on public.resumen_evento_config for update to authenticated
  using (public.tiene_rol('ADMIN')) with check (public.tiene_rol('ADMIN'));
drop policy if exists "cierres_avisos_admin_lee" on public.cierres_caja_avisos;
create policy "cierres_avisos_admin_lee" on public.cierres_caja_avisos for select to authenticated
  using (public.tiene_rol('ADMIN'));

revoke all on public.resumen_evento_config, public.cierres_caja_avisos from anon, authenticated;
grant select, update on public.resumen_evento_config to authenticated;
grant select on public.cierres_caja_avisos to authenticated;
-- El servidor es el único que escribe los avisos
grant select on public.resumen_evento_config to service_role;
grant select, insert, update on public.cierres_caja_avisos to service_role;

-- La API de Supabase reconoce las tablas nuevas de inmediato
notify pgrst, 'reload schema';
