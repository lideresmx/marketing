# LMDi Marketing Digital

Sitio web responsivo desarrollado con React, Vite, HTML5 y Tailwind CSS. Los archivos están separados por responsabilidad.

## Requisitos
- Node.js 18 o superior
- npm

## Instalación y ejecución
```bash
npm install
npm run dev
```

## Generar versión para publicar
```bash
npm run build
npm run preview
```
El sitio compilado se genera en `dist/`.

## Estructura
- `index.html`: documento HTML principal y recursos externos.
- `src/main.jsx`: punto de entrada de React.
- `src/App.jsx`: navegación, secciones, tarjetas, formulario y comportamiento de WhatsApp.
- `src/styles.css`: Tailwind y estilos personalizados/responsivos.
- `public/logo.webp`: logotipo proporcionado.
- `tailwind.config.js` y `postcss.config.js`: configuración de estilos.

## Personalización pendiente antes de publicar
1. Sustituir los enlaces sociales de ejemplo por los perfiles oficiales.
2. Publicar los textos legales reales y enlazarlos desde el pie de página. Los enlaces actuales abren un correo como marcador temporal.
3. Confirmar el correo comercial y, si se desea, agregarlo a la sección de contacto.
4. Revisar las imágenes remotas y reemplazarlas por fotografías con licencia adecuada o imágenes propias.
5. El formulario abre WhatsApp al número configurado `+52 951 172 9304`; no almacena datos en un servidor.

## Portafolio: enlaces externos
- Menú digital para restaurante: https://menu-rho-lyart.vercel.app/
- Página web para hotel: https://hotelsantodomingo.com.mx/

Las dos primeras tarjetas abren los sitios externos en una pestaña nueva. Las otras tres tarjetas dirigen al formulario de contacto. La inclusión de enlaces externos no implica por sí misma que LMDi sea titular de esos sitios; verifica los derechos de uso y la relación comercial antes de presentar los sitios como casos propios.
