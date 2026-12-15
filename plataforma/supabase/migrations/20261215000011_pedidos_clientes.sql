-- =====================================================================
-- Migración 11: pedidos de clientes de WhatsApp (boleta/factura y estado)
--   pedidos_clientes: se guarda un pedido cada vez que el equipo envía el
--   "Resumen PDF" desde Chats WhatsApp. El equipo cambia el estado en el panel
--   y el asistente de Kapso lo consulta en /api/bot/pedidos (solo lectura,
--   con token, y solo los pedidos del número que escribe).
-- =====================================================================

create table if not exists public.pedidos_clientes (
  id                  uuid primary key default gen_random_uuid(),
  numero              text not null unique,            -- FYP-261215-1035
  conversacion_id     uuid references public.kapso_conversaciones(id) on delete set null,
  telefono            text not null,                   -- solo dígitos, como en kapso_conversaciones
  cliente             text not null,
  comprobante_tipo    text not null default 'BOLETA' check (comprobante_tipo in ('BOLETA','FACTURA')),
  documento           text,                            -- DNI (boleta) o RUC 10 / RUC 20 (factura)
  razon_social        text,                            -- solo factura
  direccion_fiscal    text,                            -- solo factura (opcional)
  items               jsonb not null default '[]'::jsonb,
  subtotal            numeric(12,2) not null default 0 check (subtotal >= 0),
  costo_envio         numeric(10,2) not null default 0 check (costo_envio >= 0),
  total               numeric(12,2) not null default 0 check (total >= 0),
  entrega             text,
  destino             text,
  codigo_seguimiento  text,
  clave_recojo        text,                            -- nunca sale por el asistente
  medio_pago          text,
  estado_pago         text not null default 'Pendiente' check (estado_pago in ('Pagado','Pendiente')),
  estado              text not null default 'RECIBIDO'
                       check (estado in ('RECIBIDO','PREPARACION','ENVIADO','EN_AGENCIA','ENTREGADO','CANCELADO')),
  notas               text,
  atendido_por        text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint pedido_factura_completa check (
    comprobante_tipo = 'BOLETA'
    or (documento ~ '^(10|20)[0-9]{9}$' and coalesce(razon_social, '') <> '')),
  constraint pedido_boleta_dni check (
    comprobante_tipo = 'FACTURA' or documento is null or documento ~ '^[0-9]{8}$')
);
create index if not exists pedidos_clientes_tel_idx on public.pedidos_clientes (telefono, created_at desc);
create index if not exists pedidos_clientes_conv_idx on public.pedidos_clientes (conversacion_id, created_at desc);

create or replace function public.pedidos_clientes_tocar()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists trg_pedidos_clientes_tocar on public.pedidos_clientes;
create trigger trg_pedidos_clientes_tocar before update on public.pedidos_clientes
  for each row execute function public.pedidos_clientes_tocar();

-- RLS: los mismos que atienden los chats (ADMIN y VENDEDOR).
alter table public.pedidos_clientes enable row level security;
drop policy if exists "Equipo gestiona pedidos de clientes" on public.pedidos_clientes;
create policy "Equipo gestiona pedidos de clientes" on public.pedidos_clientes for all to authenticated
  using (public.tiene_rol('ADMIN','VENDEDOR')) with check (public.tiene_rol('ADMIN','VENDEDOR'));
grant select, insert, update, delete on public.pedidos_clientes to authenticated;
revoke all on public.pedidos_clientes from anon;
