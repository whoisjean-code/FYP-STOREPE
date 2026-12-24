# Cine del inicio (hero-cine)

Animación 3D de 44 s que se ve en el inicio de la web. Se dibuja en el navegador (Three.js + GSAP), no es un video.

- `src/cine.js`: escenas, línea de tiempo, subtítulos (`SUBTITULOS`) y frases de respaldo (`VOZ`)
- `src/red.js`: red de distribución 3D interactiva de "Para negocios" (va en el mismo `cine.js` para no descargar Three.js dos veces). La controla `initRed` en `app.js`, donde están los negocios y sus textos (`RED`)
- `src/index.js`: lo que se exporta como `FypCine`
- `mapa.mjs` crea `src/mapa.json` (Perú en hexágonos, contorno de Natural Earth)
- `mundo.mjs` crea `src/mundo.json` (tierra firme del globo en puntos)
- `datos.py` crea `src/letras.json` (letras 3D del logo; `pip install fonttools`)
- `audio.py` mezcla la voz con música original y crea `assets/cine/voz.mp3` (`pip install numpy`, usa ffmpeg)

Reconstruir: `npm install && npm run build` y subir `CINE_V` en `app.js`.

Cambiar la voz: reemplazar `assets/cine/voz.mp3` por otro MP3 con las 9 frases en los segundos de `VOZ` (`src/cine.js`), y subir `CINE_V`. Si el MP3 no carga, habla la voz del navegador (Web Speech).
