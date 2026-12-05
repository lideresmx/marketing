# Documentos legales integrados — LMDi Marketing Digital

Se integraron cuatro páginas legales estáticas en `public/legal/`:

- `/legal/aviso-de-privacidad.html`
- `/legal/politica-de-ventas.html`
- `/legal/terminos-y-condiciones.html`
- `/legal/politica-de-cookies.html`

Los enlaces del footer ahora apuntan a estas páginas. El formulario de cotización incluye un enlace al Aviso de Privacidad y una casilla obligatoria de lectura/consentimiento para el tratamiento necesario para atender la solicitud.

## Datos incorporados

- Titular: Grupo Teslapi SAS.
- Marca: LMDi Marketing Digital.
- Domicilio: Carlos Maria Bustamante N° 603, Centro, Oaxaca de Juárez, Oaxaca, C.P. 68000, México.
- Correo: hola@lideresmx.com.
- Sitio: https://www.lideresmx.com.
- WhatsApp: +52 951 172 9304.
- Herramientas de medición declaradas: Google Analytics y Meta Pixel.

## Importante antes de publicar

1. Las páginas legales están integradas en el proyecto y sus enlaces son funcionales en el sitio servido por Vite/hosting.
2. Este proyecto no contiene IDs de medición de Google Analytics ni de Meta Pixel, porque no fueron proporcionados. No se añadieron etiquetas de seguimiento ficticias.
3. Antes de activar esas herramientas, instala y configura una plataforma de gestión de consentimiento (CMP) o mecanismo equivalente que bloquee las etiquetas no esenciales hasta la elección del visitante y permita modificar/revocar preferencias.
4. Verifica que la política de cookies refleje exactamente las cookies y tecnologías que realmente se cargan en producción.
5. Confirma que la denominación social, tipo societario y domicilio coincidan exactamente con el acta constitutiva y constancia fiscal de Grupo Teslapi SAS. Se recomienda revisión de abogado mexicano antes de publicar.

## Ejecutar

```bash
npm install
npm run dev
```
