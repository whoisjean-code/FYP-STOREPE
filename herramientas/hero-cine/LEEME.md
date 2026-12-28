# Cine del inicio (hero-cine)

Presentación de la empresa de 70 s que se ve en el inicio de la web. Se dibuja en el navegador (Three.js + GSAP) y mezcla escenas 3D con videos y fotos de `video-assets/`.

- `assets/cine/contenido.js`: lo que se edita sin reconstruir. `REAL_MEDIA` (videos y fotos de `video-assets/`), `SUBTITLES_I18N` (subtítulos), `TITULOS_I18N` (textos del panel; `accion` son las palabras que aparecen cuando la voz las dice) y `FERIAS`, en 8 idiomas
- `src/tiempos.js`: `CORTES` (segundo en que empieza cada frase; los mismos en `contenido.js` y `audio.py`), `V` (segundo de cada palabra que mueve algo; `audio.py` pone ahí sus golpes), `ESCENAS` (dónde va cada video) y `ver3D` (cuándo se dibuja el 3D)
- `src/marco.js`: dónde va cada cosa. La toma y el panel tienen su propio espacio y nunca se pisan: en celular, el panel arriba, la toma en el centro y el subtítulo debajo; en horizontal, la toma a la derecha y el panel a la izquierda
- `src/interfaz.js`: el panel de vidrio, uno solo en todo el video. `ESCENARIO` dice qué filas tiene en cada escena y a qué segundo se abre cada una; `PASOS`, desde qué fila se abre la toma siguiente. El movimiento es sobrio a propósito: sin rebotes, golpes ni objetos que crucen la pantalla
- `src/cine.js`: escenas 3D (`tl`, en segundos del video), centradas en el espacio de la toma, y el reloj que une todo
- `src/medios.js`: pone los videos y fotos reales, mueve su cámara (`CAMARA`: qué punto de la toma importa en cada segundo), reparte el espacio entre las tres fotos de eventos (`franja`) y pasa al respaldo si uno falla
- `src/idiomas.js`: idioma del menú a subtítulos (los que no están se ven en inglés) y voz del navegador
- `src/red.js`: video interactivo de "Para negocios" (37 s; va en el mismo `cine.js` para no descargar Three.js dos veces). Tiene el mismo diseño que el del inicio y usa sus mismas piezas: `marco.js`, `interfaz.js` y `medios.js`. El 3D (local, latas, camión, teléfono y logo) se dibuja solo dentro de la ventana de la imagen. Se detiene en dos preguntas, `negocio` y `sabor`: mientras espera, las opciones se muestran una por una, y se tocan en las celdas del panel (los sabores, también en las latas); si nadie toca, elige solo. Los negocios y sus textos están en `RED` (`initRed`, en `app.js`), en el mismo orden que las frases 3 a 8 de la voz
- `src/red-guion.js`: su guion. Frases, subtítulos, cortes, preguntas (`PREGUNTAS`), textos y filas del panel (`TEXTOS`, `guionPanel`) y tomas reales (`TOMAS`, con los archivos de `REAL_MEDIA`; si una no carga se ve el local 3D)
- `src/comprar.js`: video interactivo de "Cómo comprar" (50 s, siempre vertical, dentro del teléfono). Cuatro preguntas (`P`): sabor, cantidad, destino y pago; contra entrega solo se puede elegir en El Tambo. `initCompra` (en `app.js`) mueve la lista de 3 pasos con `PASOS_COMPRA` y arma el mensaje de WhatsApp con lo elegido
- `src/comun.js`: lo que comparten `red.js` y `comprar.js` (escenario, sonido, preguntas, reloj, camión). Un cambio aquí afecta a los dos: revisar ambos
- `audio-comprar.py`: arma `assets/cine/comprar-voz.mp3` (24 frases, diálogo de un cliente con FYP CORP) e imprime los tiempos de `FRASES`. Usa la misma música que la red
- `audio-red.py`: arma `assets/cine/red-voz.mp3` (14 frases en un solo archivo) y `red-musica.mp3` (música original en bucle). Imprime los tiempos que van en `FRASES` de `red.js`
- `assets/cine/red-portada.webp` y `comprar-portada.webp`: imágenes que quedan si el equipo no puede mostrar el 3D
- `src/index.js`: lo que se exporta como `FypCine`
- `mapa.mjs` crea `src/mapa.json` (Perú en hexágonos, contorno de Natural Earth)
- `mundo.mjs` crea `src/mundo.json` (tierra firme del globo en puntos)
- `datos.py` crea `src/letras.json` (letras 3D del logo; `pip install fonttools`)
- `audio.py` mezcla la voz con música original y crea `assets/cine/voz-es.mp3`; con `musica` crea `musica.mp3`, sin voz (`pip install numpy`, usa ffmpeg)

Reconstruir: `npm install && npm run build`. La versión (`CINE_V`) la pone sola `copiar-assets.mjs` al publicar.

Si se vuelve a grabar la voz en español: `python3 medir-voz.py <carpeta>` calcula el segundo de cada palabra (`apt install espeak-ng`, `pip install numpy scipy`); con eso se corrige `V`. En los demás idiomas las tarjetas usan los mismos segundos, así que coinciden con la frase pero no siempre con la palabra.

Grabar la voz de otro idioma: una frase por archivo (`l0.mp3` a `l12.mp3`, en el orden de `SUBTITLES_I18N`), `python3 audio.py <carpeta> en`, y agregar `en` a `voces` en `initCine` (`app.js`). Sin grabación habla la voz del navegador (Web Speech) sobre la música. FYP CORP se escribe "F-Y-P Corp," para la voz: con punto ("Corp.") lo lee como "Corporación".
