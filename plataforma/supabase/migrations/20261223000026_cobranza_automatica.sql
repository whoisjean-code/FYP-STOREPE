-- =====================================================================
-- Migración 26: recordatorios de cobranza automáticos por WhatsApp
--   cobranza_auto          → una sola fila con las reglas (empieza APAGADO: aplicar esta
--                            migración no envía nada)
--   cobranza_recordatorios → distingue los automáticos y guarda si salieron o por qué no
-- Los envíos los hace /api/cron/cobranzas con la llave service_role.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.cobranza_auto (
  id            integer primary key default 1 check (id = 1),
  activo        boolean not null default false,
  dias_primero  integer not null default 7 check (dias_primero between 1 and 90),   -- días desde la venta
  cada_dias     integer not null default 7 check (cada_dias between 1 and 60),      -- separación entre recordatorios
  maximo        integer not null default 3 check (maximo between 1 and 10),         -- por deuda
  pausados      uuid[] not null default '{}',                                       -- clientes que no reciben automáticos
  updated_at    timestamptz not null default now()
);
insert into public.cobranza_auto (id) values (1) on conflict (id) do nothing;

alter table public.cobranza_auto enable row level security;
drop policy if exists "admin_total" on public.cobranza_auto;
create policy "admin_total" on public.cobranza_auto for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
revoke all on public.cobranza_auto from anon, authenticated;
grant select, update on public.cobranza_auto to authenticated;
grant select, insert, update, delete on public.cobranza_auto to service_role;

alter table public.cobranza_recordatorios
  add column if not exists automatico boolean not null default false,
  add column if not exists estado text not null default 'ENVIADO' check (estado in ('ENVIANDO','ENVIADO','FALLIDO')),
  add column if not exists detalle text,                                            -- motivo del fallo
  add column if not exists dia date not null default (now() at time zone 'America/Lima')::date;

-- Un solo automático por cliente y día, aunque el cron se dispare dos veces
create unique index if not exists cobranza_recordatorios_auto_dia_idx
  on public.cobranza_recordatorios (crm_cliente_id, dia) where automatico;
grant select, insert, update, delete on public.cobranza_recordatorios to service_role;

notify pgrst, 'reload schema';
