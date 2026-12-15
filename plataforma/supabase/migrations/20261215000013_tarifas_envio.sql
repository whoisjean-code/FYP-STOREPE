-- =====================================================================
-- Migración 13: tarifas de envío por agencia (calculadora de la web)
--   Una fila por departamento + ciudad + agencia. Se editan en /admin/envios y
--   la web pública las lee en /tarifas-envio.js para la calculadora "¿Cuánto cuesta
--   el envío?". Los montos son REFERENCIALES: siempre los confirma un asesor.
--
--   Supuesto de tamaño (pedido típico de POPPING JACKY, latas de 240 ml):
--     · precio_caja  = 1 caja x24 latas ≈ 7 kg, ~33 × 22 × 14 cm → Caja L de Shalom (máx. 10 kg)
--     · precio_media = hasta 12 latas   ≈ 3.5 kg               → Caja M de Shalom (máx. 5 kg)
--   Cada caja adicional se cobra a precio_caja_adicional (si está vacío, igual que precio_caja).
-- =====================================================================
create table if not exists public.tarifas_envio (
  id                     uuid primary key default gen_random_uuid(),
  departamento           text not null,
  ciudad                 text not null,
  agencia                text not null check (agencia in ('SHALOM', 'MARVISUR')),
  precio_media           numeric(10,2) check (precio_media is null or precio_media >= 0),
  precio_caja            numeric(10,2) check (precio_caja is null or precio_caja >= 0),
  precio_caja_adicional  numeric(10,2) check (precio_caja_adicional is null or precio_caja_adicional >= 0),
  tiempo                 text,
  nota                   text,
  referencial            boolean not null default true,
  activo                 boolean not null default true,
  orden                  integer not null default 0,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now(),
  constraint tarifas_envio_unica unique (departamento, ciudad, agencia)
);
create index if not exists tarifas_envio_dep_idx on public.tarifas_envio (departamento, ciudad);

drop trigger if exists tarifas_envio_updated on public.tarifas_envio;
create trigger tarifas_envio_updated before update on public.tarifas_envio
for each row execute function public.tocar_updated_at();

alter table public.tarifas_envio enable row level security;
drop policy if exists "admin_total" on public.tarifas_envio;
create policy "admin_total" on public.tarifas_envio for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "publico_lee_activos" on public.tarifas_envio;
create policy "publico_lee_activos" on public.tarifas_envio
  for select to anon, authenticated using (activo);

grant select on public.tarifas_envio to anon;
grant select, insert, update, delete on public.tarifas_envio to authenticated;

-- Datos iniciales: calculadora oficial de Shalom (13-oct-2026, agencia a agencia,
-- origen Lima). FYP Store despacha desde Huancayo, así que son solo referencia.
-- Lima/Callao usan la tarifa de la ruta Lima–Huancayo. Arequipa no tenía Caja L en
-- la fuente: queda vacía (la web dice "te lo cotiza un asesor").
-- Marvisur no publica tabla por caja: sus filas quedan ocultas y vacías para llenarlas.
insert into public.tarifas_envio (departamento, ciudad, agencia, precio_media, precio_caja, tiempo, nota, activo, orden) values
  ('Lima',        'Lima Metropolitana', 'SHALOM', 14, 18, '1 día',     null, true, 10),
  ('Callao',      'Callao',             'SHALOM', 14, 18, '1 día',     null, true, 20),
  ('Ayacucho',    'Ayacucho',           'SHALOM', 13, 18, '1 día',     null, true, 30),
  ('La Libertad', 'Trujillo',           'SHALOM', 14, 19, '1 día',     null, true, 40),
  ('Arequipa',    'Arequipa',           'SHALOM', 15, null, '2 días',  'Caja de 24 latas: te la cotiza un asesor', true, 50),
  ('Cajamarca',   'Cajamarca',          'SHALOM', 15, 20, '2 días',    null, true, 60),
  ('Ucayali',     'Pucallpa',           'SHALOM', 15, 20, '2 días',    null, true, 70),
  ('Lambayeque',  'Chiclayo',           'SHALOM', 16, 22, '2 días',    null, true, 80),
  ('Piura',       'Piura',              'SHALOM', 16, 22, '2 días',    null, true, 90),
  ('Tacna',       'Tacna',              'SHALOM', 16, 22, '2 días',    null, true, 100),
  ('Cusco',       'Cusco',              'SHALOM', 18, 24, '2 días',    null, true, 110),
  ('Puno',        'Puno',               'SHALOM', 18, 24, '2 días',    null, true, 120),
  ('Loreto',      'Iquitos',            'SHALOM', 23, 46, '~10 días (terrestre y fluvial)', null, true, 130),
  ('Lima',        'Lima Metropolitana', 'MARVISUR', null, null, null, null, false, 10),
  ('Callao',      'Callao',             'MARVISUR', null, null, null, null, false, 20),
  ('Ayacucho',    'Ayacucho',           'MARVISUR', null, null, null, null, false, 30),
  ('La Libertad', 'Trujillo',           'MARVISUR', null, null, null, null, false, 40),
  ('Arequipa',    'Arequipa',           'MARVISUR', null, null, null, null, false, 50),
  ('Cajamarca',   'Cajamarca',          'MARVISUR', null, null, null, null, false, 60),
  ('Ucayali',     'Pucallpa',           'MARVISUR', null, null, null, null, false, 70),
  ('Lambayeque',  'Chiclayo',           'MARVISUR', null, null, null, null, false, 80),
  ('Piura',       'Piura',              'MARVISUR', null, null, null, null, false, 90),
  ('Tacna',       'Tacna',              'MARVISUR', null, null, null, null, false, 100),
  ('Cusco',       'Cusco',              'MARVISUR', null, null, null, null, false, 110),
  ('Puno',        'Puno',               'MARVISUR', null, null, null, null, false, 120)
on conflict (departamento, ciudad, agencia) do nothing;
