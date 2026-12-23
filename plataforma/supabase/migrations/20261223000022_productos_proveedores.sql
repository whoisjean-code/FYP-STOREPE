-- =====================================================================
-- Migración 22: sección Productos (marcas, proveedores y pedidos a proveedores)
--   proveedores         → a quién se le compra y su WhatsApp
--   marcas              → cada marca con su proveedor (una marca puede existir sin productos)
--   pedidos_proveedores → lo que FYP CORP le pide a cada proveedor y en qué va
--   renombrar_marca()   → cambia el nombre de una marca en todo el sistema de una sola vez
-- La marca de un producto sigue siendo `productos.fabricante` ("POSSMEI (Taiwán)"); la tabla
-- marcas guarda el nombre y el país por separado. Solo el ADMIN entra a estas tablas.
-- Carga inicial: las marcas que ya tienen productos y los proveedores de las compras registradas.
-- Idempotente: se puede correr más de una vez.
-- =====================================================================
create table if not exists public.proveedores (
  id            uuid primary key default gen_random_uuid(),
  nombre        text not null check (trim(nombre) <> ''),
  contacto      text,                                   -- persona que recibe el pedido
  whatsapp      text,                                   -- solo dígitos, con código de país
  ruc           text,
  dias_entrega  integer not null default 7 check (dias_entrega between 0 and 365),
  notas         text,
  activo        boolean not null default true,
  created_at    timestamptz not null default now()
);
create unique index if not exists proveedores_nombre_idx on public.proveedores (lower(trim(nombre)));

create table if not exists public.marcas (
  id            uuid primary key default gen_random_uuid(),
  nombre        text not null check (trim(nombre) <> '' and nombre !~ '[()]'),
  pais          text check (pais !~ '[()]'),
  proveedor_id  uuid references public.proveedores(id) on delete set null,
  notas         text,
  created_at    timestamptz not null default now()
);
create unique index if not exists marcas_nombre_idx on public.marcas (lower(trim(nombre)));
create index if not exists marcas_proveedor_idx on public.marcas (proveedor_id);

create table if not exists public.pedidos_proveedores (
  id            uuid primary key default gen_random_uuid(),
  numero        text not null unique,                   -- PED-261222-2048
  proveedor_id  uuid references public.proveedores(id) on delete set null,
  proveedor     text not null,                          -- nombre al momento de pedir
  items         jsonb not null default '[]'::jsonb,     -- [{producto_id, sku, nombre, marca, cajas, unidades}]
  cajas         integer not null check (cajas > 0),
  notas         text,
  estado        text not null default 'POR_ENVIAR'
                 check (estado in ('POR_ENVIAR','ENVIADO','CONFIRMADO','RECIBIDO','CANCELADO')),
  enviado_at    timestamptz,
  created_at    timestamptz not null default now()
);
create index if not exists pedidos_proveedores_fecha_idx on public.pedidos_proveedores (created_at desc);
create index if not exists pedidos_proveedores_prov_idx on public.pedidos_proveedores (proveedor_id);

-- RLS: solo ADMIN
do $$
declare t text;
begin
  foreach t in array array['proveedores','marcas','pedidos_proveedores'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "Admin gestiona %s" on public.%I', t, t);
    execute format('create policy "Admin gestiona %s" on public.%I for all to authenticated
      using (public.tiene_rol(''ADMIN'')) with check (public.tiene_rol(''ADMIN''))', t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('revoke all on public.%I from anon', t);
  end loop;
end $$;

-- Cambia el nombre (y el país) de una marca en sus productos y en el contenido de la migración 21.
-- security invoker: RLS decide; quien no es ADMIN no encuentra la marca.
create or replace function public.renombrar_marca(p_id uuid, p_nombre text, p_pais text)
returns void language plpgsql security invoker set search_path = public as $$
declare
  v_antes text;
  v_nombre text := trim(p_nombre);
  v_pais text := nullif(trim(coalesce(p_pais, '')), '');
  t text;
begin
  select nombre into v_antes from public.marcas where id = p_id for update;
  if v_antes is null then raise exception 'No se encontró la marca'; end if;

  update public.marcas set nombre = v_nombre, pais = v_pais where id = p_id;

  update public.productos p set
    fabricante = v_nombre || coalesce(' (' || v_pais || ')', ''),
    -- Si la línea solo repetía el nombre de la marca, también cambia
    marca = case when lower(trim(p.marca)) = lower(trim(v_antes)) then v_nombre else p.marca end
  where lower(coalesce(nullif(trim(regexp_replace(p.fabricante, '\s*\(.*$', '')), ''), trim(p.marca))) = lower(trim(v_antes));

  if v_antes is distinct from v_nombre then
    foreach t in array array['videos_web','eventos_web','anuncios_web','dist_material','gastos_operativos'] loop
      if exists (select 1 from information_schema.columns
                 where table_schema = 'public' and table_name = t and column_name = 'marca') then
        execute format('update public.%I set marca = $1 where lower(trim(marca)) = lower(trim($2))', t) using v_nombre, v_antes;
      end if;
    end loop;
  end if;
end $$;
revoke execute on function public.renombrar_marca(uuid, text, text) from public, anon;
grant execute on function public.renombrar_marca(uuid, text, text) to authenticated;

-- Carga inicial -------------------------------------------------------
insert into public.proveedores (nombre)
select distinct on (lower(trim(proveedor))) trim(proveedor)
from public.lotes_compras where trim(proveedor) <> ''
order by lower(trim(proveedor)), fecha desc
on conflict do nothing;

-- Cada marca queda con el proveedor de su compra más reciente
insert into public.marcas (nombre, pais, proveedor_id)
select distinct on (lower(m.nombre)) m.nombre, m.pais, pr.id
from (
  select p.id,
    regexp_replace(coalesce(nullif(trim(regexp_replace(p.fabricante, '\s*\(.*$', '')), ''), trim(p.marca)), '[()]', '', 'g') as nombre,
    nullif(trim(substring(p.fabricante from '\(([^()]*)\)')), '') as pais
  from public.productos p
) m
left join public.lote_detalles d on d.producto_id = m.id
left join public.lotes_compras l on l.id = d.lote_id
left join public.proveedores pr on lower(trim(pr.nombre)) = lower(trim(l.proveedor))
where m.nombre <> ''
order by lower(m.nombre), l.fecha desc nulls last, m.pais nulls last
on conflict do nothing;

-- La API de Supabase reconoce las tablas nuevas de inmediato
notify pgrst, 'reload schema';
