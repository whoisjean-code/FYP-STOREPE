-- =====================================================================
-- Migración 7: bandeja de chats de WhatsApp (Kapso) en Clientes → Chats WhatsApp
--   kapso_conversaciones: un chat por número de teléfono (solo dígitos).
--   kapso_mensajes: mensajes entrantes (webhook) y salientes (respuestas del panel).
--   El webhook escribe con la llave service_role (salta RLS).
--   En el panel solo ADMIN y VENDEDOR ven y responden chats.
-- =====================================================================
create table if not exists public.kapso_conversaciones (
  id                     uuid primary key default gen_random_uuid(),
  telefono               text not null unique,          -- solo dígitos, p. ej. 51987654321
  nombre_contacto        text,
  kapso_conversation_id  text,
  phone_number_id        text,                          -- número de WhatsApp Business que recibió el chat
  crm_cliente_id         uuid references public.crm_clientes(id) on delete set null,
  ultimo_mensaje         text,
  ultimo_mensaje_at      timestamptz,
  no_leidos              integer not null default 0 check (no_leidos >= 0),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);
create index if not exists kapso_conversaciones_ultimo_idx on public.kapso_conversaciones (ultimo_mensaje_at desc);
create index if not exists kapso_conversaciones_crm_idx on public.kapso_conversaciones (crm_cliente_id);

drop trigger if exists kapso_conversaciones_updated on public.kapso_conversaciones;
create trigger kapso_conversaciones_updated
before update on public.kapso_conversaciones
for each row execute function public.tocar_updated_at();

create table if not exists public.kapso_mensajes (
  id                  uuid primary key default gen_random_uuid(),
  conversacion_id     uuid not null references public.kapso_conversaciones(id) on delete cascade,
  kapso_message_id    text unique,
  direccion           text not null check (direccion in ('entrante','saliente')),
  tipo                text not null default 'text',
  contenido           text,
  enviado_por         uuid references auth.users(id) on delete set null,
  enviado_por_nombre  text,
  created_at          timestamptz not null default now()
);
create index if not exists kapso_mensajes_conv_idx on public.kapso_mensajes (conversacion_id, created_at);

-- ---------------------------------------------------------------------
-- RLS: ADMIN y VENDEDOR leen, crean y editan (marcar leído, vincular CRM).
-- Solo ADMIN borra.
-- ---------------------------------------------------------------------
alter table public.kapso_conversaciones enable row level security;
alter table public.kapso_mensajes enable row level security;

drop policy if exists "chats_leen" on public.kapso_conversaciones;
create policy "chats_leen" on public.kapso_conversaciones for select to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR'));
drop policy if exists "chats_crean" on public.kapso_conversaciones;
create policy "chats_crean" on public.kapso_conversaciones for insert to authenticated
  with check (public.tiene_rol('ADMIN','VENDEDOR'));
drop policy if exists "chats_editan" on public.kapso_conversaciones;
create policy "chats_editan" on public.kapso_conversaciones for update to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));
drop policy if exists "chats_admin_borra" on public.kapso_conversaciones;
create policy "chats_admin_borra" on public.kapso_conversaciones for delete to authenticated
  using (public.is_admin());

drop policy if exists "mensajes_leen" on public.kapso_mensajes;
create policy "mensajes_leen" on public.kapso_mensajes for select to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR'));
drop policy if exists "mensajes_crean" on public.kapso_mensajes;
create policy "mensajes_crean" on public.kapso_mensajes for insert to authenticated
  with check (public.tiene_rol('ADMIN','VENDEDOR'));
drop policy if exists "mensajes_admin_borra" on public.kapso_mensajes;
create policy "mensajes_admin_borra" on public.kapso_mensajes for delete to authenticated
  using (public.is_admin());

grant select, insert, update, delete on public.kapso_conversaciones to authenticated;
grant select, insert, delete on public.kapso_mensajes to authenticated;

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
