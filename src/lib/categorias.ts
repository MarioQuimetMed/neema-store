import type { CategoriaPublica } from "@/types/catalogo";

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
