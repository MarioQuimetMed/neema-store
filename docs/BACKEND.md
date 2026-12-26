# Backend: contrato del catálogo público y cambios propuestos

La tienda consume el catálogo público de `neema-backend` (NestJS, en Render).
Este documento recoge lo que **ya existe**, cómo lo usa la tienda y el estado de
lo que se pidió agregar. Los cambios al backend se hacen en su repo y siguen sus
estándares (`neema-backend/docs/standards/api.md`).

- Módulo: `neema-backend/src/modules/tienda/catalogo-publico/`
- Estándar: `neema-backend/docs/standards/api.md` §"Catálogo web"
- Modelo de datos: `neema-backend/docs/diagrams/database/diagrama.dbml`
- Colección Bruno: `neema-backend/docs/bruno/Catalogo publico/`
- Decisiones relacionadas: ADR 0002 (guards globales y `@Public()`), ADR 0010
  (imágenes en R2) y ADR 0012 (Kardex; la tienda solo publica disponibilidad
  booleana).

## 1. Convenciones generales

- **Base URL:** `PUBLIC_API_URL` (dev `http://localhost:3000/api`). Prefijo global
  `/api`, sin versión.
- **Sin autenticación:** el controlador entero es `@Public()`. Los visitantes no
  tienen cuenta.
- **Respuesta envuelta:** `{ statusCode, message, data }`. El cliente
  desempaqueta `data`.
- **Paginado:** `data = { data: T[], meta: { page, limit, itemCount, pageCount,
hasPreviousPage, hasNextPage } }`. Parámetros `page` (1), `limit` (10, máximo 50) y `order` (`ASC` | `DESC`).
- **Error:** `{ statusCode, message, error, timestamp, path }`, con `message` en
  español (el primer error de validación si es 400). Un slug inexistente da 404.
- **Precios:** `number` en BOB (el DTO convierte el `decimal(12,2)`). El precio
  efectivo de una variante es `variante.precio ?? producto.precio_base`, y ya
  viene resuelto.
- **Imágenes:** URL pública de R2 (`R2_PUBLIC_URL + clave`), WebP, JPEG o PNG de
  hasta 5 MB.
- **Visibilidad**, que resuelve el backend:
  - categorías activas cuya rama completa está activa;
  - productos `ACTIVO` con al menos una variante activa cuyos valores están
    activos;
  - las imágenes ligadas a un color oculto se filtran.
- **Disponibilidad:** `disponible = true` si la variante tiene stock (`cantidad >
0`) en algún almacén activo. Un producto está disponible si alguna variante lo
  está. **Nunca** se exponen cantidades, costos ni datos internos.

## 2. Endpoints existentes

### `GET /api/catalogo/categoria`

El árbol de categorías visibles, de hasta 3 niveles (Hombre › Poleras › Manga
corta). Viene ordenado por `orden` y luego por `nombre`.

```ts
interface CategoriaPublica {
  id: number;
  nombre: string;
  slug: string; // único en todo el catálogo
  descripcion: string | null;
  hijos: CategoriaPublica[];
}
// data: CategoriaPublica[]   (las raíces)
```

DTO: `dto/response/categoria-publica-response.dto.ts`.

### `GET /api/catalogo/producto`

Listado paginado de tarjetas. Por defecto muestra primero los más nuevos
(`order=DESC`, por id).

| Query       | Tipo            | Notas                                                                                                     |
| ----------- | --------------- | --------------------------------------------------------------------------------------------------------- |
| `page`      | int ≥ 1         | Por defecto 1                                                                                             |
| `limit`     | 1–50            | Por defecto 10                                                                                            |
| `order`     | `ASC` \| `DESC` | Por defecto `DESC`                                                                                        |
| `categoria` | slug (≤ 140)    | **Incluye las subcategorías**. Un slug desconocido da 404                                                 |
| `search`    | texto (≤ 100)   | Todas las palabras, en nombre, marca, categoría, color o talla; sin distinguir tildes, plurales ni género |
| `talla`     | ids (≤ 20)      | Ids de valores de talla separados por comas: productos con stock en alguna                                |

```ts
interface ProductoResumen {
  id: number;
  nombre: string;
  slug: string;
  marca: string | null;
  categoria: { nombre: string; slug: string };
  precioDesde: number;
  precioHasta: number;
  disponible: boolean;
  imagenUrl: string | null; // portada: primero las imágenes generales
  // De sus variantes visibles, con o sin stock; `orden` es dentro del grupo.
  tallas: { id: number; valor: string; grupo: string; orden: number }[];
  colores: { id: number; valor: string; colorHex: string | null }[]; // ídem, en orden
}
// data: { data: ProductoResumen[], meta: PageMeta }
```

DTO: `dto/request/listar-producto-publico.dto.ts` y
`dto/response/producto-publico-resumen-response.dto.ts`.

### `GET /api/catalogo/producto/:slug`

La ficha completa.

```ts
interface ProductoPublico {
  id: number;
  nombre: string;
  slug: string;
  marca: string | null;
  descripcion: string | null;
  especificaciones: Record<string, string> | null; // material, composición, lavado…
  guiaTallas: string | null; // texto o URL de imagen
  categoria: { nombre: string; slug: string };
  precioDesde: number;
  precioHasta: number;
  disponible: boolean;
  opciones: {
    id: number;
    codigo: string; // "COLOR" | "TALLA"
    nombre: string;
    grupo: string; // "GENERAL" en colores; "US", "EU", "ALFA"… en tallas
    valores: { id: number; valor: string; colorHex: string | null }[]; // solo los usados por variantes visibles
  }[];
  variantes: {
    id: number;
    sku: string;
    disponible: boolean;
    precio: number;
    valoresIds: number[]; // un id por opción, en el orden de `opciones`
  }[];
  imagenes: {
    url: string;
    textoAlternativo: string | null;
    opcionValorId: number | null; // null = general; si no, la del color
  }[];
}
```

DTO: `dto/response/producto-publico-response.dto.ts`.

### `GET /api/catalogo/variante?ids=12,13,40`

Precio efectivo y disponibilidad actuales de hasta 50 variantes (ids separados
por comas; los repetidos se ignoran). Las variantes que ya no son visibles **no
vienen**: la tienda las trata como "ya no disponible". Sin `Cache-Control`, para
que la bolsa vea el stock del momento.

```ts
interface VarianteEnVivo {
  id: number;
  precio: number;
  disponible: boolean;
}
// data: VarianteEnVivo[]
```

DTO: `dto/request/listar-variante-publica.dto.ts` y
`dto/response/variante-publica-response.dto.ts`. En la tienda:
`src/lib/en-vivo.ts` (parte en lotes de 50 si hiciera falta).

### `POST /api/tienda/publicacion` (admin)

"Publicar tienda": el backend llama al deploy hook de Cloudflare
(`STORE_DEPLOY_HOOK_URL`, secreta) para que un build nuevo tome los cambios del
catálogo. Solo ADMIN y la llama el panel de administración, no la tienda.
Responde 202 si Cloudflare acepta; 503 si no hay hook configurado; 502 si
Cloudflare falla; 429 si se pide más de una vez por minuto; 409 si la tienda ya
está al día.

### `GET /api/tienda/publicacion` (admin) y `/publicacion.json`

Cada build de la tienda publica `/publicacion.json` con
`{ catalogoLeidoEn: string | null }`: la fecha ISO en que empezó a leer el
catálogo (`null` con datos de ejemplo). El backend lo lee desde `STORE_URL` y lo
compara con el último cambio del catálogo en la auditoría; así el panel sabe si
hay algo que publicar. Se sirve con `Cache-Control: no-store` (`public/_headers`).

## 3. Cómo los usa la tienda

La estrategia está en [ADR 0001](adr/0001-estatico-con-islas-en-vivo.md): páginas
estáticas más islas en vivo para el precio y la disponibilidad.

| Momento                    | Endpoint                                | Para qué                                                           |
| -------------------------- | --------------------------------------- | ------------------------------------------------------------------ |
| Build                      | `GET /categoria`                        | Menú, rutas `/categoria/[slug]`, breadcrumbs (ancestros por árbol) |
| Build                      | `GET /producto?limit=50&page=n` (todas) | Rutas `/producto/[slug]` y listados por categoría                  |
| Build                      | `GET /producto/:slug` (cada producto)   | Contenido de la ficha (texto, opciones, imágenes, JSON-LD)         |
| En vivo (ficha)            | `GET /variante?ids=` (las de la ficha)  | Precio y disponibilidad actuales por variante                      |
| En vivo (bolsa, al abrir)  | `GET /variante?ids=` (todas las líneas) | Revalidar precio y disponibilidad antes de WhatsApp                |
| Al cambiar el catálogo     | `POST /tienda/publicacion` (admin)      | Rebuild de la tienda con los productos y textos nuevos             |
| En vivo (filtro por talla) | `GET /producto?categoria=…&talla=…`     | Prendas con stock ahora en esas tallas                             |
| En vivo (`/buscar`)        | `GET /producto?search=…`                | Búsqueda (no se puede prerenderizar)                               |

Las llamadas desde el navegador son GET públicos **sin** `credentials` (el
`fetch` por defecto no envía cookies a otro origen).

> `PUBLIC_USE_MOCKS=true` sirve mientras el backend no tenga productos. Con
> catálogo real se pone en `false`, en local y en Cloudflare.

## 4. Cambios pedidos al backend

Estado al 2026-12-06:

| #   | Cambio                               | Estado                                                              |
| --- | ------------------------------------ | ------------------------------------------------------------------- |
| 4.1 | CORS para la tienda                  | Listo en código; falta cargar los orígenes en Render                |
| 4.2 | Deploy hook                          | Hecho como botón manual "Publicar tienda" (ver abajo)               |
| 4.3 | Precio y disponibilidad de variantes | **Hecho** y en uso en la ficha y la bolsa                           |
| 4.4 | Listado de slugs para el build       | Pospuesto: con pocos productos basta paginar                        |
| 4.5 | Tarjeta más rica                     | **Hechos** los colores; la segunda imagen, pospuesta                |
| 4.6 | Orden y filtros del listado          | **Hecho** el filtro por talla; orden y color, descartados por ahora |
| 4.7 | Imagen de categoría                  | Pospuesto                                                           |
| 4.8 | Cache-Control                        | Descartado: Render no tiene CDN y la bolsa vería stock con atraso   |

Lo que sigue es la propuesta original de cada punto, como referencia.

Por prioridad. Cada uno respeta las convenciones del backend:

- rutas en español, singular y kebab-case;
- `@Public()`;
- schema Zod en `dto/request`;
- clase de respuesta propia en `dto/response`;
- actualizar Bruno y `api.md`.

### 4.1 CORS para la tienda (requerido)

- Agregar a `CORS_ORIGINS` los orígenes `http://localhost:4321` (dev), el de la
  preview de Cloudflare Pages y el dominio de producción.
- Lo exigen las islas en vivo y `/buscar`, que llaman a la API desde el
  navegador. Las peticiones del build no pasan por CORS.
- Son GET públicos sin cookies, así que la tienda llama **sin**
  `credentials: 'include'`.

### 4.2 Deploy hook al cambiar el catálogo (requerido)

Un producto nuevo, un cambio de texto, de imágenes o de categorías solo aparece
en la tienda tras un rebuild.

- Variable `STORE_DEPLOY_HOOK_URL` (opcional; sin ella no se hace nada).
- Se hace un `POST` a esa URL, **con debounce** (por ejemplo 2 minutos desde el
  último cambio), cuando:
  - un producto pasa a `ACTIVO` o deja de estarlo, o cambia su nombre, slug,
    descripción, especificaciones, guía de tallas o categoría;
  - cambian sus imágenes;
  - se crea, edita, mueve o desactiva una categoría;
  - se activa o desactiva una variante o un valor de opción.
- **No** hace falta para el precio ni el stock: la tienda los consulta en vivo.
- Se dispara después del commit y no bloquea la operación del admin. Si falla,
  queda en el log.
- Alternativa sin código en el backend: un botón "Publicar tienda" en el admin
  que llame al hook.

> **Implementado así:** botón manual. El backend expone
> `POST /api/tienda/publicacion` (la URL del hook es secreta y no puede ir en el
> frontend del admin). El botón está en el Panel de `neema-frontend` y se bloquea
> si no hay cambios. El disparo automático queda para después. Pendiente:
> `STORE_DEPLOY_HOOK_URL` y `STORE_URL` en Render.

### 4.3 Precio y disponibilidad de varias variantes (recomendado)

`GET /api/catalogo/variante?ids=12,13,40` (máximo 50 ids).

```ts
// data:
{
  id: number;
  precio: number;
  disponible: boolean;
}
[];
// Las variantes que ya no son visibles no vienen:
// la tienda las trata como "ya no disponible".
```

- La usan la ficha (los ids de sus variantes) y la bolsa al pedir (todas sus
  líneas) **en una sola petición**, sin descargar fichas completas.
- Respuesta mínima y barata: reutiliza `ExistenciaService.disponibles()` y el
  cálculo del precio efectivo.
- Schema de query: `ids` como lista de enteros separada por comas.

### 4.4 Listado de slugs para el build (recomendado)

`GET /api/catalogo/producto/slug`. Es una ruta estática, así que se declara
antes de `producto/:slug`.

```ts
// data:
{
  slug: string;
  categoriaSlug: string;
  actualizadoEn: string; /* ISO */
}
[];
```

- Alimenta `getStaticPaths` y el `lastmod` del sitemap en una sola petición, en
  vez de paginar de 50 en 50.
- Si se prefiere no reservar la palabra `slug` como slug de producto, la ruta
  alternativa es `GET /api/catalogo/slug-producto`.

### 4.5 Tarjeta más rica (opcional)

> **Hechos los colores** (con `id`). La segunda imagen sigue pospuesta.

Agregar a `ProductoResumen`:

```ts
colores: {
  valor: string;
  colorHex: string | null;
}
[]; // valores visibles de COLOR, en orden
imagenSecundariaUrl: string | null; // segunda imagen general, para el hover
```

- Muestras de color bajo la tarjeta y fundido a la segunda imagen (DESIGN.md
  §ProductCard).

### 4.6 Orden y filtros del listado (opcional, fase 2)

> **Hecho solo el filtro por talla**, con ids de valor (`?talla=201,213`): el
> código se repite entre sistemas (US, EU…). El resto sigue sin hacerse.

- `orden=recientes|precio-asc|precio-desc`: hoy solo se ordena por id.
- `disponible=true`: ocultar agotados.
- `talla=<codigo>` y `color=<codigo>`: filtros por valor de opción.
- Solo tiene sentido cuando el catálogo crezca. Con pocas decenas de productos
  por categoría, el filtrado se hace en el navegador sobre los datos del build
  (Hick: pocos filtros).

### 4.7 Imagen y orden editorial de categoría (opcional, requiere migración)

- `imagen_clave` / `imagen_url` en `categoria`, expuestos como `imagenUrl` en
  `CategoriaPublica`, para los bloques editoriales del home ("Hombre", "Mujer").
- Mientras tanto, el home usa la portada del producto más nuevo de cada
  categoría raíz.

### 4.8 Cache-Control en los GET públicos (opcional)

- `Cache-Control: public, max-age=60` en `/catalogo/*`. Reduce la carga en
  Render si varios visitantes consultan la misma ficha.

## 5. Riesgos y notas

- **Render dormido (plan free):** la primera petición tras un periodo inactivo
  puede tardar de 30 a 60 s.
  - Las páginas no dependen de ello, porque son estáticas.
  - Las islas muestran el valor del build y, pasados 6 s, la salida honesta
    hacia WhatsApp (DESIGN.md §LiveAvailability).
  - Si molesta, un ping periódico (cron de Cloudflare) mantiene el servicio
    despierto en horario comercial.
- **Build contra Render:** el build de Cloudflare pide todo el catálogo. Si Render
  está dormido, el primer request puede agotar el tiempo, así que el cliente del
  build reintenta con espera.
- **Sin reserva de stock:** el pedido por WhatsApp no aparta unidades. La tienda
  confirma manualmente ([ADR 0002](adr/0002-pedido-por-whatsapp.md)).
- **Sin breadcrumb completo en la ficha:** el producto solo trae su categoría
  directa. Los ancestros se resuelven con el árbol de `/categoria` en el build.
