/* =====================================================================
   ALIADOS · Puntos de venta oficiales de FYP Store
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que tienes que editar para agregar, cambiar o
   quitar tiendas aliadas. Ábrelo con el Bloc de notas (clic derecho →
   Abrir con → Bloc de notas), guarda y recarga la web (F5).

   CÓMO AGREGAR UN ALIADO:
   1. Copia un bloque completo, desde la llave {  hasta la llave  },
   2. pégalo debajo del último,
   3. cambia los textos que están entre comillas ' '.
   Cada bloque termina con una coma } ,

   CAMPOS:
   nombre        → obligatorio. Ej. 'Minimarket El Sol'
   etiqueta      → texto dorado arriba del nombre. Ej. 'Distribuidor de Huancayo'
   departamento  → obligatorio para los filtros. Ej. 'Junín', 'Lima', 'Cusco'
   provincia     → Ej. 'Huancayo', 'Lima', 'Arequipa'
   distrito      → Ej. 'El Tambo', 'Miraflores', 'Chilca'
                   (escríbelos como en la lista oficial del Perú; las tildes
                    y mayúsculas no importan)
   rubro         → Ej. 'Bodega', 'Cafetería', 'Restobar', 'Tienda temática'
   direccion     → Ej. 'Jr. Julio Sumar N° 123, El Tambo'
   referencia    → Ej. 'Frente al parque Túpac Amaru'
   horario       → Ej. '9:00 a. m. – 9:00 p. m.'
   mapa          → enlace de Google Maps del local (en Google Maps: Compartir →
                   Copiar vínculo). Si lo dejas vacío no aparece el botón.
   logo          → imagen del logo dentro de la carpeta assets/img.
                   Ej. 'assets/img/logo-mitienda.png'. Vacío = sin logo.
   nota          → Ej. 'Latas heladas disponibles'

   Un campo que dejes vacío ('') simplemente no se muestra.
   PARA QUITAR un aliado: borra su bloque completo.
   ===================================================================== */

window.FYP_ALIADOS = [

  {
    nombre: 'Fureba',
    etiqueta: 'Distribuidor de Huancayo',
    departamento: 'Junín',
    provincia: 'Huancayo',
    distrito: 'Huancayo',
    rubro: '',
    direccion: 'Jr. San Miguel 580, Huancayo 12001',
    referencia: '',
    horario: '',
    mapa: 'https://maps.app.goo.gl/pxX38SA63piDsNcr6',
    logo: 'assets/img/logo-fureba.png',
    nota: ''
  },

  // ---- PLANTILLA: copia este bloque (sin las // del inicio) para un nuevo aliado ----
  // {
  //   nombre: 'Nombre del local',
  //   etiqueta: 'Punto de venta oficial',
  //   departamento: 'Junín',
  //   provincia: 'Huancayo',
  //   distrito: 'El Tambo',
  //   rubro: 'Minimarket / Bodega',
  //   direccion: 'Jr. ___ N° ___, El Tambo',
  //   referencia: 'Cerca a ___',
  //   horario: '9:00 a. m. – 9:00 p. m.',
  //   mapa: 'https://maps.app.goo.gl/XXXXXXXX',
  //   logo: '',
  //   nota: 'Latas heladas disponibles'
  // },

];

/* Departamentos que se muestran como "espacio disponible" cuando no hay
   ningún filtro elegido. Puedes cambiarlos o agregar más. */
window.FYP_ESPACIOS = ['Lima', 'Arequipa', 'Cusco', 'La Libertad'];
