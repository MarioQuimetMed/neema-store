# REFERENCES.md: fuentes de diseño

Las fuentes que guían el diseño de la tienda, qué se tomó de cada una y qué se
descartó. Las referencias **guían, no se copian**: la identidad es la de NEEMA.

Estados posibles:

- **Consultada:** se leyó y se usó.
- **No accesible:** se intentó y no se pudo leer; no se inventa su contenido.
- **Pendiente:** sugerida para explorar.

Última revisión: 2026-12-26.

## 1. Marca (fuente primaria)

| Fuente                                                                                | Estado     |
| ------------------------------------------------------------------------------------- | ---------- |
| `neema-frontend/DESIGN.md` §1–§3, §12–§13                                             | Consultada |
| `neema-frontend/docs/adr/0012-identidad-de-marca-monocromatica.md`                    | Consultada |
| `neema-frontend/src/assets/brand/*` (logo original, wordmark, monograma)              | Consultada |
| `neema-frontend/src/index.css` (tokens)                                               | Consultada |
| `neema-frontend/docs/REFERENCES.md` (therow.com como referencia de navegación sobria) | Consultada |

**Tomado:**

- la paleta monocroma (negro firma, marfil, piedra, grafito, gris cálido);
- Geist con Bodoni Moda y Geist Mono;
- las reglas del logo;
- la ausencia de acento de color;
- la curva de movimiento `cubic-bezier(0.2, 0, 0, 1)`;
- la voz (tuteo, neutro en género) y el formato `Bs 1.250,50`.

**Adaptado para la tienda:**

- la tipografía grande y Bodoni con más presencia (el admin prohíbe "tipografía
  de marketing"; aquí es una vitrina);
- radio 0 en las fotos y pill en los botones;
- más espacio entre secciones;
- solo tema claro.

## 2. Laws of UX: <https://lawsofux.com/es/>

**Estado:** consultada (30 leyes).

**Tomado:** las leyes aplicables al e-commerce y dónde se aplican, en
[`PAGES.md` §6](PAGES.md#6-leyes-de-ux-y-dónde-se-aplican):

- Jakob, Hick y Sobrecarga de opciones, Fitts, Miller;
- Proximidad, Región común y Semejanza;
- Von Restorff, Posición en serie, Doherty, Tesler;
- Tendencia a la meta, Peak-End, Zeigarnik, Estética-Usabilidad.

**Descartado por poco aplicable:** Parkinson, Paradoja del usuario activo, Flow y
Sesgo cognitivo (como regla de diseño).

## 3. Vercel Web Interface Guidelines: <https://vercel.com/design/guidelines>

**Estado:** consultada.

**Tomado** (reflejado en DESIGN.md, §Motion y §Accesibilidad, y en PAGES.md):

- el estado en la URL (color, talla, página, búsqueda);
- foco visible con `:focus-visible`; el header sticky no tapa el foco
  (`scroll-margin-top`);
- áreas táctiles de 24 px como mínimo y 44 px en móvil; inputs de 16 px o más
  en móvil;
- navegación con `<a>`, nunca con botones;
- `aria-live` para los cambios asíncronos;
- skeletons con la forma exacta, que aparecen tras unos 300 ms;
- animar solo `transform` y `opacity`, nunca `transition: all`, y respetar
  `prefers-reduced-motion`;
- preload solo de la imagen principal, el resto lazy, con dimensiones explícitas;
- `tabular-nums` en los precios; moneda con 0 o 2 decimales, sin mezclar;
- `overscroll-behavior: contain` en el drawer;
- `translate="no"` en la marca; el carácter `…`;
- ninguna pantalla sin salida; estados vacío, error y denso diseñados;
- `theme-color` igual al fondo.

**Descartado:** las reglas de copy específicas de Vercel (Title Case en los
botones, "&" en vez de "y"), porque no aplican al español.

## 4. Apple DESIGN.md (tercero): <https://www.shadcn.io/design/apple/raw>

**Estado:** consultada. Es una interpretación **no oficial** del estilo de
marketing de Apple, publicada por shadcn.io.

**Tomado como principio, no como valor:**

- la fotografía y el producto como protagonistas, con mucho aire;
- la jerarquía tipográfica marcada (display grande frente a un cuerpo de
  16–17 px);
- botones pill y un solo estilo de acción principal;
- sin sombras en tarjetas; borde hairline `rgba(0,0,0,.08)`;
- barra sticky con fondo semiopaco y blur leve;
- áreas táctiles de 44 px;
- contenedor de 1440 px como máximo.

**Descartado:**

- el acento azul (`#0066cc` / `#0071e3`): NEEMA no tiene acento;
- SF Pro: NEEMA usa Geist y Bodoni;
- las alternancias de bloques claros y oscuros en toda la página: aquí son como
  mucho dos bloques negros por página.

## 5. Apple Human Interface Guidelines: <https://developer.apple.com/design/human-interface-guidelines/design-principles>

**Estado:** no accesible. La página se arma con JavaScript y la lectura
automática solo obtuvo el título. **No se usó su contenido.** Está pendiente de
leerla manualmente y, si aporta algo, documentarlo aquí.

## 6. Formato DESIGN.md (Google Labs): <https://github.com/google-labs-code/design.md>

**Estado:** consultada (versión `alpha` del formato).

**Tomado:**

- front matter YAML con los grupos de tokens (`colors`, `typography`,
  `rounded`, `spacing`, `motion`, `components`);
- secciones `##` en el orden del estándar.

**Lint opcional:**

```
npx -p @google/design.md designmd lint DESIGN.md
npx -p @google/design.md designmd export --format css-tailwind DESIGN.md
```

(En Windows se usa `npx -p`, porque `npx design.md` puede no resolverse.)

## 7. Pendientes para inspiración visual

Para explorar antes de diseñar el hero y la ficha. No se calca ningún sitio.

| Fuente                                                                                             | Para qué                                            | Estado                    |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------- |
| [therow.com](https://www.therow.com)                                                               | Navegación sobria, campaña a sangre                 | Consultada desde el admin |
| [siteinspire.com/websites/category/minimal](https://www.siteinspire.com/websites/category/minimal) | Composición minimalista                             | Pendiente                 |
| [awwwards.com](https://www.awwwards.com) (categoría fashion)                                       | Fichas y home editoriales                           | Pendiente                 |
| [mobbin.com](https://mobbin.com)                                                                   | Patrones reales de ficha, selector de talla y bolsa | Pendiente                 |
| [land-book.com](https://land-book.com)                                                             | Estructura de home                                  | Pendiente                 |

Las capturas que se tomen se guardan en `docs/references/` con el nombre del
sitio y la fecha, y aquí se anota qué se toma de cada una.

## 8. Diseño de e-commerce para ropa

**Estado:** consultadas. Lo aprovechable está combinado, con palabras propias y
con la fuente de cada regla, en
[`books/ecommerce-ropa.md`](books/ecommerce-ropa.md): Baymard, Nielsen Norman,
checkout-page, Medusa, finsilabs, WooCommerce, un análisis de UNIQLO y un sistema
de diseño de una marca de ropa.

**Descartado:** pago en línea, cupones, cuentas, reseñas, sellos de envío y
devoluciones, urgencia de stock y la identidad visual de otras marcas. El detalle
está en la misma guía.
