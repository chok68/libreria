# Librería del Museo — Web (HTML + CSS + JS)

Esta carpeta contiene una web estática (sin base de datos) lista para subir a Internet.

## Archivos
- index.html
- css/styles.css
- js/main.js
- images/slide-1.jpg ... slide-4.jpg (tus fotos)

## Cómo abrir la web
1. Abre la carpeta.
2. Haz doble clic en ` index.html `

Mejor: abre `index.html` con Google Chrome / Edge.

## Cómo cambiar las fotos del carrusel
1. Entra en la carpeta `images`.
2. Sustituye las imágenes:
   - slide-1.jpg
   - slide-2.jpg
   - slide-3.jpg
   - slide-4.jpg
3. Mantén los mismos nombres para no tocar el código.
4. Recarga la página (F5).

Consejo: usa fotos en horizontal (ancho) para que se vean mejor en el carrusel.

## Cómo cambiar las tipografías (Google Fonts)
En `index.html` busca el bloque:

<link href="https://fonts.googleapis.com/css2?...">

1. Entra en Google Fonts y elige otra fuente.
2. Copia el enlace que te da Google Fonts y reemplaza el enlace en el HTML.
3. En `css/styles.css` cambia las líneas de `font-family` si deseas:
   - Títulos: Playfair Display
   - Texto largo: Libre Baskerville
   - Interfaz: Inter

## Nota
El formulario de contacto es DEMO (no envía). Si quieres un formulario real sin base de datos,
puedes usar servicios como Formspree o Netlify Forms.
