-- =====================================================================
-- Migración 7: bandeja de chats de WhatsApp (Kapso) en Clientes → Chats WhatsApp
--   kapso_conversaciones: un chat por número de teléfono (solo dígitos).
--   kapso_mensajes: mensajes del cliente (webhook), del bot de Kapso y del panel.
--   El webhook escribe con la llave service_role (salta RLS).
--   En el panel solo ADMIN y VENDEDOR ven y responden chats.
--   Idempotente: se puede correr sobre una base que ya tenga estas tablas.
-- =====================================================================
create table if not exists public.kapso_conversaciones (
  id                     uuid primary key default gen_random_uuid(),
  kapso_conversation_id  text unique,
  telefono               text not null unique,          -- solo dígitos, p. ej. 51987654321
  nombre_contacto        text,
  crm_cliente_id         uuid references public.crm_clientes(id) on delete set null,
  estado_kapso           text not null default 'Active',
  ultimo_mensaje         text,
  ultimo_mensaje_at      timestamptz not null default now(),
  no_leidos              integer not null default 0,
  created_at             timestamptz not null default now()
);
-- Número de WhatsApp Business que recibió el chat (para responder por la API de Kapso)
alter table public.kapso_conversaciones add column if not exists phone_number_id text;
create index if not exists idx_kapso_conv_ultimo on public.kapso_conversaciones (ultimo_mensaje_at desc);

create table if not exists public.kapso_mensajes (
  id                   uuid primary key default gen_random_uuid(),
  conversacion_id      uuid not null references public.kapso_conversaciones(id) on delete cascade,
  external_message_id  text unique,
  direccion            text not null check (direccion in ('ENTRANTE','SALIENTE')),
  origen               text not null default 'CLIENTE' check (origen in ('CLIENTE','BOT_KAPSO','ASESOR_ERP')),
  contenido            text not null,
  enviado_por          text,                            -- nombre del asesor que respondió desde el panel
  created_at           timestamptz not null default now()
);
create index if not exists idx_kapso_msg_conv on public.kapso_mensajes (conversacion_id, created_at);

-- ---------------------------------------------------------------------
-- RLS: ADMIN y VENDEDOR activos gestionan conversaciones y mensajes.
-- ---------------------------------------------------------------------
alter table public.kapso_conversaciones enable row level security;
alter table public.kapso_mensajes enable row level security;

drop policy if exists "Equipo gestiona conversaciones Kapso" on public.kapso_conversaciones;
create policy "Equipo gestiona conversaciones Kapso" on public.kapso_conversaciones for all to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));

drop policy if exists "Equipo gestiona mensajes Kapso" on public.kapso_mensajes;
create policy "Equipo gestiona mensajes Kapso" on public.kapso_mensajes for all to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));

grant select, insert, update, delete on public.kapso_conversaciones, public.kapso_mensajes to authenticated;

-- ---------------------------------------------------------------------
-- Realtime: el panel recibe mensajes y contadores al instante.
-- ---------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime'
                 and schemaname = 'public' and tablename = 'kapso_conversaciones') then
    alter publication supabase_realtime add table public.kapso_conversaciones;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime'
                 and schemaname = 'public' and tablename = 'kapso_mensajes') then
    alter publication supabase_realtime add table public.kapso_mensajes;
  end if;
end $$;
