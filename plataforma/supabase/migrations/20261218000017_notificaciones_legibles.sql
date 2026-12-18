-- Notificaciones más claras en la campana del ADMIN
-- * El nombre del registro también sale para puntos de venta (nombre_publico) y pedidos (N.º)
-- * No se anotan columnas técnicas (ids, rutas de archivos, updated_at)
-- * El detalle guarda hasta 1000 letras (antes 240) y termina en "…" si se corta
create or replace function public.fn_notificar_cualquier_cambio()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_uid uuid := auth.uid();
  v_nombre text;
  v_rol text;
  v_modulo text;
  v_accion text;
  v_ref text;
  v_cambios text := '';
  v_old jsonb;
  v_new jsonb;
  v_fila jsonb;
  k text;
begin
  if v_uid is not null then
    select coalesce(nombre_completo, email, 'Usuario'), coalesce(rol, 'USUARIO')
      into v_nombre, v_rol
      from public.perfiles_usuarios where id = v_uid;
  end if;
  v_nombre := coalesce(v_nombre, 'Web / Automatización');
  v_rol := coalesce(v_rol, 'SISTEMA');

  v_modulo := case tg_table_name
    when 'ventas' then 'Ventas & Caja'
    when 'productos' then 'Inventario & Stock'
    when 'ajustes_stock' then 'Inventario & Stock'
    when 'lotes_compras' then 'Compras & Costos'
    when 'lote_detalles' then 'Compras & Costos'
    when 'gastos_operativos' then 'Compras & Costos'
    when 'crm_clientes' then 'CRM Tiendas'
    when 'pedidos_web' then 'Pedidos Web'
    when 'videos_web' then 'Web / CMS (Videos)'
    when 'puntos_venta_web' then 'Web / CMS (Puntos)'
    when 'eventos_web' then 'Web / CMS (Eventos)'
    when 'perfiles_usuarios' then 'Usuarios & Permisos'
    when 'inversor_lotes' then 'Usuarios & Permisos'
    when 'configuracion_sistema' then 'Configuración'
    else initcap(replace(tg_table_name, '_', ' '))
  end;

  if tg_op = 'INSERT' then v_accion := 'CREÓ'; v_new := to_jsonb(new); v_fila := v_new;
  elsif tg_op = 'UPDATE' then v_accion := 'EDITÓ'; v_old := to_jsonb(old); v_new := to_jsonb(new); v_fila := v_new;
  else v_accion := 'ELIMINÓ'; v_old := to_jsonb(old); v_fila := v_old;
  end if;

  v_ref := coalesce(
    v_fila->>'nombre_negocio', v_fila->>'nombre_publico', v_fila->>'cliente_nombre', v_fila->>'titulo',
    v_fila->>'nombre', v_fila->>'nombre_completo', v_fila->>'sabor', v_fila->>'codigo_lote',
    'Pedido N.º ' || (v_fila->>'numero'), v_fila->>'concepto', v_fila->>'email', ''
  );

  if tg_op = 'UPDATE' then
    for k in select jsonb_object_keys(v_new) loop
      if k not in ('updated_at', 'created_at', 'id', 'resuelto_at')
         and k !~ '(_id|_path)$'
         and (v_old->>k is distinct from v_new->>k) then
        v_cambios := v_cambios || k || ': ' || coalesce(v_old->>k, 'vacío') || ' → ' || coalesce(v_new->>k, 'vacío') || ' | ';
      end if;
    end loop;
    if v_cambios = '' then
      return new; -- solo cambiaron columnas técnicas
    end if;
    v_cambios := rtrim(v_cambios, ' | ');
    if length(v_cambios) > 1000 then
      v_cambios := left(v_cambios, 999) || '…';
    end if;
  end if;

  insert into public.notificaciones_admin (usuario_id, usuario_nombre, usuario_rol, modulo, accion, mensaje, detalle_cambios)
  values (
    v_uid, v_nombre, v_rol, v_modulo, v_accion,
    v_nombre || ' ' || lower(v_accion) || ' un registro en ' || v_modulo ||
      case when v_ref <> '' then ' (' || v_ref || ')' else '' end,
    nullif(v_cambios, '')
  );
  return coalesce(new, old);
end;
$$;
