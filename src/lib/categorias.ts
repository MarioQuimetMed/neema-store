import type { CategoriaPublica, ProductoResumen } from "@/types/catalogo";

/** Todas las categorías del árbol, en orden de recorrido (padre antes que hijos). */
export function aplanar(arbol: CategoriaPublica[]): CategoriaPublica[] {
  return arbol.flatMap((c) => [c, ...aplanar(c.hijos)]);
}

/** Ruta desde la raíz hasta la categoría (incluida), o [] si no existe. */
export function rutaHasta(
  arbol: CategoriaPublica[],
  slug: string,
): CategoriaPublica[] {
  for (const categoria of arbol) {
    if (categoria.slug === slug) return [categoria];
    const resto = rutaHasta(categoria.hijos, slug);
    if (resto.length > 0) return [categoria, ...resto];
  }
  return [];
}

/** Slugs de la categoría y todos sus descendientes. */
export function slugsDeRama(categoria: CategoriaPublica): Set<string> {
  return new Set(aplanar([categoria]).map((c) => c.slug));
}

/**
 * Prendas de la misma sección (categoría raíz) para "También te puede gustar":
 * primero las que se pueden pedir y, entre ellas, las de categoría más cercana.
 * Si la sección no tiene otras, las más nuevas de la tienda.
 */
export function relacionadosDe(
  producto: Pick<ProductoResumen, "slug" | "categoria">,
  todos: ProductoResumen[],
  arbol: CategoriaPublica[],
  max: number,
): ProductoResumen[] {
  const ruta = rutaHasta(arbol, producto.categoria.slug).map((c) => c.slug);
  /** Niveles compartidos: 0 = otra sección. */
  const cercania = (p: ProductoResumen) => {
    const otra = rutaHasta(arbol, p.categoria.slug);
    const distinto = ruta.findIndex((slug, i) => otra[i]?.slug !== slug);
    return distinto === -1 ? ruta.length : distinto;
  };
  const otros = todos
    .filter((p) => p.slug !== producto.slug)
    .map((p) => ({ p, nivel: cercania(p) }));
  const seccion = otros.filter(({ nivel }) => nivel > 0);
  // `sort` es estable: a igualdad, se conserva "más nuevas primero".
  return (seccion.length > 0 ? seccion : otros)
    .sort(
      (a, b) =>
        Number(b.p.disponible) - Number(a.p.disponible) || b.nivel - a.nivel,
    )
    .slice(0, max)
    .map(({ p }) => p);
}
