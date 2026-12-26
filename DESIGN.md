---
version: alpha
name: NEEMA Store
description: >-
  Sistema de diseño del catálogo público de NEEMA (Astro + React + Tailwind 4).
  Hereda la identidad de marca del panel (neema-frontend/DESIGN.md) y la adapta
  a una vitrina editorial de moda: tema claro, monocromo, fotografía protagonista.
colors:
  brand:
    black: "#080808"
    white: "#FFFFFF"
    ivory: "#F7F6F3"
    stone: "#E6E3DE"
    graphite: "#1C1C1C"
    warm-gray: "#66635F"
  primary: "{colors.brand.black}"
  on-primary: "{colors.brand.white}"
  background: "{colors.brand.ivory}"
  foreground: "{colors.brand.graphite}"
  surface: "{colors.brand.white}"
  muted: "#F1EFEB"
  muted-foreground: "{colors.brand.warm-gray}"
  border: "{colors.brand.stone}"
  hairline: "rgba(0, 0, 0, 0.08)"
  input: "#85817B"
  ring: "{colors.brand.black}"
  inverse: "{colors.brand.black}"
  on-inverse: "{colors.brand.ivory}"
  inverse-muted: "#A8A49E"
  success: "#28734F"
  destructive: "#B93838"
typography:
  display:
    fontFamily: "Bodoni Moda Variable"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.01em
  display-mobile:
    fontFamily: "Bodoni Moda Variable"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em
  title-editorial:
    fontFamily: "Bodoni Moda Variable"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.15
  product-name:
    fontFamily: "Bodoni Moda Variable"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.2
  heading:
    fontFamily: "Geist Variable"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  lead:
    fontFamily: "Geist Variable"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Geist Variable"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-strong:
    fontFamily: "Geist Variable"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  price:
    fontFamily: "Geist Variable"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum"
  price-lg:
    fontFamily: "Geist Variable"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: "tnum"
  caption:
    fontFamily: "Geist Variable"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Geist Variable"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.12em
  mono:
    fontFamily: "Geist Mono Variable"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  pill: 9999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "16": 64px
  "24": 96px
  "32": 128px
  gutter-mobile: 16px
  gutter-tablet: 24px
  gutter-desktop: 40px
  container: 1440px
  measure: 680px
motion:
  hover:
    duration: 150ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  overlay:
    duration: 250ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  reveal:
    duration: 400ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: 14px 28px
    height: 48px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: 14px 28px
    height: 48px
  button-whatsapp:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    height: 52px
  size-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 10px 16px
    height: 44px
  size-chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
  color-swatch:
    rounded: "{rounded.pill}"
    size: 32px
  product-card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  site-header:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    height: 64px
  bag-drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    width: 420px
  site-footer:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.on-inverse}"
    padding: 64px
  input-search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: 48px
---

# DESIGN.md: sistema de diseño de NEEMA Store

Fuente de verdad visual del catálogo público. Todo componente usa estos tokens y
patrones. Si algo no está aquí, se decide, se documenta aquí y después se
implementa. Los tokens del front matter siguen el formato
[`design.md`](https://github.com/google-labs-code/design.md) (versión alpha).

- Marca de origen: `neema-frontend/DESIGN.md` (§1 y §2) y su ADR 0012. Si la
  marca cambia allí, se actualiza aquí.
- Páginas y su composición: [`docs/PAGES.md`](docs/PAGES.md).
- Contrato de datos: [`docs/BACKEND.md`](docs/BACKEND.md).
- Fuentes consultadas: [`docs/REFERENCES.md`](docs/REFERENCES.md).

> Estado: **documentado, sin implementar.** El primer paso de implementación es
> llevar estos tokens a `src/styles/global.css` (`@theme`), instalar las fuentes
> y copiar los archivos de marca.

## Overview

NEEMA es una marca de moda premium, **monocromática, minimalista y editorial**
("quiet luxury"). El panel de administración aplica esa identidad a una
herramienta de trabajo. La tienda la aplica a una **vitrina**: más aire, la
fotografía como protagonista y la serif de marca con más presencia, sin perder
la sobriedad.

### Principios

1. **La prenda primero.** La fotografía ocupa el mayor espacio. La interfaz se
   retira y la tipografía y los controles acompañan sin competir.
2. **Lujo silencioso.** Lo premium sale de la tipografía, el espacio, la
   alineación y la consistencia, no de la decoración. Sin gradientes, sin
   efectos, sin iconos de adorno.
3. **Una acción clara por vista.** Cada pantalla tiene una acción principal
   evidente: ver la colección, elegir la variante, agregar a la bolsa o pedir
   por WhatsApp (Von Restorff, Hick).
4. **Familiar antes que original.** Navegación, ficha y bolsa siguen los patrones
   que la gente ya conoce del e-commerce (ley de Jakob). La originalidad está en
   la composición y la tipografía, no en reinventar controles.
5. **Honestidad.** Precio siempre visible, disponibilidad real consultada en
   vivo, "Agotado" cuando lo está. Nada de urgencia falsa ni contadores.

### El logo

Se aplican sin cambios las reglas del admin (`neema-frontend/DESIGN.md` §1):

- Siempre el archivo de marca (`neema-frontend/src/assets/brand/`). **Nunca** se
  redibuja ni se recrea con una fuente parecida, tampoco con Bodoni Moda.
- Se pinta como máscara con `currentColor`, en **negro firma sobre claro** o
  **blanco sobre negro**. Solo esos dos colores.
- Altura mínima de 20 px (wordmark y monograma), con un área de respeto igual a
  la altura de la "e" minúscula.
- Sin sombras, contornos, gradientes ni deformaciones. Se respeta el
  `aspect-ratio` (wordmark 541/171, monograma 137/163).
- El favicon y el `apple-touch-icon` son la "N" sobre negro y se copian del
  admin.

## Colors

### Reglas

- **Solo tema claro.** Fondo marfil, superficies blancas, texto grafito.
  `color-scheme: light` y `<meta name="theme-color" content="#F7F6F3">`.
- **Bloques negros editoriales** (token `inverse`) en momentos puntuales: hero de
  campaña, banda de marca y footer. Como mucho dos por página.
- **Sin acento de color.** El azul de las referencias de Apple **no** se adopta.
  La acción principal es negra. Foco, selección y estado activo se marcan con
  negro, peso o superficie, nunca con color.
- `success` y `destructive` solo comunican disponibilidad ("Disponible",
  "Agotado") y errores. Siempre van con texto: el color nunca es la única señal
  (WCAG 1.4.1).
- Los componentes usan **tokens semánticos** (`bg-background`,
  `text-muted-foreground`…), nunca valores hex sueltos.
- Las fotografías no llevan filtros ni overlays de color. Si un texto va sobre
  una imagen, usa un degradado negro mínimo solo en la zona del texto, o se saca
  el texto de la imagen (preferido).

### Paleta y contraste

| Token                    | Valor                 | Uso / contraste                                           |
| ------------------------ | --------------------- | --------------------------------------------------------- |
| `background`             | `#F7F6F3` marfil      | Fondo de página                                           |
| `surface`                | `#FFFFFF`             | Drawer, menús, inputs, chips                              |
| `foreground`             | `#1C1C1C` grafito     | Texto principal (15.8:1 sobre marfil)                     |
| `muted`                  | `#F1EFEB`             | Fondo de placeholders de imagen y zonas secundarias       |
| `muted-foreground`       | `#66635F` gris cálido | Texto secundario (5.5:1 sobre marfil, 6.0:1 sobre blanco) |
| `primary` / `on-primary` | `#080808` / `#FFFFFF` | Botón principal (20:1)                                    |
| `border`                 | `#E6E3DE` piedra      | Separadores decorativos (1.2:1, no informativo)           |
| `hairline`               | `rgba(0,0,0,.08)`     | Borde de chips, inputs y header al desplazar              |
| `input`                  | `#85817B`             | Borde de campos y chips de talla (3.6:1, cumple 1.4.11)   |
| `ring`                   | `#080808`             | Anillo de foco                                            |
| `inverse` / `on-inverse` | `#080808` / `#F7F6F3` | Bloques negros y footer (18.5:1)                          |
| `inverse-muted`          | `#A8A49E`             | Texto secundario sobre negro (8.1:1)                      |
| `success`                | `#28734F`             | "Disponible" (5.3:1 sobre marfil)                         |
| `destructive`            | `#B93838`             | "Agotado" y errores (5.3:1)                               |

Los contrastes son los calculados en el admin, con los mismos valores.

## Typography

Sistema dual, con fuentes servidas desde el propio sitio mediante `@fontsource`
(licencia OFL, sin Google Fonts, compatible con el hosting estático). Son los
mismos paquetes que usa el admin:

| Familia                  | Paquete                                              | Uso                                                    |
| ------------------------ | ---------------------------------------------------- | ------------------------------------------------------ |
| **Geist** Variable       | `@fontsource-variable/geist`                         | Toda la interfaz: navegación, precios, botones, cuerpo |
| **Bodoni Moda** Variable | `@fontsource-variable/bodoni-moda` (`opsz`, itálica) | Momentos editoriales                                   |
| **Geist Mono** Variable  | `@fontsource-variable/geist-mono`                    | SKU (solo en el mensaje y el detalle de la bolsa)      |

### Reglas

- **Bodoni Moda** se usa en el hero, los títulos de colección o categoría, el
  nombre del producto en la ficha y los titulares editoriales. Desde 28 px, con
  `font-optical-sizing: auto`, peso 400, como mucho **dos usos por pantalla**. La
  itálica se reserva para un acento puntual (por ejemplo, una palabra del hero).
- **Nunca Bodoni** en precios, botones, filtros, chips, navegación, formularios
  ni en el nombre del producto dentro de las tarjetas (ahí va Geist 14 px).
- La serif no imita el logo: el logo siempre es el archivo.
- **Precios en `tabular-nums`** y en Geist 500. Formato `Bs 149,00`.
- Etiquetas pequeñas (categoría sobre el título, "NUEVO") en `label`: 12 px,
  mayúsculas y `tracking` de 0.12em. Con moderación.
- Inputs de al menos **16 px** en móvil, para evitar el zoom de iOS.
- Texto largo (descripción, nosotros): ancho máximo `measure` (unos 68
  caracteres).
- Sin viudas en titulares (`text-wrap: balance`) y párrafos con
  `text-wrap: pretty`.

### Escala

| Rol                           | Móvil      | Escritorio | Familia / peso              |
| ----------------------------- | ---------- | ---------- | --------------------------- |
| `display` (hero)              | 40 / 44 px | 72 / 76 px | Bodoni 400                  |
| `title-editorial` (colección) | 32 / 36 px | 40 / 46 px | Bodoni 400                  |
| `product-name` (ficha)        | 28 / 34 px | 32 / 38 px | Bodoni 400                  |
| `heading` (sección)           | 20 / 26 px | 24 / 30 px | Geist 600, `tracking-tight` |
| `lead`                        | 18 / 27 px | 20 / 30 px | Geist 400                   |
| `body`                        | 16 / 24 px | 16 / 24 px | Geist 400                   |
| `price-lg` (ficha)            | 20 px      | 20 px      | Geist 500, `tabular-nums`   |
| `price` / nombre en tarjeta   | 14–16 px   | 14–16 px   | Geist 500 / 400             |
| `caption`                     | 14 / 20 px | 14 / 20 px | Geist 400                   |
| `label`                       | 12 px      | 12 px      | Geist 500, mayúsculas       |

El display escala con `clamp()` entre el valor de móvil y el de escritorio.

## Layout

- **Escala de 4 px:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96, 128.
- **Contenedor** de 1440 px centrado, con márgenes de 16 px (móvil), 24 px
  (≥ 768) y 40 px (≥ 1024). Las imágenes de campaña pueden ir a sangre completa.
- **Ritmo vertical entre secciones:** 64 px en móvil, 96 px en tablet y 128 px en
  escritorio. Dentro de una sección, 24–40 px entre título y contenido.
- **Breakpoints de Tailwind:** `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. Se prueba en 390, 768, 1024, 1366 y 1920 px.
- **Grilla de productos:** 2 columnas en móvil (gap 12 px horizontal y 32 px
  vertical), 3 en `md` y 4 en `lg` (gap 24 / 48 px).
- **Proporción de imagen de producto: 4:5**, siempre, con `object-cover` y
  dimensiones explícitas (sin layout shift).
- **Ficha:** en escritorio, galería a la izquierda (unas 7 de 12 columnas) y panel
  de compra a la derecha (5 de 12), **sticky** mientras se recorre la galería. En
  móvil, la galería arriba como carrusel deslizable con indicador y el panel
  debajo, con una barra inferior fija para "Agregar a la bolsa".
- **Header** sticky de 64 px. El contenido anclado usa `scroll-margin-top`.
- Se respetan las safe areas (`env(safe-area-inset-*)`) en la barra fija móvil y
  en el drawer.
- La disposición la hace CSS (grid, flex, `aspect-ratio`), sin medir con JS.

## Elevation & Depth

- **Nivel 0, sin sombra:** tarjetas de producto, bloques y secciones. Se separa
  con espacio, no con cajas.
- **Hairline:** chips, inputs y la línea inferior del header cuando hay scroll
  (`border-hairline`).
- **Header:** marfil semiopaco (`bg-background/85`) con un `backdrop-blur` leve.
  Es la única transparencia permitida (la misma excepción que en el admin).
- **Nivel 2:** drawer de la bolsa, menú móvil y mega-menú con `shadow-lg` y
  overlay `bg-black/40`.
- Sin glassmorphism, sin sombras de color, sin brillo.

## Shapes

- **Fotografía de producto y de campaña: radio 0.** Es lo editorial: el cuadro
  recto pertenece a la moda.
- **Botones, chips de talla, buscador: `pill`.** Es el único gesto redondeado y
  da el carácter amable.
- **Muestras de color: círculo** de 32 px (área táctil de 44 px), con anillo
  `hairline` para que el blanco se vea sobre marfil.
- **Inputs de texto (contacto): `md` (6 px).**
- **Drawer y menús:** 0 en el borde pegado a la pantalla y `xl` en el resto.
- Los radios anidados son concéntricos (el hijo nunca es mayor que el padre).

## Motion

- **Solo CSS y las View Transitions de Astro** (`<ClientRouter />`). Sin librerías
  de animación.
- **Duraciones:**
  - `hover`: 150 ms en color, opacidad y subrayados;
  - `overlay`: 250 ms al abrir o cerrar el drawer, los menús y el overlay;
  - `reveal`: 400 ms, una sola vez al entrar en pantalla (opacity 0 → 1 y
    translateY 8 px → 0), solo en bloques editoriales del home. Nunca en
    controles ni precios.
  - El movimiento es CSS (`[data-reveal]`). Unas líneas de JS
    (IntersectionObserver) solo marcan qué bloques están debajo de la pantalla
    al cargar; sin JS, o con movimiento reducido, todo se ve desde el principio.
- **Curva:** `cubic-bezier(0.2, 0, 0, 1)` (la misma `--ease-out-soft` del admin).
- **Imagen de tarjeta al pasar el mouse:** fundido a la segunda imagen, si existe
  (solo con `@media (hover: hover)`). Sin zoom.
- Se animan solo `transform` y `opacity`. Nunca `transition: all`.
- **Sin parallax, sin scrollytelling, sin carruseles automáticos, sin rebotes.**
- Toda animación es interrumpible y `prefers-reduced-motion: reduce` la anula
  (incluidas las View Transitions).

## Voice & Content Strategy

- Español de Bolivia, **tuteo**, frases cortas, lenguaje neutro en género ("Te
  damos la bienvenida", no "Bienvenido").
- **Bolsa**, no "carrito". Verbos concretos: "Agregar a la bolsa", "Pedir por
  WhatsApp", "Ver colección", "Elegir talla".
- **Moneda:** `Bs 149,00` (`Intl.NumberFormat('es-BO', { style: 'currency',
currency: 'BOB' })`). Siempre con 2 decimales, sin mezclar formatos. Un rango
  se escribe "Desde Bs 149,00".
- **Estados honestos:** "Disponible", "Agotado", "Consultando disponibilidad…",
  "No pudimos consultar la disponibilidad. Puedes pedir igual por WhatsApp y te
  confirmamos."
- **Errores:** qué pasó y qué hacer, sin culpar ("Esta talla se agotó mientras
  elegías. Prueba otra o consúltanos.").
- El nombre de la marca lleva `translate="no"`. Se usa el carácter `…`, no tres
  puntos.
- Los textos de las fotos (`alt`) describen la prenda y el color, no "imagen de
  producto".

## Components

Anatomía y comportamiento. Los tokens están en el front matter (`components`).
En la columna "Tipo", **Astro** significa HTML estático sin JS e **isla**
significa un componente React hidratado.

| Componente                             | Tipo                      | Notas                                                |
| -------------------------------------- | ------------------------- | ---------------------------------------------------- |
| `SiteHeader`                           | Astro + islas pequeñas    | Logo, categorías raíz, búsqueda y bolsa con contador |
| `CategoryMenu`                         | isla (`client:idle`)      | Mega-menú en escritorio y drawer en móvil, 3 niveles |
| `ProductCard`                          | Astro                     | Imagen 4:5, nombre, precio, estado                   |
| `ProductGrid`                          | Astro                     | Grilla responsive (ver Layout)                       |
| `SizeFilter`                           | isla (`client:load`)      | Filtro por talla con stock en vivo                   |
| `ProductGallery`                       | isla (`client:visible`)   | Imágenes filtradas por color                         |
| `VariantPicker`                        | isla (`client:load`)      | Color y talla, con la variante resuelta              |
| `LiveAvailability`                     | dentro de `VariantPicker` | Precio y disponibilidad en vivo                      |
| `AddToBag`                             | dentro de `VariantPicker` | Botón principal y barra fija en móvil                |
| `BagDrawer`                            | isla (`client:idle`)      | Bolsa lateral, revalidación y WhatsApp               |
| `Breadcrumb`                           | Astro                     | Ruta de categorías, con JSON-LD                      |
| `EmptyState`, `ErrorState`, `Skeleton` | Astro / isla              | Estados                                              |
| `SiteFooter`                           | Astro                     | Bloque negro                                         |
| `HomeHero`                             | Astro                     | Titular Bodoni, una acción, clip y foto opcional     |
| `CategoryTiles`                        | Astro                     | Categorías raíz como bloques editoriales 4:5         |
| `BrandBand`                            | Astro                     | Frase editorial en bloque negro                      |
| `HowToBuy`                             | Astro                     | Tres pasos en texto, ancla `#como-comprar`           |

### SiteHeader

- 64 px, sticky, marfil semiopaco. Hairline inferior solo con scroll.
- **Escritorio:** logo a la izquierda (wordmark de 24 px de alto); en el
  centro, "Novedades" y las categorías raíz (como mucho 6–7, ley de Miller) en
  Geist 14 px 500, con subrayado fino en hover, página actual y panel abierto; a
  la derecha, búsqueda (enlace a `/buscar`, donde está el campo) y bolsa (icono
  - contador).
- **Móvil:** menú a la izquierda (icono de 44 px), logo al centro, y lupa y bolsa
  a la derecha, siempre visibles. El menú también lleva a la búsqueda.
- El fondo semiopaco con blur va en una capa propia detrás del contenido: un
  `backdrop-filter` en el `<header>` lo haría bloque contenedor del overlay fijo
  del mega-menú.
- Implementación: `src/components/layout/SiteHeader.astro` con las islas
  `DesktopNav`, `MobileMenu` (`<dialog>` modal) y `BagButton`.
- El contador de la bolsa es un número en `tabular-nums` junto al icono, no un
  punto de color. Se anuncia con `aria-live="polite"` al cambiar.
- Primer elemento enfocable: "Saltar al contenido".

### CategoryMenu (jerárquico, hasta 3 niveles)

- Datos: el árbol de `GET /catalogo/categoria`, resuelto en el build.
- **Escritorio:** al pasar el mouse o con foco sobre una raíz se abre un panel a
  todo el ancho bajo el header. El nivel 2 son columnas con su título y el nivel
  3 son los enlaces debajo. Un enlace "Ver todo {raíz}" va primero. Se abre con
  un retardo de unos 100 ms al pasar el mouse y de inmediato con teclado (Enter,
  flecha abajo). Escape lo cierra y devuelve el foco.
- **Móvil:** drawer desde la izquierda con navegación por niveles ("‹ Hombre"
  vuelve). Cada nivel muestra "Ver todo" arriba.
- Los enlaces son `<a>` reales, de modo que funcionan sin JS (degradación: lista
  anidada).

### ProductCard

- Imagen 4:5 sobre `muted` (placeholder del mismo color mientras carga), radio 0.
- Debajo, con 12 px de separación:
  - nombre (Geist 14 px, 400, dos líneas como máximo);
  - precio (Geist 14 px 500, `tabular-nums`; si `precioDesde ≠ precioHasta`,
    "Desde Bs …");
  - colores (`ColorDots`), si hay más de uno: muestras de 14 px con el borde de
    las de la ficha, hasta 5 y luego "+2" en 12 px. Si a algún color le falta
    `colorHex`, el texto "3 colores". Solo informan (la tarjeta ya es un enlace)
    e incluyen los agotados, que la ficha señala. Los nombres van para lectores
    de pantalla.
- **Agotado:** la etiqueta "Agotado" en `label` sobre la esquina inferior
  izquierda de la imagen, en fondo blanco. La imagen no se oscurece.
- Toda la tarjeta es **un solo enlace** a la ficha (área clicable completa, sin
  zonas muertas).
- Solo la primera fila del primer listado de la página lleva `loading="eager"`;
  el resto, `lazy`.

### ProductGallery (ficha)

- Carrusel deslizable en móvil; en escritorio, la primera foto grande y el resto
  en dos columnas. Proporción 4:5 y radio 0.
- **Ampliar:** toda la foto es un botón, con el icono `Expand` abajo a la
  izquierda. Abre la foto entera (`object-contain`) a pantalla completa sobre
  `background` (`PhotoViewer`).
  - Se pasa de foto deslizando, con los botones o con las flechas del teclado.
  - Al pulsarla se acerca al doble en ese punto; otra pulsación la aleja.
  - Se cierra con la X o Escape y se vuelve a la foto que se estaba viendo.
- **Color sin fotos:** primero las del color, luego las generales. Si no hay
  ninguna, se muestran las de otros colores con el aviso "Aún no hay fotos en
  Negro. Las que ves son de otro color." bajo las opciones. En la bolsa esa línea
  va sin foto.

### SizeFilter (listados)

- Chips pill de 44 px como los de la ficha, siempre a la vista (sin menú ni
  drawer) entre las subcategorías y la grilla. Son casillas: se puede elegir más
  de una talla. La elegida va en `primary`.
- Si hay varios sistemas, un grupo por cada uno: "Talla" (letras) primero y luego
  "Talla (EU)". Con una sola talla en el listado, el filtro no aparece.
- Con filtro, una línea con `role="status"` ("5 prendas en talla M o L") y
  "Quitar filtro" en texto subrayado. La grilla, la carga, el error y "Ver más
  prendas" son los de la búsqueda (`LiveGrid`).
- **Sin resultados:** "No quedan prendas en talla XL", con "Quitar filtro" a la
  vista.

### VariantPicker (ficha)

- El orden de las opciones es el del backend (`opciones[]`, normalmente COLOR y
  luego TALLA).
- **Color:** muestras circulares con `colorHex` y el nombre del valor visible
  ("Color: Negro") encima. Seleccionar un color filtra la galería
  (`imagenes[].opcionValorId`) y actualiza `?color=` en la URL.
- **Talla:** chips pill de 44 px de alto con el valor ("S", "M", "38"). El grupo
  se muestra solo si aporta: "Talla (EU)" sí, GENERAL y ALFA (S, M, L) no. Las tallas agotadas para el color
  elegido se muestran **tachadas, con el texto "agotada" para lectores de pantalla** (sin `aria-disabled`: se pueden elegir), y se
  pueden seleccionar para ofrecer "Consultar por WhatsApp". Actualiza `?talla=`.
- **Variante resuelta:** se busca la que cumple
  `variantes[].valoresIds == [colorId, tallaId]` (en el orden de `opciones`). Se
  muestran su precio y su estado.
- **Guía de tallas** (`guiaTallas`): enlace "Guía de tallas" (44 px de alto) que
  abre un diálogo con el texto o la imagen y, al final, "¿Dudas con tu talla?
  Escríbenos por WhatsApp".
- Controles con roles nativos: grupo de radios (`role="radiogroup"`), operables
  con flechas.

### LiveAvailability

- En el build, la página trae el precio y la disponibilidad del momento. Al
  hidratarse, la isla consulta en vivo (BACKEND.md, cambio 1) y reemplaza los
  valores.
- **Mientras consulta:** muestra el valor del build con la etiqueta
  "Consultando disponibilidad…" (el texto aparece tras 300 ms, para no
  parpadear).
- **Si cambia:** se actualiza el precio o el estado y se anuncia con
  `aria-live="polite"`.
- **Si falla o tarda más de 6 s** (Render dormido): se conserva el valor del build
  con la nota honesta del apartado de voz, y el botón principal pasa a "Pedir
  por WhatsApp".

### AddToBag

- `button-primary` a todo el ancho del panel. "Agregar a la bolsa".
- Sin talla elegida, el botón está activo y, al pulsarlo, enfoca el selector de
  talla con el mensaje "Elige una talla". No se deshabilita por validación.
- **Al agregar:** se abre el `BagDrawer` con el producto recién agregado
  resaltado (es el pico de la experiencia).
- **En móvil:** barra inferior fija con el precio y el botón, visible cuando el
  botón original sale de la pantalla. Se retira al llegar al pie de página, para
  no taparlo.

### BagDrawer y pedido por WhatsApp

- Drawer desde la derecha, de 420 px (en móvil, 100 % del ancho), `surface`,
  `shadow-lg`, overlay y `overscroll-behavior: contain`. El foco queda atrapado y
  Escape lo cierra.
- **Línea:** miniatura 4:5 de 64 px de ancho, nombre, "Negro · M", precio
  unitario, cantidad (− / +, botones de 44 px) y "Quitar" con opción de deshacer.
- **Pie fijo:**
  - subtotal en `price-lg`;
  - la nota "Coordinamos el pago por WhatsApp";
  - `button-whatsapp` "Pedir por WhatsApp", con el icono de mensaje de Lucide (no
    el logo de WhatsApp en verde).
- **Al pedir:** se revalidan los precios y la disponibilidad en vivo. Si algo
  cambió, se marca en la línea y se pide confirmar. Después se abre `wa.me` con
  el mensaje armado.
- **Todo agotado:** sin subtotal; "Consultar por WhatsApp" con la lista de prendas
  y el enlace "Ver novedades". No se promete avisar si algo vuelve: la tienda no
  sabe a quién avisar.
- **Bolsa vacía:** "Tu bolsa está vacía" y el enlace "Ver colección".

### Breadcrumb

- "Inicio / Hombre / Poleras" en `caption` y `muted-foreground`; el último
  elemento con `aria-current="page"`. Lleva JSON-LD `BreadcrumbList`.

### Estados

- **Skeleton:** la forma exacta del contenido final, en `muted`, sin shimmer
  llamativo.
- **Vacío:** "No hay productos en esta categoría todavía", con un enlace a otra
  categoría o al inicio. Se distingue de "Sin resultados para «…»" en la
  búsqueda.
- **Error:** el mensaje y la acción ("Reintentar" o "Escríbenos por WhatsApp").
  Ninguna pantalla sin salida.

### Inicio (`HomeHero`, `CategoryTiles`, `BrandBand`, `HowToBuy`)

- **HomeHero** va sobre `background` (marfil), **no** en `inverse`: la banda de
  marca y el footer ya son los dos bloques negros de la página.
  - Kicker en `label`, titular `display` en Bodoni (como mucho 6 palabras, una
    palabra en itálica como acento), `lead` en `muted-foreground` y un solo
    `button-primary` "Ver colección".
  - En escritorio, texto en 7 columnas y foto 4:5 en 5. Mientras no haya foto
    de campaña se usa la portada del producto más nuevo, con prioridad alta.
  - Entre el kicker y el titular, un detalle editorial de la prenda en formato
    12:5, con radio 0 y un ancho máximo de 512 px. Se usa fotografía del
    catálogo, con su color natural, sin filtros, texto encima ni logos añadidos.
    El clip dura 4,5 s: un desplazamiento suave en la manga, un corte directo y
    otro desplazamiento en el ruedo. Se compone con CSS y se exporta con
    HyperFrames a un MP4 estático y sin audio.
  - El clip es decorativo: se reproduce una sola vez, sin bucle. Su fotograma
    inicial se usa como portada y queda fijo con movimiento reducido o si falla
    la reproducción. El video se carga solo si se va a reproducir. El titular
    y «Ver colección» permanecen como HTML.
- **CategoryTiles:** solo categorías raíz con productos, de 2 a 4; con menos de
  2 la sección no aparece (Novedades ya lleva a la colección). Cada bloque es un
  solo enlace: imagen 4:5 (radio 0, portada del producto más nuevo de su rama o
  `muted` si no hay) y el nombre en `heading` (Geist: Bodoni ya está en el hero).
- **BrandBand:** `inverse`, frase en Bodoni `title` (máximo unas 8 palabras) y un
  enlace de texto subrayado a Nosotros.
- **HowToBuy:** pasos numerados (01, 02, 03) en `tabular-nums`, título corto y
  una frase. Sin iconos. `scroll-margin-top` para el header sticky.
- **Ritmo:** las secciones sobre marfil llevan solo espaciado inferior para no
  sumar dos rellenos seguidos; la banda negra lleva `section-y` completo.

### Búsqueda (`SearchResults`) y 404

- **Campo** (`input-search`): pill de 48 px, la altura del `button-primary` que
  lo acompaña, con borde `input` y texto de 16 px.
- **Sugerencias:** enlaces en chip (`link-chip`), los mismos de las
  subcategorías: 44 px, `surface` y borde `hairline`.
- Se busca por prenda, marca, categoría, color o talla, sin distinguir tildes ni
  plurales.
- Los resultados usan la grilla y la tarjeta del catálogo, de 24 en 24, con "Ver
  más prendas". El número de resultados se anuncia con `role="status"`; pasados
  6 s se avisa que la búsqueda tarda.
- La 404 usa el mismo campo y los mismos chips.

### SiteFooter

- Bloque `inverse` con el wordmark en blanco y columnas de categorías, la tienda
  (nosotros, contacto, cambios) y WhatsApp e Instagram (solo texto o Lucide).
- La línea legal va en `inverse-muted`, en 12 px.

## Do's and Don'ts

**Sí**

- Fotografía grande, con aire y en proporción 4:5. El espacio vacío es parte del
  diseño.
- Una jerarquía obvia por pantalla: título, prenda, acción.
- Patrones estándar de e-commerce (Jakob) con ejecución impecable.
- Datos reales del backend. Si no hay datos, un estado vacío honesto.
- Accesibilidad WCAG 2.2 AA (ver abajo) y rendimiento medido.

**No**

- Estética genérica de plantilla o de IA: gradientes, glassmorphism, tarjetas
  con sombra por todas partes, iconos de colores en círculos, emojis.
- Acentos de color (azul, dorado, violeta) sin una justificación escrita aquí.
- Recrear o alterar el logo. Bodoni en precios, botones o navegación.
- Carruseles automáticos, pop-ups de entrada, contadores de urgencia o stock
  falso.
- Ocultar el precio o mostrar "consultar precio".
- Copiar marca, assets ni textos de Apple u otras tiendas: las referencias guían,
  no se calcan.
- Mezclar librerías de iconos (solo Lucide).

### Accesibilidad (WCAG 2.2 AA y Web Interface Guidelines de Vercel)

- HTML semántico: un `h1` por página, encabezados en orden, `main`, `nav` y
  `footer`.
- Foco visible en todo control (`focus-visible:ring-2 ring-ring
ring-offset-2`), sin que el header sticky lo tape.
- **Área táctil de 44 × 44 px** en móvil para controles principales, muestras y
  chips; 24 px como mínimo en el resto.
- Navegación con `<a>`, nunca con `<button>` ni `<div>`. Todo operable con
  teclado.
- Imágenes con `alt` descriptivo; las decorativas con `alt=""`.
- Cambios asíncronos (disponibilidad, contador) anunciados con `aria-live`.
- Sin bloquear el zoom ni el pegado. Sin atajos de una sola tecla.
- El estado se guarda en la URL (color, talla, página, búsqueda), de modo que se
  puede compartir y el botón atrás funciona.
