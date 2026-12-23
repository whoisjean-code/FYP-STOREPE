-- =====================================================================
-- Migración 28: eliminar negocios desde Clientes › Tiendas
--   VENDEDOR también puede eliminar (antes solo el ADMIN).
--   Nadie elimina un negocio con ventas, cobranzas o pedidos: se pasa a Inactivo.
-- Aplicarla no borra ni cambia ningún dato.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
drop policy if exists "vendedor_elimina" on public.crm_clientes;
create policy "vendedor_elimina" on public.crm_clientes for delete to authenticated
  using (public.tiene_rol('VENDEDOR'));

-- security definer: el VENDEDOR no lee todas las ventas, pero la regla debe contarlas todas
create or replace function public.crm_proteger_historial()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Igual que v_crm_resumen: ventas vinculadas o, si no tienen cliente, con el mismo nombre
  if exists (select 1 from public.ventas v
             where v.crm_cliente_id = old.id
                or (v.crm_cliente_id is null and lower(trim(v.cliente_nombre)) = lower(trim(old.nombre_negocio)))) then
    raise exception 'No se puede eliminar %: tiene ventas o cobranzas registradas. Pásalo a Inactivo.', old.nombre_negocio;
  end if;
  if exists (select 1 from public.dist_pedidos p where p.crm_cliente_id = old.id) then
    raise exception 'No se puede eliminar %: tiene pedidos de distribuidor. Pásalo a Inactivo.', old.nombre_negocio;
  end if;
  return old;
end;
$$;
revoke execute on function public.crm_proteger_historial() from public, anon, authenticated;

drop trigger if exists crm_proteger_historial on public.crm_clientes;
create trigger crm_proteger_historial before delete on public.crm_clientes
for each row execute function public.crm_proteger_historial();

notify pgrst, 'reload schema';
