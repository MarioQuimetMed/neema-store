# ADR 0003: fotos livianas creadas al publicar

- **Estado:** aceptada
- **Fecha:** 2026-12-26

## Contexto

- El panel acepta fotos de hasta 5 MB y el backend las guarda en R2 sin cambios
  (ADR 0010 de `neema-backend`).
- La tienda mostraba la original en todas partes, incluso en una tarjeta de
  medio celular. Con datos móviles, un listado podía pesar decenas de MB.

## Decisión

1. **El build crea versiones WebP** de 320, 640, 960 y 1600 px de ancho (nunca
   más anchas que la original) y el navegador elige con `srcset` y `sizes`. Lo
   hace `src/lib/fotos.ts` con `astro:assets`.
2. **La búsqueda en vivo** recibe de la API las URL originales. `/fotos.json`,
   creado en el mismo build, le indica la versión liviana de cada portada.
3. **Una foto que no se puede leer no impide publicar:** se avisa en el registro
   del build y se muestra la original. Lo mismo pasa con una prenda nueva que
   aparece en la búsqueda antes de volver a publicar.

## Alternativas descartadas

- **Redimensionar en el backend al subir.** Exige una dependencia nativa y una
  migración, y no arregla las fotos ya subidas.
- **Cloudflare Images.** Necesita un dominio propio en Cloudflare y tiene límites
  y costos aparte.

## Consecuencias

- Publicar tarda más: hay que descargar cada foto y crear hasta cuatro archivos.
  Con la caché de compilación de Cloudflare activada, las que no cambiaron se
  reutilizan.
- Workers gratis admite 20 000 archivos por sitio: con cuatro por foto alcanza
  para unas 4 500 fotos.
- La bolsa guarda la miniatura y también la original, por si la miniatura
  desaparece en otra publicación.
- La imagen para redes (`og:image`) sigue siendo la original.
