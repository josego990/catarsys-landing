# CatarSys Automatización - Sitio estático

Sitio web profesional en HTML, CSS y JavaScript listo para modificar y publicar en un bucket S3 de AWS o en cualquier hosting estático.

## Archivos principales

- `index.html`: estructura del sitio.
- `config.js`: configuración externa para Cloudflare Turnstile.
- `styles.css`: estilos y responsive design.
- `script.js`: contenido configurable, carrusel, modo claro/oscuro, formulario y botón de WhatsApp.
- `assets/`: logo, placeholders del carrusel, logos de clientes y capturas mock.

## Qué puedes cambiar rápido

### 1) Enlaces y contenido
Edita `script.js`:
- `contactApiUrl`: coloca aquí el endpoint real de tu API para recibir los mensajes del formulario.
- `carouselIntervalMs`: controla cada cuántos milisegundos avanza el carrusel. Actualmente está en `3000`.
- `whatsappNumber`: ya está con tu número.
- `whatsappMessage`: mensaje predeterminado del botón de WhatsApp.
- `heroImages`: reemplaza las 5 imágenes del carrusel.
- `clientLogos`: reemplaza los logos placeholder.
- `systems`: cambia descripciones, capturas y URLs de demos o tiendas.
- `services`: ajusta servicios, bullets y textos.

### 2) Cloudflare Turnstile
Edita `config.js`:
- `turnstileSiteKey`: coloca aquí tu site key público de Cloudflare Turnstile.
- `turnstileTheme`: usa `auto`, `light` o `dark`.
- `turnstileSize`: usa `flexible`, `normal` o `compact`.

El formulario envía el token en el campo JSON `cf-turnstile-response`. Tu API debe validarlo del lado servidor con el secret key de Turnstile antes de procesar el mensaje.

### 3) Datos de contacto visibles
En `index.html`, sección `#contacto`, cambia el correo visible y cualquier otro dato de la empresa.

### 4) Colores
En `styles.css`, modifica las variables CSS dentro de `:root` y `body.dark`.

## Publicación en AWS S3

1. Crea o usa tu bucket S3.
2. Sube el contenido completo de esta carpeta.
3. Configura el bucket para hosting estático o sírvelo detrás de CloudFront.
4. Define `index.html` como documento principal.
5. Si luego conviertes el sitio en SPA con rutas, usa también `index.html` como documento de error o una regla equivalente en CloudFront.

## Nota del formulario
El formulario ya está preparado para hacer `POST` JSON a tu API. Solo falta definir `contactApiUrl`.

## Nota sobre placeholders
Los banners, logos y capturas incluidas son placeholders locales para que el sitio quede funcional desde ya. Puedes reemplazarlos por imágenes reales sin tocar la estructura general.
