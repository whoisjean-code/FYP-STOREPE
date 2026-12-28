# Cine del inicio (hero-cine)

Animación 3D de 44 s que se ve en el inicio de la web. Se dibuja en el navegador (Three.js + GSAP), no es un video.

- `src/cine.js`: escenas, línea de tiempo, subtítulos (`SUBTITULOS`) y frases de respaldo (`VOZ`)
- `src/red.js`: video interactivo de "Para negocios" (37 s; va en el mismo `cine.js` para no descargar Three.js dos veces). Se detiene en dos preguntas, `negocio` y `sabor` (`PREGUNTAS`), y sigue con lo que elija el visitante; si nadie toca, elige solo. Los negocios y sus textos están en `RED` (`initRed`, en `app.js`), en el mismo orden que las frases 3 a 8 de la voz
- `src/comprar.js`: video interactivo de "Cómo comprar" (50 s, siempre vertical, dentro del teléfono). Cuatro preguntas (`P`): sabor, cantidad, destino y pago; contra entrega solo se puede elegir en El Tambo. `initCompra` (en `app.js`) mueve la lista de 3 pasos con `PASOS_COMPRA` y arma el mensaje de WhatsApp con lo elegido
- `src/comun.js`: lo que comparten `red.js` y `comprar.js` (escenario, sonido, preguntas, reloj, camión). Un cambio aquí afecta a los dos: revisar ambos
- `audio-comprar.py`: arma `assets/cine/comprar-voz.mp3` (24 frases, diálogo de un cliente con FYP CORP) e imprime los tiempos de `FRASES`. Usa la misma música que la red
- `audio-red.py`: arma `assets/cine/red-voz.mp3` (14 frases en un solo archivo) y `red-musica.mp3` (música original en bucle). Imprime los tiempos que van en `FRASES` de `red.js`
- `assets/cine/red-portada.webp` y `comprar-portada.webp`: imágenes que quedan si el equipo no puede mostrar el 3D
- `src/index.js`: lo que se exporta como `FypCine`
- `mapa.mjs` crea `src/mapa.json` (Perú en hexágonos, contorno de Natural Earth)
- `mundo.mjs` crea `src/mundo.json` (tierra firme del globo en puntos)
- `datos.py` crea `src/letras.json` (letras 3D del logo; `pip install fonttools`)
- `audio.py` mezcla la voz con música original y crea `assets/cine/voz.mp3` (`pip install numpy`, usa ffmpeg)

Reconstruir: `npm install && npm run build`. La versión (`CINE_V`) la pone sola `copiar-assets.mjs` al publicar.

Cambiar la voz: reemplazar `assets/cine/voz.mp3` por otro MP3 con las 9 frases en los segundos de `VOZ` (`src/cine.js`). Si el MP3 no carga, habla la voz del navegador (Web Speech).
