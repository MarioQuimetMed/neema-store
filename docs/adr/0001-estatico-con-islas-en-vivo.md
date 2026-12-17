# ADR 0001: sitio estático con islas en vivo para precio y disponibilidad

- **Estado:** aceptada
- **Fecha:** 2026-12-06

## Contexto

- La tienda se aloja gratis en Cloudflare como sitio estático (`output: "static"`).
- El catálogo viene del backend en Render (plan free, con cold start) y cambia de
  dos formas:
  - **Estructura** (productos y categorías nuevos, textos, imágenes): cambia
    poco y es lo que indexa Google.
  - **Precio y disponibilidad:** pueden cambiar en cualquier momento (ventas en
    tienda, ajustes de inventario).
- Con un sitio puramente estático, el precio y la disponibilidad quedan
  congelados hasta el siguiente build. La persona podría pedir algo agotado.

## Decisión

1. **Las páginas son estáticas.** Inicio, categorías, fichas y páginas fijas se
   generan en el build con los datos del backend. Esto da SEO completo, carga
   inmediata e independencia de que Render esté despierto.
2. **El precio y la disponibilidad se consultan en vivo** desde el navegador, en
   islas React:
   - en la ficha, al hidratarse (`VariantPicker` / `LiveAvailability`);
   - en la bolsa, antes de enviar el pedido por WhatsApp.

   Mientras consultan muestran el valor del build. Si la API falla, mantienen
   ese valor y ofrecen pedir por WhatsApp de todas formas.

3. **Los cambios de estructura** (producto nuevo, texto, imágenes, categorías)
   llegan con un rebuild disparado por el deploy hook de Cloudflare. Hoy lo
   llama el backend cuando alguien pulsa "Publicar tienda" en el admin
   (`POST /api/tienda/publicacion`); el disparo automático queda para después
   (`docs/BACKEND.md` §4.2).
4. **La búsqueda** (`/buscar`) es una isla que consulta la API en vivo.

## Alternativas descartadas

- **SSR en Cloudflare Workers con caché** (`@astrojs/cloudflare`, renderizado
  bajo demanda). Evita el rebuild, pero consume el límite gratuito de Workers
  (100 000 solicitudes al día, 10 ms de CPU) y cada caché vacía depende de que
  Render responda. Se puede revisar si el catálogo cambia muchas veces al día.
- **Solo rebuild.** Es lo más simple, pero muestra disponibilidad desactualizada
  justo en el momento de decidir la compra.

## Consecuencias

- El backend debe permitir el origen de la tienda en `CORS_ORIGINS` (BACKEND §4.1).
- Un producto nuevo tarda en aparecer lo que dure el debounce más el build
  (unos minutos).
- Los precios de las tarjetas y listados pueden ir minutos por detrás. La verdad
  está en la ficha y en la bolsa.
- Las islas deben diseñar tres estados: el valor del build, la consulta en curso
  y el error o timeout (DESIGN.md §LiveAvailability).
- `PUBLIC_USE_MOCKS` deja de ser necesario porque la API existe.
