#!/bin/sh
# Rehace los videos de la intro (unos 5 min en una computadora de 4 núcleos)
# Requiere: Python 3 y ffmpeg · pip install numpy pillow opencv-python-headless
# Prueba rápida de unos cuadros: python3 intro.py v prueba 60,150,280
set -e
cd "$(dirname "$0")"
TMP="${TMPDIR:-/tmp}/intro"
for f in h v; do
  # La horizontal se publica a 720p para que pese menos; la vertical queda en su tamaño
  [ $f = h ] && { salida=horizontal; tam="scale=1280:720:flags=lanczos,"; } || { salida=vertical; tam=""; }
  python3 intro.py $f "$TMP/$f"
  ffmpeg -y -framerate 30 -i "$TMP/$f/%04d.jpg" -an -vf "${tam}tpad=stop_mode=clone:stop_duration=0.3,scale=out_color_matrix=bt709:out_range=tv" -c:v libx264 -preset slower -crf 25 -maxrate 2600k -bufsize 2600k -pix_fmt yuv420p \
    -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "../../assets/intro/intro-$salida.mp4"
  # Primer cuadro: se ve mientras baja el video
  [ $f = h ] && tam=1280:720 || tam=540:960
  ffmpeg -y -i "../../assets/intro/intro-$salida.mp4" -frames:v 1 -vf scale=$tam -quality 80 "../../assets/intro/portada-$salida.webp"
done
