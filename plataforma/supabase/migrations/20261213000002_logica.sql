-- =====================================================================
-- Migración 2: lógica de negocio (funciones, triggers y vistas)
-- Todas las fórmulas del Excel viven aquí, en un solo lugar.
-- =====================================================================

-- ¿El usuario conectado es administrador?
create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_usuarios
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------------------------------------------------------------------
-- Costos por lote (Nivel A: mercadería + flete prorrateado + otros físicos)
-- ---------------------------------------------------------------------
create or replace view public.v_lote_costos
with (security_invoker = true) as
with fisicos as (
  select lote_id, sum(monto_real) as fisicos_pen
  from public.gastos_operativos
  where tipo_costo = 'FISICO' and lote_id is not null
  group by lote_id
),
base as (
  select
    d.id                                   as detalle_id,
    d.lote_id,
    l.codigo_lote,
    l.fecha,
    d.producto_id,
    p.sku,
    p.nombre                               as producto,
    p.color_hex,
    d.cajas,
    p.unidades_por_caja,
    d.cajas * p.unidades_por_caja          as latas,
    d.costo_caja_usd,
    round(d.costo_caja_usd / (1 + c.igv), 4)        as costo_caja_usd_base,
    d.cajas * d.costo_caja_usd             as total_usd,
    l.tipo_cambio,
    round(d.cajas * d.costo_caja_usd * l.tipo_cambio, 2) as mercaderia_pen,
    l.flete_total_pen + coalesce(f.fisicos_pen, 0)      as flete_lote_pen,
    sum(d.cajas * p.unidades_por_caja) over (partition by d.lote_id) as latas_lote
  from public.lote_detalles d
  join public.lotes_compras l on l.id = d.lote_id
  join public.productos p     on p.id = d.producto_id
  cross join public.configuracion_sistema c
  left join fisicos f on f.lote_id = d.lote_id
)
select
  b.*,
  round(b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0), 2)                       as flete_prorrateado_pen,
  b.mercaderia_pen + round(b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0), 2)    as costo_fisico_pen,
  (b.mercaderia_pen + b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0)) / nullif(b.cajas, 0) as costo_caja_puesto_pen,
  (b.mercaderia_pen + b.flete_lote_pen * b.latas / nullif(b.latas_lote, 0)) / nullif(b.latas, 0) as costo_lata_puesto_pen
from base b;

-- Costo por lata de un producto: del lote indicado o promedio ponderado de todos los lotes
create or replace function public.costo_lata(p_producto uuid, p_lote uuid default null)
returns numeric
language sql stable
set search_path = public
as $$
  select coalesce(
    (select costo_lata_puesto_pen from public.v_lote_costos
      where producto_id = p_producto and lote_id = p_lote),
    (select sum(costo_fisico_pen) / nullif(sum(latas), 0) from public.v_lote_costos
      where producto_id = p_producto)
  );
$$;

-- ---------------------------------------------------------------------
-- Trigger de ventas: arma el Pack 4 Sabores, calcula total y congela el costo
-- ---------------------------------------------------------------------
create or replace function public.ventas_preparar()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  n_sabores integer;
begin
  if new.es_pack_4 then
    new.producto_id := null;
    if new.cantidad_packs is null or new.cantidad_packs <= 0 then
      raise exception 'Indica cuántos packs de 4 sabores se vendieron';
    end if;
    if new.pack_productos is null or cardinality(new.pack_productos) = 0 then
      select array_agg(id order by orden, sku) into new.pack_productos
      from public.productos where incluido_en_pack4 and activo;
    end if;
    n_sabores := coalesce(cardinality(new.pack_productos), 0);
    if n_sabores = 0 then
      raise exception 'No hay productos marcados para el Pack 4 Sabores';
    end if;
    new.cantidad_unidades := new.cantidad_packs * n_sabores;
  else
    new.cantidad_packs := null;
    new.pack_productos := null;
  end if;

  if new.total_cobrado is null then
    new.total_cobrado := round(new.cantidad_unidades * new.precio_unitario, 2);
  end if;

  if new.costo_unitario is null
     or (tg_op = 'UPDATE' and (new.producto_id is distinct from old.producto_id
                               or new.es_pack_4 is distinct from old.es_pack_4
                               or new.lote_id is distinct from old.lote_id)) then
    if new.es_pack_4 then
      select avg(public.costo_lata(pid, new.lote_id)) into new.costo_unitario
      from unnest(new.pack_productos) as pid;
    else
      new.costo_unitario := public.costo_lata(new.producto_id, new.lote_id);
    end if;
  end if;
  return new;
end;
$$;

create trigger ventas_preparar
before insert or update on public.ventas
for each row execute function public.ventas_preparar();

create or replace function public.tocar_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end; $$;

create trigger configuracion_updated
before update on public.configuracion_sistema
for each row execute function public.tocar_updated_at();

-- ---------------------------------------------------------------------
-- Inventario en vivo por producto
-- ---------------------------------------------------------------------
create or replace view public.v_stock
with (security_invoker = true) as
select
  p.id, p.sku, p.nombre, p.nombre_corto, p.marca, p.color_hex, p.imagen_url,
  p.unidades_por_caja, p.incluido_en_pack4, p.activo, p.orden,
  p.stock_inicial,
  coalesce(e.latas, 0)                 as entradas_lotes,
  coalesce(vi.latas, 0)                as salidas_individuales,
  coalesce(vp.latas, 0)                as salidas_pack,
  coalesce(a.degustaciones, 0)         as degustaciones,
  coalesce(a.mermas, 0)                as mermas,
  coalesce(a.ajustes, 0)               as ajustes,
  p.stock_inicial + coalesce(e.latas, 0) - coalesce(vi.latas, 0) - coalesce(vp.latas, 0)
    - coalesce(a.degustaciones, 0) - coalesce(a.mermas, 0) + coalesce(a.ajustes, 0) as stock_actual,
  coalesce(p.stock_minimo, c.stock_minimo_default) as stock_minimo,
  public.costo_lata(p.id) as costo_promedio_lata
from public.productos p
cross join public.configuracion_sistema c
left join (select producto_id, sum(cajas * pr.unidades_por_caja) as latas
           from public.lote_detalles d join public.productos pr on pr.id = d.producto_id
           group by producto_id) e on e.producto_id = p.id
left join (select producto_id, sum(cantidad_unidades) as latas
           from public.ventas where not es_pack_4 group by producto_id) vi on vi.producto_id = p.id
left join (select pid as producto_id, sum(cantidad_packs) as latas
           from public.ventas, unnest(pack_productos) as pid
           where es_pack_4 group by pid) vp on vp.producto_id = p.id
left join (select producto_id,
                  -sum(cantidad) filter (where tipo = 'DEGUSTACION') as degustaciones,
                  -sum(cantidad) filter (where tipo = 'MERMA')       as mermas,
                   sum(cantidad) filter (where tipo = 'AJUSTE')      as ajustes
           from public.ajustes_stock group by producto_id) a on a.producto_id = p.id;

create or replace view public.v_stock_estado
with (security_invoker = true) as
select s.*,
  round(s.stock_actual::numeric / s.unidades_por_caja, 2)  as cajas_equivalentes,
  round(s.stock_actual * coalesce(s.costo_promedio_lata, 0), 2) as valor_stock_costo,
  case when s.stock_actual <= 0 then 'AGOTADO'
       when s.stock_actual <= s.stock_minimo then 'STOCK BAJO'
       else 'OK' end as estado
from public.v_stock s;

-- ---------------------------------------------------------------------
-- Ventas con cálculo por fila (total, costo, ganancia, reparto)
-- ---------------------------------------------------------------------
create or replace view public.v_ventas_detalle
with (security_invoker = true) as
select
  v.*,
  case when v.es_pack_4 then 'Pack 4 Sabores (1 de c/u)' else p.nombre end as producto,
  p.sku,
  p.color_hex,
  l.codigo_lote,
  round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2) as costo_aplicado,
  v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2) as ganancia,
  round((v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
        * c.porcentaje_inversor / 100, 2) as parte_inversor,
  (v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
    - round((v.total_cobrado - round(v.cantidad_unidades * coalesce(v.costo_unitario, 0), 2))
        * c.porcentaje_inversor / 100, 2) as parte_gestor,
  case when v.medio_pago in ('Yape','Plin') then 'Yape / Plin' else v.medio_pago end as grupo_pago
from public.ventas v
cross join public.configuracion_sistema c
left join public.productos p on p.id = v.producto_id
left join public.lotes_compras l on l.id = v.lote_id;

-- ---------------------------------------------------------------------
-- Resumen por lote: niveles A / B / C + auditoría contra el lote anterior
-- ---------------------------------------------------------------------
create or replace view public.v_lotes_resumen
with (security_invoker = true) as
with det as (
  select lote_id,
         sum(cajas) as cajas, sum(latas) as latas,
         sum(total_usd) as total_usd,
         sum(mercaderia_pen) as mercaderia_pen,
         sum(costo_fisico_pen) as nivel_a_pen
  from public.v_lote_costos group by lote_id
),
g as (
  select lote_id,
    sum(monto_real) filter (where tipo_costo = 'FISICO')          as fisicos_real,
    sum(monto_real) filter (where tipo_costo = 'RECURRENTE')      as recurrente_real,
    sum(monto_presupuestado) filter (where tipo_costo = 'RECURRENTE') as recurrente_ppto,
    sum(monto_real) filter (where tipo_costo = 'UNICO')           as unico_real,
    sum(monto_presupuestado) filter (where tipo_costo = 'UNICO')  as unico_ppto
  from public.gastos_operativos where lote_id is not null group by lote_id
),
r as (
  select
    l.id, l.codigo_lote, l.fecha, l.proveedor, l.factura_ref, l.tipo_cambio,
    l.flete_total_pen, l.transportista, l.guia_ref, l.notas,
    coalesce(det.cajas, 0) as cajas,
    coalesce(det.latas, 0) as latas,
    coalesce(det.total_usd, 0) as total_usd,
    coalesce(det.mercaderia_pen, 0) as mercaderia_pen,
    coalesce(g.fisicos_real, 0) as otros_fisicos_pen,
    coalesce(det.nivel_a_pen, 0) as nivel_a_pen,
    coalesce(g.recurrente_real, 0) as nivel_b_pen,
    coalesce(g.recurrente_ppto, 0) as nivel_b_ppto,
    coalesce(g.unico_real, 0) as nivel_c_pen,
    coalesce(g.unico_ppto, 0) as nivel_c_ppto,
    coalesce(det.nivel_a_pen, 0) + coalesce(g.recurrente_real, 0) + coalesce(g.unico_real, 0) as inversion_integral_pen,
    det.total_usd / nullif(det.cajas, 0) as precio_caja_usd_prom,
    (l.flete_total_pen + coalesce(g.fisicos_real, 0)) / nullif(det.cajas, 0) as flete_por_caja_pen,
    det.nivel_a_pen / nullif(det.latas, 0) as costo_lata_fisico,
    (coalesce(det.nivel_a_pen, 0) + coalesce(g.recurrente_real, 0) + coalesce(g.unico_real, 0))
      / nullif(det.latas, 0) as costo_lata_integral
  from public.lotes_compras l
  left join det on det.lote_id = l.id
  left join g   on g.lote_id = l.id
)
select r.*,
  lag(r.codigo_lote) over w as lote_anterior,
  lag(r.precio_caja_usd_prom) over w as precio_caja_usd_anterior,
  round(100 * (r.precio_caja_usd_prom / nullif(lag(r.precio_caja_usd_prom) over w, 0) - 1), 2) as var_precio_caja_pct,
  lag(r.flete_por_caja_pen) over w as flete_por_caja_anterior,
  round(100 * (r.flete_por_caja_pen / nullif(lag(r.flete_por_caja_pen) over w, 0) - 1), 2) as var_flete_pct
from r
window w as (order by r.fecha, r.codigo_lote);

-- ---------------------------------------------------------------------
-- Dashboard ejecutivo (una sola fila)
-- ---------------------------------------------------------------------
create or replace view public.v_dashboard
with (security_invoker = true) as
with st as (
  select
    coalesce(sum(stock_actual) filter (where activo), 0) as stock_total_latas,
    coalesce(sum(stock_actual::numeric / unidades_por_caja) filter (where activo), 0) as stock_total_cajas,
    coalesce(sum(valor_stock_costo) filter (where activo), 0) as valor_stock_costo,
    greatest(0, coalesce(min(stock_actual) filter (where activo and incluido_en_pack4), 0)) as packs_armables,
    count(*) filter (where activo and estado <> 'OK') as sabores_alerta
  from public.v_stock_estado
),
cuello as (
  select string_agg(coalesce(nombre_corto, nombre), ', ' order by nombre) as cuello_botella
  from public.v_stock_estado
  where activo and incluido_en_pack4
    and stock_actual = (select min(stock_actual) from public.v_stock_estado where activo and incluido_en_pack4)
),
ve as (
  select
    coalesce(sum(total_cobrado), 0) as ventas_total,
    coalesce(sum(total_cobrado) filter (where estado_pago = 'Pagado'), 0) as cobrado,
    coalesce(sum(total_cobrado) filter (where estado_pago = 'Pendiente'), 0) as por_cobrar,
    coalesce(sum(costo_aplicado), 0) as costo_vendido,
    coalesce(sum(cantidad_unidades), 0) as latas_vendidas,
    count(*) as num_ventas
  from public.v_ventas_detalle
),
ga as (
  select coalesce(sum(monto_real) filter (
           where tipo_costo <> 'FISICO' or lote_id is null), 0) as gastos_operativos
  from public.gastos_operativos
),
inv as (
  select coalesce(sum(nivel_a_pen), 0) as inversion_mercaderia from public.v_lotes_resumen
)
select
  st.stock_total_latas, round(st.stock_total_cajas, 2) as stock_total_cajas,
  st.valor_stock_costo, st.packs_armables, st.sabores_alerta, cuello.cuello_botella,
  ve.ventas_total, ve.cobrado, ve.por_cobrar, ve.costo_vendido, ve.latas_vendidas, ve.num_ventas,
  ga.gastos_operativos,
  inv.inversion_mercaderia,
  inv.inversion_mercaderia + ga.gastos_operativos as inversion_total,
  greatest(0, inv.inversion_mercaderia + ga.gastos_operativos - ve.cobrado) as saldo_por_recuperar,
  round(100 * ve.cobrado / nullif(inv.inversion_mercaderia + ga.gastos_operativos, 0), 2) as pct_recuperado,
  ve.ventas_total - ve.costo_vendido - ga.gastos_operativos as utilidad_neta,
  round(greatest(0, ve.ventas_total - ve.costo_vendido - ga.gastos_operativos) * c.porcentaje_inversor / 100, 2) as utilidad_inversor,
  greatest(0, ve.ventas_total - ve.costo_vendido - ga.gastos_operativos)
    - round(greatest(0, ve.ventas_total - ve.costo_vendido - ga.gastos_operativos) * c.porcentaje_inversor / 100, 2) as utilidad_gestor
from st, cuello, ve, ga, inv, public.configuracion_sistema c;

-- Arqueo de caja por medio de pago (solo lo cobrado)
create or replace view public.v_arqueo
with (security_invoker = true) as
select g.grupo_pago,
       coalesce(sum(v.total_cobrado), 0) as monto,
       count(v.id) as operaciones
from (values ('Yape / Plin', 1), ('Efectivo', 2), ('Transferencia BCP', 3)) as g(grupo_pago, orden)
left join public.v_ventas_detalle v on v.grupo_pago = g.grupo_pago and v.estado_pago = 'Pagado'
group by g.grupo_pago, g.orden
order by g.orden;

-- Reporte mensual (como la hoja Panel)
create or replace view public.v_reporte_mensual
with (security_invoker = true) as
with meses as (
  select date_trunc('month', fecha)::date as mes from public.ventas
  union select date_trunc('month', fecha)::date from public.gastos_operativos
  union select date_trunc('month', fecha)::date from public.lotes_compras
)
select m.mes,
  coalesce((select sum(total_cobrado) from public.ventas v where date_trunc('month', v.fecha) = m.mes), 0) as ventas,
  coalesce((select sum(costo_aplicado) from public.v_ventas_detalle v where date_trunc('month', v.fecha) = m.mes), 0) as costo_vendido,
  coalesce((select sum(monto_real) from public.gastos_operativos g
            where date_trunc('month', g.fecha) = m.mes and (g.tipo_costo <> 'FISICO' or g.lote_id is null)), 0) as gastos,
  coalesce((select sum(nivel_a_pen) from public.v_lotes_resumen l where date_trunc('month', l.fecha) = m.mes), 0) as compras,
  coalesce((select sum(cantidad_unidades) from public.ventas v where date_trunc('month', v.fecha) = m.mes), 0) as latas
from meses m
order by m.mes;

-- CRM con historial de compras
create or replace view public.v_crm_resumen
with (security_invoker = true) as
select c.*,
  coalesce(s.total_comprado, 0) as total_comprado,
  coalesce(s.latas, 0) as latas_compradas,
  round(coalesce(s.latas, 0)::numeric / cfg.unidades_por_caja, 2) as cajas_compradas,
  coalesce(s.por_cobrar, 0) as por_cobrar,
  s.ultima_compra,
  coalesce(s.num_compras, 0) as num_compras,
  pv.id as punto_venta_id,
  pv.activo as punto_venta_activo
from public.crm_clientes c
cross join public.configuracion_sistema cfg
left join lateral (
  select sum(v.total_cobrado) as total_comprado,
         sum(v.cantidad_unidades) as latas,
         sum(v.total_cobrado) filter (where v.estado_pago = 'Pendiente') as por_cobrar,
         max(v.fecha) as ultima_compra,
         count(*) as num_compras
  from public.ventas v
  where v.crm_cliente_id = c.id
     or (v.crm_cliente_id is null and lower(trim(v.cliente_nombre)) = lower(trim(c.nombre_negocio)))
) s on true
left join public.puntos_venta_web pv on pv.crm_cliente_id = c.id;

-- Configuración visible para la web pública (solo el WhatsApp)
create or replace view public.v_config_publica as
select whatsapp_oficial from public.configuracion_sistema;

-- ---------------------------------------------------------------------
-- Sincronizar un cliente del CRM con "¿Dónde encontrarnos?"
-- ---------------------------------------------------------------------
create or replace function public.sincronizar_punto_venta(p_crm uuid)
returns uuid
language plpgsql
set search_path = public
as $$
declare
  v_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Solo administradores';
  end if;
  insert into public.puntos_venta_web (crm_cliente_id, nombre_publico, rubro, zona, direccion, orden, activo)
  select c.id, c.nombre_negocio, c.rubro,
         case when c.distrito ilike '%tambo%'   then 'El Tambo'
              when c.distrito ilike '%chupaca%' then 'Chupaca'
              when c.distrito ilike '%huancayo%' then 'Huancayo Centro'
              else 'Provincias de Junín' end,
         c.direccion,
         coalesce((select max(orden) + 1 from public.puntos_venta_web), 1),
         true
  from public.crm_clientes c where c.id = p_crm
  on conflict (crm_cliente_id) do update
    set nombre_publico = excluded.nombre_publico,
        rubro          = coalesce(excluded.rubro, puntos_venta_web.rubro),
        direccion      = coalesce(excluded.direccion, puntos_venta_web.direccion)
  returning id into v_id;
  return v_id;
end;
$$;
