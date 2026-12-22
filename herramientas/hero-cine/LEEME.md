# Cine del inicio (hero-cine)

Animación 3D de 14 s que se ve en el inicio de la web. Se dibuja en el navegador (Three.js + GSAP), no es un video.

- `src/cine.js`: escenas, línea de tiempo, subtítulos (`SUBTITULOS`) y frases de respaldo (`VOZ`)
- `mapa.mjs` crea `src/mapa.json` (Perú en hexágonos, contorno de Natural Earth)
- `datos.py` crea `src/letras.json` (letras 3D del logo; `pip install fonttools`)
- `audio.py` mezcla la voz con música original y crea `assets/cine/voz.mp3` (`pip install numpy`, usa ffmpeg)

Reconstruir: `npm install && npm run build` y subir `CINE_V` en `app.js`.

Cambiar la voz: reemplazar `assets/cine/voz.mp3` por otro MP3 con las frases en 0,15 · 3,45 · 7,85 y 11,15 s, y subir `CINE_V`. Si el MP3 no carga, habla la voz del navegador (Web Speech).
