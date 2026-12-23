-- =====================================================================
-- Migración 23: sección Medios de pago
--   medios_pago          → Yape, Plin (celular y QR) y cuentas bancarias donde se recibe el dinero
--   bucket "medios-pago" → imágenes de los QR. Es privado y solo el ADMIN sube o cambia archivos:
--                          en "media" también escribe MARKETING y un QR cambiado desvía los pagos.
-- ADMIN gestiona todo; VENDEDOR y DISTRIBUIDOR solo ven los que están activos.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.medios_pago (
  id           uuid primary key default gen_random_uuid(),
  tipo         text not null check (tipo in ('YAPE','PLIN','BANCO')),
  titular      text not null check (trim(titular) <> ''),
  celular      text check (celular ~ '^9[0-9]{8}$'),          -- Yape y Plin
  qr_path      text,                                          -- archivo en el bucket medios-pago
  qr_fecha     timestamptz,                                   -- cuándo se cambió el QR (sale en el historial)
  banco        text,
  tipo_cuenta  text check (tipo_cuenta in ('AHORROS','CORRIENTE')),
  moneda       text not null default 'PEN' check (moneda in ('PEN','USD')),
  cuenta       text check (cuenta ~ '^[0-9]{8,20}$'),
  cci          text check (cci ~ '^[0-9]{20}$'),
  activo       boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  -- Cómo se nombra en la campana y en el historial de cambios
  nombre       text generated always as
                 (case tipo when 'YAPE' then 'Yape' when 'PLIN' then 'Plin' else coalesce(banco, 'Banco') end || ' de ' || titular) stored,
  constraint medios_pago_completo check (
    case when tipo = 'BANCO' then coalesce(trim(banco), '') <> '' and tipo_cuenta is not null and coalesce(cuenta, cci) is not null
         else coalesce(celular, qr_path) is not null end)
);

drop trigger if exists medios_pago_updated on public.medios_pago;
create trigger medios_pago_updated before update on public.medios_pago
for each row execute function public.tocar_updated_at();

alter table public.medios_pago enable row level security;
drop policy if exists "Admin gestiona medios_pago" on public.medios_pago;
create policy "Admin gestiona medios_pago" on public.medios_pago for all to authenticated
  using (public.tiene_rol('ADMIN')) with check (public.tiene_rol('ADMIN'));
drop policy if exists "Equipo ve medios_pago activos" on public.medios_pago;
create policy "Equipo ve medios_pago activos" on public.medios_pago for select to authenticated
  using (activo and public.tiene_rol('VENDEDOR','DISTRIBUIDOR'));
revoke all on public.medios_pago from anon;
grant select, insert, update, delete on public.medios_pago to authenticated;

-- QR: bucket privado
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('medios-pago', 'medios-pago', false, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;

drop policy if exists "medios_pago_admin" on storage.objects;
create policy "medios_pago_admin" on storage.objects for all to authenticated
  using (bucket_id = 'medios-pago' and public.tiene_rol('ADMIN'))
  with check (bucket_id = 'medios-pago' and public.tiene_rol('ADMIN'));
-- El equipo solo descarga los QR de medios activos (la subconsulta pasa por la RLS de medios_pago)
drop policy if exists "medios_pago_equipo_lee" on storage.objects;
create policy "medios_pago_equipo_lee" on storage.objects for select to authenticated
  using (bucket_id = 'medios-pago' and public.tiene_rol('VENDEDOR','DISTRIBUIDOR')
         and exists (select 1 from public.medios_pago m where m.qr_path = storage.objects.name));

-- Todo cambio queda en la campana y el historial (si esta base los tiene)
do $$
begin
  if exists (select 1 from pg_proc where proname = 'fn_notificar_cualquier_cambio' and pronamespace = 'public'::regnamespace)
     and to_regclass('public.notificaciones_admin') is not null then
    drop trigger if exists trg_global_notif_medios_pago on public.medios_pago;
    create trigger trg_global_notif_medios_pago after insert or update or delete on public.medios_pago
    for each row execute function public.fn_notificar_cualquier_cambio();
  end if;
end $$;

-- La API de Supabase reconoce la tabla nueva de inmediato
notify pgrst, 'reload schema';
