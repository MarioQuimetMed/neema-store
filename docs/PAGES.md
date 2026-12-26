# PAGES.md: arquitectura de información y alineamiento de páginas

Qué páginas tiene la tienda, para qué existe cada una, cómo se compone, qué parte
es estática y qué parte es en vivo, y de dónde salen sus datos. El aspecto visual
de cada pieza está en [`DESIGN.md`](../DESIGN.md) y los endpoints en
[`BACKEND.md`](BACKEND.md).

## 1. Objetivo del sitio

Que una persona **descubra una prenda, elija su color y talla y la pida por
WhatsApp** con la menor fricción posible. Todo lo demás (marca, campaña,
contenido) apoya ese recorrido.

Recorrido principal:

```
Inicio / Instagram / Google
   → Categoría  (o directo a la ficha desde un enlace compartido)
   → Ficha: elegir color → elegir talla → "Agregar a la bolsa"
   → Bolsa (drawer): revisar → "Pedir por WhatsApp"
   → WhatsApp con el mensaje armado → la tienda confirma y coordina el pago
```

## 2. Mapa de rutas

URLs en español, en minúsculas y estables.

| Ruta                         | Página                                 | Render                                  |
| ---------------------------- | -------------------------------------- | --------------------------------------- |
| `/`                          | Inicio                                 | Estática                                |
| `/categoria/[slug]`          | Categoría (cualquier nivel)            | Estática, paginada                      |
| `/categoria/[slug]/[pagina]` | Página 2…n de la categoría             | Estática (`paginate()`)                 |
| `/producto/[slug]`           | Ficha de producto                      | Estática + isla en vivo                 |
| `/novedades`                 | Todo, lo más nuevo primero             | Estática, paginada                      |
| `/buscar?q=`                 | Búsqueda                               | Estructura estática, resultados en vivo |
| `/bolsa`                     | Bolsa a pantalla completa              | Estática + isla (respaldo del drawer)   |
| `/nosotros`                  | Marca                                  | Estática                                |
| `/contacto`                  | WhatsApp, Instagram, horarios, cambios | Estática                                |
| `/404`                       | No encontrado                          | Estática                                |

**Decisión sobre la URL de categoría:** se usa `/categoria/[slug]`, plana, en
lugar de `/categoria/hombre/poleras/manga-corta`, por tres razones:

- el slug de categoría es **único en todo el catálogo** y no cambia al renombrar
  (dbml);
- una URL plana no se rompe si una categoría se mueve en el árbol;
- la jerarquía se comunica con el breadcrumb y su JSON-LD.

**Paginación:** 24 productos por página (6 filas de 4 en escritorio, 12 de 2 en
móvil). Las páginas se generan en el build con `paginate()`, con enlaces
"Anterior / Siguiente" y la numeración. La página 1 no lleva número en la URL.

## 3. Estrategia de datos (resumen de ADR 0001)

| Dato                                           | Cuándo se obtiene | Fuente                                       |
| ---------------------------------------------- | ----------------- | -------------------------------------------- |
| Árbol de categorías                            | Build             | `GET /catalogo/categoria`                    |
| Lista de productos y tarjetas                  | Build             | `GET /catalogo/producto` (todas las páginas) |
| Contenido de la ficha (texto, opciones, fotos) | Build             | `GET /catalogo/producto/:slug`               |
| **Precio y disponibilidad por variante**       | **En vivo**       | `GET /catalogo/variante?ids=`                |
| Resultados de búsqueda                         | En vivo           | `GET /catalogo/producto?search=`             |
| Bolsa                                          | Navegador         | `localStorage` (nanostores persistente)      |

- **Un producto o categoría nuevos** necesitan rebuild: se dispara con
  "Publicar tienda" en el admin (BACKEND §2, `POST /tienda/publicacion`).
- **Los precios y la disponibilidad en tarjetas y listados** son los del build
  (pueden tener minutos de atraso). La verdad se consulta en la ficha y en la
  bolsa antes de pedir.
- **Si la API no responde** (Render dormido): todas las páginas funcionan porque
  son estáticas. Las islas conservan los valores del build y ofrecen
  "Pedir por WhatsApp" (DESIGN §LiveAvailability).

## 4. Elementos comunes (layout)

`BaseLayout.astro`, en todas las páginas:

- `<html lang="es">`, `color-scheme: light`, `theme-color` marfil.
- `<head>`:
  - `title` con el formato "{Página} · NEEMA" (en el inicio: "NEEMA · {lema}");
  - `description`;
  - canonical;
  - Open Graph y Twitter (en la ficha, con la imagen del producto);
  - preload de la fuente Geist.
- "Saltar al contenido", `SiteHeader`, `<main id="contenido">`, `SiteFooter`.
- Islas globales: `BagDrawer` (`client:idle`) y el contador de la bolsa.
- `<ClientRouter />` (View Transitions) para la navegación fluida entre páginas,
  que se anula con `prefers-reduced-motion`.
- JSON-LD `Organization` con el logo y las redes, en el inicio.

## 5. Páginas

### 5.1 Inicio (`/`)

**Objetivo:** transmitir la marca en un vistazo y llevar a la colección en un clic.

Secciones, en orden:

1. **Hero de campaña.**
   - Un clip decorativo panorámico por encima del titular `display` en Bodoni,
     y un `button-primary` "Ver colección". La foto principal 4:5 va al lado
     en escritorio y debajo en móvil.
   - El texto va fuera del material de campaña. El clip se publica como un
     MP4 estático, con movimiento opcional y un fotograma de respaldo.
2. **Categorías raíz.**
   - De 2 a 4 bloques editoriales grandes ("Mujer", "Hombre"…) con imagen 4:5 y
     su nombre.
   - La imagen sale de la portada del producto más nuevo de esa categoría hasta
     que exista `imagenUrl` en la categoría (BACKEND §4.7).
3. **Novedades.**
   - Título `heading` y "Ver todo", con una grilla de 8 productos (los más
     nuevos).
4. **Banda de marca** (`inverse`).
   - Una frase editorial en Bodoni y un enlace a "Nosotros".
5. **Cómo comprar.**
   - Tres pasos en texto ("Elige", "Pide por WhatsApp", "Coordina"). Sin iconos en
     círculos.
   - Responde de antemano la duda de cómo se compra sin checkout.

- **Datos:** el árbol de categorías y la primera página de productos, en el
  build.
- **UX:**
  - Estética-Usabilidad (la primera impresión);
  - Hick (una acción principal en el hero);
  - Posición en serie (las categorías principales primero y "Cómo comprar" al
    final).
- **SEO:** title y description de marca, JSON-LD `Organization` y `WebSite`.
- **Rendimiento:** la foto principal conserva `fetchpriority="high"`. El clip
  reserva su proporción 12:5 y no descarga el MP4 con movimiento reducido.
  `reveal` solo en las secciones 2 y 4 (Novedades lleva precios, y DESIGN.md
  §Motion no anima precios).

### 5.2 Categoría (`/categoria/[slug]`)

**Objetivo:** recorrer las prendas de una categoría y sus subcategorías.

Secciones:

1. **Breadcrumb:** "Inicio / Hombre / Poleras".
2. **Encabezado:**
   - nombre en `title-editorial` (Bodoni);
   - `descripcion` en `lead` (si existe, como mucho 2 líneas);
   - número de productos ("32 prendas").
3. **Subcategorías:** chips pill con los hijos directos ("Manga corta", "Manga
   larga"). Con scroll horizontal en móvil.
4. **Filtro por talla** (`SizeFilter`, si el listado tiene más de una talla):
   - se pueden elegir varias; van en la URL (`?talla=m,38`);
   - cubre todo el listado, no solo la página actual, y pregunta a la API qué
     prendas tienen **stock ahora** en alguna de ellas. No se usan los datos del
     build porque la tienda no se publica al cambiar el stock;
   - la ficha se abre con la talla puesta si la prenda tiene una sola de las
     elegidas;
   - orden y "Ocultar agotados" quedan para después (como mucho 2 controles,
     Hick).
5. **`ProductGrid`** con `ProductCard`.
6. **Paginación.**
7. **Vacío:** "Todavía no hay prendas en esta categoría", con un enlace a la
   categoría padre o a novedades.

- **Datos:**
  - build: `GET /producto?categoria={slug}` con todas las páginas, que ya incluye
    las subcategorías;
  - ancestros para el breadcrumb: el árbol de categorías.
- **`getStaticPaths`:** se recorre el árbol completo (todos los niveles) y se
  pagina cada categoría.
- **UX:**
  - Jakob (grilla estándar);
  - Proximidad (nombre y precio pegados a su imagen);
  - Miller (pocos chips de subcategoría);
  - Fitts (toda la tarjeta clicable).
- **SEO:**
  - title "{Categoría} · NEEMA";
  - description desde `descripcion` o una plantilla ("Poleras para hombre en
    NEEMA. Pide por WhatsApp…");
  - JSON-LD `BreadcrumbList` y `CollectionPage`;
  - canonical a la página 1 si no hay número;
  - `rel="prev/next"` no es necesario.

### 5.3 Ficha de producto (`/producto/[slug]`): la página crítica

**Objetivo:** que la persona entienda la prenda, elija la variante correcta y la
agregue a la bolsa con confianza.

Composición en escritorio (galería de 7 columnas a la izquierda, panel de 5
columnas sticky a la derecha; en tablet, mitad y mitad desde 768 px):

1. **Breadcrumb** (encima, a todo el ancho).
2. **`ProductGallery`** (izquierda):
   - imágenes 4:5 en columna (escritorio) o un carrusel deslizable con indicador
     "1 / 5" (móvil);
   - se filtran por el color elegido: las de ese `opcionValorId` primero y luego
     las generales (`null`);
   - la primera imagen es `eager`;
   - al pulsar una imagen se abre a pantalla completa;
   - si el color no tiene fotos ni hay generales, se muestran las de otros
     colores con un aviso (DESIGN.md §ProductGallery).
3. **Panel de compra** (derecha, sticky):
   - `label` con la marca o la categoría;
   - nombre en `product-name` (Bodoni, el `h1`);
   - precio en `price-lg`: el de la variante elegida o "Desde Bs …" sin variante;
   - `VariantPicker`:
     - Color: muestras y "Color: Negro";
     - Talla: chips, agotadas tachadas;
     - "Guía de tallas";
   - `LiveAvailability`: "Disponible" / "Agotado" / "Consultando…";
   - `AddToBag`: "Agregar a la bolsa";
   - la nota "Pago coordinado por WhatsApp", en `caption`.
4. **Detalle** (debajo del panel o de la galería):
   - `descripcion` y `especificaciones` como lista de definición (Material,
     Composición, Cuidado…);
   - un acordeón si hay más de 3 bloques.
5. **También te puede gustar:** hasta 4 productos de la misma sección (Mujer,
   Hombre…), del build: primero los disponibles y, entre ellos, los de categoría
   más cercana.

**Comportamiento:**

- **Estado en la URL:** `?color=<id o slug del valor>&talla=<valor>`. Una ficha
  compartida abre con esa variante elegida.
- **Selección inicial:**
  - se elige el primer color con alguna variante disponible;
  - si se llega con talla y sin color, y el color sugerido está agotado en ella,
    se sugiere el primero que la tiene;
  - la talla no se preselecciona salvo que sea única (evita pedir una talla
    equivocada).
- **Variante resuelta:** `variantes.find(v => v.valoresIds` coincide con los
  valores elegidos en el orden de `opciones`).
- **Producto sin opciones o con una sola opción:** el selector se adapta
  (solo talla, solo color o ninguno).
- **Al hidratar:**
  - se consulta en vivo y se actualizan el precio y la disponibilidad de todas
    las variantes;
  - los cambios se anuncian con `aria-live`;
  - si la API no responde, quedan los valores del build y la salida a WhatsApp.
- **Al agregar:** se guarda la línea en la bolsa y se abre el `BagDrawer`.
- **Talla agotada seleccionada:** el botón principal cambia a "Consultar por
  WhatsApp", que envía un mensaje preguntando por esa variante.
- **Producto agotado en todas sus variantes:** "Consultar por WhatsApp" desde
  el principio, sin pedir que se elija talla (no hay nada que agregar).

**Datos:**

- build: `GET /producto/:slug` de cada producto, más el árbol para el breadcrumb;
- en vivo: BACKEND §3.

**UX:**

- Fitts (CTA grande y fijo en móvil);
- Hick (primero color, luego talla);
- Von Restorff (un solo botón negro);
- Ley de Tesler (la complejidad de variantes la absorbe el selector, no la
  persona);
- Doherty (precio y estado inmediatos con el valor del build; en vivo, debajo de
  400 ms o con una etiqueta discreta).

**SEO:**

- title "{Producto} · NEEMA";
- description a partir de los primeros 155 caracteres de la `descripcion`;
- `og:image` con la primera imagen;
- JSON-LD `Product` con `offers` (`AggregateOffer` con `lowPrice` y `highPrice`
  en BOB, y `availability` según el `disponible` del build);
- `BreadcrumbList`.

### 5.4 Novedades (`/novedades`)

- Lo mismo que la categoría, con el filtro por talla, pero con todos los
  productos en orden DESC.
- Encabezado "Novedades" en Bodoni.
- Es el destino de "Ver colección" del hero.

### 5.5 Búsqueda (`/buscar?q=`)

**Objetivo:** encontrar una prenda por nombre, marca, categoría, color o talla.

- Campo de búsqueda grande (16 px como mínimo y `type="search"`); la búsqueda se
  lanza al enviar y, con debounce de 300 ms, al escribir.
- **Resultados en vivo** (isla) con `GET /producto?search=…`, en la misma grilla.
  Las portadas livianas salen de `/fotos.json` ([ADR 0003](adr/0003-fotos-livianas-en-el-build.md)).
- El estado va en la URL (`?q=`), así que se puede compartir y el botón atrás
  funciona.
- **Estados:**
  - sin término: categorías raíz como sugerencia;
  - cargando: skeleton de grilla;
  - sin resultados: "No encontramos «…»", con sugerencias de categorías;
  - error: reintentar.
- Los resultados cargan de 24 en 24 con "Ver más prendas".
- `noindex` y fuera del sitemap, porque las páginas de resultados no se indexan.

### 5.6 Bolsa (`BagDrawer` + `/bolsa`)

**Objetivo:** revisar lo elegido y enviar el pedido por WhatsApp.

- El drawer es el principal. `/bolsa` es el respaldo a pantalla completa (enlace
  directo, sin JS en el drawer) y muestra el mismo contenido.
- **Contenido:**
  - líneas (miniatura, nombre, "Color · Talla", precio, cantidad, quitar);
  - subtotal;
  - nota de pago;
  - "Pedir por WhatsApp".
- **Persistencia:** nanostores con `@nanostores/persistent`, clave `neema-bolsa`.
  La línea guarda:
  - `varianteId`, `productoSlug`, `nombre`;
  - los valores elegidos (texto);
  - `sku`, `precio` (el visto), `imagenUrl`, `miniaturaUrl` y `cantidad`.
- **Al pulsar "Pedir por WhatsApp":**
  1. Se revalidan en vivo los precios y la disponibilidad de todas las líneas.
  2. Si algo cambió (precio distinto, agotado o ya no existe), se marca en su
     línea y se pide confirmar: "Actualizamos 1 producto. Revisa tu bolsa".
  3. Se arma el mensaje y se abre `https://wa.me/{PUBLIC_WHATSAPP_NUMBER}?text=…`
     en una pestaña nueva.
  4. La bolsa **no** se vacía sola. Se ofrece "Vaciar bolsa" con confirmación,
     porque la persona puede volver a ajustar.
- **Mensaje** (texto plano, legible por quien atiende):

  ```
  Hola NEEMA, quiero hacer este pedido:

  1. Polera Básica — Negro / M — x2 — Bs 298,00
     SKU: POLBAS01-NEG-M
  2. Jean Recto — Azul / 40 — x1 — Bs 350,00
     SKU: JEAREC01-AZU-40

  Total: Bs 648,00
  ¿Me confirman la disponibilidad y la forma de pago?
  ```

- **Si la API no responde al revalidar:** se envía igual con la nota "precios por
  confirmar". Nunca se bloquea el pedido.
- **UX:**
  - Efecto de tendencia a la meta (el subtotal y el CTA siempre visibles);
  - Peak-End (al agregar se abre el drawer con confirmación clara; al pedir, la
    transición a WhatsApp es inmediata);
  - Zeigarnik (la bolsa persiste y el contador recuerda que hay algo pendiente).

### 5.7 Nosotros, contacto y 404

- **Nosotros:**
  - texto editorial en `measure`, de 1 a 3 imágenes;
  - titular en Bodoni;
  - estática, el contenido vive en el repo (Markdown o content collection).
- **Contacto:**
  - WhatsApp (botón principal), Instagram, horario, ciudad y zonas de entrega, y
    la política de cambios;
  - Instagram, horario, ubicación, entregas y cambios salen de
    `src/lib/tienda.ts`; lo que está en `null` no se muestra;
  - sin formulario: el canal es WhatsApp.
- **404:**
  - "No encontramos esta página", un buscador y los enlaces a novedades y a las
    categorías raíz;
  - un producto que ya no existe cae aquí hasta el próximo rebuild. Si la ficha
    detecta en vivo que el producto se retiró, muestra "Esta prenda ya no está
    disponible" y productos similares.

## 6. Leyes de UX y dónde se aplican

| Ley                           | Aplicación                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------------- |
| Jakob                         | Header, grilla, ficha y bolsa con patrones conocidos de e-commerce                      |
| Hick / Sobrecarga de opciones | Una acción principal por vista; como mucho 2 controles de filtro; color antes que talla |
| Fitts                         | Tarjeta clicable completa, CTA de 48–52 px, barra fija en móvil, áreas de 44 px         |
| Miller                        | 6–7 categorías raíz como mucho en el header                                             |
| Proximidad / Región común     | Nombre y precio pegados a su imagen; panel de compra agrupado                           |
| Von Restorff                  | Un solo botón negro por pantalla                                                        |
| Posición en serie             | Lo importante al inicio y al final del home y de los menús                              |
| Doherty (< 400 ms)            | Valores del build al instante; consulta en vivo con etiqueta discreta                   |
| Tesler                        | El selector resuelve la variante; la persona solo elige color y talla                   |
| Tendencia a la meta           | Subtotal y CTA siempre visibles en la bolsa                                             |
| Peak-End                      | Confirmación clara al agregar y paso inmediato a WhatsApp                               |
| Zeigarnik                     | La bolsa persiste entre visitas, con contador                                           |
| Estética-Usabilidad           | La calidad visual sostiene la confianza en una tienda sin checkout                      |

## 7. Orden sugerido de construcción

1. Tokens y fuentes en `global.css`, marca en `src/assets/brand`, `BaseLayout`,
   `SiteHeader` y `SiteFooter`.
2. Capa de datos (`lib/api.ts`, tipos y servicios) contra la API real.
3. Categoría y `ProductCard`/`ProductGrid`.
4. Ficha con `VariantPicker` y `LiveAvailability`.
5. Bolsa y WhatsApp.
6. Inicio, novedades y búsqueda.
7. Nosotros, contacto, 404, SEO (JSON-LD y OG) y la pasada de accesibilidad y
   rendimiento.
