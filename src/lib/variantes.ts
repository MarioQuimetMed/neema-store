import { slugify } from "@/lib/slug";
import type {
  ImagenPublica,
  ProductoPublico,
  VariantePublica,
} from "@/types/catalogo";

/**
 * Selección de la ficha: un id de valor (o null) por opción, en el orden de
 * `producto.opciones`, igual que `variante.valoresIds` (docs/BACKEND.md §2).
 */
export type Seleccion = (number | null)[];

export type EstadoValor = "disponible" | "agotado" | "inexistente";

const coincide = (variante: VariantePublica, seleccion: Seleccion) =>
  variante.valoresIds.every(
    (id, i) => seleccion[i] == null || seleccion[i] === id,
  );

/** La variante exacta, solo si todas las opciones están elegidas. */
export function resolverVariante(
  variantes: VariantePublica[],
  seleccion: Seleccion,
): VariantePublica | undefined {
  if (seleccion.some((id) => id == null)) return undefined;
  return variantes.find((v) =>
    v.valoresIds.every((id, i) => id === seleccion[i]),
  );
}

/**
 * Estado de un valor combinado con lo ya elegido en las otras opciones:
 * "inexistente" si no hay variante con esa combinación (p. ej. no se hace en XL
 * para ese color), "agotado" si existe pero sin stock.
 */
export function estadoValor(
  variantes: VariantePublica[],
  seleccion: Seleccion,
  indice: number,
  valorId: number,
): EstadoValor {
  const hipotesis = seleccion.map((id, i) => (i === indice ? valorId : id));
  const compatibles = variantes.filter((v) => coincide(v, hipotesis));
  if (compatibles.length === 0) return "inexistente";
  return compatibles.some((v) => v.disponible) ? "disponible" : "agotado";
}

export const indiceColor = (producto: ProductoPublico) =>
  producto.opciones.findIndex((o) => o.codigo === "COLOR");

/**
 * Selección inicial (docs/PAGES.md §5.3): las opciones con un solo valor y el
 * primer color con stock. La talla no se preselecciona, para no pedir una talla
 * equivocada.
 */
export function seleccionInicial(producto: ProductoPublico): Seleccion {
  const seleccion: Seleccion = producto.opciones.map((o) =>
    o.valores.length === 1 ? o.valores[0]!.id : null,
  );
  const c = indiceColor(producto);
  if (c >= 0 && seleccion[c] == null) {
    const valores = producto.opciones[c]!.valores;
    const conStock = valores.find(
      (v) =>
        estadoValor(producto.variantes, seleccion, c, v.id) === "disponible",
    );
    seleccion[c] = (conStock ?? valores[0])?.id ?? null;
  }
  return seleccion;
}

/**
 * Con la talla ya elegida (p. ej. desde el filtro por talla), si el color
 * sugerido está agotado en ella, el primero que la tiene.
 */
export function conColorDisponible(
  producto: ProductoPublico,
  variantes: VariantePublica[],
  seleccion: Seleccion,
): Seleccion {
  const c = indiceColor(producto);
  const hay = (id: number) =>
    estadoValor(variantes, seleccion, c, id) === "disponible";
  const actual = seleccion[c];
  if (actual == null || hay(actual)) return seleccion;
  const otro = producto.opciones[c]!.valores.find(({ id }) => hay(id));
  return otro ? seleccion.map((id, i) => (i === c ? otro.id : id)) : seleccion;
}

/** Parámetro de URL de cada opción: `?color=negro&talla=m`. */
const parametro = (codigo: string) => codigo.toLowerCase();

export function seleccionDesdeUrl(
  producto: ProductoPublico,
  params: URLSearchParams,
  base: Seleccion,
): Seleccion {
  return producto.opciones.map((opcion, i) => {
    const buscado = params.get(parametro(opcion.codigo));
    if (!buscado) return base[i] ?? null;
    return (
      opcion.valores.find((v) => slugify(v.valor) === buscado)?.id ??
      base[i] ??
      null
    );
  });
}

export function aplicarSeleccionAUrl(
  producto: ProductoPublico,
  seleccion: Seleccion,
  url: URL,
): URL {
  producto.opciones.forEach((opcion, i) => {
    const valor = opcion.valores.find((v) => v.id === seleccion[i]);
    if (valor)
      url.searchParams.set(parametro(opcion.codigo), slugify(valor.valor));
    else url.searchParams.delete(parametro(opcion.codigo));
  });
  return url;
}

/**
 * Imágenes del color elegido primero y luego las generales. Si no hay ninguna
 * de las dos, las de los otros colores: es mejor que una ficha sin fotos, y la
 * galería lo aclara (`sonDeOtroColor`).
 */
export function imagenesParaColor<T extends ImagenPublica>(
  imagenes: T[],
  colorId: number | null,
): T[] {
  const delColor =
    colorId == null ? [] : imagenes.filter((i) => i.opcionValorId === colorId);
  const generales = imagenes.filter((i) => i.opcionValorId == null);
  const propias = [...delColor, ...generales];
  return propias.length > 0 ? propias : imagenes;
}

/** Si lo que muestra la galería son fotos de un color distinto al elegido. */
export function sonDeOtroColor(
  imagenes: ImagenPublica[],
  colorId: number | null,
): boolean {
  return (
    colorId != null &&
    imagenes.length > 0 &&
    imagenes.every(
      (i) => i.opcionValorId != null && i.opcionValorId !== colorId,
    )
  );
}

export function rangoPrecios(variantes: VariantePublica[]) {
  const precios = variantes.map((v) => v.precio);
  return { desde: Math.min(...precios), hasta: Math.max(...precios) };
}

/** Textos de los valores elegidos: ["Negro", "M"]. */
export function valoresElegidos(
  producto: ProductoPublico,
  seleccion: Seleccion,
): string[] {
  return producto.opciones.flatMap((opcion, i) => {
    const valor = opcion.valores.find((v) => v.id === seleccion[i]);
    return valor ? [valor.valor] : [];
  });
}
