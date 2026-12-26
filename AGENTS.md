## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Diseño y producto

NEEMA Store es el catálogo público de una tienda de ropa. Las páginas son
estáticas, el precio y la disponibilidad se consultan en vivo, y el pedido se
envía por WhatsApp.

Antes de crear o estilizar UI, o de consumir la API, lee:

- [DESIGN.md](DESIGN.md): sistema visual (tokens, tipografía, componentes, qué
  evitar). Es la fuente de verdad.
- [docs/PAGES.md](docs/PAGES.md): rutas, composición de cada página, qué es
  estático y qué es en vivo.
- [docs/BACKEND.md](docs/BACKEND.md): contrato del catálogo público de
  `neema-backend` y cambios propuestos.
- [docs/adr/](docs/adr/): decisiones (estático con islas en vivo, pedido por
  WhatsApp, fotos livianas en el build).
- [docs/REFERENCES.md](docs/REFERENCES.md): fuentes de diseño consultadas.

Reglas:

- Si algo no está en DESIGN.md, se decide, se documenta allí y después se
  implementa.
- El logo siempre es el archivo de marca: nunca se redibuja ni se recrea con una
  fuente.
- Solo tokens semánticos (sin hex sueltos), solo iconos Lucide y movimiento solo
  con CSS.
- Las fotos del catálogo pasan por `src/lib/fotos.ts`; no se muestra la original
  si hay versión liviana.
- Validar con `pnpm check`, `pnpm test` y `pnpm format:check`.
- Textos en español de Bolivia, con tuteo y lenguaje neutro en género.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
