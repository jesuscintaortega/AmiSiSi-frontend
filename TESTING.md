# Informe de testing multimedia — AmiSiSi

**Fecha:** 14/12/2026  
**Entorno:** Live Server, `http://127.0.0.1:5500/src/index.html`

## Alcance y resultados

Se comprobó la página en **Opera GX** y **Microsoft Edge**, emulando un **iPhone 16 Pro Max (440 × 956 px)** y un **iPad Pro 13 (1032 × 1376 px)**. En cada captura aparecen la página y el panel Network de DevTools, de modo que se pueden contrastar el perfil responsive y las solicitudes de los recursos multimedia.

| Navegador y dispositivo | Solicitudes observadas |
| --- | --- |
| Opera GX · iPhone 16 Pro Max | WebP `200`; vídeo WebM y audio OGG `206` (contenido parcial válido para streaming). |
| Opera GX · iPad Pro 13 | WebP `200`; vídeo WebM y audio OGG `206`. |
| Microsoft Edge · iPhone 16 Pro Max | WebP, WebM y OGG `304` (revalidación de caché, no es un error). |
| Microsoft Edge · iPad Pro 13 | WebP, WebM y OGG `304` (revalidación de caché, no es un error). |

Las imágenes de categoría y el vídeo se muestran en los cuatro perfiles. Network registra solicitudes satisfactorias para WebP, WebM y OGG en ambos navegadores: `200` indica respuesta completa, `206` es una respuesta parcial habitual en medios y `304` indica que el navegador revalidó un recurso almacenado en caché. No se observan fallos de solicitudes de audio o vídeo en las capturas.

## Integración e incidencias observadas

El HTML utiliza `<picture>` para ofrecer imágenes WebP y conservar el JPEG como alternativa, `<video controls>` con fuentes WebM/MP4 y audio OGG/MP3. La pista de fondo se maneja mediante un botón accesible de activar/silenciar superpuesto al vídeo, en lugar de una barra nativa de audio, para mantener el diseño compacto solicitado. En una prueba de interacción en la vista previa, el botón inició la pista y alternó el estado silenciado, actualizando `aria-label` y `aria-pressed`. El volumen se dejó a cero durante esa comprobación; por ello no se presenta como una prueba auditiva.

La consola de Opera muestra `GpuShader filters are not supported when GPU compositing is disabled`. La página se renderiza y las solicitudes multimedia visibles son satisfactorias, pero la consola de Opera no está limpia. El aviso persistió al retirar temporalmente filtros CSS; conviene repetir la comprobación con la aceleración por hardware activada. No es un error de codec. Edge muestra el aviso amarillo `[Intervention] Images loaded lazily...`, que informa de la carga diferida de imágenes y no de una excepción de JavaScript o una solicitud fallida.

El navegador integrado de la vista previa seleccionó MP4 y OGG sin `MediaError`; las capturas de Opera y Edge muestran solicitudes WebM y OGG. No se forzó el fallo de las fuentes principales para probar individualmente todos los fallbacks. En conjunto, las capturas acreditan la carga de recursos en dos navegadores y dos perfiles responsive, sin ocultar las incidencias de consola que no corresponden a fallos de audio o vídeo.

## Evidencias de DevTools

<p>
  <img src="Img-testing/opera-iphone-16-pro-max-network.png" alt="Opera GX en iPhone 16 Pro Max: página y solicitudes de medios" width="49%">
  <img src="Img-testing/opera-ipad-pro-13-network.png" alt="Opera GX en iPad Pro 13: página y solicitudes de medios" width="49%">
</p>
<p>
  <img src="Img-testing/edge-iphone-16-pro-max-network.png" alt="Microsoft Edge en iPhone 16 Pro Max: página y solicitudes de medios" width="49%">
  <img src="Img-testing/edge-ipad-pro-13-network.png" alt="Microsoft Edge en iPad Pro 13: página y solicitudes de medios" width="49%">
</p>
