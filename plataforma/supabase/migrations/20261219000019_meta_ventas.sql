-- =====================================================================
-- Migración 19: meta de ventas del mes
--   configuracion_sistema.meta_ventas_mes: monto en soles que FYP CORP quiere
--   vender cada mes. El Resumen muestra el avance y el Centro de alertas avisa
--   si el ritmo del mes va por debajo. Vacío = sin meta.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
alter table public.configuracion_sistema
  add column if not exists meta_ventas_mes numeric(12,2)
  check (meta_ventas_mes is null or meta_ventas_mes > 0);
