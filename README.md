# Sitio web FYP CORP (@fypstorepe) · POPPING JACKY

> **Nuevo:** la web con base de datos y el panel administrativo (ERP + CMS) están en [`plataforma/`](plataforma/README.md). Este sitio estático sigue funcionando hasta que el dominio se mueva a Vercel.

Sitio estático (HTML + CSS + JavaScript puro). No necesita servidor ni base de datos.

## Estructura

```
web/
├── index.html            ← página principal FYP CORP (blanco y dorado): intro, productos, cómo comprar,
│                           puntos de venta, negocios, nosotros, FAQ, contacto y modales legales
├── popping-jacky.html    ← página del producto POPPING JACKY (verde/azul): historia, sabores,
│                           precios, calculadora de pedido, consumo, dónde comprar y FAQ
├── styles.css            ← estilos propios de ambas páginas
├── tailwind.css          ← Tailwind CSS ya compilado (funciona sin internet)
├── aliados.js            ← ★ tiendas aliadas (puntos de venta): edita SOLO este archivo
├── app.js                ← datos (precios, sabores, FAQ) y toda la lógica
├── callout-deck.js       ← baraja de tarjetas de Eventos; reutilizable (uso al inicio del archivo)
├── tailwind.config.js    ← sólo para recompilar Tailwind
├── tailwind.input.css    ← sólo para recompilar Tailwind
├── AUDITORIA.md          ← qué datos se tomaron de PAGINA WEB y qué falta
└── assets/img/           ← imágenes (reemplazables con el MISMO nombre)
```

## Cómo abrir y probar en tu computadora

**Opción rápida:** entra a la carpeta `PAGINA WEB\web` y haz doble clic en `index.html` (se abre en Chrome/Edge).

**Opción recomendada (servidor local):** en la carpeta `web`, abre una terminal (clic derecho → "Abrir en Terminal") y ejecuta:

```
python -m http.server 8080
```

Luego abre `http://localhost:8080` en el navegador. (Si no tienes Python: `npx serve .` con Node.js.)

### Qué probar
1. **Intro de 11 s** — se ve al abrir (FYP CORP con videos dentro de las letras; video en `assets/intro/`, fuente en `herramientas/intro/`). El botón «Saltar intro →» (abajo a la derecha) o la tecla Esc la cierran.
   Si recargas, ya no aparece (sessionStorage). Para volver a verla: cierra la pestaña y abre una nueva,
   o en la consola del navegador (F12) ejecuta `sessionStorage.clear()` y recarga.
2. **Productos** → la tarjeta verde de POPPING JACKY abre `popping-jacky.html`.
3. **En popping-jacky.html** → «+ 1 lata» / «+ 1 caja» suman a la calculadora; «Ver ficha y nutrición» abre la ficha.
   En «Arma tu pedido» cada 4 cajas se aplica el Pack S/ 480.00 y «Enviar por WhatsApp» abre WhatsApp
   con el mensaje armado al WhatsApp de FYP CORP (+1 267 440 1343). En popping-jacky.html los botones usan el de POPPING JACKY (+51 989 072 351).
4. **Registro B2B** → valida los 5 campos y abre WhatsApp con el registro.
5. **Puntos de venta** → filtros Todos / El Tambo / Huancayo Centro / Provincias de Junín.
6. **Footer** → Términos, Privacidad y **Libro de Reclamaciones** (código correlativo 0001-2026, 0002-2026…).
   También se abren directo con `index.html#libro-de-reclamaciones`, `index.html#terminos` e `index.html#privacidad`
   (así los enlaza el footer de popping-jacky.html).

### Agregar otro producto
En `index.html`, sección «Nuestros productos», la tarjeta «Próximamente» se puede reemplazar por la nueva marca.
Si la marca necesita su propia página, copia `popping-jacky.html` como base.
7. Prueba en celular: F12 → icono de móvil (Ctrl+Shift+M).

## Reemplazar fotos
Las fotos de `assets/img/` se extrajeron de tu `CATALOGO POPPING JACKY 2026.pdf`.
Para cambiarlas, guarda la nueva imagen **con el mismo nombre**:
`lata-mango.png`, `lata-fresa.png`, `lata-durazno.png`, `lata-lychee.png` (PNG con fondo transparente, ~560 px de alto),
`logo-fyp.png` (tu logo completo) y `logo-fyp-icono.png` (recorte cuadrado que se usa en el menú, la intro, el footer y el ícono de la pestaña), `pack-unidad.jpg`, `pack-caja.jpg`,
`pack-4cajas.jpg`, `popping-boba.jpg`, `logo-possmei.png`, `logo-popping-jacky.png`.
Si una foto de lata falta, la web dibuja automáticamente una lata SVG del color del sabor.

## Agregar o editar tiendas aliadas (puntos de venta)
1. Abre `aliados.js` con el Bloc de notas (clic derecho → Abrir con → Bloc de notas).
2. Cada tienda es un bloque `{ ... },`. Para agregar una, copia la PLANTILLA del final, quítale las `//` y cambia los textos entre comillas.
3. En `zona` escribe solo `'tambo'`, `'huancayo'` o `'provincias'` (así funcionan los filtros).
4. En `mapa` pega el enlace de Google Maps del local (Google Maps → Compartir → Copiar vínculo).
5. Guarda (Ctrl+S) y recarga la web (F5). Para quitar una tienda, borra su bloque completo.
Las tarjetas «espacio disponible» desaparecen solas en cada zona que ya tenga al menos un aliado.
Si después de guardar la sección queda vacía, revisa que no falte una coma o una comilla.

## Cambiar otros datos
Al inicio de `app.js`, en el bloque **DATA**: `WA_NUMBER`, `PRICE`, `FLAVORS`, `FAQ` y `WA_MSG`.

## Si cambias clases de Tailwind en el HTML
```
npx tailwindcss@3 -i ./tailwind.input.css -o ./tailwind.css --minify
```
(Sólo hace falta si agregas clases nuevas; editar textos no lo requiere.)

## Publicar
Sube el contenido de la carpeta `web/` tal cual a cualquier hosting estático (Netlify Drop, Vercel, GitHub Pages, Hostinger…).
