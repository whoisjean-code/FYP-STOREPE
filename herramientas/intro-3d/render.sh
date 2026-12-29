#!/bin/sh
# Rehace los videos de la intro 3D (cerca de 25 min en una computadora de 4 núcleos, sin tarjeta gráfica)
# Requiere: Python 3.13 y ffmpeg · pip install bpy numpy scipy pillow fonttools opencv-python-headless
# Para cambiar solo el nombre o los videos de adentro basta con post.py: el mundo de escena.py no se vuelve a hacer
# Prueba rápida de un cuadro: python3 escena.py h prueba 250 251 1 50 8
set -e
cd "$(dirname "$0")"
TMP="${TMPDIR:-/tmp}/intro-3d"
for f in h v; do
  # La horizontal se publica a 720p para que pese menos; la vertical queda en su tamaño
  [ $f = h ] && { salida=horizontal; tam="scale=1280:720:flags=lanczos,"; esc=80; } || { salida=vertical; tam=""; esc=100; }
  python3 escena.py $f "$TMP/$f" 0 331 1 $esc 8
  python3 post.py $f "$TMP/$f" "$TMP/$f-final"
  ffmpeg -y -framerate 30 -i "$TMP/$f-final/%04d.jpg" -an -vf "${tam}tpad=stop_mode=clone:stop_duration=0.3,scale=out_color_matrix=bt709:out_range=tv" -c:v libx264 -preset slower -crf 27 -maxrate 2600k -bufsize 2600k -pix_fmt yuv420p \
    -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "../../assets/intro/intro-$salida.mp4"
  # Primer cuadro: se ve mientras baja el video
  [ $f = h ] && tam=1280:720 || tam=540:960
  ffmpeg -y -i "../../assets/intro/intro-$salida.mp4" -frames:v 1 -vf scale=$tam -quality 80 "../../assets/intro/portada-$salida.webp"
done
