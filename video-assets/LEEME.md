# Videos y fotos del video de presentación

Para cambiar una toma, sube el archivo exportado de Canva con el mismo nombre. Al publicar, la web lo usa sola. Si falta un video se ve su foto, y si faltan los dos la escena sale sobre fondo oscuro.

| Segundo | Escena | Archivo principal | Respaldo | Qué es hoy |
|---|---|---|---|---|
| 0:02 a 0:08 | Quiénes somos | `clip01_importacion.mp4` | `clip01_importacion.jpg` | Canva IA: puerto |
| 0:08 a 0:14 | Misión | `clip02_mision_almacen.mp4` | `clip02_mision_almacen.jpg` | Canva IA: almacén |
| 0:14 a 0:19 | Trato directo con las marcas | `clip03_trato_directo.mp4` | `clip03_trato_directo.jpg` | Canva IA: acuerdo |
| 0:19 a 0:24 | Otros países | `clip04_otros_paises.mp4` | `clip04_otros_paises.jpg` | Canva IA: tienda en Asia |
| 0:24 a 0:28 | Ferias del Perú | `clip05_ferias_peru.mp4` | `clip05_ferias_peru.jpg` | Canva IA: feria sin nombre |
| 0:28 a 0:35 | Producto (PNG sin fondo) | `clip06_producto.png` | la lata 3D | Sin archivo: se ve la lata 3D |
| 0:35 a 0:37 | Registro sanitario | `clip07_registro.mp4` | `clip07_registro.jpg` | Canva IA: sello sobre un documento |
| 0:37 a 0:40 | Boleta o factura | `clip07_boleta.mp4` | `clip07_boleta.jpg` | Canva IA: entrega del comprobante |
| 0:40 a 0:46 | Clientes | `clip08_clientes.mp4` | `clip08_clientes.jpg` | Canva IA: bodega |
| 0:50 a 0:54 | Eventos (3 cuadros verticales) | `clip09_evento_a.jpg`, `clip09_evento_b.mp4`, `clip09_evento_c.jpg` | `clip09_evento_b.jpg` | Reales de FYP CORP |
| 0:54 a 1:00 | Visión | `clip10_vision.mp4` | `clip10_vision.jpg` | Canva IA: ruta en los Andes |
| 1:00 a 1:04 | Valores | `clip11_valores.mp4` | `clip11_valores.jpg` | Canva IA: equipo |

- La toma y el texto no se pisan: en el celular el texto va arriba y la toma en el centro; en laptop, la toma a la derecha y el texto a la izquierda (`src/marco.js`; qué punto de cada toma importa, en `CAMARA` de `src/medios.js`, dentro de `herramientas/hero-cine/`)
- Videos: MP4 horizontal 1280x720, de 5 a 7 segundos, sin audio y de menos de 1 MB. En celular se ve más de tres cuartos del ancho: lo importante va al centro
- Fotos: JPG de 1280 px de ancho; el producto, PNG sin fondo de 1000 px de alto. Menos de 300 KB
- Sin textos dentro del archivo: el video ya pone sus títulos y subtítulos
- Para comprimir un video: `ffmpeg -i entrada.mp4 -an -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -movflags +faststart salida.mp4`

Los nombres, la opacidad del fondo oscuro, los títulos y los subtítulos se cambian en `assets/cine/contenido.js`.
