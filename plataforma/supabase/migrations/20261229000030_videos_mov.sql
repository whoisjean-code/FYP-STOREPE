-- =====================================================================
-- Migración 30: videos .mov de iPhone en el bucket "media"
-- Los formularios de TikTok y Anuncios dejan elegir .mov (video/quicktime), pero el bucket
-- los rechazaba con "mime type video/quicktime is not supported".
-- Solo agrega ese tipo a los permitidos. Idempotente: se puede correr más de una vez.
-- =====================================================================
update storage.buckets
set allowed_mime_types = array['video/mp4','video/webm','video/quicktime','image/jpeg','image/png','image/webp','image/gif']
where id = 'media';
