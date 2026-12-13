-- =====================================================================
-- Puntos de venta: ubicación igual que la web (departamento / provincia /
-- distrito del Perú) y etiqueta dorada. "zona" se mantiene por compatibilidad.
-- =====================================================================
alter table public.puntos_venta_web
  add column if not exists departamento text not null default 'Junín',
  add column if not exists provincia    text,
  add column if not exists distrito     text,
  add column if not exists etiqueta     text;

-- Pasa las zonas antiguas a la nueva ubicación.
update public.puntos_venta_web set
  provincia = case zona when 'El Tambo' then 'Huancayo' when 'Huancayo Centro' then 'Huancayo' when 'Chupaca' then 'Chupaca' end,
  distrito  = case zona when 'El Tambo' then 'El Tambo' when 'Huancayo Centro' then 'Huancayo' when 'Chupaca' then 'Chupaca' end
where provincia is null and distrito is null;

-- Publicar desde el CRM también llena departamento / provincia / distrito.
create or replace function public.sincronizar_punto_venta(p_crm uuid)
returns uuid
language plpgsql
set search_path = public
as $$
declare
  v_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Solo administradores';
  end if;
  insert into public.puntos_venta_web (crm_cliente_id, nombre_publico, rubro, zona, departamento, provincia, distrito, direccion, orden, activo)
  select c.id, c.nombre_negocio, c.rubro,
         coalesce(nullif(trim(c.distrito), ''), 'Junín'),
         'Junín',
         case when c.distrito ilike '%tambo%' or c.distrito ilike '%huancayo%' or c.distrito ilike '%chilca%' then 'Huancayo'
              when c.distrito ilike '%chupaca%' then 'Chupaca' end,
         case when c.distrito ilike '%tambo%'    then 'El Tambo'
              when c.distrito ilike '%chilca%'   then 'Chilca'
              when c.distrito ilike '%chupaca%'  then 'Chupaca'
              when c.distrito ilike '%huancayo%' then 'Huancayo'
              else nullif(trim(c.distrito), '') end,
         c.direccion,
         coalesce((select max(orden) + 1 from public.puntos_venta_web), 1),
         true
  from public.crm_clientes c where c.id = p_crm
  on conflict (crm_cliente_id) do update
    set nombre_publico = excluded.nombre_publico,
        rubro          = coalesce(excluded.rubro, puntos_venta_web.rubro),
        direccion      = coalesce(excluded.direccion, puntos_venta_web.direccion)
  returning id into v_id;
  return v_id;
end;
$$;
revoke execute on function public.sincronizar_punto_venta(uuid) from anon, public;
grant execute on function public.sincronizar_punto_venta(uuid) to authenticated;
