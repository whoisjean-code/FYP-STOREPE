# FYP CORP · Web pública + ERP/CMS (`/admin`)

Aplicación Next.js + Supabase que reemplaza el libro de Excel **POPPING JACKY.xlsm** y administra la web
**www.fypcorp.com** en tiempo real.

| Ruta | Qué es |
|---|---|
| `/` y `/popping-jacky.html` | Web pública: es la web estática de la raíz del repo (index.html, popping-jacky.html, assets/), copiada a `public/` al compilar (`scripts/copiar-assets.mjs`). Los videos de **Eventos** (portada), la **galería de videos** de Popping Jacky y los **puntos de venta** (`/aliados.js`) y el **calendario de eventos** (`/eventos-calendario.js`, tabla `eventos_web`) se leen de Supabase y se editan en `/admin`. Para cambiar textos o diseño, edita los archivos de la raíz. |
| `/admin` | Panel privado con login: 1. Resumen Ejecutivo · 2. Inventario & Stock · 3. Ventas & Caja · 4. Compras & Costos · 5. Simulador Inversor · 6. CRM Tiendas · 7. Videos Web · 8. Puntos de Venta Web. Cada módulo exporta a Excel. |

**Stack:** Next.js 16 (App Router) · Tailwind CSS 4 · Lucide · Recharts · SheetJS (`xlsx`) · Supabase (Postgres + Auth + Storage).

---

## 1. Crear la base de datos en Supabase (una sola vez)

1. Entra a <https://supabase.com> → **New project** (región São Paulo es la más cercana a Perú).
2. En el proyecto: **SQL Editor → New query**, pega TODO el archivo
   [`supabase/instalar_todo.sql`](supabase/instalar_todo.sql) y pulsa **Run**.
   Crea las tablas, fórmulas, seguridad (RLS), el bucket `media` y carga tus datos del Excel.
   *(Alternativa con CLI: `supabase link --project-ref TU_REF && supabase db push`, y luego ejecuta `supabase/seed.sql`.)*
3. **Authentication → Sign In / Providers → Email**: desactiva **Allow new users to sign up**
   (solo tú creas usuarios).
4. **Authentication → Users → Add user**: crea tu usuario con correo y contraseña (marca *Auto confirm*).
5. Vuelve al **SQL Editor** y hazte ADMIN (tu correo en minúsculas):
   ```sql
   insert into public.perfiles_usuarios (id, email, nombre_completo, rol)
   select id, lower(email), 'FARID', 'ADMIN' from auth.users where lower(email) = 'tu-correo@ejemplo.com';
   ```
   A las demás personas las creas desde el panel, en **Usuarios & Permisos** (ver "Roles y permisos").

## 2. Publicar en Vercel

1. <https://vercel.com/new> → importa el repositorio `fyp-storepe`.
2. **Root Directory:** `plataforma` (importante: la web estática actual sigue en la raíz).
3. **Environment Variables** (Supabase → Project Settings → API):
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = clave `anon` / *publishable*
   - `SUPABASE_SERVICE_ROLE_KEY` = clave `service_role` / *secret* (**sin** `NEXT_PUBLIC_`; la usa solo el
     servidor para crear usuarios y cambiar roles). Escríbela tú directamente en Vercel; no la pegues en chats.
4. **Deploy**. Cuando todo esté bien, en Vercel → Settings → Domains agrega `www.fypcorp.com`
   y cambia el DNS como te indique Vercel (hoy el dominio apunta a GitHub Pages con el archivo `CNAME`).

> La `SUPABASE_SERVICE_ROLE_KEY` **nunca** lleva el prefijo `NEXT_PUBLIC_` ni se usa en el navegador:
> solo la leen `lib/supabase/admin.ts` (Route Handlers de `/api/admin/users`) y `npm run crear-admin`.

## 3. Probar en tu computadora (opcional)

```bash
cd plataforma
cp .env.example .env.local      # y complétalo
npm install
npm run dev                     # http://localhost:3000  y  http://localhost:3000/admin
```

Con Docker puedes levantar un Supabase local idéntico: `supabase start && supabase db reset`
y luego `npm run crear-admin -- correo@prueba.com Clave123`.

Otros comandos: `npm test` (pruebas de fórmulas), `npm run typecheck`, `npm run build`,
`npm run sql:unir` (regenera `instalar_todo.sql` si cambias migraciones).

---

## Cómo calcula (igual que tu Excel)

- **Costo puesto en Huancayo (Nivel A):** `cajas × US$ por caja (con IGV) × T.C.` + flete del lote (y otros gastos
  *físicos* del lote) prorrateado por latas. Lote F001-0008680: 12 cajas × US$ 26 × 3.45 + S/ 90 = **S/ 4.05 por lata**.
- **Nivel B** = gastos *recurrentes* (publicidad, boleta electrónica…), **Nivel C** = gastos *únicos* (roll screen,
  volantes…). Inversión integral del lote = A + B + C.
- **Stock actual** = inicial + lotes − ventas por unidad/caja − ventas en pack − degustaciones − mermas ± ajustes.
- **Pack 4 Sabores (1 de c/u):** cada pack descuenta 1 lata de cada producto marcado «Forma parte del Pack 4 Sabores».
  *Packs armables hoy* = el menor stock de esos sabores (el panel avisa cuál es el cuello de botella).
- **Cada venta** congela su costo por lata al registrarse (como el Excel), y calcula ganancia libre, `20% inversor`
  y `80% gestor FYP` con el % de Configuración.
- **Utilidad neta** = ventas − costo de lo vendido − gastos (B y C, y físicos sin lote).
  **Inversión total** = Nivel A de todos los lotes + esos gastos. **Saldo por recuperar** = inversión − cobrado.
- **Simulador:** el inversor recupera primero su capital y luego recibe su % de la utilidad.

Toda la lógica vive en la base de datos (`supabase/migrations/20261213000002_logica.sql`, vistas `v_*`) y en
`lib/calculos.ts` (probado en `tests/`).

## Datos iniciales cargados

Tomados de `POPPING JACKY.xlsm`: los 4 sabores (SKU C-A14001…C-A14004), la compra F001-0008680 de Boba Corporation
(29/10/2026), la venta a ARES FREQUENCIE (30/11/2026, 64 latas de Mango a S/ 6.50), los 4 ajustes del 12/12/2026,
la matriz de 6 escalas de precio, el punto de venta Fureba y los 11 videos que ya estaban en la web.
Prospectos del CRM: Tienda de Johnny, K-Dog Urban, Sweet Sakura y Monadas Skincare (completa su dirección y WhatsApp).
Los 4 gastos de ejemplo (publicidad, boleta electrónica, roll screen, volantes) están en S/ 0.00 hasta que pongas tus montos.

## Archivos y videos

- Las fotos y videos iniciales se copian de `../assets` a `public/media` al compilar (`scripts/copiar-assets.mjs`),
  así no se duplican en git.
- Lo que subas desde el panel va al bucket `media` de Supabase Storage (máx. 50 MB por archivo en el plan gratis).
  Al borrar un video o un punto de venta desde el panel, su archivo también se borra de Storage.
- Videos externos: enlaces de YouTube (incluye Shorts), TikTok e Instagram Reels se muestran incrustados.
- Videos de TikTok (`/admin/videos/tiktok`, migración 11): MARKETING sube el video con título, descripción, hashtags, audio, portada, fecha propuesta y el chequeo de reglas (audio sin derechos, sin marcas de agua, sin QR/teléfonos/correos/enlaces, sin precios); queda pendiente hasta que el ADMIN lo aprueba o pide cambios. El ADMIN marca después «programado» y «publicado». Se guardan en `videos_web` con `ubicacion = 'TIKTOK'` (sin tablas nuevas) y la web pública nunca los lee. No llama a ninguna API de TikTok.
- Productos (`/admin/productos`, solo ADMIN, migración 22): Marcas, Catálogo, Proveedores y Pedidos a proveedores. La marca de un producto sigue siendo `productos.fabricante`; la tabla `marcas` agrega su país y su proveedor, y `renombrar_marca()` cambia el nombre en todo el sistema. El pedido se sugiere con el stock, las ventas de 30 días, lo que ya viene en camino y los días de entrega (`lib/pedidosProveedor.ts`), y se abre escrito en WhatsApp (wa.me) para que el ADMIN lo envíe: el panel no envía nada solo. Con la migración 25, cada venta o ajuste de stock revisa qué falta y deja el pedido en «Por enviar» con aviso en la campana y en el Centro de alertas; si se cancela, esos productos no se vuelven a preparar solos por 7 días. «Ya llegó» abre la compra con las cajas puestas. Sin la migración solo funciona el Catálogo.
- Ruleta de premios (`/admin/eventos/ruleta`, ADMIN y MARKETING, migración 29): varias ruletas con plantilla, evento, premios, colores y forma de jugar (por grupo, uno por uno o sorteo de nombres). La probabilidad de cada opción es su número de casillas, y un premio con cantidad sale solo al agotarse (`lib/ruleta.ts`). Todo se guarda primero en el equipo y luego se sube (`lib/ruletaGuardado.ts`), así funciona sin señal; sin la migración queda solo en ese equipo y se sube al aplicarla. La ruleta no toca ventas ni inventario, y los ganadores de prueba se borran desde la lista. El aro, el centro, la flecha y las figuras son piezas de Blender en `public/panel/ruleta`; se rehacen con `herramientas/ruleta-3d/escena.py`. La temática de cada evento la crea la IA (`tarea: "tematica"` en `/api/ia`): título, colores, decorado y frases, nunca los premios ni sus cantidades. `lib/tematica.ts` valida la respuesta, corrige el contraste de los colores y tiene temáticas listas para cuando la IA no responde.
- Medios de pago (`/admin/medios-pago`, migración 23): el ADMIN carga Yape, Plin (celular y QR) y cuentas bancarias; VENDEDOR y DISTRIBUIDOR solo ven los activos. Los QR van en el bucket privado `medios-pago`, donde solo escribe el ADMIN (en `media` también escribe MARKETING). Al subir una captura, `lib/qr.ts` busca el QR con jsQR, lo recorta y avisa si no se lee.

## Roles y permisos (RBAC)

| Rol | Entra a | Puede |
|---|---|---|
| `ADMIN` | `/admin` | Todo: 10 módulos, precios, liquidación de lotes y **Usuarios & Permisos** |
| `VENDEDOR` | `/admin/inicio` (Mi día) | Registrar y ver **sus** ventas y su arqueo del día (sin costos, ganancia ni reparto); ver stock y registrar degustaciones; CRM sin borrar; puntos de venta en lectura |
| `INVERSOR` | `/admin` (Mi inversión) | Solo lectura de **sus lotes** (`inversor_lotes`) en Simulador y Resumen; puede probar la mezcla de cajas sin guardar |
| `MARKETING` (antes `EDITOR_WEB`) | `/admin/inicio` (Mi tablero) | CRUD de Videos, Puntos de Venta, Eventos web y Material para distribuidores (con aprobación del ADMIN); CRM en lectura |
| `DISTRIBUIDOR` | `/admin/inicio` (Mi negocio) | Pedidos con estado y envío, mensajes con el ADMIN, boletas/facturas, material de venta, avisos, pedidos multimarca, calculadora de margen y sus tiendas asignadas; sin costos (migraciones 10 y 11) |

- **Menú por rol** (`lib/menu.ts`): cada rol tiene su propio menú principal con nombres de su día a día
  (VENDEDOR: Mi día, Vender, Mis clientes, Consultas; INVERSOR: Mi inversión, Reportes; MARKETING: Mi tablero,
  Contenido, Web y eventos, Ventas y marca; DISTRIBUIDOR: Mi negocio, Pedidos, Vender más, Mensajes). Los enlaces
  se filtran con la matriz de permisos. `/admin/inicio` es la portada de VENDEDOR, MARKETING y DISTRIBUIDOR.
- **PDF** (`lib/pdf/reporte.ts` + `lib/pdf/reportes.ts`, botón `BotonPdf`): se arma en el navegador con pdf-lib,
  sin servidor. Hay PDF en Resumen Ejecutivo, Ventas (y Arqueo del día), Cobranzas, Liquidación, Estado de mi
  inversión, Mis pedidos del distribuidor, Eventos y Puntos de venta. El vendedor nunca recibe costos en su PDF.
- Tablas: `perfiles_usuarios` (rol y estado de cada correo de `auth.users`) e `inversor_lotes`.
  Migración: `supabase/migrations/20261213000006_roles_permisos.sql`.
- La matriz vive en `lib/permisos.ts`; en el cliente se usa con `usePermissions()` (`can`, `isReadOnly`,
  `lotesAsignados`) y en el servidor la aplica `proxy.ts` (antes `middleware.ts` en Next.js ≤ 15): sin sesión →
  login; cuenta suspendida → cierra sesión y va a `/login?error=cuenta_suspendida`; módulo no permitido → ruta
  inicial del rol.
- La seguridad real está en RLS: un VENDEDOR no puede leer la tabla `ventas` ni costos (usa las vistas
  `v_ventas_vendedor` y `v_stock_operativo`); un INVERSOR no tiene acceso a ninguna tabla, solo a
  `v_liquidacion_lotes`, `v_cobros_lote` y `v_mis_lotes`, filtradas por sus lotes. Cualquier escritura no
  permitida la rechaza la base de datos.
- `/api/admin/users` (GET / POST / PATCH) usa la llave secreta y verifica antes que quien llama sea ADMIN activo.
  Suspender una cuenta también la bloquea en Supabase Auth (no puede volver a iniciar sesión).
- El correo de "restablecer contraseña" lleva a `/restablecer-clave`. Agrega esa URL en Supabase →
  Authentication → URL Configuration → **Redirect URLs** (p. ej. `https://www.fypcorp.com/restablecer-clave`).

## Web pública: cookies, analítica y antispam

La web (HTML/CSS/JS de la raíz) se copia en cada build con `scripts/copiar-assets.mjs`, que además pone la versión
(`?v=`) de los CSS y JS según su contenido. Variables opcionales en Vercel; tras cambiarlas hay que **volver a desplegar**:

| Variable | Para qué | Si falta |
| --- | --- | --- |
| `GA_MEASUREMENT_ID` | ID de Google Analytics 4 (`G-…`). Solo carga si el visitante acepta las cookies de analítica | No se mide nada |
| `TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile en el formulario de negocios. Van las dos | Quedan el honeypot, el tiempo mínimo y el límite de envíos |

- `cookies.js` guarda la elección 12 meses. Google Analytics depende de *analítica* y el traductor de Google de *preferencias*.
  Un servicio externo nuevo va detrás de `cookies.js`, en la CSP (`lib/seguridad/cabeceras.ts`) y en `politica-cookies.html`.
- Textos legales: `aviso-legal.html`, `politica-privacidad.html`, `politica-cookies.html` y `terminos.html`.
- Si agregas clases de Tailwind, recompila en la raíz:
  `npx tailwindcss@3 -i ./tailwind.input.css -o ./tailwind.css --minify`.

## IA gratuita y automatización

El panel trae un **Asistente FYP** (botón dorado abajo a la derecha o `Ctrl + J`), un buscador rápido
(`Ctrl + K`), botones **Redactar con IA** (anuncio, eventos, TikTok), **Sugerir con IA** en Chats WhatsApp
y **Analizar con IA** en el Centro de alertas del Resumen.

| Variable (Vercel, sin `NEXT_PUBLIC_`) | Para qué | Dónde se saca (gratis, sin tarjeta) |
| --- | --- | --- |
| `GEMINI_API_KEY` | IA principal (Google Gemini) | https://aistudio.google.com/apikey |
| `GROQ_API_KEY` | Respaldo si Gemini llega a su límite (Llama en Groq) | https://console.groq.com/keys |
| `GEMINI_MODEL` / `GROQ_MODEL` | Opcional: otro modelo (por defecto `gemini-flash-latest` y `openai/gpt-oss-120b`) | — |
| `CRON_SECRET` | Protege el resumen automático de cada mañana | Cualquier texto largo al azar |

- Basta una de las dos llaves de IA. Sin ninguna, el panel funciona igual y los botones de IA no aparecen.
- La IA solo recibe los datos que el rol del usuario puede ver (RLS + matriz de permisos). Límite: 20 consultas por minuto por usuario.
- **Alertas automáticas** (`/api/alertas`, sin IA): stock agotado o bajo, packs armables, cobranzas de más de 7 días,
  pedidos de distribuidores sin atender, chats sin leer, cambios web por aprobar y eventos de la semana.
- **Resumen diario** (`vercel.json`): a las 8:00 a. m. de Lima, `/api/cron/resumen-diario` deja en la campana el resumen
  del día (con IA si está activa). Necesita `CRON_SECRET` y `SUPABASE_SERVICE_ROLE_KEY`.

- **Eliminar negocio** (Clientes › Tiendas, ADMIN y VENDEDOR, migración 28): el tacho pide confirmación. Con ventas, cobranzas o
  pedidos de distribuidor no se elimina (lo impide un trigger): se pasa a Inactivo.
- **Resumen de eventos** (Configuración › Empresa, solo ADMIN, migración 27): al cerrar la caja, `/api/caja/resumen` envía ventas,
  sabores y ganancia al WhatsApp guardado. Empieza apagado. Usa `KAPSO_API_KEY` y la plantilla `resumen_evento` (se envía a revisión
  de Meta desde esa pantalla). Si no sale, el resumen queda en la campana. No se guarda en Chats porque lleva la ganancia.
- **Cobranza automática** (Clientes › Cobranzas, solo ADMIN, migración 26): a las 10:00 a. m. de Lima, `/api/cron/cobranzas` envía
  por Kapso un recordatorio a los clientes con deuda vencida, de lunes a viernes y sin feriados. Empieza apagada. Necesita
  `CRON_SECRET`, `KAPSO_API_KEY` y la plantilla `recordatorio_pago` aprobada por Meta (se envía a revisión desde esa pantalla).
  Meta cobra cada mensaje. Todo envío desde el servidor pasa por `lib/whatsapp/enviar.ts`.
- **Retomar conversación** (Chats de WhatsApp, ADMIN y VENDEDOR, sin migración): si pasaron 24 h desde el último mensaje del cliente,
  la caja de texto cambia por un botón que envía la plantilla `retomar_conversacion` (`/api/kapso/retomar`), máximo una vez cada 24 h
  por chat. El ADMIN la manda a revisión de Meta desde el mismo chat. El texto está en `lib/retomarChat.ts`.

## App instalable (PWA)

El panel (`/admin`) se instala como app en Android, iPhone, Windows y Mac, sin tiendas. La web pública no cambia.

- **Android / Chrome / Edge:** botón **Instalar app** del menú lateral, o el aviso de arriba en celular.
- **iPhone / iPad:** en Safari, Compartir → **Agregar a inicio** (el botón muestra los pasos).
- Archivos: `public/panel.webmanifest` (nombre, colores, iconos), `public/panel-sw.js` (service worker con alcance
  `/admin`), `public/panel/sin-conexion.html` y `components/admin/InstalarApp.tsx`.
- El service worker solo guarda la pantalla "Sin conexión". Los datos siempre se leen de internet, así que nada del
  negocio queda guardado en el celular y cada cambio publicado aparece sin reinstalar.

## Seguridad

- RLS activado en todas las tablas. Visitantes (anon) solo leen productos, escalas de precio, videos y puntos de
  venta **activos**, y el número de WhatsApp (vista `v_config_publica`). Ventas, costos, CRM, inversión, etc.
  solo los ven usuarios con un rol activo en `perfiles_usuarios`, según su rol (ver arriba).
- `/admin` exige sesión y rol (proxy de Next.js) y el layout vuelve a verificar el perfil en el servidor.
