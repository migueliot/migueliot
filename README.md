# Sopladoras Argentinas — sitio web

Sitio estático (HTML + CSS + JS, sin dependencias) para **sopladorasargentinas.com.ar**.

## Estructura
- `index.html` — página principal (nosotros, equipos importados, servicios, industrias, cómo trabajamos, contacto)
- `css/styles.css` — estilos
- `js/main.js` — menú móvil, contadores, animaciones y formulario (abre el correo con los datos)
- `CNAME` — dominio personalizado para GitHub Pages

## Datos a completar
Buscar y reemplazar en `index.html` y `js/main.js`:
- `[Tu dirección], [Ciudad], [Provincia]` → dirección real
- `+54 (000) 000-0000` / `5400000000000` → teléfono y WhatsApp
- `ventas@sopladorasargentinas.com.ar` → email real

## Publicar con GitHub Pages
1. Settings → Pages → Source: rama con estos archivos, carpeta `/`.
2. En el proveedor del dominio (NIC Argentina / DNS), crear un registro `CNAME` de `www` apuntando a `<usuario>.github.io`.

## Imágenes
Las fotos de `img/` son de Wikimedia Commons (licencias CC BY-SA 3.0); los créditos están en el pie de página.
Para usar fotos propias o de tus proveedores, reemplazá los archivos manteniendo el mismo nombre
(o cambiá el `src` en `index.html`). Si sacás una foto de Commons, podés quitar su crédito.
