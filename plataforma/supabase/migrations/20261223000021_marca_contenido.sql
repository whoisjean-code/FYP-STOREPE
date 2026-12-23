-- =====================================================================
-- Migración 21: marca del contenido y de los gastos
--   Agrega `marca` a videos, eventos, anuncios, material de venta y gastos para
--   clasificarlos en el panel cuando FYP CORP vende varias marcas.
--   Vacío = general (sirve para todas las marcas).
--   Los videos, anuncios y material que ya existen son de Popping Jacky, así que
--   quedan en POSSMEI. Se hace con un valor por defecto que luego se quita: así no
--   se dispara la aprobación de contenido ni se crean notificaciones.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
alter table public.videos_web        add column if not exists marca text default 'POSSMEI';
alter table public.anuncios_web      add column if not exists marca text default 'POSSMEI';
alter table public.dist_material     add column if not exists marca text default 'POSSMEI';
alter table public.eventos_web       add column if not exists marca text;
alter table public.gastos_operativos add column if not exists marca text;

alter table public.videos_web    alter column marca drop default;
alter table public.anuncios_web  alter column marca drop default;
alter table public.dist_material alter column marca drop default;

-- La API de Supabase reconoce las columnas nuevas de inmediato
notify pgrst, 'reload schema';
