# Encuesta El Patio

Encuesta de opinión de El Patio (cocina de casa). Al terminar, abre WhatsApp con las respuestas ya escritas.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (público).
2. Sube **todo el contenido** de esta carpeta a la raíz del repositorio (incluida la carpeta `audio` y el archivo oculto `.nojekyll`).
3. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En uno o dos minutos tu encuesta estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Archivos

- `index.html`: la encuesta completa en un solo archivo (es la que se publica).
- `audio/sacrificio-tainy.mp3`: la música.
- `index-modular.html` + `css/` + `js/`: la misma encuesta separada por archivos, para editarla con más comodidad.

## Cambiar el número de WhatsApp

Busca `NUM=` en `index.html` (o en `js/data.js` si usas la versión modular) y cambia el número, con código de país y sin signos.
