# Diseño de e-commerce para ropa: 38 reglas para NEEMA

Guía de consulta y lista de control para diseñar y auditar la tienda. Combina
varias fuentes (al final), escritas con palabras propias y adaptadas a NEEMA:
catálogo público, pedido por WhatsApp y sin pago en línea.

**Relación con las reglas de NEEMA:** [`DESIGN.md`](../../DESIGN.md) y
[`PAGES.md`](../PAGES.md) son el punto de partida, no un límite. Donde una fuente
propone algo mejor, está en
[Reglas de NEEMA que conviene cambiar](#reglas-de-neema-que-conviene-cambiar),
con la opción recomendada. Un cambio se aplica cuando la tienda lo aprueba y
queda escrito en `DESIGN.md`.

Cada regla lleva:

- **Definición:** qué dice la regla.
- **Cuándo:** dónde se aplica.
- **Señal de fallo:** cómo notar que no se cumple.
- **Arreglo:** qué hacer.
- **NEEMA:** `Ya definido`, `En parte` o `Nuevo`, según lo que dicen hoy
  `DESIGN.md` y `PAGES.md`. No indica si el código lo cumple: eso lo dice la
  auditoría.
- **Fuente:** el código entre corchetes remite a la tabla del final.

---

## Reglas de NEEMA que conviene cambiar

Propuestas, todavía sin aprobar. Van de mayor a menor beneficio frente a lo que
cuestan.

| #   | Hoy                                                                  | Recomendado                                                                                               | Por qué                                                                                        | Qué implica                                                                      |
| --- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| A   | En el celular, la búsqueda está dentro del menú                      | Una lupa siempre visible arriba, junto a la bolsa                                                         | Quien ya sabe qué quiere no debería abrir un menú para encontrar el buscador [MD]              | **Hecho** (2026-12-26)                                                           |
| B   | Ver la foto a pantalla completa es opcional                          | Obligatorio en la ficha                                                                                   | Es lo más cercano a tocar la tela [NN], [MD]                                                   | **Hecho** (2026-12-26)                                                           |
| C   | No hay lugar para la talla y la estatura de quien modela             | Una línea fija junto al selector de talla                                                                 | Ayuda con la duda principal al comprar ropa [BY-tallas]                                        | Un campo nuevo en el panel y el backend. Mientras tanto, en las especificaciones |
| D   | Los primeros controles del listado serían orden y "Ocultar agotados" | Orden y un botón "Filtros" que empiece por **talla**, y que muestre solo prendas disponibles en esa talla | "Lo que hay en mi talla" acota mejor que ocultar lo agotado del todo [BY-filtro], [FL-filtros] | Tienda y backend. Desde unas 50 prendas; antes no hace falta                     |
| E   | Los colores en la tarjeta son opcionales                             | Mostrarlos cuando la prenda tiene más de un color                                                         | Evita descartar una prenda porque la foto está en otro color [DS]                              | Tienda y backend (`BACKEND.md` §4.5)                                             |

**Más adelante:** un video corto de la prenda en movimiento. Muestra la caída
mejor que una foto [CP-fotos], pero pide grabar cada prenda y guardar videos en
el panel. Rinde más empezar por las fotos y las medidas.

### Donde la regla de NEEMA es mejor

Las fuentes proponen otra cosa, y conviene quedarse con lo actual:

| Tema                     | Otras fuentes                       | NEEMA                                | Por qué se mantiene                                                    |
| ------------------------ | ----------------------------------- | ------------------------------------ | ---------------------------------------------------------------------- |
| Talla agotada            | No se puede elegir [FL-ficha], [MD] | Se elige para consultar por WhatsApp | Convierte un "no hay" en una conversación                              |
| Botón sin talla elegida  | Apagado [MD]                        | Activo, y avisa "Elige una talla"    | Un botón apagado no explica qué falta                                  |
| Listados largos          | Carga infinita en moda [MD]         | Páginas numeradas                    | Se puede volver al mismo punto y llegar al pie de página               |
| Agregar desde la tarjeta | Botón de agregado rápido [DS]       | La tarjeta solo lleva a la ficha     | En ropa hay que elegir talla: el botón sumaría un paso, no lo quitaría |
| Foto de producto         | Cuadrada [UQ]                       | Vertical 4:5                         | Un cuerpo entero entra mejor en vertical                               |
| Identidad                | Inter o Helvetica, rojo, negro puro | Geist, Bodoni, marfil y negro firma  | Es la marca de NEEMA; copiar otra no mejora la compra                  |

---

## Fotografía

### 1. La prenda primero

**Definición:** La interfaz se retira para que se vea la ropa. Lo primero que se nota es la prenda; después la marca, el precio y el botón.
**Cuándo:** Todas las páginas.
**Señal de fallo:** Llaman más la atención un color, un adorno o una animación que la foto.
**Arreglo:** Quitar decoración, agrandar la foto y dejar aire alrededor.
**NEEMA:** Ya definido (principio 1).
**Fuente:** [DS], [UQ]

### 2. La prenda, puesta en una persona real

**Definición:** Ver la ropa en un cuerpo permite calcular el largo, la caída y el ajuste. Un maniquí o una prenda extendida no lo muestran igual.
**Cuándo:** Galería de la ficha y, si se puede, portada de la tarjeta.
**Señal de fallo:** Todas las fotos son de la prenda doblada, colgada o recortada.
**Arreglo:** Al menos una foto de cuerpo entero por prenda. Mejor si hay más de un tipo de cuerpo.
**NEEMA:** Nuevo. Depende de las fotos que se suban.
**Fuente:** [BY-modelo], [BY-5]

### 3. Una foto sin arreglos de estilo

**Definición:** Las prendas metidas en el pantalón, remangadas o tapadas por una chaqueta esconden cómo son en realidad.
**Cuándo:** Galería de la ficha.
**Señal de fallo:** No se puede saber dónde termina la polera o cómo es la cintura.
**Arreglo:** Incluir una foto con la prenda suelta y completa, sin nada que la tape.
**NEEMA:** Nuevo. Depende de las fotos.
**Fuente:** [BY-modelo]

### 4. Poder acercarse a la tela

**Definición:** Quien compra en línea no puede tocar. La foto ampliable reemplaza una parte de ese gesto.
**Cuándo:** Galería de la ficha.
**Señal de fallo:** Al tocar la foto no pasa nada, o se amplía borrosa.
**Arreglo:** Permitir verla a pantalla completa e incluir una foto cercana de la tela, la costura o el estampado.
**NEEMA:** La pantalla completa ya está (`DESIGN.md` §ProductGallery). La foto cercana de la tela depende de las fotos que se suban.
**Fuente:** [NN], [MD]

### 5. Fotos parejas

**Definición:** Una grilla se ve profesional cuando sus fotos comparten proporción, luz, fondo, encuadre y escala.
**Cuándo:** Tarjetas, listados y galerías.
**Señal de fallo:** Una prenda sale enorme y la de al lado, pequeña; unos fondos son blancos y otros, de habitación.
**Arreglo:** Una pauta de fotos simple y repetida. Luz suave, sin filtros que cambien el color real.
**NEEMA:** En parte (la proporción 4:5 y "sin filtros" están definidas; luz, fondo y escala, no).
**Fuente:** [DS], [UQ]

### 6. Un contexto que ayude a imaginarla

**Definición:** En ropa de mujer, un ambiente acorde ayuda a imaginar la ocasión y aumentó la intención de compra. En ropa de hombre no se vio diferencia.
**Cuándo:** Segunda foto de la galería, inicio y campaña.
**Señal de fallo:** Un vestido de fiesta solo aparece recortado sobre blanco.
**Arreglo:** Portada con fondo limpio y pareja (regla 5), y después una foto en contexto.
**NEEMA:** Nuevo.
**Fuente:** [CP-fotos]. Contradice a [UQ], que solo usa fondos lisos: por eso se reparte entre portada y galería.

### 7. Al elegir un color, cambia la foto

**Definición:** La foto tiene que mostrar lo que se está eligiendo.
**Cuándo:** Ficha con más de un color.
**Señal de fallo:** Se elige "Negro" y sigue la foto en blanco.
**Arreglo:** Asociar las fotos a su color y mostrar primero las del elegido. Si un color no tiene foto, conviene saberlo antes de publicar.
**NEEMA:** Ya definido (`VariantPicker`).
**Fuente:** [MD], [FL-ficha]

---

## Tallas

La talla es la mayor duda al comprar ropa en línea. En las pruebas de Baymard, el 83 % de los sitios de escritorio y el 87 % de los móviles daban información insuficiente.

### 8. Tallas a la vista, como botones

**Definición:** Las tallas se muestran todas juntas, no escondidas en una lista desplegable.
**Cuándo:** Ficha.
**Señal de fallo:** Hay que abrir un menú para saber si existe la M.
**Arreglo:** Botones de 44 px de alto como mínimo, con el elegido bien marcado.
**NEEMA:** Ya definido (chips de 44 px).
**Fuente:** [BY-5], [DS], [MD]

### 9. La guía de tallas, junto al selector

**Definición:** La ayuda va donde nace la duda.
**Cuándo:** Ficha.
**Señal de fallo:** La guía está en el pie de página o al final de la descripción, o saca a la persona de la ficha.
**Arreglo:** Un enlace "Guía de tallas" al lado del selector, que se abre encima de la página.
**NEEMA:** Ya definido.
**Fuente:** [BY-tallas]

### 10. Medidas en centímetros y cómo medirse

**Definición:** "M" no significa lo mismo en todas las marcas. Un número en centímetros, sí.
**Cuándo:** Guía de tallas.
**Señal de fallo:** La guía solo dice S, M, L, o da números sin aclarar si son del cuerpo o de la prenda.
**Arreglo:** Una tabla en cm con pecho, cintura, cadera y largo según la prenda, y una frase que explique cómo tomar cada medida.
**NEEMA:** Nuevo. Es contenido: se escribe en la guía de tallas de cada producto.
**Fuente:** [BY-tallas]

### 11. Una guía por tipo de prenda

**Definición:** Un pantalón no se mide como una polera.
**Cuándo:** Guía de tallas.
**Señal de fallo:** La misma tabla general en toda la tienda.
**Arreglo:** Una guía para cada tipo de prenda, solo con las medidas que le sirven.
**NEEMA:** Nuevo. El dato ya se guarda por producto (`guiaTallas`).
**Fuente:** [BY-tallas]

### 12. Decir qué talla lleva la persona de la foto

**Definición:** "Mide 1,70 m y lleva talla M" convierte la foto en una referencia útil.
**Cuándo:** Ficha, cerca de la galería o del selector.
**Señal de fallo:** Se ve bien en la foto, pero no hay forma de compararse.
**Arreglo:** Una línea con la estatura y la talla que lleva. Solo con datos reales.
**NEEMA:** Nuevo. No hay un campo propio. Cambio recomendado: C.
**Fuente:** [BY-tallas]

### 13. Una salida para quien sigue dudando

**Definición:** Si la guía no alcanza, debe ser fácil preguntar.
**Cuándo:** Dentro de la guía de tallas.
**Señal de fallo:** La persona cierra la guía con la misma duda y se va.
**Arreglo:** Un enlace "¿Dudas con tu talla? Escríbenos", que abra WhatsApp con el nombre de la prenda ya escrito.
**NEEMA:** Nuevo. Aprovecha el canal que ya usa la tienda.
**Fuente:** [BY-tallas], adaptada a WhatsApp

### 14. Lo agotado se marca, no se esconde

**Definición:** Ver una talla agotada informa que existe. Si desaparece, parece que nunca la hubo.
**Cuándo:** Selector de talla y de color.
**Señal de fallo:** Faltan tallas sin explicación, o la agotada solo se distingue por un gris más claro.
**Arreglo:** Mostrarla tachada y con texto para lectores de pantalla, y ofrecer consultar por WhatsApp.
**NEEMA:** Ya definido. La tienda permite elegirla para consultar; otras guías la bloquean y aquí no se sigue eso.
**Fuente:** [CP-ficha], [FL-ficha]

---

## Color, precio y decisión

### 15. El color también tiene nombre

**Definición:** Un círculo de color no basta: las pantallas cambian los tonos y no todas las personas distinguen los colores.
**Cuándo:** Selector de color, bolsa y mensaje de WhatsApp.
**Señal de fallo:** Solo hay círculos, y no se sabe si uno es negro o azul marino.
**Arreglo:** El nombre del color elegido siempre escrito, y un borde para que el blanco se vea.
**NEEMA:** Ya definido.
**Fuente:** [DS], [MD]

### 16. El precio, visible y pegado a la prenda

**Definición:** El precio es uno de los datos básicos que se buscan primero.
**Cuándo:** Tarjeta, ficha y bolsa.
**Señal de fallo:** Dice "consultar precio", o hay que bajar para encontrarlo.
**Arreglo:** Debajo de la foto en la tarjeta; junto al nombre en la ficha. El mismo formato en todas partes.
**NEEMA:** Ya definido (`Bs 149,00`).
**Fuente:** [NN], [CP-ficha]

### 17. "Desde" solo cuando el precio varía

**Definición:** Si todas las variantes cuestan igual, se muestra un precio. Si no, "Desde" evita sorpresas.
**Cuándo:** Tarjeta, y ficha sin variante elegida.
**Señal de fallo:** El precio sube al elegir la talla sin haberlo avisado.
**Arreglo:** "Desde Bs …" cuando hay diferencia, y el precio exacto al elegir.
**NEEMA:** Ya definido.
**Fuente:** [MD]

### 18. Una acción principal, siempre a mano

**Definición:** En cada pantalla se distingue un solo botón importante. En el celular no se pierde al bajar.
**Cuándo:** Ficha y bolsa.
**Señal de fallo:** Dos botones compiten, o hay que volver a subir para agregar la prenda.
**Arreglo:** Un botón negro. En el celular, una barra fija con precio y botón cuando el original sale de la pantalla, sin tapar contenido ni la zona inferior del teléfono.
**NEEMA:** Ya definido (`AddToBag`).
**Fuente:** [MD], [FL-ficha], [DS]

### 19. Pedir lo que falta, no bloquear en silencio

**Definición:** Un botón apagado no explica qué hacer.
**Cuándo:** "Agregar a la bolsa" sin talla elegida.
**Señal de fallo:** El botón está gris y no se entiende por qué.
**Arreglo:** Dejarlo activo; al pulsarlo, llevar al selector con "Elige una talla".
**NEEMA:** Ya definido. [MD] propone apagarlo; aquí no se sigue eso.
**Fuente:** decisión propia de `DESIGN.md`

### 20. Confirmar que se agregó

**Definición:** Después de agregar, tiene que quedar claro que funcionó y qué se agregó.
**Cuándo:** Al agregar a la bolsa.
**Señal de fallo:** Solo cambia un número pequeño arriba, y la persona vuelve a pulsar.
**Arreglo:** Mostrar la prenda con su color y talla, sin sacar a la persona de la página.
**NEEMA:** Ya definido (se abre la bolsa lateral).
**Fuente:** [NN], [MD]

### 21. Disponibilidad honesta

**Definición:** Lo que se dice del stock es cierto o no se dice.
**Cuándo:** Tarjeta, ficha y bolsa.
**Señal de fallo:** "¡Últimas unidades!" fijo, contadores o avisos de compras inventadas.
**Arreglo:** "Disponible" o "Agotado" por variante, consultado en vivo.
**NEEMA:** Ya definido. "Quedan 3" no se puede mostrar: el catálogo público no entrega cantidades, a propósito.
**Fuente:** [NN], [FL-ficha]

---

## Listados y filtros

### 22. Dos columnas en el celular

**Definición:** La ropa se elige comparando con la vista. Con dos columnas se compara; con una, se baja sin fin.
**Cuándo:** Categorías, novedades y búsqueda.
**Señal de fallo:** Una sola prenda ocupa toda la pantalla del celular en un listado.
**Arreglo:** 2 columnas en celular, 3 en tablet y 4 en escritorio, con espacio entre prendas.
**NEEMA:** Ya definido.
**Fuente:** [UQ], [DS], [MD]

### 23. Tarjeta simple

**Definición:** En el listado basta con lo necesario para decidir si se entra: foto, nombre, precio y si está agotada.
**Cuándo:** `ProductCard`.
**Señal de fallo:** Etiquetas, iconos y botones encima de la foto.
**Arreglo:** Una etiqueta como mucho (dos es el límite que dan las fuentes) y la tarjeta completa como un solo enlace.
**NEEMA:** Ya definido.
**Fuente:** [DS], [MD]

### 24. Nada importante escondido tras el mouse

**Definición:** En el celular no existe "pasar el mouse por encima".
**Cuándo:** Tarjetas, menús y galería.
**Señal de fallo:** Un dato o un botón solo aparece al pasar el mouse.
**Arreglo:** Dejar siempre visible lo necesario. El cambio a la segunda foto es un extra, no información.
**NEEMA:** Ya definido (el fundido solo con `hover: hover`).
**Fuente:** [MD]

### 25. Filtros cuando el catálogo los pide

**Definición:** Con pocas prendas, los filtros estorban. Desde unas 50, ayudan.
**Cuándo:** Categorías y novedades.
**Señal de fallo:** Un panel de filtros para 12 prendas, o 200 prendas sin forma de acotarlas.
**Arreglo:** Empezar por el orden. Cuando el catálogo crezca, un filtro de talla y después uno de color.
**NEEMA:** En parte (`PAGES.md` §5.2 lo deja para la fase 2, con 2 controles visibles como mucho). Cambio recomendado: D.
**Fuente:** [FL-filtros]. El 50 es orientativo.

### 26. En el filtro, tallas agrupadas por tipo

**Definición:** S, 38 y 32 en una misma fila no se entienden.
**Cuándo:** Filtro de talla en listados con prendas distintas.
**Señal de fallo:** Una lista mezclada: "28, 38, L, M, S, 40".
**Arreglo:** Agruparlas por tipo de prenda o de talla, y ordenarlas de menor a mayor.
**NEEMA:** Nuevo. Acompaña al cambio D.
**Fuente:** [BY-filtro]

### 27. Filtros que se ven y se deshacen

**Definición:** Siempre se sabe qué está filtrado y cómo quitarlo.
**Cuándo:** Cualquier listado con filtros.
**Señal de fallo:** Faltan prendas y no se entiende por qué, o el botón atrás saca de la tienda.
**Arreglo:**

- cada filtro activo con su "×", y un "Limpiar todo";
- en el celular, un botón "Filtros (2)" que abre un panel;
- dos valores del mismo filtro suman (negro **o** blanco); dos filtros distintos acotan (negro **y** talla M);
- el filtro queda en la dirección de la página, para compartirla y volver atrás.

**NEEMA:** En parte (el estado en la URL está definido).
**Fuente:** [FL-filtros], [MD]

### 28. Ningún listado sin salida

**Definición:** Una pantalla vacía explica qué pasó y ofrece otro camino.
**Cuándo:** Categoría vacía, búsqueda sin resultados y página no encontrada.
**Señal de fallo:** "0 resultados" y nada más.
**Arreglo:** Repetir lo que se buscó y sugerir categorías o novedades.
**NEEMA:** Ya definido.
**Fuente:** [MD]

---

## Textos

### 29. Nombres que dicen qué es

**Definición:** El nombre identifica la prenda sin ver la foto.
**Cuándo:** Tarjeta, ficha, bolsa y mensaje de WhatsApp.
**Señal de fallo:** "Aura", "Modelo 204" o todo en mayúsculas.
**Arreglo:** Tipo de prenda más un rasgo: "Polera oversize de algodón".
**NEEMA:** Nuevo. Es contenido del panel.
**Fuente:** [UQ], [NN]

### 30. Datos, no adjetivos

**Definición:** "Algodón, corte recto" ayuda a decidir. "Increíble y elegante", no.
**Cuándo:** Descripción e inicio.
**Señal de fallo:** El texto serviría igual para cualquier otra prenda.
**Arreglo:** Tela, corte, largo y uso. Pocos argumentos: un estudio encontró que tres convencen más que cuatro.
**NEEMA:** Nuevo. Encaja con la voz sobria de la marca.
**Fuente:** [UQ], [CP-ficha]

### 31. Detalles ordenados

**Definición:** Material, composición y cuidado se buscan con la vista; no se leen de corrido.
**Cuándo:** Debajo del panel de compra.
**Señal de fallo:** Un párrafo largo con todo mezclado.
**Arreglo:** Una lista de dato y valor. Si hay más de tres bloques, plegables con títulos claros.
**NEEMA:** Ya definido (`PAGES.md` §5.3).
**Fuente:** [MD]

---

## Confianza

### 32. Explicar cómo se compra

**Definición:** Aquí no hay pago en línea. Quien llega por primera vez necesita saber qué pasa al pulsar el botón.
**Cuándo:** Inicio, ficha y bolsa.
**Señal de fallo:** La persona llega a WhatsApp sin esperarlo.
**Arreglo:** Decirlo antes: tres pasos en el inicio y una nota breve junto al botón.
**NEEMA:** Ya definido (`HowToBuy` y la nota de pago). Las guías generales no cubren este caso.
**Fuente:** decisión propia (ADR 0002)

### 33. Una tienda con rostro y contacto

**Definición:** Una marca poco conocida gana confianza si se ve quién está detrás y cómo escribirle.
**Cuándo:** Pie de página, Contacto y Nosotros.
**Señal de fallo:** Hay que buscar mucho para encontrar un contacto.
**Arreglo:** WhatsApp, Instagram y ciudad visibles. Solo datos confirmados por la tienda.
**NEEMA:** Ya definido.
**Fuente:** [MD], [CP-ficha]

### 34. Opiniones y popularidad, solo reales

**Definición:** Las fotos y opiniones de clientes ayudan mucho en ropa. Inventarlas engaña y destruye la confianza.
**Cuándo:** Si algún día se agregan.
**Señal de fallo:** Estrellas, "más vendido" o "lo vieron 58 personas" sin un dato detrás.
**Arreglo:** No mostrar nada hasta tener el dato. Las fotos de clientes, con su permiso.
**NEEMA:** Nuevo. Hoy la tienda no tiene reseñas ni publica ventas.
**Fuente:** [BY-5], [FL-ficha]

---

## Base visual y técnica

### 35. Se lee y se usa sin esfuerzo

**Definición:** Contraste suficiente, controles fáciles de tocar y todo accesible con teclado.
**Cuándo:** Siempre.
**Señal de fallo:** Gris claro sobre marfil, botones pequeños o estados que solo se notan por el color.
**Arreglo:** WCAG 2.2 AA, 44 px en los controles principales, foco visible y etiquetas en los campos.
**NEEMA:** Ya definido, y más exigente que las fuentes, que piden AA sin fijar esa versión.
**Fuente:** [WC], [DS], [MD]

### 36. Rápida y sin saltos

**Definición:** En una tienda de ropa casi todo el peso son las fotos.
**Cuándo:** Todas las páginas, sobre todo con datos móviles.
**Señal de fallo:** El texto se mueve mientras cargan las fotos, o la principal tarda.
**Arreglo:** Reservar el espacio de cada foto, cargar primero la principal, dejar el resto para cuando haga falta y servir tamaños adecuados a cada pantalla. Meta: foto principal en menos de 2,5 s.
**NEEMA:** Ya definido en casi todo. Los tamaños según la pantalla están por revisar.
**Fuente:** [FL-ficha], [MD]

### 37. Pocas piezas, repetidas igual

**Definición:** Una o dos tipografías, pocos colores y los mismos patrones en todas las páginas.
**Cuándo:** Siempre.
**Señal de fallo:** El mismo botón se ve distinto en la ficha y en la bolsa.
**Arreglo:** Usar los tokens y componentes existentes antes de crear otros.
**NEEMA:** Ya definido.
**Fuente:** [WC], [DS]

### 38. Movimiento discreto

**Definición:** La animación explica un cambio; no entretiene.
**Cuándo:** Bolsa, menús y cambio de foto.
**Señal de fallo:** Carruseles que avanzan solos, rebotes o fotos que crecen al pasar el mouse.
**Arreglo:** Entre 150 y 250 ms, sin rebote, y respetando a quien pide menos movimiento.
**NEEMA:** Ya definido.
**Fuente:** [UQ], [DS]

---

## Lo que no se aplica en NEEMA

Aparece en las fuentes, pero no corresponde a esta tienda:

| Consejo                                                                | Por qué no                                                                 |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Pago en línea, cupones, cuentas de cliente, seguimiento de pedidos     | El pedido se cierra por WhatsApp (ADR 0002)                                |
| Sellos de envío gratis, devoluciones o garantía; pestaña de envíos     | La tienda decidió no publicar esa información por ahora                    |
| Estrellas, "más vendido", contador de visitas, avisos de compras       | No hay datos reales que los respalden                                      |
| "Quedan 3"                                                             | El catálogo público no entrega cantidades                                  |
| Lista de deseos                                                        | No existe la función, y suma una segunda acción a cada tarjeta             |
| Instrucciones para Shopify, WooCommerce, BigCommerce o Algolia         | La tienda es propia (Astro)                                                |
| Rojo Uniqlo, Helvetica, fotos cuadradas, grilla sin espacios           | Es la identidad de otra marca                                              |
| Inter, negro puro, tarjetas con radio de 16 px, zoom al pasar el mouse | `DESIGN.md` define Geist y Bodoni, negro firma, marfil, radio 0 y sin zoom |
| Franjas negras alternadas en el inicio                                 | Como mucho dos bloques negros por página                                   |
| Panel de administración                                                | Es otro proyecto (`neema-frontend`), con su propio `DESIGN.md`             |

## Lo que depende del contenido

Estas reglas no se resuelven con código. Necesitan fotos o textos cargados por la tienda:

- **Fotos:** 2, 3, 4, 5, 6 y 7.
- **Tallas:** 10, 11 y 12.
- **Textos:** 29, 30 y 31.

## Fuentes

| Código       | Fuente                                                                                                                                                       | Qué se tomó                                       | Cuidado                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| [BY-5]       | [Baymard: prácticas para ropa](https://baymard.com/blog/apparel-5-best-practices)                                                                            | Tallas como botones, modelos, fotos de clientes   | Artículo gratis; la investigación completa es de pago                           |
| [BY-tallas]  | [Baymard: información de tallas](https://baymard.com/research-articles/apparel-size-information)                                                             | Reglas 9 a 13                                     | Ídem                                                                            |
| [BY-filtro]  | [Baymard: tallas en el filtro](https://baymard.com/blog/apparel-how-to-format-size-options-in-the-size-filter)                                               | Regla 26                                          | Ídem                                                                            |
| [BY-modelo]  | [Baymard: modelos](https://baymard.com/blog/human-model)                                                                                                     | Reglas 2 y 3                                      | Ídem                                                                            |
| [NN]         | [Nielsen Norman: fichas de producto](https://www.nngroup.com/articles/ecommerce-product-pages/)                                                              | Lo básico de una ficha                            | General, no solo ropa                                                           |
| [CP-ficha]   | [checkout-page: product-page](https://github.com/checkout-page/ecommerce-skills/tree/main/skills/product-page)                                               | Agotados, precio, argumentos, tienda pequeña      | MIT. Cita estudios que **no se comprobaron uno por uno**                        |
| [CP-fotos]   | [checkout-page: product-visuals](https://github.com/checkout-page/ecommerce-skills/tree/main/skills/product-visuals)                                         | Regla 6                                           | Ídem                                                                            |
| [MD]         | [Medusa: storefront best practices](https://github.com/medusajs/medusa-agent-skills/tree/main/plugins/ecommerce-storefront/skills/storefront-best-practices) | Ficha, tarjeta, listado, celular                  | Sin licencia visible: se consulta, no se copia                                  |
| [DS]         | [Clothing Brand, Design System](https://github.com/Milindverma24/Clothing/blob/main/DESIGN_SYSTEM.md)                                                        | Fotos parejas, tarjeta, tallas, movimiento        | Proyecto personal, sin estudios detrás y sin licencia: se consulta, no se copia |
| [UQ]         | [Análisis de UNIQLO](https://github.com/Laith0003/ux-skill/blob/main/references/brands/uniqlo-DESIGN.md)                                                     | Luz pareja, nombres simples, datos y no adjetivos | MIT. Análisis no oficial; la identidad de Uniqlo no se copia                    |
| [FL-ficha]   | [finsilabs: product-page-design](https://github.com/finsilabs/awesome-ecommerce-skills/blob/main/skills/storefront-ui/product-page-design/SKILL.md)          | Agotados, barra fija, carga de fotos              | MIT. Gran parte trata de Shopify y otras plataformas                            |
| [FL-filtros] | [finsilabs: faceted-navigation](https://github.com/finsilabs/awesome-ecommerce-skills/blob/main/skills/storefront-ui/faceted-navigation/SKILL.md)            | Reglas 25 y 27                                    | Ídem                                                                            |
| [WC]         | [WooCommerce: guía de diseño](https://github.com/woocommerce/woocommerce/blob/trunk/docs/theming/theme-development/theme-design-ux-guidelines.md)            | Pocas tipografías y colores, patrones, contraste  | Pensada para quien vende plantillas; muy general                                |

Los porcentajes son los que publica cada fuente, en su propio contexto. Sirven
para ordenar prioridades, no para prometer resultados.

Última revisión: 2026-12-26.
