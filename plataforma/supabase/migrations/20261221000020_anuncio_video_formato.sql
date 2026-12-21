-- =====================================================================
-- Migración 20: el anuncio emergente acepta video y formato (pedido de FARID 2026-12-21)
--   tipo     IMAGEN | VIDEO (con VIDEO, imagen_url guarda la miniatura del video)
--   formato  AUTO (tamaño original) | 9:16 | 4:3 | 1:1
-- =====================================================================
alter table public.anuncios_web add column if not exists tipo text not null default 'IMAGEN';
alter table public.anuncios_web add column if not exists video_url text;
alter table public.anuncios_web add column if not exists video_path text;
alter table public.anuncios_web add column if not exists formato text not null default 'AUTO';

alter table public.anuncios_web drop constraint if exists anuncios_web_tipo;
alter table public.anuncios_web add constraint anuncios_web_tipo
  check (tipo in ('IMAGEN','VIDEO') and (tipo = 'IMAGEN' or video_url is not null));
alter table public.anuncios_web drop constraint if exists anuncios_web_formato;
alter table public.anuncios_web add constraint anuncios_web_formato
  check (formato in ('AUTO','9:16','4:3','1:1'));
