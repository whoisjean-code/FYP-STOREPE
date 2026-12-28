# Videos y fotos reales del video del inicio

Sube aquí los archivos exportados de Canva con estos nombres. Al publicar, la web los usa sola. Si falta uno, esa escena se ve con la animación 3D.

| Segundo | Escena | Archivo principal | Respaldo |
|---|---|---|---|
| 0:02 a 0:07 | Marcas internacionales | `clip01_global.mp4` | `clip01_global.jpg` |
| 0:07 a 0:12 | Tendencias | `clip02_tendencias.mp4` | `clip02_tendencias.jpg` |
| 0:13 a 0:19 | Producto (PNG sin fondo) | `clip03_productos_reales.png` | `clip03_producto.mp4` |
| 0:19 a 0:24 | Almacén y garantía | `clip04_garantia_almacen.mp4` | `clip04_confianza_real.png` |
| 0:29 a 0:32 | Sede en Huancayo | `clip05_sede_huancayo.jpg` | `clip05_sede_huancayo.mp4` |
| 0:35 a 0:37 | Envíos | `clip06_envios_peru.mp4` | `clip06_envios_peru.jpg` |
| 0:37 a 0:41 | Por mayor y por unidad | `clip07_mayorista_b2b.mp4` | `clip07_mayorista_real.png` |

- Videos: MP4 horizontal 1280x720, de 4 a 6 segundos, sin audio y de menos de 1,5 MB. En celular se recortan los lados: lo importante va al centro
- Fotos: JPG de 1280 px de ancho; el producto, PNG sin fondo de 1000 px de alto. Menos de 300 KB
- Sin textos dentro del archivo: el video ya pone sus títulos y subtítulos
- Para comprimir un video: `ffmpeg -i entrada.mp4 -an -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart salida.mp4`

Los nombres, la opacidad del fondo oscuro y los subtítulos se cambian en `assets/cine/contenido.js`.
