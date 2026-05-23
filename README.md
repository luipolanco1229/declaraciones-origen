# Declaraciones Juramentadas de Origen - Mapa Mundial

Proyecto académico que muestra un mapa mundial interactivo con Leaflet.js y GeoJSON.

## Qué hace este proyecto

- Carga un mapa base de OpenStreetMap.
- Descarga un archivo GeoJSON de países y dibuja los polígonos en el mapa.
- Permite hacer clic en un país para mostrar:
  - Nombre del país.
  - Opciones relacionadas al tema de origen.
  - Detalles adicionales al seleccionar una opción.
- Ubica un pin en el país seleccionado para enfatizar la selección.

## Archivos principales

- `index.html`: Estructura básica de la página.
- `styles.css`: Estilos y diseño responsivo.
- `app.js`: Lógica principal de Leaflet y la interacción con GeoJSON.
- `countryData.js`: Archivo modificable donde puedes agregar o cambiar la información de cada país.

## Cómo usar

1. Abre `index.html` en el navegador.
2. Haz clic en cualquier país del mapa.
3. Selecciona una opción para ver más detalles.

## Personalizar información

Edita `countryData.js` para ajustar:

- `name`: Nombre mostrado en el panel.
- `summary`: Texto inicial del país.
- `options`: Lista de botones con `title`, `summary` y `details`.

Cada país usa su código ISO A3 (por ejemplo, `COL`, `USA`, `BRA`). Si no existe información para un país, se usa el bloque por defecto.

## Reemplazar el GeoJSON

El archivo GeoJSON se carga desde una URL pública. Para trabajar totalmente en local:

1. Descarga un archivo GeoJSON de países, por ejemplo:
   - https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson
2. Guarda el archivo en la carpeta del proyecto.
3. Cambia la variable `geojsonUrl` en `app.js` a `./countries.geojson`.

## Buenas prácticas aplicadas

- Separación de estructura (`index.html`), estilo (`styles.css`) y comportamiento (`app.js`).
- Datos de país externalizados en `countryData.js`.
- Accesibilidad básica con `aria-label` y botones claros.
- Estilo responsivo para pantallas pequeñas.
