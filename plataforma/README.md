# FYP STORE · Web pública + ERP/CMS (`/admin`)

Aplicación Next.js + Supabase que reemplaza el libro de Excel **POPPING JACKY.xlsm** y administra la web
**www.fypstore.online** en tiempo real.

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
5. Vuelve al **SQL Editor** y dale permisos de administrador (tu correo en minúsculas):
   ```sql
   insert into public.admin_usuarios (email, nombre) values ('tu-correo@ejemplo.com', 'FARID');
   ```
   Para sumar a otra persona al panel, repite los pasos 4 y 5 con su correo.

## 2. Publicar en Vercel

1. <https://vercel.com/new> → importa el repositorio `fyp-storepe`.
2. **Root Directory:** `plataforma` (importante: la web estática actual sigue en la raíz).
3. **Environment Variables** (Supabase → Project Settings → API):
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = clave `anon` / *publishable*
4. **Deploy**. Cuando todo esté bien, en Vercel → Settings → Domains agrega `www.fypstore.online`
   y cambia el DNS como te indique Vercel (hoy el dominio apunta a GitHub Pages con el archivo `CNAME`).

> La `SUPABASE_SERVICE_ROLE_KEY` **nunca** va en Vercel: solo se usa en tu computadora para `npm run crear-admin`.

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

## Seguridad

- RLS activado en todas las tablas. Visitantes (anon) solo leen productos, escalas de precio, videos y puntos de
  venta **activos**, y el número de WhatsApp (vista `v_config_publica`). Ventas, costos, CRM, inversión, etc.
  solo los ve un correo registrado en `admin_usuarios`.
- `/admin` exige sesión (proxy de Next.js) y además verifica `is_admin()` en el servidor.
