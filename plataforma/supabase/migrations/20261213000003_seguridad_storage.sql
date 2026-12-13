-- =====================================================================
-- Migración 3: seguridad (RLS) y Storage
--   · La web pública (anon) solo lee registros ACTIVOS de productos,
--     escalas de precio, videos y puntos de venta.
--   · Todo lo demás (lectura y escritura) es solo para administradores.
-- =====================================================================

do $$
declare t text;
begin
  foreach t in array array[
    'admin_usuarios','configuracion_sistema','productos','escalas_precio',
    'lotes_compras','lote_detalles','gastos_operativos','crm_clientes',
    'ventas','ajustes_stock','puntos_venta_web','videos_web']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy "admin_total" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Lectura pública solo de lo activo
create policy "publico_lee_activos" on public.productos
  for select to anon, authenticated using (activo);
create policy "publico_lee_activos" on public.escalas_precio
  for select to anon, authenticated using (activo);
create policy "publico_lee_activos" on public.puntos_venta_web
  for select to anon, authenticated using (activo);
create policy "publico_lee_activos" on public.videos_web
  for select to anon, authenticated using (activo);

-- Cada usuario puede comprobar si él mismo es administrador
create policy "ver_mi_registro" on public.admin_usuarios
  for select to authenticated
  using (email = lower(coalesce(auth.jwt() ->> 'email', '')));

-- Permisos de tabla (RLS decide qué filas)
revoke all on all tables in schema public from anon;
grant select on public.productos, public.escalas_precio, public.puntos_venta_web,
                public.videos_web, public.v_config_publica to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage on schema public to anon, authenticated;
revoke execute on function public.sincronizar_punto_venta(uuid) from anon, public;
grant execute on function public.sincronizar_punto_venta(uuid) to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------
-- Storage: bucket público "media" para videos, miniaturas y fotos
-- (lectura pública por URL; subir/editar/borrar solo administradores)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800,
        array['video/mp4','video/webm','image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "media_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media_admin_select" on storage.objects
  for select to authenticated using (bucket_id = 'media' and public.is_admin());
