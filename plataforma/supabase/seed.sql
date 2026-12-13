-- =====================================================================
-- DATOS INICIALES · tomados de "POPPING JACKY.xlsm" (dic-2026)
-- Ejecuta este archivo UNA vez, después de las 3 migraciones.
-- =====================================================================

insert into public.configuracion_sistema
  (id, tipo_cambio_actual, porcentaje_inversor, porcentaje_gestor, whatsapp_oficial,
   unidades_por_caja, precio_simulado, igv, stock_minimo_default)
values (1, 3.45, 20, 80, '51989072351', 24, 7.00, 0.18, 12)
on conflict (id) do nothing;

-- Productos (los 4 sabores POPPING JACKY de POSSMEI, lata 240 ml, caja x24)
insert into public.productos
  (sku, nombre, nombre_corto, marca, fabricante, categoria, presentacion, descripcion,
   color_hex, unidades_por_caja, imagen_url, stock_inicial, stock_minimo, incluido_en_pack4, orden)
values
  ('C-A14004', 'Mango, Maracuyá y Té Verde', 'Mango', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té verde con mango y maracuyá y perlas explosivas (popping boba).',
   '#F97316', 24, '/media/img/lata-mango.png', 0, 12, true, 1),
  ('C-A14003', 'Durazno y Té Oolong', 'Durazno', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té oolong con durazno y perlas explosivas (popping boba).',
   '#16A34A', 24, '/media/img/lata-durazno.png', 0, 12, true, 2),
  ('C-A14002', 'Lychee (Lichi) y Té Oolong', 'Lychee', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té oolong con lichi y perlas explosivas (popping boba).',
   '#0284C7', 24, '/media/img/lata-lychee.png', 0, 12, true, 3),
  ('C-A14001', 'Fresa, Pitahaya y Té Oolong', 'Fresa', 'POPPING JACKY', 'POSSMEI (Taiwán)', 'Bebidas',
   'Lata 240 ml', 'Té oolong con fresa y pitahaya y perlas explosivas (popping boba).',
   '#E11D48', 24, '/media/img/lata-fresa.png', 0, 12, true, 4)
on conflict (sku) do nothing;

-- Matriz de precios (escalas comerciales)
insert into public.escalas_precio
  (codigo, nombre, descripcion, precio_lata, latas_por_venta, es_b2b, incluye_parante, nota, orden)
values
  ('UNIDAD',      'Unidad',                    'Precio por lata suelta',            8.00,  1, false, false, 'Envío gratis solo en El Tambo', 1),
  ('PACK_MAS4',   'Pack +4 unidades',          'Desde 4 latas, sabores a elección', 7.50,  4, false, false, null, 2),
  ('PACK_4SAB',   'Pack 4 Sabores',            '1 lata de cada sabor',              7.00,  4, false, false, 'S/ 28.00 el pack', 3),
  ('CAJA',        'Caja cerrada tienda',       'Caja x24 latas',                    6.50, 24, true,  false, 'S/ 156.00 la caja', 4),
  ('VOLUMEN',     'Volumen +3 cajas',          'Desde 3 cajas',                     6.00, 72, true,  false, 'S/ 144.00 por caja', 5),
  ('DISTRIBUIDOR','Pack Distribuidor 4 cajas', '4 cajas (96 latas)',                5.00, 96, true,  true,  'S/ 480.00 + parante publicitario en préstamo', 6)
on conflict (codigo) do nothing;

-- Compra base: factura F001-0008680 de BOBA CORPORATION S.A.C. (29/10/2026)
-- 12 cajas x USD 26.00 (con IGV), T.C. 3.45, flete S/ 90.00 → S/ 4.05 por lata
insert into public.lotes_compras
  (codigo_lote, fecha, proveedor, factura_ref, tipo_cambio, flete_total_pen, transportista, notas)
values
  ('LOTE-2', '2026-10-29', 'BOBA CORPORATION S.A.C. (Boba Market+)', 'F001-0008680', 3.45, 90.00,
   'Expreso Marvisur', 'Importado de tu Excel (hoja Compras).')
on conflict (codigo_lote) do nothing;

insert into public.lote_detalles (lote_id, producto_id, cajas, costo_caja_usd)
select l.id, p.id, x.cajas, 26.00
from (values ('C-A14004', 4), ('C-A14003', 4), ('C-A14002', 1), ('C-A14001', 3)) as x(sku, cajas)
join public.productos p on p.sku = x.sku
cross join public.lotes_compras l
where l.codigo_lote = 'LOTE-2'
on conflict (lote_id, producto_id) do nothing;

-- Cliente real del Excel
insert into public.crm_clientes
  (nombre_negocio, contacto_nombre, rubro, distrito, direccion, whatsapp, estado, notas)
values
  ('ARES FREQUENCIE', 'Evento electro', 'Evento', 'Huancayo', null, '904233277', 'Cliente Activo',
   'Importado del Excel. Tarifa S/ 6.50 por lata, ~4 cajas al mes.')
on conflict (nombre_negocio) do nothing;

-- Prospectos B2B en Junín (completa dirección y WhatsApp desde el panel)
insert into public.crm_clientes (nombre_negocio, rubro, distrito, estado, notas)
values
  ('Tienda de Johnny',  'Tienda Temática', 'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.'),
  ('K-Dog Urban',       'Comida Asiática', 'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.'),
  ('Sweet Sakura',      'Cafetería',       'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.'),
  ('Monadas Skincare',  'Skincare',        'Huancayo', 'Prospecto', 'Prospecto inicial. Completar datos.')
on conflict (nombre_negocio) do nothing;

-- Venta real del Excel: 30/11/2026, ARES FREQUENCIE, 64 latas de Mango a S/ 6.50 (costo congelado S/ 4.05)
insert into public.ventas
  (fecha, cliente_nombre, crm_cliente_id, canal, es_pack_4, producto_id, cantidad_unidades,
   precio_unitario, total_cobrado, costo_unitario, medio_pago, estado_pago, lote_id, vendedor, notas)
select '2026-11-30', 'ARES FREQUENCIE', c.id, 'Feria / Evento', false, p.id, 64,
       6.50, 416.00, 4.05, 'Yape', 'Pagado', l.id, 'Farid', 'Importada del Excel (evento electro).'
from public.productos p, public.crm_clientes c, public.lotes_compras l
where p.sku = 'C-A14004' and c.nombre_negocio = 'ARES FREQUENCIE' and l.codigo_lote = 'LOTE-2'
  and not exists (select 1 from public.ventas);

-- Movimientos manuales del Excel (12/12/2026)
insert into public.ajustes_stock (fecha, producto_id, tipo, cantidad, motivo)
select '2026-12-12', p.id, 'AJUSTE', x.cantidad, x.motivo
from (values ('C-A14004',  28, 'Reposición / Ingreso extra'),
             ('C-A14003', -22, 'Corrección de conteo'),
             ('C-A14002',  -4, 'Corrección de conteo'),
             ('C-A14001', -26, 'Corrección de conteo')) as x(sku, cantidad, motivo)
join public.productos p on p.sku = x.sku
where not exists (select 1 from public.ajustes_stock);

-- Gastos de implementación y operativos (montos en 0: llénalos con tus comprobantes)
insert into public.gastos_operativos (lote_id, fecha, concepto, categoria, tipo_costo, monto_presupuestado, monto_real, notas)
select l.id, '2026-11-01', x.concepto, x.categoria, x.tipo, 0, 0, 'Completa el monto real desde el panel.'
from (values ('Publicidad en redes (mensual)',      'Marketing Digital',       'RECURRENTE'),
             ('Sistema de boleta electrónica',      'Software y Contabilidad', 'RECURRENTE'),
             ('Banner Roll Screen',                 'Publicidad Física BTL',   'UNICO'),
             ('Millar de volantes',                 'Publicidad Física BTL',   'UNICO')) as x(concepto, categoria, tipo)
cross join public.lotes_compras l
where l.codigo_lote = 'LOTE-2'
  and not exists (select 1 from public.gastos_operativos);

-- Punto de venta oficial que ya estaba en la web
insert into public.puntos_venta_web
  (nombre_publico, rubro, zona, departamento, provincia, distrito, etiqueta, direccion, google_maps_url, imagen_url, sabores_disponibles, orden, activo)
select 'Fureba', 'Distribuidor', 'Huancayo', 'Junín', 'Huancayo', 'Huancayo', 'Distribuidor de Huancayo', 'Jr. San Miguel 580, Huancayo 12001',
       'https://maps.app.goo.gl/pxX38SA63piDsNcr6', '/media/img/logo-fureba.png',
       array['C-A14004','C-A14003','C-A14002','C-A14001'], 1, true
where not exists (select 1 from public.puntos_venta_web);

-- Videos que ya estaban en la web
insert into public.videos_web (titulo, descripcion, etiqueta, tipo_fuente, video_url, thumbnail_url, ubicacion, orden, activo)
select x.titulo, x.descripcion, x.etiqueta, 'ARCHIVO_MP4', x.video, x.thumb, x.ubicacion, x.orden, true
from (values
  ('POPPING JACKY',                           'Intro de la marca',                     'Corporativo', '/media/intro-pj/intro-16x9.mp4', '/media/redes/pj-video-6.jpg', 'PORTADA_HERO',    1),
  ('Próxima parada: Japón',                   'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-1.mp4', '/media/redes/pj-video-1.jpg', 'GALERIA_SABORES', 1),
  ('Lo que nadie te dice',                    'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-2.mp4', '/media/redes/pj-video-2.jpg', 'GALERIA_SABORES', 2),
  ('Shhh… ¿lo escuchas?',                     'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-3.mp4', '/media/redes/pj-video-3.jpg', 'GALERIA_SABORES', 3),
  ('¿Bebida taiwanesa con música electrónica?','Reel de POPPING JACKY',                'Reel',        '/media/redes/pj-video-4.mp4', '/media/redes/pj-video-4.jpg', 'GALERIA_SABORES', 4),
  ('POPPING JACKY × UTP',                     'Activación en la feria de la UTP',      'Reel',        '/media/redes/pj-video-5.mp4', '/media/redes/pj-video-5.jpg', 'GALERIA_SABORES', 5),
  ('POPPING JACKY',                           'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-6.mp4', '/media/redes/pj-video-6.jpg', 'GALERIA_SABORES', 6),
  ('POPPING JACKY',                           'Reel de POPPING JACKY',                 'Reel',        '/media/redes/pj-video-7.mp4', '/media/redes/pj-video-7.jpg', 'GALERIA_SABORES', 7),
  ('En evento',                               'POPPING JACKY en un evento',            'Evento',      '/media/eventos/evento-video-1.mp4', '/media/eventos/evento-video-1.jpg', 'FERIAS_EVENTOS', 1),
  ('En fiesta',                               'POPPING JACKY en una fiesta',           'Evento',      '/media/eventos/evento-video-2.mp4', '/media/eventos/evento-video-2.jpg', 'FERIAS_EVENTOS', 2),
  ('Activación con mascota',                  'Activación de POPPING JACKY',           'Evento',      '/media/eventos/evento-video-3.mp4', '/media/eventos/evento-video-3.jpg', 'FERIAS_EVENTOS', 3)
) as x(titulo, descripcion, etiqueta, video, thumb, ubicacion, orden)
where not exists (select 1 from public.videos_web);

-- ---------------------------------------------------------------------
-- ADMINISTRADOR: después de crear tu usuario en Supabase → Authentication,
-- ejecuta (con tu correo, en minúsculas):
--   insert into public.admin_usuarios (email, nombre) values ('tu-correo@ejemplo.com', 'FARID');
-- o usa:  npm run crear-admin -- tu-correo@ejemplo.com TuClaveSegura
-- ---------------------------------------------------------------------
