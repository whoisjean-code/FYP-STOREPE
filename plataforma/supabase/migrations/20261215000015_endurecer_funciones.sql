-- =====================================================================
-- Migración 15: endurecer funciones (avisos del Security Advisor de Supabase)
--   · Las funciones de TRIGGER con SECURITY DEFINER no deben poder llamarse
--     como RPC (/rest/v1/rpc/...) por anon ni por usuarios conectados.
--     Los triggers siguen funcionando: Postgres no revisa EXECUTE al dispararlos.
--   · tocar_updated_at() con search_path fijo.
-- No cambia datos ni políticas. Se puede correr más de una vez.
-- =====================================================================

do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as firma
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.prosecdef
      and p.prorettype in ('trigger'::regtype, 'event_trigger'::regtype)
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.firma);
  end loop;
end $$;

alter function public.tocar_updated_at() set search_path = public;
