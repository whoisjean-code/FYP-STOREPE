-- =====================================================================
-- Migración 10: funciones para el DISTRIBUIDOR
--   1. dist_pedidos   → pedidos hechos desde el panel, con estado y envío,
--                       boleta o factura y comprobante en PDF.
--   2. dist_mensajes  → mensajería interna distribuidor ↔ administrador.
--   3. dist_avisos    → avisos del administrador (promos, precios, lotes).
--   4. dist_material  → material de venta (fotos, videos, flyers, textos).
--   5. Bucket privado "documentos" para boletas / facturas.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Pedidos del distribuidor
-- ---------------------------------------------------------------------
create table if not exists public.dist_pedidos (
  id                  uuid primary key default gen_random_uuid(),
  numero              bigint generated always as identity,
  usuario_id          uuid not null default auth.uid() references public.perfiles_usuarios(id) on delete cascade,
  crm_cliente_id      uuid references public.crm_clientes(id) on delete set null,
  packs               integer not null check (packs > 0),
  cajas               integer not null check (cajas > 0),
  precio_caja         numeric(10,2) not null check (precio_caja >= 0),
  total               numeric(12,2) not null check (total >= 0),
  comprobante_tipo    text not null default 'BOLETA' check (comprobante_tipo in ('BOLETA','FACTURA')),
  documento           text,          -- DNI (boleta) o RUC 10 / RUC 20 (factura)
  razon_social        text,
  entrega             text,          -- Agencia Shalom, Marvisur, delivery…
  destino             text,          -- ciudad / dirección
  notas               text,
  estado              text not null default 'RECIBIDO'
                       check (estado in ('RECIBIDO','PREPARACION','ENVIADO','ENTREGADO','CANCELADO')),
  agencia             text,
  codigo_seguimiento  text,
  costo_envio         numeric(10,2),
  comprobante_path    text,          -- archivo en el bucket privado "documentos"
  venta_id            uuid references public.ventas(id) on delete set null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index if not exists dist_pedidos_usuario_idx on public.dist_pedidos (usuario_id, created_at desc);

-- El precio lo pone la base (escala DISTRIBUIDOR), no el navegador.
create or replace function public.dist_pedidos_preparar()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_precio_lata numeric;
  v_latas_caja  integer;
  v_cajas_pack  integer;
begin
  if tg_op = 'INSERT' and not public.is_admin() then
    if public.mi_rol() is distinct from 'DISTRIBUIDOR' then
      raise exception 'Solo un distribuidor puede registrar pedidos';
    end if;
    new.usuario_id := auth.uid();
    new.estado := 'RECIBIDO';
    new.agencia := null; new.codigo_seguimiento := null; new.costo_envio := null;
    new.comprobante_path := null; new.venta_id := null;
    if new.crm_cliente_id is not null and not public.es_mi_tienda(new.crm_cliente_id) then
      raise exception 'Esa tienda no está asignada a tu cuenta';
    end if;
  end if;
  if tg_op = 'INSERT' or new.packs is distinct from old.packs then
    select coalesce(c.unidades_por_caja, 24) into v_latas_caja from public.configuracion_sistema c where c.id = 1;
    select e.precio_lata, greatest(1, e.latas_por_venta / coalesce(v_latas_caja, 24))
      into v_precio_lata, v_cajas_pack
      from public.escalas_precio e where e.codigo = 'DISTRIBUIDOR';
    v_latas_caja := coalesce(v_latas_caja, 24);
    v_cajas_pack := coalesce(v_cajas_pack, 4);
    new.cajas := new.packs * v_cajas_pack;
    new.precio_caja := round(coalesce(v_precio_lata, 5.00) * v_latas_caja, 2);
    new.total := round(new.cajas * new.precio_caja, 2);
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists dist_pedidos_preparar on public.dist_pedidos;
create trigger dist_pedidos_preparar before insert or update on public.dist_pedidos
for each row execute function public.dist_pedidos_preparar();

alter table public.dist_pedidos enable row level security;
drop policy if exists "admin_total" on public.dist_pedidos;
create policy "admin_total" on public.dist_pedidos for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "dist_ve_suyos" on public.dist_pedidos;
create policy "dist_ve_suyos" on public.dist_pedidos for select to authenticated
  using (usuario_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');
drop policy if exists "dist_crea" on public.dist_pedidos;
create policy "dist_crea" on public.dist_pedidos for insert to authenticated
  with check (usuario_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');

-- El distribuidor puede cancelar su pedido mientras siga en RECIBIDO.
create or replace function public.dist_cancelar_pedido(p_pedido uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update public.dist_pedidos set estado = 'CANCELADO'
  where id = p_pedido and usuario_id = auth.uid() and estado = 'RECIBIDO'
    and public.mi_rol() = 'DISTRIBUIDOR';
  if not found then raise exception 'Ese pedido ya no se puede cancelar'; end if;
end $$;

-- ---------------------------------------------------------------------
-- 2. Mensajes distribuidor ↔ administrador
-- ---------------------------------------------------------------------
create table if not exists public.dist_mensajes (
  id               uuid primary key default gen_random_uuid(),
  distribuidor_id  uuid not null references public.perfiles_usuarios(id) on delete cascade,
  autor_id         uuid default auth.uid() references public.perfiles_usuarios(id) on delete set null,
  de_admin         boolean not null default false,
  texto            text not null check (length(trim(texto)) between 1 and 4000),
  leido            boolean not null default false,
  created_at       timestamptz not null default now()
);
create index if not exists dist_mensajes_hilo_idx on public.dist_mensajes (distribuidor_id, created_at);

create or replace function public.dist_mensajes_preparar()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.autor_id := auth.uid();
  new.de_admin := public.is_admin();
  new.leido := false;
  if not new.de_admin then
    new.distribuidor_id := auth.uid();
  end if;
  return new;
end $$;
drop trigger if exists dist_mensajes_preparar on public.dist_mensajes;
create trigger dist_mensajes_preparar before insert on public.dist_mensajes
for each row execute function public.dist_mensajes_preparar();

alter table public.dist_mensajes enable row level security;
drop policy if exists "admin_total" on public.dist_mensajes;
create policy "admin_total" on public.dist_mensajes for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "dist_ve_su_hilo" on public.dist_mensajes;
create policy "dist_ve_su_hilo" on public.dist_mensajes for select to authenticated
  using (distribuidor_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');
drop policy if exists "dist_escribe" on public.dist_mensajes;
create policy "dist_escribe" on public.dist_mensajes for insert to authenticated
  with check (distribuidor_id = auth.uid() and public.mi_rol() = 'DISTRIBUIDOR');

-- Marca como leídos los mensajes que la otra parte escribió en un hilo.
create or replace function public.dist_marcar_leidos(p_distribuidor uuid default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then
    update public.dist_mensajes set leido = true
    where distribuidor_id = p_distribuidor and not de_admin and not leido;
  elsif public.mi_rol() = 'DISTRIBUIDOR' then
    update public.dist_mensajes set leido = true
    where distribuidor_id = auth.uid() and de_admin and not leido;
  end if;
end $$;

-- ---------------------------------------------------------------------
-- 3. Avisos y 4. material de venta
-- ---------------------------------------------------------------------
create table if not exists public.dist_avisos (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  texto       text,
  activo      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.dist_material (
  id               uuid primary key default gen_random_uuid(),
  titulo           text not null,
  tipo             text not null default 'IMAGEN' check (tipo in ('IMAGEN','VIDEO','PDF','OTRO')),
  url              text not null,
  path             text,           -- archivo en el bucket "media" (para borrarlo)
  texto_sugerido   text,           -- texto listo para compartir con la tienda
  orden            integer not null default 0,
  activo           boolean not null default true,
  created_at       timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['dist_avisos','dist_material'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "admin_total" on public.%I', t);
    execute format('create policy "admin_total" on public.%I for all to authenticated
                    using (public.is_admin()) with check (public.is_admin())', t);
    execute format('drop policy if exists "dist_lee_activos" on public.%I', t);
    execute format('create policy "dist_lee_activos" on public.%I for select to authenticated
                    using (activo and public.mi_rol() = ''DISTRIBUIDOR'')', t);
  end loop;
end $$;

revoke all on public.dist_pedidos, public.dist_mensajes, public.dist_avisos, public.dist_material from anon;
grant select, insert, update, delete on public.dist_pedidos, public.dist_mensajes,
  public.dist_avisos, public.dist_material to authenticated;

revoke execute on function public.dist_cancelar_pedido(uuid), public.dist_marcar_leidos(uuid) from public, anon;
grant execute on function public.dist_cancelar_pedido(uuid), public.dist_marcar_leidos(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- 5. Bucket privado "documentos": <usuario_id>/<archivo>.pdf
--    ADMIN sube y borra; cada distribuidor solo descarga su carpeta.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documentos', 'documentos', false, 10485760, array['application/pdf','image/jpeg','image/png'])
on conflict (id) do nothing;

drop policy if exists "documentos_admin" on storage.objects;
create policy "documentos_admin" on storage.objects for all to authenticated
  using (bucket_id = 'documentos' and public.is_admin())
  with check (bucket_id = 'documentos' and public.is_admin());
drop policy if exists "documentos_dist_lee" on storage.objects;
create policy "documentos_dist_lee" on storage.objects for select to authenticated
  using (bucket_id = 'documentos' and public.mi_rol() = 'DISTRIBUIDOR'
         and (storage.foldername(name))[1] = auth.uid()::text);

-- Aviso en la campana del ADMIN (si la función de notificaciones existe en esta base)
do $$
declare t text;
begin
  if exists (select 1 from pg_proc where proname = 'fn_notificar_cualquier_cambio' and pronamespace = 'public'::regnamespace) then
    foreach t in array array['dist_pedidos','dist_mensajes'] loop
      execute format('drop trigger if exists trg_global_notif_%s on public.%I', t, t);
      execute format('create trigger trg_global_notif_%s after insert or update or delete on public.%I
                      for each row execute function public.fn_notificar_cualquier_cambio()', t, t);
    end loop;
  end if;
end $$;
